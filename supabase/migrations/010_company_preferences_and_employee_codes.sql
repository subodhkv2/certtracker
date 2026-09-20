ALTER TABLE companies
  ADD COLUMN IF NOT EXISTS timezone text NOT NULL DEFAULT 'UTC',
  ADD COLUMN IF NOT EXISTS date_format text NOT NULL DEFAULT 'MM/dd/yyyy';

ALTER TABLE companies DROP CONSTRAINT IF EXISTS companies_date_format_check;
ALTER TABLE companies ADD CONSTRAINT companies_date_format_check
  CHECK (date_format IN ('MM/dd/yyyy', 'dd/MM/yyyy', 'yyyy-MM-dd'));

-- Employee codes identify people within a company and must not collide,
-- including when two imports run at the same time.
CREATE UNIQUE INDEX IF NOT EXISTS employees_company_code_unique
  ON employees (company_id, lower(employee_code))
  WHERE employee_code IS NOT NULL;
