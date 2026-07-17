'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, total, subtotal, totalDiscount, isOpen, setIsOpen, totalItems } = useCart();
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={() => setIsOpen(false)} />
      <div className={styles.drawer}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.title}>
            <CartIcon />
            <span>{t.cart.title}</span>
            {totalItems > 0 && <span className={styles.count}>{totalItems}</span>}
          </div>
          <button className={styles.close} onClick={() => setIsOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {/* Items */}
        <div className={styles.items}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyIconWrapper}>
                <CartIcon />
              </div>
              <h3>{t.cart.empty}</h3>
              <p>Discover our amazing products and add them to your cart</p>
              <Link href="/shop" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                {t.cart.continueShopping}
              </Link>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImage} style={{ background: getCategoryBg(item.category) }}>
                  <span className={styles.itemInitial}>{item.category[0].toUpperCase()}</span>
                </div>
                <div className={styles.itemInfo}>
                  <h4 className={styles.itemName}>{item.name}</h4>
                  <div className={styles.itemMeta}>{item.platform} &bull; {item.deliveryMethod}</div>
                  <div className={styles.itemPriceRow}>
                    <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
                    <div className={styles.qtyControls}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >-</button>
                      <span className={styles.qty}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >+</button>
                    </div>
                  </div>
                </div>
                <button className={styles.removeBtn} onClick={() => removeItem(item.id)} title="Remove">
                  <CloseIcon />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span>{t.cart.subtotal}</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {totalDiscount > 0 && (
              <div className={`${styles.summaryRow} ${styles.discount}`}>
                <span>{t.cart.discount}</span>
                <span>-${totalDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className={styles.divider} />
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>{t.cart.total}</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              className={`btn btn-primary ${styles.checkoutBtn}`}
              onClick={() => setIsOpen(false)}
            >
              {t.cart.checkout} &rarr;
            </Link>
            <button
              className={`btn btn-ghost ${styles.continueBtn}`}
              onClick={() => setIsOpen(false)}
            >
              {t.cart.continueShopping}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}

function getCategoryBg(cat) {
  return {
    games: 'linear-gradient(135deg, #2d1018, #1a0a0f)',
    accounts: 'linear-gradient(135deg, #1a1028, #0f0a1a)',
    subscriptions: 'linear-gradient(135deg, #0f1e2d, #0a121a)',
  }[cat] || 'var(--bg-elevated)';
}
