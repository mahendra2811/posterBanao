# /seed — Seed Template Data

Run the seed script to populate Supabase with template metadata from JSON files.

```bash
npx tsx scripts/seed-templates.ts
```

This reads all template JSONs from /public/templates/data/ and inserts metadata into the Supabase `templates` table. Also seeds `banner_designs` table.
