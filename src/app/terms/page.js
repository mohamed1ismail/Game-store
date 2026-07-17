'use client';
import styles from '../static.module.css';

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.card}>
          <h1 className={styles.title}>Terms & Conditions</h1>
          <p className={styles.text}>
            By accessing and purchasing from Game Store, you agree to comply with our license policies. All digital keys, accounts, and streaming plans sold are for personal, non-commercial use only.
          </p>
          <p className={styles.text}>
            Redistribution or resale of accounts or license keys purchased from this platform is strictly prohibited.
          </p>
        </div>
      </div>
    </div>
  );
}
