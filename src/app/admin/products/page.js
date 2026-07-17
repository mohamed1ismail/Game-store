'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { products as initialProducts } from '@/data/products';
import { useToast } from '@/components/UI/ToastProvider';
import styles from '../admin.module.css';

export default function AdminProductsPage() {
  const { user, logout, isAdmin } = useAuth();
  const { addToast } = useToast();
  const router = useRouter();

  const [products, setProducts] = useState(initialProducts);

  if (!user || !isAdmin) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      setProducts(prev => prev.filter(p => p.id !== id));
      addToast(`${name} deleted!`, 'success');
    }
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.logo}>
              Admin Control
            </div>
            <nav className={styles.nav}>
              <Link href="/admin" className={styles.navLink}>
                Overview
              </Link>
              <Link href="/admin/products" className={`${styles.navLink} ${styles.activeLink}`}>
                Manage Products
              </Link>
              <Link href="/dashboard" className={styles.navLink}>
                User View
              </Link>
              <button className={`${styles.navLink} ${styles.logoutBtn}`} onClick={logout}>
                Logout
              </button>
            </nav>
          </aside>

          {/* Content */}
          <main className={styles.content}>
            <div className={styles.headerRow}>
              <h2>Product Catalog Management</h2>
              <button
                className="btn btn-primary"
                onClick={() => addToast('Add Product form is ready for API wiring!', 'info')}
              >
                + Add New Product
              </button>
            </div>

            <div className={styles.card}>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Platform</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id}>
                        <td><strong>{p.name}</strong></td>
                        <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                        <td><span className="platform-badge">{p.platform}</span></td>
                        <td>${p.price.toFixed(2)}</td>
                        <td>
                          <span style={{ color: p.stock > 0 ? '#10b981' : '#E31837', fontWeight: 600 }}>
                            {p.stock} units
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                              className="btn btn-outline btn-sm"
                              onClick={() => addToast('Edit Mode Triggered!', 'info')}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-primary btn-sm"
                              style={{ background: 'var(--color-primary)' }}
                              onClick={() => handleDelete(p.id, p.name)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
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
