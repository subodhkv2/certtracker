-- Rename Razorpay columns to LemonSqueezy
ALTER TABLE companies RENAME COLUMN razorpay_customer_id TO ls_customer_id;
ALTER TABLE companies RENAME COLUMN razorpay_subscription_id TO ls_subscription_id;
