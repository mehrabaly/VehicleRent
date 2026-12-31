import { projectUrl, publishableKey } from './services/project';
import { createClient } from '@supabase/supabase-js';
export const demo = false;
let db;
const redirect = location.origin + location.pathname;
export async function init() {
  const url = import.meta.env.VITE_SUPABASE_URL || projectUrl,
    key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || publishableKey;
  if (!url || !key || !key.startsWith('sb_publishable_'))
    throw Error('Configure the project URL and publishable key, then rebuild.');
  const recovery = /type=(invite|recovery)/.test(location.hash);
  db = createClient(url, key);
  const { error } = await db.auth.getSession();
  if (error) throw error;
  db.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') location.replace(redirect + '#home');
  });
  return recovery;
}
export async function rpc(op, p) {
  const { data, error } = await db.rpc('rental', { op, p });
  if (error)
    throw Error(
      error.code === 'P0001'
        ? error.message
        : 'Unable to reach the rental service. Check your connection and session, then refresh before retrying.',
    );
  return data;
}
export async function account(op, { email, password }) {
  const auth = db.auth;
  let result;
  switch (op) {
    case 'invite': {
      const { data, error } = await db.functions.invoke('invite-staff', {
        body: { email },
      });
      if (error)
        throw Error(
          'Invite failed. Check existing accounts and email service.',
        );
      return data.message;
    }
    case 'login':
      result = await auth.signInWithPassword({ email, password });
      break;
    case 'register':
      result = await auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirect },
      });
      break;
    case 'logout':
      result = await auth.signOut({ scope: 'local' });
      break;
    case 'forgot':
      result = await auth.resetPasswordForEmail(email, {
        redirectTo: redirect,
      });
      break;
    case 'reset':
      result = await auth.updateUser({ password });
      break;
    default:
      throw Error('Unsupported action');
  }
  if (result.error) throw Error(result.error.message);
  if (op === 'forgot' || (op === 'register' && !result.data.session))
    return 'Check your email for a link, then sign in.';
}
