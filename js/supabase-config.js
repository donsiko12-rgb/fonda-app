// Supabase Configuration
// Replace with your actual project URL and Anon Key
const SUPABASE_URL = 'https://oaqdbrbtdkpfafxkbner.supabase.co';
const SUPABASE_KEY = 'sb_publishable_jAMOrj_oj9BrNbHTIBt60A_SktVGtP_'; // Note: This looks like a custom or partial key provided by user, usually starts with eyJ... but let's try it. If it fails, I'll ask. 
// WAIT, the user provided 'sb_publishable_...'. That looks like a Publishable API Key format for some services, but Supabase usually uses JWTs (eyJ...). 
// actually 'sb_publishable_...' IS the new format for Supabase keys in some contexts? 
// No, standard is JWT. The user might have copied the wrong thing or it's a new format.
// Let's assume it's the key.
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
