'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/UI/ToastProvider';
import { useLanguage } from '@/context/LanguageContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { addToWishlist, isInWishlist, user } = useAuth();
  const { addToast } = useToast();
  const { t } = useLanguage();

  const { id, slug, name, category, platform, price, originalPrice, discount, rating, reviewCount, stock, badge } = product;

  const inWishlist = isInWishlist(id);
  const isLowStock = stock > 0 && stock <= 10;
  const isOutOfStock = stock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (isOutOfStock) return;
    addItem(product);
    addToast(`${name} added to cart!`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!user) {
      addToast('Please login to save to wishlist', 'info');
      return;
    }
    addToWishlist(id);
    addToast(inWishlist ? 'Removed from wishlist' : `${name} saved to wishlist`, 'success');
  };

  const badgeClass = badge
    ? badge.toLowerCase().includes('sale') ? 'badge-sale'
    : badge.toLowerCase().includes('new') ? 'badge-new'
    : badge.toLowerCase().includes('hot') ? 'badge-hot'
    : badge.toLowerCase().includes('popular') ? 'badge-popular'
    : badge.toLowerCase().includes('seller') ? 'badge-bestseller'
    : badge.toLowerCase().includes('value') ? 'badge-value'
    : 'badge-primary'
    : '';

  return (
    <Link href={`/product/${slug}`} className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrapper}>
        <div className={styles.imagePlaceholder} style={{ background: getProductGradient(category) }}>
          <div className={styles.productIconBlock}>
            <span className={styles.productCategoryInitial}>{category[0].toUpperCase()}</span>
          </div>
          <span className={styles.productName}>{name}</span>
        </div>

        {/* Badges */}
        <div className={styles.badges}>
          {badge && <span className={`badge ${badgeClass}`}>{badge}</span>}
          {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
        </div>

        {/* Wishlist Button */}
        <button
          className={`${styles.wishlistBtn} ${inWishlist ? styles.wishlisted : ''}`}
          onClick={handleWishlist}
          title={t.shop.addToWishlist}
        >
          <WishlistIcon filled={inWishlist} />
        </button>

        {/* Delivery badge */}
        <div className={styles.deliveryBadge}>
          Instant
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        {/* Platform & Category */}
        <div className={styles.meta}>
          <span className="platform-badge">{platform}</span>
          <span className={styles.categoryTag}>{category}</span>
        </div>

        {/* Name */}
        <h3 className={styles.name}>{name}</h3>

        {/* Rating */}
        <div className={styles.rating}>
          <div className="stars">
            {[1, 2, 3, 4, 5].map(i => (
              <span key={i} className="star" style={{ opacity: i <= Math.round(rating) ? 1 : 0.3 }}>&#9733;</span>
            ))}
          </div>
          <span className={styles.ratingValue}>{rating}</span>
          <span className="rating-count">({reviewCount.toLocaleString()})</span>
        </div>

        {/* Stock */}
        <div className="stock-indicator">
          <div className={`stock-dot ${isOutOfStock ? 'out-stock' : isLowStock ? 'low-stock' : 'in-stock'}`} />
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
            {isOutOfStock
              ? t.shop.outOfStock
              : isLowStock
              ? `Only ${stock} left!`
              : t.shop.inStock}
          </span>
        </div>

        {/* Price & CTA */}
        <div className={styles.footer}>
          <div className={styles.pricing}>
            <span className="price-current">${price}</span>
            {originalPrice > price && (
              <span className="price-original">${originalPrice}</span>
            )}
          </div>
          <button
            className={`btn btn-primary btn-sm ${styles.cartBtn}`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Out of Stock' : '+ Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
}

function WishlistIcon({ filled }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function getProductGradient(category) {
  const map = {
    games: 'linear-gradient(135deg, #1a0a0f, #2d1018)',
    accounts: 'linear-gradient(135deg, #0f0a1a, #1a1028)',
    subscriptions: 'linear-gradient(135deg, #0a121a, #0f1e2d)',
  };
  return map[category] || 'linear-gradient(135deg, #111118, #1a1a24)';
}
