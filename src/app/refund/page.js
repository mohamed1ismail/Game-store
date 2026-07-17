'use client';
import styles from '../static.module.css';

export default function RefundPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.card}>
          <h1 className={styles.title}>Refund Policy</h1>
          <p className={styles.text}>
            We stand behind our products! If your game key, account login, or subscription code fails to activate, please contact our support team.
          </p>
          <p className={styles.text}>
            If we cannot resolve the activation issue within 48 hours, we will issue a full refund to your original payment method. Refunds are processed within 5-7 business days.
          </p>
        </div>
      </div>
    </div>
  );
}
