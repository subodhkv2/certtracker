-- CertTracker Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- COMPANIES
-- ============================================
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  industry TEXT NOT NULL DEFAULT 'other' CHECK (industry IN ('trucking', 'construction', 'healthcare', 'food_service', 'manufacturing', 'other')),
  plan_tier TEXT NOT NULL DEFAULT 'trial' CHECK (plan_tier IN ('trial', 'starter', 'pro', 'business', 'enterprise')),
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  trial_ends_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '14 days'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- PROFILES (extends auth.users)
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'viewer')),
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- EMPLOYEES
-- ============================================
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  job_title TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- CERT TYPES (pre-seeded reference table)
-- ============================================
CREATE TABLE cert_types (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  industry TEXT NOT NULL DEFAULT 'all',
  name TEXT NOT NULL,
  description TEXT,
  typical_validity_months INTEGER
);

-- ============================================
-- CERTIFICATIONS
-- ============================================
CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  cert_type_id UUID REFERENCES cert_types(id),
  custom_name TEXT,
  issue_date DATE NOT NULL,
  expiry_date DATE NOT NULL,
  document_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT cert_has_name CHECK (cert_type_id IS NOT NULL OR custom_name IS NOT NULL)
);

-- ============================================
-- REMINDER LOGS
-- ============================================
CREATE TABLE reminder_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  certification_id UUID NOT NULL REFERENCES certifications(id) ON DELETE CASCADE,
  reminder_type INTEGER NOT NULL,
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  channel TEXT NOT NULL DEFAULT 'email' CHECK (channel IN ('email', 'sms')),
  recipient_email TEXT NOT NULL
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_employees_company ON employees(company_id);
CREATE INDEX idx_certifications_company ON certifications(company_id);
CREATE INDEX idx_certifications_employee ON certifications(employee_id);
CREATE INDEX idx_certifications_expiry ON certifications(expiry_date);
CREATE INDEX idx_reminder_logs_cert ON reminder_logs(certification_id);
CREATE INDEX idx_profiles_company ON profiles(company_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminder_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cert_types ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Companies: users can view/edit their own company
CREATE POLICY "Users can view own company"
  ON companies FOR SELECT
  USING (id IN (SELECT company_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can update own company"
  ON companies FOR UPDATE
  USING (id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Employees: scoped to company
CREATE POLICY "Users can view company employees"
  ON employees FOR SELECT
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can insert employees"
  ON employees FOR INSERT
  WITH CHECK (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can update employees"
  ON employees FOR UPDATE
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can delete employees"
  ON employees FOR DELETE
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Certifications: scoped to company
CREATE POLICY "Users can view company certifications"
  ON certifications FOR SELECT
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can insert certifications"
  ON certifications FOR INSERT
  WITH CHECK (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can update certifications"
  ON certifications FOR UPDATE
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can delete certifications"
  ON certifications FOR DELETE
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Reminder logs: scoped to company via certification
CREATE POLICY "Users can view company reminder logs"
  ON reminder_logs FOR SELECT
  USING (certification_id IN (
    SELECT id FROM certifications WHERE company_id IN (
      SELECT company_id FROM profiles WHERE id = auth.uid()
    )
  ));

-- Cert types: readable by everyone (reference data)
CREATE POLICY "Anyone can view cert types"
  ON cert_types FOR SELECT
  USING (true);

-- ============================================
-- SEED DATA: Common Certification Types
-- ============================================
INSERT INTO cert_types (industry, name, description, typical_validity_months) VALUES
  -- Trucking
  ('trucking', 'Commercial Driver''s License (CDL)', 'Federal CDL required for commercial vehicle operation', 48),
  ('trucking', 'DOT Medical Card', 'FMCSA medical examiner''s certificate', 24),
  ('trucking', 'HAZMAT Endorsement', 'Hazardous materials transportation endorsement', 48),
  ('trucking', 'TWIC Card', 'Transportation Worker Identification Credential', 60),
  ('trucking', 'Drug & Alcohol Test', 'DOT-mandated substance testing', 12),
  ('trucking', 'Defensive Driving Course', 'Annual defensive driving training', 12),
  ('trucking', 'ELD Training', 'Electronic Logging Device compliance training', 12),

  -- Construction
  ('construction', 'OSHA 10-Hour', 'OSHA 10-hour construction safety training', NULL),
  ('construction', 'OSHA 30-Hour', 'OSHA 30-hour construction safety training', NULL),
  ('construction', 'Fall Protection Training', 'Fall protection and prevention certification', 12),
  ('construction', 'Crane Operator Certification', 'NCCCO crane operator certification', 60),
  ('construction', 'Forklift Operator License', 'Powered industrial truck operator certification', 36),
  ('construction', 'Confined Space Entry', 'Permit-required confined space training', 12),
  ('construction', 'First Aid/CPR', 'Workplace first aid and CPR certification', 24),
  ('construction', 'Scaffold Safety', 'Scaffold erection and use training', 12),

  -- Healthcare
  ('healthcare', 'Registered Nurse License (RN)', 'State nursing license', 24),
  ('healthcare', 'Licensed Practical Nurse (LPN)', 'State LPN/LVN license', 24),
  ('healthcare', 'BLS/CPR Certification', 'Basic Life Support certification', 24),
  ('healthcare', 'ACLS Certification', 'Advanced Cardiovascular Life Support', 24),
  ('healthcare', 'HIPAA Training', 'Health Insurance Portability and Accountability Act training', 12),
  ('healthcare', 'DEA Registration', 'Drug Enforcement Administration registration', 36),
  ('healthcare', 'Medical License', 'State medical practice license', 24),
  ('healthcare', 'CNA Certification', 'Certified Nursing Assistant', 24),

  -- Food Service
  ('food_service', 'Food Handler''s Permit', 'State/county food handler certification', 24),
  ('food_service', 'Food Manager Certification', 'ServSafe or equivalent food manager cert', 60),
  ('food_service', 'Alcohol Server Certification', 'State alcohol serving/TIPS certification', 24),
  ('food_service', 'Food Allergen Training', 'Food allergen awareness certification', 24),

  -- Manufacturing
  ('manufacturing', 'Forklift Operator License', 'Powered industrial truck operator certification', 36),
  ('manufacturing', 'LOTO Training', 'Lockout/Tagout energy control training', 12),
  ('manufacturing', 'Confined Space Entry', 'Permit-required confined space training', 12),
  ('manufacturing', 'Hazard Communication', 'HazCom/GHS training certification', 12),
  ('manufacturing', 'Respiratory Protection', 'Respirator fit test and training', 12),

  -- General (all industries)
  ('all', 'First Aid/CPR', 'Workplace first aid and CPR certification', 24),
  ('all', 'Fire Safety Training', 'Fire prevention and extinguisher training', 12),
  ('all', 'Sexual Harassment Training', 'Workplace harassment prevention (required in many states)', 12),
  ('all', 'Workers'' Compensation Training', 'Workplace injury prevention training', 12);

-- ============================================
-- FUNCTION: Auto-create profile on signup
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  new_company_id UUID;
BEGIN
  INSERT INTO public.companies (name, industry)
  VALUES (
    COALESCE(NEW.raw_user_meta_data->>'company_name', 'My Company'),
    COALESCE(NEW.raw_user_meta_data->>'industry', 'other')
  )
  RETURNING id INTO new_company_id;

  INSERT INTO public.profiles (id, company_id, full_name, role, email)
  VALUES (
    NEW.id,
    new_company_id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'admin',
    NEW.email
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- STORAGE: Create bucket for cert documents
-- ============================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('cert-documents', 'cert-documents', false);

CREATE POLICY "Users can upload cert documents"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'cert-documents' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can view own cert documents"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'cert-documents' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can delete own cert documents"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'cert-documents' AND auth.uid() IS NOT NULL);
