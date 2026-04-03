CREATE TABLE person_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  designation TEXT,
  photo_url TEXT,
  phone TEXT,
  city TEXT,
  social_handle TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER update_person_profiles_updated_at BEFORE UPDATE
ON person_profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Create index on user_id for fast lookups
CREATE INDEX idx_person_profiles_user_id ON person_profiles(user_id);