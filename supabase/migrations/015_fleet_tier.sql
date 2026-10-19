-- Migration 015: Fleet tier ($299/mo)
-- Adds 'fleet' as a valid plan_tier for large fleet operations.

ALTER TABLE companies DROP CONSTRAINT IF EXISTS companies_plan_tier_check;

ALTER TABLE companies ADD CONSTRAINT companies_plan_tier_check
  CHECK (plan_tier IN ('trial', 'starter', 'pro', 'business', 'enterprise', 'fleet'));
