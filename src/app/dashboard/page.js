'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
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
              <Link href="/dashboard" className={`${styles.navLink} ${styles.activeLink}`}>
                📊 Dashboard
              </Link>
              <Link href="/dashboard/orders" className={styles.navLink}>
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
            <div className={styles.card}>
              <h2>Welcome, {user.firstName}! 🎮</h2>
              <p>Manage your orders, subscriptions, game keys, and wishlist here.</p>
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📦</span>
                <div>
                  <h3>Total Orders</h3>
                  <p className={styles.statValue}>{user.orders.length}</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>❤️</span>
                <div>
                  <h3>Wishlist</h3>
                  <p className={styles.statValue}>{user.wishlist.length}</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>⚡</span>
                <div>
                  <h3>Account Status</h3>
                  <p className={styles.statValue}>Active</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.card}>
              <h3>Quick Actions</h3>
              <div className={styles.actionsGrid}>
                <Link href="/shop" className="btn btn-primary">Go Shopping 🎮</Link>
                <Link href="/dashboard/orders" className="btn btn-outline">View My Keys ⚡</Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
