-- Rename Stripe columns to Razorpay
ALTER TABLE companies RENAME COLUMN stripe_customer_id TO razorpay_customer_id;
ALTER TABLE companies RENAME COLUMN stripe_subscription_id TO razorpay_subscription_id;
