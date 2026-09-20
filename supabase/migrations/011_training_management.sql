-- Add training courses, scheduled classes, and employee learning records.

CREATE TABLE training_courses (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  category text,
  delivery_method text NOT NULL DEFAULT 'in_person'
    CHECK (delivery_method IN ('in_person', 'online', 'hybrid', 'self_paced')),
  provider text,
  duration_minutes integer CHECK (duration_minutes IS NULL OR duration_minutes > 0),
  validity_months integer CHECK (validity_months IS NULL OR validity_months > 0),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, title)
);

CREATE TABLE training_sessions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES training_courses(id) ON DELETE RESTRICT,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz,
  location text,
  instructor text,
  capacity integer CHECK (capacity IS NULL OR capacity > 0),
  status text NOT NULL DEFAULT 'scheduled'
    CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (ends_at IS NULL OR ends_at > starts_at)
);

CREATE TABLE training_enrollments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  session_id uuid NOT NULL REFERENCES training_sessions(id) ON DELETE CASCADE,
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'assigned'
    CHECK (status IN ('assigned', 'attended', 'completed', 'no_show', 'cancelled')),
  completed_at date,
  score numeric(5,2) CHECK (score IS NULL OR (score >= 0 AND score <= 100)),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (session_id, employee_id)
);

CREATE INDEX idx_training_courses_company ON training_courses(company_id, status);
CREATE INDEX idx_training_sessions_company_date ON training_sessions(company_id, starts_at);
CREATE INDEX idx_training_sessions_course ON training_sessions(course_id);
CREATE INDEX idx_training_enrollments_company ON training_enrollments(company_id);
CREATE INDEX idx_training_enrollments_employee ON training_enrollments(employee_id);
CREATE INDEX idx_training_enrollments_session ON training_enrollments(session_id);

ALTER TABLE training_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Company users can view training courses"
  ON training_courses FOR SELECT TO authenticated
  USING (company_id = public.current_user_company_id());

CREATE POLICY "Company admins can manage training courses"
  ON training_courses FOR ALL TO authenticated
  USING (company_id = public.current_user_company_id() AND EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ))
  WITH CHECK (company_id = public.current_user_company_id() AND EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Company users can view training sessions"
  ON training_sessions FOR SELECT TO authenticated
  USING (company_id = public.current_user_company_id());

CREATE POLICY "Company admins can manage training sessions"
  ON training_sessions FOR ALL TO authenticated
  USING (company_id = public.current_user_company_id() AND EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ))
  WITH CHECK (company_id = public.current_user_company_id() AND EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Company users can view training enrollments"
  ON training_enrollments FOR SELECT TO authenticated
  USING (company_id = public.current_user_company_id());

CREATE POLICY "Company admins can manage training enrollments"
  ON training_enrollments FOR ALL TO authenticated
  USING (company_id = public.current_user_company_id() AND EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ))
  WITH CHECK (company_id = public.current_user_company_id() AND EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE OR REPLACE FUNCTION public.assert_training_entitlement(target_company_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  company_plan text;
  trial_end timestamptz;
BEGIN
  IF auth.role() = 'service_role' THEN RETURN; END IF;
  SELECT plan_tier, trial_ends_at INTO company_plan, trial_end
  FROM companies WHERE id = target_company_id;
  IF company_plan = 'trial' AND trial_end < now() THEN
    RAISE EXCEPTION 'Your trial has expired. Upgrade to manage training.';
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.validate_training_course_write()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM public.assert_training_entitlement(NEW.company_id);
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.validate_training_session_write()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM training_courses
    WHERE id = NEW.course_id AND company_id = NEW.company_id
  ) THEN
    RAISE EXCEPTION 'Course does not belong to this company.';
  END IF;
  PERFORM public.assert_training_entitlement(NEW.company_id);
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.validate_training_enrollment_write()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  session_capacity integer;
  enrollment_count integer;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM training_sessions
    WHERE id = NEW.session_id AND company_id = NEW.company_id
  ) OR NOT EXISTS (
    SELECT 1 FROM employees
    WHERE id = NEW.employee_id AND company_id = NEW.company_id
  ) THEN
    RAISE EXCEPTION 'Class or employee does not belong to this company.';
  END IF;

  IF auth.role() <> 'service_role' AND TG_OP = 'INSERT' THEN
    SELECT capacity INTO session_capacity FROM training_sessions WHERE id = NEW.session_id;
    IF session_capacity IS NOT NULL THEN
      SELECT count(*) INTO enrollment_count
      FROM training_enrollments
      WHERE session_id = NEW.session_id AND status <> 'cancelled';
      IF enrollment_count >= session_capacity THEN
        RAISE EXCEPTION 'This class has reached capacity.';
      END IF;
    END IF;
  END IF;

  PERFORM public.assert_training_entitlement(NEW.company_id);
  IF NEW.status = 'completed' AND NEW.completed_at IS NULL THEN
    NEW.completed_at := current_date;
  ELSIF NEW.status <> 'completed' THEN
    NEW.completed_at := NULL;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_training_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_training_course_write_trigger
  BEFORE INSERT OR UPDATE ON training_courses
  FOR EACH ROW EXECUTE FUNCTION public.validate_training_course_write();

CREATE TRIGGER validate_training_session_write_trigger
  BEFORE INSERT OR UPDATE ON training_sessions
  FOR EACH ROW EXECUTE FUNCTION public.validate_training_session_write();

CREATE TRIGGER validate_training_enrollment_write_trigger
  BEFORE INSERT OR UPDATE ON training_enrollments
  FOR EACH ROW EXECUTE FUNCTION public.validate_training_enrollment_write();

CREATE TRIGGER set_training_courses_updated_at
  BEFORE UPDATE ON training_courses
  FOR EACH ROW EXECUTE FUNCTION public.set_training_updated_at();

CREATE TRIGGER set_training_sessions_updated_at
  BEFORE UPDATE ON training_sessions
  FOR EACH ROW EXECUTE FUNCTION public.set_training_updated_at();

CREATE TRIGGER set_training_enrollments_updated_at
  BEFORE UPDATE ON training_enrollments
  FOR EACH ROW EXECUTE FUNCTION public.set_training_updated_at();
