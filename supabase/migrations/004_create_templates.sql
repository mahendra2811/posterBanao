CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  religion TEXT NOT NULL DEFAULT 'universal',
  event TEXT,
  event_date DATE,
  event_recurrence TEXT DEFAULT 'yearly',
  title_hi TEXT,
  title_en TEXT,
  thumbnail_url TEXT NOT NULL,
  template_json_path TEXT NOT NULL,
  orientation TEXT DEFAULT 'vertical' CHECK (orientation IN ('vertical', 'horizontal', 'square')),
  languages TEXT[] DEFAULT '{hi,en}',
  is_premium BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  download_count INT DEFAULT 0,
  view_count INT DEFAULT 0,
  sort_order INT DEFAULT 0,
  tags TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_templates_category ON templates(category);
CREATE INDEX idx_templates_religion ON templates(religion);
CREATE INDEX idx_templates_event ON templates(event);
CREATE INDEX idx_templates_event_date ON templates(event_date);
CREATE INDEX idx_templates_tags ON templates USING GIN(tags);
CREATE INDEX idx_templates_active ON templates(is_active);
CREATE INDEX idx_templates_slug ON templates(slug);
CREATE INDEX idx_templates_sort_order ON templates(sort_order);

-- Create index for upcoming events query
CREATE INDEX idx_templates_upcoming_events ON templates(event_date, religion, is_active)
WHERE event_date >= CURRENT_DATE AND is_active = true;