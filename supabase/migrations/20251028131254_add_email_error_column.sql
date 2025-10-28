/*
  # Add email error tracking

  1. Changes
    - Add `email_error` column to `contact_submissions` table to track email sending failures
    
  2. Purpose
    - Help debug email delivery issues
    - Store error messages from Resend API
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'email_error'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN email_error text;
  END IF;
END $$;
