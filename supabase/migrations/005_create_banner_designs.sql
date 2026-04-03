CREATE TABLE banner_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  height_percent INT NOT NULL DEFAULT 20,
  design_json JSONB NOT NULL,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_banner_designs_slug ON banner_designs(slug);
CREATE INDEX idx_banner_designs_active ON banner_designs(is_active);
CREATE INDEX idx_banner_designs_sort_order ON banner_designs(sort_order);