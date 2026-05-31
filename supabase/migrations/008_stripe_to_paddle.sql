-- Rename LemonSqueezy columns to Paddle (007 was never applied, columns are still ls_*)
ALTER TABLE companies RENAME COLUMN ls_customer_id TO paddle_customer_id;
ALTER TABLE companies RENAME COLUMN ls_subscription_id TO paddle_subscription_id;
