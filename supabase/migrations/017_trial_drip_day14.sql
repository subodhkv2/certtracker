-- Allow the day-14 post-expiry drip email in trial_drip_sends.
-- The original CHECK (migration 006) only allowed (1, 3, 7, 12); without
-- this change the day-14 insert would fail on the CHECK constraint.
-- Run this in Supabase BEFORE deploying the day-14 route change.

ALTER TABLE trial_drip_sends
  DROP CONSTRAINT IF EXISTS trial_drip_sends_drip_day_check;

ALTER TABLE trial_drip_sends
  ADD CONSTRAINT trial_drip_sends_drip_day_check
  CHECK (drip_day IN (1, 3, 7, 12, 14));
