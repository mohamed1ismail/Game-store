'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './dashboard.module.css';

export default function WishlistPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  // Filter products in user wishlist
  const wishlistProducts = products.filter(p => user.wishlist.includes(p.id));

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
              <Link href="/dashboard/orders" className={styles.navLink}>
                📦 Orders & Keys
              </Link>
              <Link href="/dashboard/wishlist" className={`${styles.navLink} ${styles.activeLink}`}>
                ❤️ Wishlist
              </Link>
              <button className={`${styles.navLink} ${styles.logoutBtn}`} onClick={logout}>
                🚪 Logout
              </button>
            </nav>
          </aside>

          {/* Content */}
          <main className={styles.content}>
            <h2>My Saved Wishlist</h2>
            <p>Games and subscription plans you saved for later.</p>

            {wishlistProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Your wishlist is currently empty.</p>
                <Link href="/shop" className="btn btn-primary">Browse Shop</Link>
              </div>
            ) : (
              <div className={styles.grid}>
                {wishlistProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
