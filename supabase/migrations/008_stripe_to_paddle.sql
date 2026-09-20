-- Support both the production history (where 007 was skipped) and fresh databases
-- that apply migrations sequentially.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'companies' AND column_name = 'ls_customer_id') THEN
    ALTER TABLE companies RENAME COLUMN ls_customer_id TO paddle_customer_id;
  ELSIF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'companies' AND column_name = 'stripe_customer_id') THEN
    ALTER TABLE companies RENAME COLUMN stripe_customer_id TO paddle_customer_id;
  END IF;

  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'companies' AND column_name = 'ls_subscription_id') THEN
    ALTER TABLE companies RENAME COLUMN ls_subscription_id TO paddle_subscription_id;
  ELSIF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'companies' AND column_name = 'stripe_subscription_id') THEN
    ALTER TABLE companies RENAME COLUMN stripe_subscription_id TO paddle_subscription_id;
  END IF;
END $$;
