'use client';
import { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { products } from '@/data/products';
import { categories, platforms, priceRanges, sortOptions } from '@/data/categories';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './page.module.css';

export default function ShopPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== 'all') list = list.filter(p => p.category === selectedCategory);
    if (selectedPlatform !== 'all') list = list.filter(p => p.platform === selectedPlatform);
    if (selectedPrice) list = list.filter(p => p.price >= selectedPrice.min && p.price <= selectedPrice.max);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.tags.some(t => t.includes(q)));
    }
    switch (sortBy) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'discount': list.sort((a, b) => b.discount - a.discount); break;
      default: break;
    }
    return list;
  }, [selectedCategory, selectedPlatform, selectedPrice, sortBy, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setSelectedPrice(null);
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasFilters = selectedCategory !== 'all' || selectedPlatform !== 'all' || selectedPrice || searchQuery;

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.headerBg} />
        <div className="container">
          <h1 className={styles.pageTitle}>{t.shop.title}</h1>
          <p className={styles.pageSubtitle}>
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'} available
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Filters Sidebar */}
          <aside className={`${styles.sidebar} ${showFilters ? '' : styles.hidden}`}>
            <div className={styles.filterHeader}>
              <h3 className={styles.filterTitle}>{t.shop.filters}</h3>
              {hasFilters && (
                <button className={styles.clearBtn} onClick={clearFilters}>
                  {t.shop.clearFilters}
                </button>
              )}
            </div>

            {/* Search */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Search</label>
              <input
                className="form-input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Category</label>
              <div className={styles.filterOptions}>
                <button
                  className={`${styles.filterOption} ${selectedCategory === 'all' ? styles.active : ''}`}
                  onClick={() => setSelectedCategory('all')}
                >
                  🎯 All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`${styles.filterOption} ${selectedCategory === cat.id ? styles.active : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Platform */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Platform</label>
              <div className={styles.filterOptions}>
                <button
                  className={`${styles.filterOption} ${selectedPlatform === 'all' ? styles.active : ''}`}
                  onClick={() => setSelectedPlatform('all')}
                >
                  All Platforms
                </button>
                {platforms.map(p => (
                  <button
                    key={p}
                    className={`${styles.filterOption} ${selectedPlatform === p ? styles.active : ''}`}
                    onClick={() => setSelectedPlatform(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Price Range</label>
              <div className={styles.filterOptions}>
                <button
                  className={`${styles.filterOption} ${!selectedPrice ? styles.active : ''}`}
                  onClick={() => setSelectedPrice(null)}
                >
                  Any Price
                </button>
                {priceRanges.map(r => (
                  <button
                    key={r.label}
                    className={`${styles.filterOption} ${selectedPrice?.label === r.label ? styles.active : ''}`}
                    onClick={() => setSelectedPrice(r)}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Area */}
          <div className={styles.main}>
            {/* Sort Bar */}
            <div className={styles.sortBar}>
              <button
                className={styles.filterToggle}
                onClick={() => setShowFilters(s => !s)}
              >
                {showFilters ? '◀ Hide Filters' : '▶ Show Filters'}
              </button>
              <span className={styles.resultCount}>
                {filtered.length} products
              </span>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Products Grid */}
            {filtered.length === 0 ? (
              <div className={styles.noResults}>
                <div className={styles.noResultsIcon}>🔍</div>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search query</p>
                <button className="btn btn-primary" onClick={clearFilters}>Clear All Filters</button>
              </div>
            ) : (
              <div className={styles.grid}>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
