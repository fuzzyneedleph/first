// Supabase connection, shared by index.html (waiver) and admin.html.
// Find these in Supabase → Project Settings → API.
// The anon/publishable key is safe to expose: Row Level Security (supabase/schema.sql)
// only lets the public insert waivers, never read them.
window.FUZZY_CONFIG = {
  SUPABASE_URL: 'https://xeeybnpigwlojsuvabjw.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_2gZPj4idKGOzFcDpkAD1mw_0yaSuRYz', // publishable key, NOT the secret/service_role key
};
