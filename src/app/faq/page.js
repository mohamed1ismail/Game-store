'use client';
import { useState } from 'react';
import styles from '../static.module.css';

const FAQ_ITEMS = [
  { q: "How long does digital delivery take?", a: "Delivery is instant! As soon as payment is confirmed, your game keys or account details will display in your user dashboard and be emailed to you." },
  { q: "What payment methods are supported?", a: "We accept Visa, Mastercard, PayPal, Vodafone Cash, and Fawry." },
  { q: "What is the refund policy?", a: "We offer a 7-day money-back guarantee if a key or account does not work or if you encounter issues we cannot resolve." }
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div className={styles.page}>
      <div className="container" style={{ maxWidth: '700px' }}>
        <div className={styles.card}>
          <h1 className={styles.title}>Frequently Asked Questions</h1>
          <div className={styles.faqList}>
            {FAQ_ITEMS.map((item, idx) => (
              <div key={idx} className={styles.faqItem}>
                <button
                  className={styles.faqQuestion}
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span>{openIdx === idx ? '▲' : '▼'}</span>
                </button>
                {openIdx === idx && (
                  <p className={styles.faqAnswer}>{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
