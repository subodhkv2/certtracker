-- Enforce tenant boundaries and paid entitlements in the database.

ALTER TABLE upload_tokens ENABLE ROW LEVEL SECURITY;

ALTER TABLE companies
  ADD COLUMN IF NOT EXISTS email_reminders_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS sms_reminders_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS reminder_days integer[] NOT NULL DEFAULT ARRAY[90, 60, 30, 7, 1];

DROP POLICY IF EXISTS "Users can upload cert documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can view own cert documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own cert documents" ON storage.objects;

CREATE POLICY "Company users can upload cert documents"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'cert-documents'
    AND (storage.foldername(name))[1] IN (
      SELECT company_id::text FROM public.profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Company users can view cert documents"
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'cert-documents'
    AND (storage.foldername(name))[1] IN (
      SELECT company_id::text FROM public.profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Company admins can delete cert documents"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'cert-documents'
    AND (storage.foldername(name))[1] IN (
      SELECT company_id::text FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE OR REPLACE FUNCTION public.protect_profile_identity()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() <> 'service_role' AND (
    NEW.company_id IS DISTINCT FROM OLD.company_id OR
    NEW.role IS DISTINCT FROM OLD.role OR
    NEW.email IS DISTINCT FROM OLD.email
  ) THEN
    RAISE EXCEPTION 'Profile company, role, and email cannot be changed here';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_profile_identity_trigger ON profiles;
CREATE TRIGGER protect_profile_identity_trigger
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_identity();

CREATE OR REPLACE FUNCTION public.protect_company_billing()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() <> 'service_role' AND (
    NEW.plan_tier IS DISTINCT FROM OLD.plan_tier OR
    NEW.paddle_customer_id IS DISTINCT FROM OLD.paddle_customer_id OR
    NEW.paddle_subscription_id IS DISTINCT FROM OLD.paddle_subscription_id OR
    NEW.trial_ends_at IS DISTINCT FROM OLD.trial_ends_at
  ) THEN
    RAISE EXCEPTION 'Billing fields can only be changed by the billing service';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_company_billing_trigger ON companies;
CREATE TRIGGER protect_company_billing_trigger
  BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION public.protect_company_billing();

CREATE OR REPLACE FUNCTION public.enforce_employee_entitlement()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  company_plan text;
  trial_end timestamptz;
  employee_limit integer;
  active_count integer;
BEGIN
  IF auth.role() = 'service_role' OR NEW.status <> 'active' THEN RETURN NEW; END IF;

  SELECT plan_tier, trial_ends_at INTO company_plan, trial_end
  FROM companies WHERE id = NEW.company_id;

  IF company_plan = 'trial' AND trial_end < now() THEN
    RAISE EXCEPTION 'Your trial has expired. Upgrade to add or reactivate employees.';
  END IF;

  employee_limit := CASE company_plan
    WHEN 'trial' THEN 10
    WHEN 'starter' THEN 50
    WHEN 'pro' THEN 200
    ELSE NULL
  END;

  IF employee_limit IS NOT NULL THEN
    SELECT count(*) INTO active_count FROM employees
    WHERE company_id = NEW.company_id AND status = 'active' AND id IS DISTINCT FROM NEW.id;
    IF active_count >= employee_limit THEN
      RAISE EXCEPTION 'Employee limit reached for the current plan.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enforce_employee_entitlement_trigger ON employees;
CREATE TRIGGER enforce_employee_entitlement_trigger
  BEFORE INSERT OR UPDATE OF status, company_id ON employees
  FOR EACH ROW EXECUTE FUNCTION public.enforce_employee_entitlement();

CREATE OR REPLACE FUNCTION public.enforce_certification_entitlement()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  company_plan text;
  trial_end timestamptz;
BEGIN
  IF auth.role() = 'service_role' THEN RETURN NEW; END IF;

  IF NOT EXISTS (SELECT 1 FROM employees WHERE id = NEW.employee_id AND company_id = NEW.company_id) THEN
    RAISE EXCEPTION 'Employee does not belong to this company.';
  END IF;

  SELECT plan_tier, trial_ends_at INTO company_plan, trial_end
  FROM companies WHERE id = NEW.company_id;
  IF company_plan = 'trial' AND trial_end < now() THEN
    RAISE EXCEPTION 'Your trial has expired. Upgrade to manage certifications.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enforce_certification_entitlement_trigger ON certifications;
CREATE TRIGGER enforce_certification_entitlement_trigger
  BEFORE INSERT OR UPDATE ON certifications
  FOR EACH ROW EXECUTE FUNCTION public.enforce_certification_entitlement();

CREATE OR REPLACE FUNCTION public.reset_reminders_after_renewal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.expiry_date IS DISTINCT FROM OLD.expiry_date THEN
    DELETE FROM reminder_logs WHERE certification_id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS reset_reminders_after_renewal_trigger ON certifications;
CREATE TRIGGER reset_reminders_after_renewal_trigger
  AFTER UPDATE OF expiry_date ON certifications
  FOR EACH ROW EXECUTE FUNCTION public.reset_reminders_after_renewal();

CREATE TABLE IF NOT EXISTS paddle_webhook_events (
  event_id text PRIMARY KEY,
  event_type text NOT NULL,
  occurred_at timestamptz NOT NULL,
  processed_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE paddle_webhook_events ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS team_invitations (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  email text NOT NULL,
  role text NOT NULL CHECK (role IN ('admin', 'viewer')),
  invited_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (email)
);

ALTER TABLE team_invitations ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.current_user_company_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT company_id FROM profiles WHERE id = auth.uid()
$$;

DROP POLICY IF EXISTS "Company users can view team profiles" ON profiles;
CREATE POLICY "Company users can view team profiles"
  ON profiles FOR SELECT TO authenticated
  USING (company_id = public.current_user_company_id());

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_company_id uuid;
  pending_invite team_invitations%ROWTYPE;
BEGIN
  SELECT * INTO pending_invite
  FROM team_invitations
  WHERE lower(email) = lower(NEW.email)
  FOR UPDATE;

  IF FOUND THEN
    INSERT INTO profiles (id, company_id, full_name, role, email)
    VALUES (
      NEW.id,
      pending_invite.company_id,
      COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
      pending_invite.role,
      NEW.email
    );
    DELETE FROM team_invitations WHERE id = pending_invite.id;
  ELSE
    INSERT INTO companies (name, industry)
    VALUES (
      COALESCE(NEW.raw_user_meta_data->>'company_name', 'My Company'),
      COALESCE(NEW.raw_user_meta_data->>'industry', 'other')
    )
    RETURNING id INTO new_company_id;

    INSERT INTO profiles (id, company_id, full_name, role, email)
    VALUES (
      NEW.id,
      new_company_id,
      COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
      'admin',
      NEW.email
    );
  END IF;
  RETURN NEW;
END;
$$;
