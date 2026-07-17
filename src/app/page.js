'use client';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getFeaturedProducts, getBestsellers } from '@/data/products';
import { categories } from '@/data/categories';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './page.module.css';

export default function HomePage() {
  const { t } = useLanguage();
  const featured = getFeaturedProducts();
  const bestsellers = getBestsellers();

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGlow1} />
          <div className={styles.heroGlow2} />
          <div className={styles.heroGrid} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              Best Deals Every Day
            </div>
            <h1 className={styles.heroTitle}>
              {t.home.heroTitle}{' '}
              <span className={styles.heroHighlight}>{t.home.heroTitleHighlight}</span>
            </h1>
            <p className={styles.heroSubtitle}>{t.home.heroSubtitle}</p>
            <div className={styles.heroCtas}>
              <Link href="/shop" className={`btn btn-primary btn-lg ${styles.ctaPrimary}`}>
                {t.home.heroCta} &rarr;
              </Link>
              <Link href="/shop?filter=sale" className={`btn btn-outline btn-lg`}>
                {t.home.heroCtaSecondary}
              </Link>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>10K+</span>
                <span className={styles.statLabel}>Happy Customers</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statValue}>500+</span>
                <span className={styles.statLabel}>Products</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statValue}>99.9%</span>
                <span className={styles.statLabel}>Delivery Rate</span>
              </div>
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardGlow} />
              <div className={styles.floatingCards}>
                {[
                  { label: 'GAME', name: 'Elden Ring', price: '$59.99', discount: '-25%', color: '#E31837' },
                  { label: 'PASS', name: 'Xbox Game Pass', price: '$14.99', discount: 'Monthly', color: '#107C10' },
                  { label: 'ACC', name: 'Netflix Premium', price: '$14.99', discount: '-35%', color: '#E50914' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={styles.floatingCard}
                    style={{ animationDelay: `${i * 0.5}s` }}
                  >
                    <div className={styles.floatingCardIcon} style={{ borderColor: item.color, color: item.color }}>
                      <span className={styles.floatingCardLabel}>{item.label}</span>
                    </div>
                    <div>
                      <div className={styles.floatingCardName}>{item.name}</div>
                      <div className={styles.floatingCardPrice}>{item.price}</div>
                    </div>
                    <span className={styles.floatingCardBadge} style={{ background: item.color }}>
                      {item.discount}
                    </span>
                  </div>
                ))}
              </div>
              <div className={styles.heroLogo}>
                <span className={styles.heroLogoGS}>GS</span>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className={styles.scrollIndicator}>
          <div className={styles.scrollDot} />
        </div>
      </section>

      {/* Offers Banner */}
      <section className={styles.offersBanner}>
        <div className="container">
          <div className={styles.offersInner}>
            <div className={styles.offerTag}>LIMITED TIME</div>
            <p className={styles.offerText}>
              Get <strong>Xbox Game Pass Ultimate</strong> for just <strong>$14.99/month</strong> &mdash; Save 25%!
            </p>
            <Link href="/shop/subscriptions" className="btn btn-primary btn-sm">
              Grab Deal &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={`section ${styles.categoriesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Browse</span>
            <h2 className="section-title">{t.home.categoriesTitle}</h2>
            <p className="section-subtitle">From AAA game keys to premium streaming accounts, we&apos;ve got it all</p>
          </div>
          <div className={styles.categoriesGrid}>
            {categories.map(cat => (
              <Link key={cat.id} href={`/shop/${cat.slug}`} className={styles.categoryCard}>
                <div className={styles.catBg} style={{ background: cat.gradient }} />
                <div className={styles.catIconBlock} style={{ background: cat.color + '20', borderColor: cat.color + '40' }}>
                  <span className={styles.catInitial} style={{ color: cat.color }}>{cat.name[0]}</span>
                </div>
                <h3 className={styles.catName}>{cat.name}</h3>
                <p className={styles.catDesc}>{cat.description}</p>
                <div className={styles.catFooter}>
                  <span className={styles.catCount}>{cat.count} Products</span>
                  <span className={styles.catArrow}>&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`section ${styles.productsSection}`}>
        <div className="container">
          <div className={styles.sectionHeaderRow}>
            <div>
              <span className="section-label">Hand Picked</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>
                {t.home.featuredTitle}
              </h2>
            </div>
            <Link href="/shop" className="btn btn-ghost">
              View All &rarr;
            </Link>
          </div>
          <div className={styles.productsGrid}>
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={`section ${styles.whySection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Why Us</span>
            <h2 className="section-title">{t.home.whyTitle}</h2>
          </div>
          <div className={styles.whyGrid}>
            {[
              {
                svgPath: 'M13 10V3L4 14h7v7l9-11h-7z',
                title: t.home.instantDelivery,
                desc: t.home.instantDeliveryDesc,
                color: '#FFB800',
              },
              {
                svgPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
                title: t.home.securePayment,
                desc: t.home.securePaymentDesc,
                color: '#10b981',
              },
              {
                svgPath: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
                title: t.home.support247,
                desc: t.home.support247Desc,
                color: '#0EA5E9',
              },
              {
                svgPath: 'M9 14L4 9l5-5M15 4l5 5-5 5M14 5l-4 14',
                title: t.home.moneyBack,
                desc: t.home.moneyBackDesc,
                color: '#7C3AED',
              },
            ].map((item, i) => (
              <div key={i} className={styles.whyCard}>
                <div className={styles.whyIcon} style={{ background: `${item.color}20`, borderColor: `${item.color}30` }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.svgPath} />
                  </svg>
                </div>
                <h3 className={styles.whyTitle}>{item.title}</h3>
                <p className={styles.whyDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className={`section ${styles.productsSection}`}>
        <div className="container">
          <div className={styles.sectionHeaderRow}>
            <div>
              <span className="section-label">Trending</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>
                {t.home.bestsellersTitle}
              </h2>
            </div>
            <Link href="/shop?sort=bestseller" className="btn btn-ghost">
              View All &rarr;
            </Link>
          </div>
          <div className={styles.productsGrid}>
            {bestsellers.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerBg} />
        <div className="container">
          <div className={styles.ctaBannerContent}>
            <h2 className={styles.ctaBannerTitle}>Ready to Level Up?</h2>
            <p className={styles.ctaBannerDesc}>
              Join thousands of gamers who trust Game Store for their digital gaming needs.
            </p>
            <div className={styles.ctaBannerBtns}>
              <Link href="/register" className="btn btn-primary btn-lg">
                Create Free Account
              </Link>
              <Link href="/shop" className="btn btn-ghost btn-lg">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
