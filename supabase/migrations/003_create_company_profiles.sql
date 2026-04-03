CREATE TABLE company_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_name TEXT,
  logo_url TEXT,
  phone TEXT,
  city TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER update_company_profiles_updated_at BEFORE UPDATE
ON company_profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Create index on user_id for fast lookups
CREATE INDEX idx_company_profiles_user_id ON company_profiles(user_id);