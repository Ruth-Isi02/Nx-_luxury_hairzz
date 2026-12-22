/* Paste the two values from Supabase: Project Settings > API.
   Both are safe to publish (the database rules protect the data). Never put a secret or service_role key here. */
window.NX = {
  supabaseUrl: "https://dstepfzlhfjrhfcoyzxx.supabase.co",   // e.g. "https://abcdxyz.supabase.co"
  supabaseKey: "sb_publishable_24E_XNWah5ucr2hITUcITw_cfIGxzzi"    // the "anon" / "publishable" key
  turnstileSiteKey: ""  // optional: Cloudflare Turnstile SITE key (the public one), see SETUP.md
};
};
