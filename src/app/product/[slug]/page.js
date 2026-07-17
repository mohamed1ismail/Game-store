'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/UI/ToastProvider';
import { useLanguage } from '@/context/LanguageContext';
import { getProductById, products } from '@/data/products';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './page.module.css';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useLanguage();
  const { addItem } = useCart();
  const { addToWishlist, isInWishlist, user } = useAuth();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('description');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [userReviews, setUserReviews] = useState([
    { id: 1, user: 'GamePro99', rating: 5, text: 'Instant delivery, works perfectly! Highly recommend this store.', date: '2024-06-10' },
    { id: 2, user: 'XboxFan22', rating: 4, text: 'Great product, fast delivery. Will definitely buy again!', date: '2024-05-28' },
  ]);

  const product = getProductById(params.slug);

  if (!product) {
    return (
      <div style={{ paddingTop: 'calc(var(--navbar-height) + 4rem)', textAlign: 'center', padding: '8rem 2rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>Product not found</h1>
        <Link href="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product);
    addToast(`${product.name} added to cart! 🎮`, 'success');
  };

  const handleBuyNow = () => {
    addItem(product);
    router.push('/checkout');
  };

  const handleWishlist = () => {
    if (!user) { addToast('Please login to save to wishlist', 'info'); return; }
    addToWishlist(product.id);
    addToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist ❤️', 'success');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user) { addToast('Please login to leave a review', 'info'); return; }
    if (!reviewText.trim()) return;
    setUserReviews(prev => [{
      id: Date.now(),
      user: `${user.firstName} ${user.lastName}`,
      rating: reviewRating,
      text: reviewText,
      date: new Date().toISOString().split('T')[0],
    }, ...prev]);
    setReviewText('');
    setReviewRating(5);
    addToast('Review submitted! Thank you 🎉', 'success');
  };

  const isLowStock = product.stock > 0 && product.stock <= 10;

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <span className={styles.breadSep}>›</span>
          <Link href="/shop" className={styles.breadLink}>Shop</Link>
          <span className={styles.breadSep}>›</span>
          <Link href={`/shop/${product.category}`} className={styles.breadLink} style={{ textTransform: 'capitalize' }}>{product.category}</Link>
          <span className={styles.breadSep}>›</span>
          <span className={styles.breadCurrent}>{product.name}</span>
        </div>

        {/* Main Product Layout */}
        <div className={styles.productLayout}>
          {/* Left: Image/Visual */}
          <div className={styles.productVisual}>
            <div
              className={styles.productImage}
              style={{ background: getCategoryBg(product.category) }}
            >
              <div className={styles.productImageGlow} />
              <span className={styles.productImageEmoji}>{getCategoryEmoji(product.category)}</span>
              <div className={styles.imageActions}>
                {product.badge && (
                  <span className={`badge ${getBadgeClass(product.badge)}`}>{product.badge}</span>
                )}
                {product.discount > 0 && (
                  <span className="badge badge-sale">-{product.discount}%</span>
                )}
              </div>
            </div>

            {/* Delivery Info */}
            <div className={styles.deliveryInfo}>
              <div className={styles.deliveryItem}>
                <span>⚡</span>
                <div>
                  <div className={styles.deliveryTitle}>Instant Delivery</div>
                  <div className={styles.deliveryDesc}>Delivered to email & dashboard immediately after payment</div>
                </div>
              </div>
              <div className={styles.deliveryItem}>
                <span>🔒</span>
                <div>
                  <div className={styles.deliveryTitle}>Secure & Verified</div>
                  <div className={styles.deliveryDesc}>All products are genuine and verified before listing</div>
                </div>
              </div>
              <div className={styles.deliveryItem}>
                <span>↩️</span>
                <div>
                  <div className={styles.deliveryTitle}>7-Day Refund Policy</div>
                  <div className={styles.deliveryDesc}>Full refund if the product doesn't work as described</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className={styles.productInfo}>
            {/* Meta */}
            <div className={styles.productMeta}>
              <span className="platform-badge">{product.platform}</span>
              <span className={styles.categoryBadge} style={{ textTransform: 'capitalize' }}>{product.category}</span>
              {product.genre && <span className={styles.genreBadge}>{product.genre}</span>}
            </div>

            {/* Name */}
            <h1 className={styles.productName}>{product.name}</h1>

            {/* Rating */}
            <div className={styles.ratingRow}>
              <div className="stars">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="star" style={{ opacity: i <= Math.round(product.rating) ? 1 : 0.3 }}>★</span>
                ))}
              </div>
              <span className={styles.ratingVal}>{product.rating}</span>
              <span className={styles.reviewCount}>({product.reviewCount.toLocaleString()} reviews)</span>
            </div>

            {/* Stock */}
            <div className="stock-indicator">
              <div className={`stock-dot ${product.stock === 0 ? 'out-stock' : isLowStock ? 'low-stock' : 'in-stock'}`} />
              <span style={{ color: product.stock === 0 ? 'var(--text-muted)' : isLowStock ? '#FFB800' : '#10b981', fontWeight: 600 }}>
                {product.stock === 0 ? 'Out of Stock' : isLowStock ? `Only ${product.stock} left in stock!` : `In Stock (${product.stock} available)`}
              </span>
            </div>

            {/* Pricing */}
            <div className={styles.pricingBlock}>
              <span className={styles.priceMain}>${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="price-original">${product.originalPrice.toFixed(2)}</span>
                  <span className={styles.savingsBadge}>You save ${(product.originalPrice - product.price).toFixed(2)}</span>
                </>
              )}
            </div>

            {/* Features */}
            {product.features && (
              <div className={styles.features}>
                {product.features.map(f => (
                  <span key={f} className={styles.feature}>✓ {f}</span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className={styles.actions}>
              <button
                className={`btn btn-primary ${styles.buyBtn}`}
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                ⚡ Buy Now
              </button>
              <button
                className={`btn btn-outline ${styles.cartBtn}`}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                🛒 Add to Cart
              </button>
              <button
                className={`${styles.wishlistBtn} ${inWishlist ? styles.wishlisted : ''}`}
                onClick={handleWishlist}
                title="Wishlist"
              >
                {inWishlist ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Delivery Method */}
            <div className={styles.deliveryMethod}>
              <span className={styles.dmLabel}>Delivery:</span>
              <span className={styles.dmValue}>⚡ {product.deliveryMethod}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <div className={styles.tabList}>
            {['description', 'features', 'reviews'].map(tab => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'reviews' && <span className={styles.tabCount}>{product.reviewCount + userReviews.length}</span>}
              </button>
            ))}
          </div>

          <div className={styles.tabContent}>
            {activeTab === 'description' && (
              <div className={styles.descContent}>
                <p>{product.description}</p>
                <p>This is a digital product. After completing your purchase, you will receive the {product.deliveryMethod} instantly via email and in your dashboard.</p>
              </div>
            )}
            {activeTab === 'features' && (
              <div className={styles.featuresContent}>
                {product.features?.map(f => (
                  <div key={f} className={styles.featureRow}>
                    <span className={styles.featureCheck}>✓</span>
                    <span>{f}</span>
                  </div>
                ))}
                <div className={styles.featureRow}><span className={styles.featureCheck}>✓</span><span>Platform: {product.platform}</span></div>
                <div className={styles.featureRow}><span className={styles.featureCheck}>✓</span><span>Genre: {product.genre}</span></div>
                <div className={styles.featureRow}><span className={styles.featureCheck}>✓</span><span>Delivery: {product.deliveryMethod}</span></div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className={styles.reviewsContent}>
                {/* Review Summary */}
                <div className={styles.reviewSummary}>
                  <div className={styles.ratingBig}>{product.rating}</div>
                  <div>
                    <div className="stars" style={{ gap: 4 }}>
                      {[1,2,3,4,5].map(i => (
                        <span key={i} className="star" style={{ fontSize: 24, opacity: i <= Math.round(product.rating) ? 1 : 0.3 }}>★</span>
                      ))}
                    </div>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)' }}>{product.reviewCount} reviews</p>
                  </div>
                </div>

                {/* Leave a Review */}
                {user && (
                  <form className={styles.reviewForm} onSubmit={handleReviewSubmit}>
                    <h4 className={styles.reviewFormTitle}>Leave a Review</h4>
                    <div className={styles.starSelect}>
                      {[1,2,3,4,5].map(i => (
                        <button
                          key={i}
                          type="button"
                          className={styles.starBtn}
                          onClick={() => setReviewRating(i)}
                          style={{ color: i <= reviewRating ? '#FFB800' : 'var(--bg-border)', fontSize: 28 }}
                        >★</button>
                      ))}
                    </div>
                    <textarea
                      className="form-input"
                      placeholder="Share your experience with this product..."
                      value={reviewText}
                      onChange={e => setReviewText(e.target.value)}
                      rows={3}
                      style={{ resize: 'vertical' }}
                    />
                    <button type="submit" className="btn btn-primary btn-sm">Submit Review</button>
                  </form>
                )}

                {/* Reviews List */}
                {[...userReviews].map(review => (
                  <div key={review.id} className={styles.review}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAvatar}>{review.user[0]}</div>
                      <div>
                        <div className={styles.reviewUser}>{review.user}</div>
                        <div className={styles.reviewDate}>{review.date}</div>
                      </div>
                      <div className="stars" style={{ marginLeft: 'auto' }}>
                        {[1,2,3,4,5].map(i => (
                          <span key={i} className="star" style={{ opacity: i <= review.rating ? 1 : 0.3 }}>★</span>
                        ))}
                      </div>
                    </div>
                    <p className={styles.reviewText}>{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className={styles.related}>
            <h2 className={styles.relatedTitle}>{t.product.relatedProducts}</h2>
            <div className={styles.relatedGrid}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getCategoryEmoji(cat) {
  return { games: '🎮', accounts: '👤', subscriptions: '⭐' }[cat] || '🎯';
}

function getCategoryBg(cat) {
  return {
    games: 'linear-gradient(135deg, #2d1018, #1a0510, #0d0010)',
    accounts: 'linear-gradient(135deg, #1a1028, #0f0a1a, #0a0818)',
    subscriptions: 'linear-gradient(135deg, #0f1e2d, #0a121a, #08101a)',
  }[cat] || 'var(--bg-elevated)';
}

function getBadgeClass(badge) {
  if (!badge) return 'badge-primary';
  const b = badge.toLowerCase();
  if (b.includes('sale') || b.includes('save')) return 'badge-sale';
  if (b.includes('new')) return 'badge-new';
  if (b.includes('hot')) return 'badge-hot';
  if (b.includes('popular')) return 'badge-popular';
  if (b.includes('seller')) return 'badge-bestseller';
  if (b.includes('value')) return 'badge-value';
  return 'badge-primary';
}
