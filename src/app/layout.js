import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CartDrawer from '@/components/Cart/CartDrawer';
import ToastProvider from '@/components/UI/ToastProvider';

export const metadata = {
  title: 'Game Store — Your Gateway to Games & Premium Accounts',
  description: 'Buy game keys, premium accounts, and subscriptions. Instant digital delivery. PC, PS5, Xbox, and more.',
  keywords: 'game keys, game store, gaming accounts, subscriptions, xbox game pass, ps plus, steam keys',
  openGraph: {
    title: 'Game Store',
    description: 'Your Gateway to Games & Premium Accounts',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <AuthProvider>
            <CartProvider>
              <ToastProvider>
                <Navbar />
                <main>
                  {children}
                </main>
                <CartDrawer />
                <Footer />
              </ToastProvider>
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
