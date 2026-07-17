'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/UI/ToastProvider';
import { useLanguage } from '@/context/LanguageContext';
import styles from '../auth.module.css';

export default function RegisterPage() {
  const { register } = useAuth();
  const { addToast } = useToast();
  const { t } = useLanguage();
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      addToast("Passwords do not match", 'error');
      return;
    }
    setLoading(true);
    try {
      await register({ firstName, lastName, email, password });
      addToast('Account created successfully! Welcome!', 'success');
      router.push('/dashboard');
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
          <h1 className={styles.title}>{t.auth.register}</h1>
          <p className={styles.subtitle}>Join Game Store today and get instant delivery!</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.nameRow}>
            <div className="form-group">
              <label className="form-label">{t.auth.firstName}</label>
              <input
                type="text"
                className="form-input"
                placeholder="John"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t.auth.lastName}</label>
              <input
                type="text"
                className="form-input"
                placeholder="Doe"
                value={lastName}
                onChange={e => setLastName(e.target.value)}
                required
              />
            </div>
          </div>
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
            <input
              type="password"
              className="form-input"
              placeholder="Min 6 characters"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.auth.confirmPassword}</label>
            <input
              type="password"
              className="form-input"
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
            {loading ? 'Creating Account...' : t.auth.register}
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
          {t.auth.haveAccount}{' '}
          <Link href="/login" className={styles.switchLink}>Login now &rarr;</Link>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>;
}
function FacebookIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
}
