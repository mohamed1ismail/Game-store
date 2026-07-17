export const categories = [
  {
    id: 'games',
    name: 'Games',
    nameAr: 'ألعاب',
    slug: 'games',
    description: 'Game keys for PC, PlayStation, Xbox and more',
    icon: '',
    color: '#E31837',
    gradient: 'linear-gradient(135deg, #E31837, #ff4d6a)',
    count: 6,
  },
  {
    id: 'accounts',
    name: 'Accounts',
    nameAr: 'حسابات',
    slug: 'accounts',
    description: 'Premium gaming and streaming accounts',
    icon: '',
    color: '#7C3AED',
    gradient: 'linear-gradient(135deg, #7C3AED, #a855f7)',
    count: 3,
  },
  {
    id: 'subscriptions',
    name: 'Subscriptions',
    nameAr: 'اشتراكات',
    slug: 'subscriptions',
    description: 'Gaming and streaming subscription services',
    icon: '',
    color: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0EA5E9, #38bdf8)',
    count: 4,
  },
];

export const platforms = ['PC', 'PS4', 'PS5', 'Xbox', 'Xbox / PC', 'All Platforms', 'Nintendo Switch'];

export const priceRanges = [
  { label: 'Under $15', min: 0, max: 15 },
  { label: '$15 – $30', min: 15, max: 30 },
  { label: '$30 – $50', min: 30, max: 50 },
  { label: '$50 – $80', min: 50, max: 80 },
  { label: 'Over $80', min: 80, max: Infinity },
];

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'discount', label: 'Biggest Discount' },
];
