CREATE TABLE shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_id UUID NOT NULL REFERENCES templates(id),
  platform TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE template_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  template_id UUID NOT NULL REFERENCES templates(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for analytics queries
CREATE INDEX idx_shares_user ON shares(user_id);
CREATE INDEX idx_shares_template ON shares(template_id);
CREATE INDEX idx_shares_platform ON shares(platform);
CREATE INDEX idx_shares_created ON shares(created_at);

CREATE INDEX idx_views_template ON template_views(template_id);
CREATE INDEX idx_views_created ON template_views(created_at);
CREATE INDEX idx_views_user ON template_views(user_id);