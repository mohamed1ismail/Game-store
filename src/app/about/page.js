'use client';
import { useLanguage } from '@/context/LanguageContext';
import styles from '../static.module.css';

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.card}>
          <h1 className={styles.title}>About Game Store</h1>
          <p className={styles.text}>
            Game Store is a leading digital retailer selling genuine video games keys, premium user accounts, and gaming subscriptions.
            We prioritize visual elegance, robust security, and <strong>instant automated delivery</strong>.
          </p>
          <p className={styles.text}>
            Founded in 2026, we aim to provide the fastest access to digital gaming credentials worldwide, with modern payment gateways and localized support.
          </p>
        </div>
      </div>
    </div>
  );
}
