'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { categories } from '@/data/categories';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} />
      <div className="container">
        {/* Main Grid */}
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <img src="/logo.png" alt="Game Store" className={styles.logoImg} />
            </div>
            <p className={styles.tagline}>{t.footer.tagline}</p>
            <div className={styles.socials}>
              {[
                { label: 'Discord', href: '#', icon: 'Discord' },
                { label: 'Twitter', href: '#', icon: 'Twitter' },
                { label: 'Instagram', href: '#', icon: 'Instagram' },
                { label: 'Facebook', href: '#', icon: 'Facebook' },
              ].map(s => (
                <a key={s.label} href={s.href} className={styles.socialLink} title={s.label}>
                  <span style={{ fontSize: '10px' }}>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t.footer.quickLinks}</h4>
            <ul className={styles.linkList}>
              <li><Link href="/" className={styles.link}>{t.nav.home}</Link></li>
              <li><Link href="/shop" className={styles.link}>{t.nav.shop}</Link></li>
              <li><Link href="/about" className={styles.link}>{t.footer.aboutUs}</Link></li>
              <li><Link href="/contact" className={styles.link}>{t.footer.contact}</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t.footer.categories}</h4>
            <ul className={styles.linkList}>
              {categories.map(cat => (
                <li key={cat.id}>
                  <Link href={`/shop/${cat.slug}`} className={styles.link}>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t.footer.support}</h4>
            <ul className={styles.linkList}>
              <li><Link href="/faq" className={styles.link}>{t.footer.faq}</Link></li>
              <li><Link href="/terms" className={styles.link}>{t.footer.terms}</Link></li>
              <li><Link href="/refund" className={styles.link}>{t.footer.refund}</Link></li>
              <li><Link href="/contact" className={styles.link}>{t.footer.privacy}</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t.footer.newsletter}</h4>
            <p className={styles.newsletterDesc}>{t.footer.newsletterDesc}</p>
            {subscribed ? (
              <div className={styles.subscribedMsg}>Thanks for subscribing!</div>
            ) : (
              <form className={styles.subscribeForm} onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className={styles.subscribeInput}
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className={`btn btn-primary btn-sm ${styles.subscribeBtn}`}>
                  {t.footer.subscribe}
                </button>
              </form>
            )}
            {/* Payment icons */}
            <div className={styles.paymentIcons}>
              <span className={styles.payIcon}>VISA</span>
              <span className={styles.payIcon}>MC</span>
              <span className={styles.payIcon}>PayPal</span>
              <span className={styles.payIcon}>Fawry</span>
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Game Store. {t.footer.allRights}
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/terms" className={styles.bottomLink}>{t.footer.terms}</Link>
            <Link href="/contact" className={styles.bottomLink}>{t.footer.privacy}</Link>
            <Link href="/refund" className={styles.bottomLink}>{t.footer.refund}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
