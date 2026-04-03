-- Enable RLS on all user-data tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE person_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_views ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users read own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own data" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own data" ON users FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "person_profiles_all" ON person_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "company_profiles_all" ON company_profiles FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "downloads_all" ON downloads FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "favorites_all" ON favorites FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "shares_all" ON shares FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "views_insert" ON template_views FOR INSERT WITH CHECK (true);
CREATE POLICY "views_read_own" ON template_views FOR SELECT USING (auth.uid() = user_id);

-- Templates and banners are public read
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE banner_designs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "templates_public_read" ON templates FOR SELECT USING (true);
CREATE POLICY "banners_public_read" ON banner_designs FOR SELECT USING (true);