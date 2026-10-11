-- Trial onboarding email drip tracking
-- Prevents duplicate sends of day 1/3/7/12 trial emails

CREATE TABLE trial_drip_sends (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  drip_day INTEGER NOT NULL CHECK (drip_day IN (1, 3, 7, 12)),
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (company_id, drip_day)
);

CREATE INDEX idx_trial_drip_sends_company ON trial_drip_sends(company_id);
