'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './admin.module.css';

export default function AdminPage() {
  const { user, logout, isAdmin } = useAuth();
  const router = useRouter();

  if (!user || !isAdmin) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.layout}>
          {/* Admin Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.logo}>
              <span>👑</span> Admin Control
            </div>
            <nav className={styles.nav}>
              <Link href="/admin" className={`${styles.navLink} ${styles.activeLink}`}>
                📊 Overview
              </Link>
              <Link href="/admin/products" className={styles.navLink}>
                🎮 Manage Products
              </Link>
              <Link href="/dashboard" className={styles.navLink}>
                👤 User View
              </Link>
              <button className={`${styles.navLink} ${styles.logoutBtn}`} onClick={logout}>
                🚪 Logout
              </button>
            </nav>
          </aside>

          {/* Admin Content */}
          <main className={styles.content}>
            <h2>Admin Analytics Dashboard</h2>
            <p>Welcome to the management dashboard. View system status and performance below.</p>

            {/* Admin Stats */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>Total Revenue</h3>
                <p className={styles.statValue}>$12,450.00</p>
                <span className={styles.statTrend}>📈 +15% this week</span>
              </div>
              <div className={styles.statCard}>
                <h3>Total Orders</h3>
                <p className={styles.statValue}>324</p>
                <span className={styles.statTrend}>📈 +8% this week</span>
              </div>
              <div className={styles.statCard}>
                <h3>Active Subscriptions</h3>
                <p className={styles.statValue}>89</p>
                <span className={styles.statTrend}>📈 +12% this week</span>
              </div>
            </div>

            {/* Sales Summary */}
            <div className={styles.card}>
              <h3>Recent Transaction Reports</h3>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>ord-302</td>
                      <td>user@gamestore.com</td>
                      <td>Xbox Game Pass 3M</td>
                      <td>$39.99</td>
                      <td><span className={styles.statusCompleted}>Delivered</span></td>
                    </tr>
                    <tr>
                      <td>ord-301</td>
                      <td>client@example.com</td>
                      <td>Elden Ring (PC)</td>
                      <td>$59.99</td>
                      <td><span className={styles.statusCompleted}>Delivered</span></td>
                    </tr>
                    <tr>
                      <td>ord-300</td>
                      <td>test@gamestore.com</td>
                      <td>Netflix Premium</td>
                      <td>$14.99</td>
                      <td><span className={styles.statusCompleted}>Delivered</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
