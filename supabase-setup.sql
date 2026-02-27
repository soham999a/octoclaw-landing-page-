-- Create waitlist table
CREATE TABLE waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_waitlist_email ON waitlist(email);
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anonymous users to insert
CREATE POLICY "Allow anonymous insert" ON waitlist
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Only authenticated users can read
CREATE POLICY "Only authenticated users can read" ON waitlist
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Deny all updates and deletes for anonymous users
CREATE POLICY "Deny anonymous updates" ON waitlist
  FOR UPDATE
  TO anon
  USING (false);

CREATE POLICY "Deny anonymous deletes" ON waitlist
  FOR DELETE
  TO anon
  USING (false);
