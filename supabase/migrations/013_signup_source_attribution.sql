-- Keep a lightweight, privacy-preserving first-touch label for signup attribution.
ALTER TABLE companies
  ADD COLUMN IF NOT EXISTS signup_source text NOT NULL DEFAULT 'direct';

CREATE INDEX IF NOT EXISTS idx_companies_signup_source ON companies (signup_source);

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
    INSERT INTO companies (name, industry, signup_source)
    VALUES (
      COALESCE(NEW.raw_user_meta_data->>'company_name', 'My Company'),
      COALESCE(NEW.raw_user_meta_data->>'industry', 'other'),
      COALESCE(NULLIF(NEW.raw_user_meta_data->>'signup_source', ''), 'direct')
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
