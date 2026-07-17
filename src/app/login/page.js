'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/UI/ToastProvider';
import { useLanguage } from '@/context/LanguageContext';
import styles from '../auth.module.css';

export default function LoginPage() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const { t } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      addToast(`Welcome back, ${user.firstName}!`, 'success');
      router.push(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.bg}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
      </div>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <Link href="/" className={styles.logo}>
            <img src="/logo.png" alt="Game Store" className={styles.logoImg} />
          </Link>
          <h1 className={styles.title}>{t.auth.login}</h1>
          <p className={styles.subtitle}>Welcome back! Enter your credentials to continue.</p>
        </div>

        {/* Demo Credentials */}
        <div className={styles.demoCreds}>
          <p className={styles.demoTitle}>Demo Accounts</p>
          <div className={styles.demoGrid}>
            <button className={styles.demoBtn} onClick={() => { setEmail('admin@gamestore.com'); setPassword('admin123'); }}>
              <div className={styles.demoBadge} style={{ background: '#E31837' }}>A</div>
              <div><div>Admin</div><div className={styles.demoEmail}>admin@gamestore.com</div></div>
            </button>
            <button className={styles.demoBtn} onClick={() => { setEmail('user@gamestore.com'); setPassword('user123'); }}>
              <div className={styles.demoBadge} style={{ background: '#7C3AED' }}>U</div>
              <div><div>User</div><div className={styles.demoEmail}>user@gamestore.com</div></div>
            </button>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t.auth.email}</label>
            <input
              type="email"
              className="form-input"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.auth.password}</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPass ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(s => !s)}>
                {showPass ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          <div className={styles.formOptions}>
            <label className={styles.rememberMe}>
              <input type="checkbox" /> {t.auth.rememberMe}
            </label>
            <Link href="/forgot-password" className={styles.forgotLink}>{t.auth.forgotPassword}</Link>
          </div>

          <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
            {loading ? 'Signing in...' : t.auth.login}
          </button>
        </form>

        <div className={styles.divider}>
          <span>{t.auth.orContinueWith}</span>
        </div>

        <div className={styles.socialBtns}>
          <button className={styles.socialBtn}>
            <GoogleIcon /> {t.auth.googleLogin}
          </button>
          <button className={styles.socialBtn}>
            <FacebookIcon /> {t.auth.facebookLogin}
          </button>
        </div>

        <p className={styles.switchAuth}>
          {t.auth.noAccount}{' '}
          <Link href="/register" className={styles.switchLink}>Register now &rarr;</Link>
        </p>
      </div>
    </div>
  );
}

function EyeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
}
function EyeOffIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
}
function GoogleIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>;
}
function FacebookIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
}
