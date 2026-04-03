import './globals.css';

export const metadata = {
  title: {
    default: 'Bharat Perpetual – IT Systems | Scalable IT Solutions',
    template: '%s | Bharat Perpetual – IT Systems',
  },
  description:
    'Bharat Perpetual IT Systems delivers world-class web development, mobile apps, cloud solutions, AI/ML, and DevOps services to ambitious businesses across India and beyond.',
  keywords: [
    'IT services India',
    'web development company',
    'mobile app development',
    'cloud solutions',
    'AI ML development',
    'SaaS development',
    'DevOps services',
    'Bharat Perpetual',
  ],
  authors: [{ name: 'Bharat Perpetual IT Systems' }],
  creator: 'Bharat Perpetual IT Systems',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://bharatperpetual.com',
    siteName: 'Bharat Perpetual – IT Systems',
    title: 'Bharat Perpetual – IT Systems | Transforming Businesses with Scalable IT Solutions',
    description:
      'World-class IT services — Web, Mobile, Cloud, AI/ML, SaaS, and DevOps — for businesses that want to scale.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bharat Perpetual – IT Systems',
    description: 'Transforming Businesses with Scalable IT Solutions',
  },
  robots: { index: true, follow: true },
};

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProvider } from '@/context/AuthContext';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col relative">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AuthProvider>
            <Navbar />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
