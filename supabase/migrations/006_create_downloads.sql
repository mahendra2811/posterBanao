CREATE TABLE downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_id UUID NOT NULL REFERENCES templates(id),
  banner_id UUID REFERENCES banner_designs(id),
  profile_mode TEXT NOT NULL CHECK (profile_mode IN ('person', 'company')),
  had_watermark BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_downloads_user ON downloads(user_id);
CREATE INDEX idx_downloads_template ON downloads(template_id);
CREATE INDEX idx_downloads_created ON downloads(created_at DESC);

-- Index for daily download counting
CREATE INDEX idx_downloads_user_date ON downloads(user_id, created_at);