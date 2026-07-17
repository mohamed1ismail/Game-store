'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { categories } from '@/data/categories';
import { searchProducts } from '@/data/products';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const { t, language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showShopMenu, setShowShopMenu] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
        setSearchResults([]);
        setSearchQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.length > 1) {
      setSearchResults(searchProducts(q).slice(0, 5));
    } else {
      setSearchResults([]);
    }
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
          <img src="/logo.png" alt="Game Store" className={styles.logoImg} />
        </Link>

        {/* Desktop Nav Links */}
        <ul className={styles.navLinks}>
          <li><Link href="/" className={styles.navLink}>{t.nav.home}</Link></li>
          <li
            className={styles.dropdown}
            onMouseEnter={() => setShowShopMenu(true)}
            onMouseLeave={() => setShowShopMenu(false)}
          >
            <Link href="/shop" className={styles.navLink}>
              {t.nav.shop} <span className={styles.chevron}></span>
            </Link>
            {showShopMenu && (
              <div className={styles.dropdownMenu}>
                {categories.map(cat => (
                  <Link
                    key={cat.id}
                    href={`/shop/${cat.slug}`}
                    className={styles.dropdownItem}
                  >
                    <span className={styles.dropdownIcon}></span>
                    <div>
                      <div className={styles.dropdownName}>{cat.name}</div>
                      <div className={styles.dropdownDesc}>{cat.description}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </li>
          <li><Link href="/shop/games" className={styles.navLink}>{t.nav.games}</Link></li>
          <li><Link href="/shop/accounts" className={styles.navLink}>{t.nav.accounts}</Link></li>
          <li><Link href="/shop/subscriptions" className={styles.navLink}>{t.nav.subscriptions}</Link></li>
        </ul>

        {/* Right Actions */}
        <div className={styles.actions}>
          {/* Search */}
          <div className={styles.searchWrapper} ref={searchRef}>
            <button
              className={styles.iconBtn}
              onClick={() => setShowSearch(s => !s)}
              title="Search"
            >
              <SearchIcon />
            </button>
            {showSearch && (
              <div className={styles.searchBox}>
                <input
                  className={styles.searchInput}
                  placeholder={t.nav.search}
                  value={searchQuery}
                  onChange={handleSearch}
                  autoFocus
                />
                {searchResults.length > 0 && (
                  <div className={styles.searchResults}>
                    {searchResults.map(p => (
                      <Link
                        key={p.id}
                        href={`/product/${p.slug}`}
                        className={styles.searchItem}
                        onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                      >
                        <div className={styles.searchItemInfo}>
                          <span className={styles.searchItemName}>{p.name}</span>
                          <span className={styles.searchItemMeta}>{p.category} • {p.platform}</span>
                        </div>
                        <span className={styles.searchItemPrice}>${p.price}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <button className={styles.langBtn} onClick={toggleLanguage}>
            {language === 'en' ? 'ع' : 'EN'}
          </button>

          {/* Wishlist */}
          {user && (
            <Link href="/dashboard/wishlist" className={styles.iconBtn} title="Wishlist">
              <HeartIcon />
            </Link>
          )}

          {/* Cart */}
          <button
            className={styles.cartBtn}
            onClick={() => setIsOpen(true)}
            id="cart-toggle"
          >
            <CartIcon />
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </button>

          {/* User Menu */}
          {user ? (
            <div
              className={styles.userMenu}
              onMouseEnter={() => setShowUserMenu(true)}
              onMouseLeave={() => setShowUserMenu(false)}
            >
              <button className={styles.avatarBtn}>
                <div className={styles.avatar}>
                  {user.firstName[0]}{user.lastName[0]}
                </div>
                <span className={styles.userName}>{user.firstName}</span>
              </button>
              {showUserMenu && (
                <div className={styles.userDropdown}>
                  <div className={styles.userDropdownHeader}>
                    <div className={styles.avatar} style={{ width: 40, height: 40, fontSize: 14 }}>
                      {user.firstName[0]}{user.lastName[0]}
                    </div>
                    <div>
                      <div className={styles.userDropdownName}>{user.firstName} {user.lastName}</div>
                      <div className={styles.userDropdownEmail}>{user.email}</div>
                    </div>
                  </div>
                  <div className={styles.dropdownDivider} />
                  <Link href="/dashboard" className={styles.userDropdownItem}>
                    <DashboardIcon /> {t.nav.dashboard}
                  </Link>
                  {isAdmin && (
                    <Link href="/admin" className={styles.userDropdownItem}>
                      <AdminIcon /> {t.nav.admin}
                    </Link>
                  )}
                  <Link href="/dashboard/wishlist" className={styles.userDropdownItem}>
                    <HeartIcon /> {t.nav.wishlist}
                  </Link>
                  <div className={styles.dropdownDivider} />
                  <button className={`${styles.userDropdownItem} ${styles.logoutBtn}`} onClick={logout}>
                    <LogoutIcon /> {t.nav.logout}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authBtns}>
              <Link href="/login" className="btn btn-ghost btn-sm">{t.nav.login}</Link>
              <Link href="/register" className="btn btn-primary btn-sm">{t.nav.register}</Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(o => !o)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{t.nav.home}</Link>
          <Link href="/shop" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{t.nav.shop}</Link>
          <Link href="/shop/games" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{t.nav.games}</Link>
          <Link href="/shop/accounts" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{t.nav.accounts}</Link>
          <Link href="/shop/subscriptions" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{t.nav.subscriptions}</Link>
          {user ? (
            <>
              <Link href="/dashboard" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>{t.nav.dashboard}</Link>
              <button className={`${styles.mobileLink} ${styles.logoutBtn}`} onClick={() => { logout(); setMobileOpen(false); }}>{t.nav.logout}</button>
            </>
          ) : (
            <div className={styles.mobileAuth}>
              <Link href="/login" className="btn btn-outline" onClick={() => setMobileOpen(false)}>{t.nav.login}</Link>
              <Link href="/register" className="btn btn-primary" onClick={() => setMobileOpen(false)}>{t.nav.register}</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

// Icons
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const DashboardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);
const AdminIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const LogoutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);
