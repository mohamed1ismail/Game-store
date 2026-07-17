'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './dashboard.module.css';

// Mock Order History with delivered keys
const MOCK_ORDERS = [
  {
    id: 'ord-001',
    date: '2026-07-10',
    total: 59.99,
    items: [
      { name: 'Elden Ring (PC)', price: 59.99, key: 'STEAM-XYZ-12345-ABCD-9988' }
    ]
  },
  {
    id: 'ord-002',
    date: '2026-07-15',
    total: 29.98,
    items: [
      { name: 'Netflix Premium Account', price: 14.99, loginEmail: 'netflixuser10@gamestore.com', loginPass: 'pass123abc' },
      { name: 'Xbox Game Pass Ultimate', price: 14.99, key: 'XBOX-GAMEPASS-3344-5566-7788' }
    ]
  }
];

export default function OrdersPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.userInfo}>
              <div className={styles.avatar}>{user.firstName[0]}</div>
              <div>
                <h3>{user.firstName} {user.lastName}</h3>
                <span className={styles.roleTag}>{user.role}</span>
              </div>
            </div>
            <nav className={styles.nav}>
              <Link href="/dashboard" className={styles.navLink}>
                📊 Dashboard
              </Link>
              <Link href="/dashboard/orders" className={`${styles.navLink} ${styles.activeLink}`}>
                📦 Orders & Keys
              </Link>
              <Link href="/dashboard/wishlist" className={styles.navLink}>
                ❤️ Wishlist
              </Link>
              <button className={`${styles.navLink} ${styles.logoutBtn}`} onClick={logout}>
                🚪 Logout
              </button>
            </nav>
          </aside>

          {/* Content */}
          <main className={styles.content}>
            <h2>My Orders & Digital Keys</h2>
            <p>Instantly retrieve your game keys and subscription login details below.</p>

            <div className={styles.ordersList}>
              {MOCK_ORDERS.map(order => (
                <div key={order.id} className={styles.orderCard}>
                  <div className={styles.orderHeader}>
                    <div>
                      <span className={styles.orderId}>ID: {order.id}</span>
                      <span className={styles.orderDate}>{order.date}</span>
                    </div>
                    <span className={styles.orderTotal}>${order.total.toFixed(2)}</span>
                  </div>
                  <div className={styles.orderItems}>
                    {order.items.map((item, idx) => (
                      <div key={idx} className={styles.orderItem}>
                        <h4>{item.name}</h4>
                        {item.key && (
                          <div className={styles.keyContainer}>
                            <span className={styles.keyLabel}>Activation Key:</span>
                            <code className={styles.keyCode}>{item.key}</code>
                          </div>
                        )}
                        {item.loginEmail && (
                          <div className={styles.credentialsContainer}>
                            <span className={styles.keyLabel}>Account Login Info:</span>
                            <div>
                              <strong>Email:</strong> <code>{item.loginEmail}</code>
                            </div>
                            <div>
                              <strong>Password:</strong> <code>{item.loginPass}</code>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
