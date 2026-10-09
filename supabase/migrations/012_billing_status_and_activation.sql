-- Keep the local subscription state explicit so revenue reporting can distinguish
-- billable accounts from canceled, paused, and delinquent subscriptions.
ALTER TABLE companies
  ADD COLUMN IF NOT EXISTS billing_status text NOT NULL DEFAULT 'unknown'
    CHECK (billing_status IN ('unknown', 'trialing', 'active', 'past_due', 'paused', 'canceled')),
  ADD COLUMN IF NOT EXISTS billing_status_updated_at timestamptz;

-- Existing companies predate this field. They stay visible as "needs reconciliation"
-- until the next Paddle lifecycle webhook supplies an authoritative state.
UPDATE companies
SET billing_status = CASE
  WHEN plan_tier = 'trial' THEN 'unknown'
  ELSE 'unknown'
END
WHERE billing_status IS NULL;

CREATE INDEX IF NOT EXISTS idx_companies_billing_status ON companies (billing_status);
