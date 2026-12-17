import { supabase, supabaseConfigured } from './supabase.js';
import { createIcons, icons } from 'lucide';

const iconSet = icons;
let currentUser = null;

function addIconMarkup() {
  createIcons({ icons: iconSet, attrs: { 'stroke-width': 1.8 } });
}

function mountAuth() {
  const trigger = document.getElementById('accountButton');
  if (!trigger) return;
  trigger.addEventListener('click', () => {
    if (currentUser) showAccountMenu(trigger);
    else location.href='/signin.html';
  });
  const modal = document.createElement('div');
  modal.className = 'auth-backdrop';
  modal.id = 'authBackdrop';
  modal.innerHTML = `
    <section class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="authTitle">
      <button class="auth-close" id="authClose" aria-label="Close"><i data-lucide="x"></i></button>
      <div class="auth-brand"><span class="brand-mark"></span><span>Nexora</span></div>
      <h2 id="authTitle">Sign in</h2>
      <p class="auth-intro">Sign in to keep your Nexora workspace connected.</p>
      <div class="auth-tabs"><button class="selected" data-auth-mode="signin">Sign in</button><button data-auth-mode="signup">Create account</button></div>
      <form id="authForm">
        <label class="auth-label">Email address<input id="authEmail" type="email" autocomplete="email" required placeholder="you@example.com"></label>
        <label class="auth-label">Password<input id="authPassword" type="password" autocomplete="current-password" minlength="6" required placeholder="At least 6 characters"></label>
        <button class="auth-submit" id="authSubmit" type="submit">Sign in</button>
      </form>
      <button class="auth-reset" id="authReset">Forgot password?</button>
      <p class="auth-message" id="authMessage" role="status"></p>
      <p class="auth-config" id="authConfig" hidden>Supabase is not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your Vercel environment variables, then redeploy.</p>
      <p class="auth-terms">By continuing, you agree to use Nexora responsibly.</p>
    </section>`;
  document.body.append(modal);
  modal.addEventListener('click', e => { if (e.target === modal) closeAuth(); });
  document.getElementById('authClose').addEventListener('click', closeAuth);
  document.querySelectorAll('[data-auth-mode]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.authMode)));
  document.getElementById('authForm').addEventListener('submit', submitAuth);
  document.getElementById('authReset').addEventListener('click', resetPassword);
  if (!supabaseConfigured) document.getElementById('authConfig').hidden = false;
  addIconMarkup();
}

function showAccountMenu(trigger) {
  const old = document.getElementById('accountMenu');
  if (old) { old.remove(); return; }
  const menu = document.createElement('div');
  menu.className = 'account-menu'; menu.id = 'accountMenu';
  menu.innerHTML = `<strong>${escapeHtml(currentUser.email || 'Nexora account')}</strong><small>Signed in</small><a class="account-settings" href="/settings.html"><i data-lucide="settings"></i> Profile & settings</a><button id="signOutButton"><i data-lucide="log-out"></i> Sign out</button>`;
  trigger.parentElement.append(menu);
  menu.querySelector('#signOutButton').addEventListener('click', async () => {
    const { error } = await supabase.auth.signOut();
    if (error) notify(error.message);
    menu.remove();
  });
  addIconMarkup();
}

function openAuth() {
  document.getElementById('authBackdrop')?.classList.add('open');
  document.getElementById('authEmail')?.focus();
}
function closeAuth() { document.getElementById('authBackdrop')?.classList.remove('open'); }
function setMode(mode) {
  const signup = mode === 'signup';
  document.getElementById('authTitle').textContent = signup ? 'Create your account' : 'Sign in';
  document.getElementById('authSubmit').textContent = signup ? 'Create account' : 'Sign in';
  document.getElementById('authPassword').autocomplete = signup ? 'new-password' : 'current-password';
  document.getElementById('authReset').hidden = signup;
  document.querySelectorAll('[data-auth-mode]').forEach(b => b.classList.toggle('selected', b.dataset.authMode === mode));
  document.getElementById('authMessage').textContent = '';
}
async function submitAuth(event) {
  event.preventDefault();
  const email = document.getElementById('authEmail').value.trim();
  const password = document.getElementById('authPassword').value;
  const signup = document.querySelector('[data-auth-mode].selected')?.dataset.authMode === 'signup';
  const submit = document.getElementById('authSubmit');
  const message = document.getElementById('authMessage');
  if (!supabaseConfigured) { message.textContent = 'Connect Supabase first using the setup instructions below.'; return; }
  submit.disabled = true; submit.textContent = signup ? 'Creating account…' : 'Signing in…'; message.textContent = '';
  try {
    const result = signup
      ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) throw result.error;
    if (signup && !result.data.session) message.textContent = 'Account created. Check your email to confirm your address, then sign in.';
    else { message.textContent = 'You are signed in.'; setTimeout(closeAuth, 700); }
  } catch (error) { message.textContent = error.message || 'Something went wrong. Please try again.'; }
  finally { submit.disabled = false; submit.textContent = signup ? 'Create account' : 'Sign in'; }
}
async function resetPassword() {
  const email = document.getElementById('authEmail').value.trim();
  const message = document.getElementById('authMessage');
  if (!email) { message.textContent = 'Enter your email address first.'; return; }
  if (!supabaseConfigured) { message.textContent = 'Connect Supabase before resetting passwords.'; return; }
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  message.textContent = error ? error.message : 'If that account exists, a password reset email has been sent.';
}
function notify(message) {
  const toast = document.getElementById('toast');
  if (toast) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

mountAuth();
if (supabaseConfigured) {
  supabase.auth.getSession().then(({ data }) => updateUser(data.session?.user || null));
  supabase.auth.onAuthStateChange((_event, session) => updateUser(session?.user || null));
}
function updateUser(user) {
  currentUser = user;
  const trigger = document.getElementById('accountButton');
  if (!trigger) return;
  trigger.textContent = user ? (user.email?.[0] || 'U').toUpperCase() : '';
  trigger.innerHTML = user ? escapeHtml((user.email?.[0] || 'U').toUpperCase()) : '<i data-lucide="user-round"></i>';
  trigger.title = user ? user.email : 'Sign in to Nexora';
  trigger.setAttribute('aria-label', trigger.title);
  trigger.classList.toggle('signed-in', Boolean(user));
  addIconMarkup();
}
