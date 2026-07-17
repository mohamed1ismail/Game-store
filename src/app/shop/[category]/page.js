'use client';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { getProductsByCategory } from '@/data/products';
import { categories } from '@/data/categories';
import ProductCard from '@/components/ProductCard/ProductCard';
import Link from 'next/link';
import styles from '../page.module.css';

export default function CategoryPage() {
  const params = useParams();
  const { t } = useLanguage();
  const slug = params.category;
  const category = categories.find(c => c.slug === slug);
  const products = getProductsByCategory(slug);

  if (!category) {
    return (
      <div className={styles.page} style={{ paddingTop: 'calc(var(--navbar-height) + 4rem)', textAlign: 'center' }}>
        <h1>Category not found</h1>
        <Link href="/shop" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.headerBg} />
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '3rem' }}>{category.icon}</span>
            <div>
              <h1 className={styles.pageTitle}>{category.name}</h1>
              <p className={styles.pageSubtitle}>{category.description} — {products.length} products</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className={styles.grid} style={{ width: '100%' }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
