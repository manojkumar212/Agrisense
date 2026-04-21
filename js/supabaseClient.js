// =====================
// SUPABASE CLIENT
// =====================

// Note: The user provided a token starting with "sb_secret_". 
// Supabase JS client requires the "anon" public key (starts with "eyJhbGciOiJIUzI1Ni...").
// If this fails, the user must update this key.
const SUPABASE_URL = 'https://rgxrqyesmfndovqdwwxb.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_3MaYXmM5WwW_a2c4ElkVvw_uYEfWcnK';

let supabase = null;
if (window.supabase) {
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
  console.error("Supabase script not loaded.");
}

async function signUpUser(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { data, error };
}

async function signInUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
}

async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

async function getCurrentSession() {
  const { data, error } = await supabase.auth.getSession();
  return { session: data.session, error };
}

// Ensure Supabase functions are globally accessible
window.signUpUser = signUpUser;
window.signInUser = signInUser;
window.signOutUser = signOutUser;
window.getCurrentSession = getCurrentSession;
window.supabase = supabase;
