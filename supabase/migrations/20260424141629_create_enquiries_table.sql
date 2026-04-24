/*
  # Create Enquiries Table

  1. New Tables
    - `enquiries`
      - `id` (uuid, primary key)
      - `name` (text, required) - full name of enquirer
      - `phone` (text, required) - contact phone number
      - `email` (text, optional) - email address
      - `service_type` (text) - 'placement' or 'training'
      - `message` (text) - enquiry message
      - `created_at` (timestamptz) - submission timestamp

  2. Security
    - Enable RLS on `enquiries` table
    - Allow anyone to INSERT (public enquiry form)
    - Only authenticated users (admins) can SELECT
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text DEFAULT '',
  service_type text DEFAULT 'general',
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit enquiry"
  ON enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view enquiries"
  ON enquiries
  FOR SELECT
  TO authenticated
  USING (true);
