'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/UI/ToastProvider';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function CheckoutPage() {
  const { items, total, subtotal, totalDiscount, clearCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();
  const { t } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [formData, setFormData] = useState({
    email: user?.email || '',
    fullName: user ? `${user.firstName} ${user.lastName}` : '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    phone: '', // For Vodafone Cash / Fawry
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (items.length === 0) {
        addToast('Your cart is empty', 'error');
        return;
      }
      setStep(2);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate digital delivery payment success
    setTimeout(() => {
      setIsSubmitting(false);
      addToast('Payment Successful! ⚡ Details sent to dashboard.', 'success');
      clearCart();
      router.push('/dashboard/orders?success=true');
    }, 1500);
  };

  if (items.length === 0 && step !== 3) {
    return (
      <div className={styles.emptyContainer}>
        <h1>🛒 Your cart is empty</h1>
        <p>You cannot checkout with an empty cart.</p>
        <Link href="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Steps Header */}
        <div className={styles.stepsHeader}>
          <div className={`${styles.step} ${step >= 1 ? styles.activeStep : ''}`}>
            <span className={styles.stepNum}>1</span>
            <span className={styles.stepName}>{t.checkout.cartReview}</span>
          </div>
          <div className={styles.stepLine} />
          <div className={`${styles.step} ${step >= 2 ? styles.activeStep : ''}`}>
            <span className={styles.stepNum}>2</span>
            <span className={styles.stepName}>{t.checkout.payment}</span>
          </div>
        </div>

        <div className={styles.layout}>
          {/* Left Block: Steps Info */}
          <div className={styles.mainBlock}>
            {step === 1 && (
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>{t.checkout.cartReview}</h2>
                <div className={styles.itemsList}>
                  {items.map(item => (
                    <div key={item.id} className={styles.item}>
                      <div className={styles.itemEmoji}>🎮</div>
                      <div className={styles.itemInfo}>
                        <h4 className={styles.itemName}>{item.name}</h4>
                        <p className={styles.itemMeta}>{item.platform} • Qty: {item.quantity}</p>
                      </div>
                      <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <button className={`btn btn-primary ${styles.nextBtn}`} onClick={handleNextStep}>
                  Continue to Payment →
                </button>
              </div>
            )}

            {step === 2 && (
              <form className={styles.card} onSubmit={handlePlaceOrder}>
                <h2 className={styles.cardTitle}>{t.checkout.payment}</h2>
                
                {/* Method selector */}
                <div className={styles.methodsGrid}>
                  {[
                    { id: 'stripe', label: 'Credit Card', icon: '💳' },
                    { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                    { id: 'vodafone', label: 'Vodafone Cash', icon: '📱' },
                    { id: 'fawry', label: 'Fawry', icon: '🏪' },
                  ].map(m => (
                    <button
                      key={m.id}
                      type="button"
                      className={`${styles.methodBtn} ${paymentMethod === m.id ? styles.activeMethod : ''}`}
                      onClick={() => setPaymentMethod(m.id)}
                    >
                      <span className={styles.methodIcon}>{m.icon}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>

                <div className={styles.formFields}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-input"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email for Delivery</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {paymentMethod === 'stripe' && (
                    <div className={styles.cardFields}>
                      <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          className="form-input"
                          placeholder="4242 •••• •••• 4242"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Expiry Date</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          className="form-input"
                          placeholder="MM/YY"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVC</label>
                        <input
                          type="text"
                          name="cardCvc"
                          className="form-input"
                          placeholder="123"
                          value={formData.cardCvc}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {(paymentMethod === 'vodafone' || paymentMethod === 'fawry') && (
                    <div className="form-group">
                      <label className="form-label">Mobile Number</label>
                      <input
                        type="text"
                        name="phone"
                        className="form-input"
                        placeholder="01xxxxxxxxx"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className={styles.paypalAlert}>
                      ✨ You will be redirected to PayPal to complete your purchase securely.
                    </div>
                  )}
                </div>

                <div className={styles.actionsRow}>
                  <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                    ← Back
                  </button>
                  <button type="submit" className={`btn btn-primary`} disabled={isSubmitting}>
                    {isSubmitting ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Block: Summary */}
          <aside className={styles.summaryBlock}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Order Summary</h3>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className={`${styles.summaryRow} ${styles.discount}`}>
                  <span>Discount</span>
                  <span>-${totalDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className={styles.divider} />
              <div className={`${styles.summaryRow} ${styles.total}`}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className={styles.deliveryNotice}>
                ⚡ <strong>Instant Email Delivery:</strong> Digital keys/accounts details are sent immediately after payment confirmation.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
