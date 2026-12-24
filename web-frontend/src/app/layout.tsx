import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './home.css';
import { company, site } from '@/components/public/home/config';
const sans = localFont({
  src: [
    { path: './fonts/ibm-plex-sans-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/ibm-plex-sans-latin-500-normal.woff2', weight: '500' },
    { path: './fonts/ibm-plex-sans-latin-600-normal.woff2', weight: '600' },
    { path: './fonts/ibm-plex-sans-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
});
const mono = localFont({
  src: './fonts/jetbrains-mono-latin-400-normal.woff2',
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});
const title = 'IntellixBot — The intelligent operations workspace';
const description =
  'Explore tasks, workforce attendance, payroll and automation in one interactive IntellixBot workspace.';
export const metadata: Metadata = {
  metadataBase: new URL('https://intellix.bot'),
  title,
  description,
  publisher: company.name,
  icons: {
    icon: { url: site.logo, type: 'image/png', sizes: '512x512' },
    apple: { url: site.logo, sizes: '512x512' },
  },
  openGraph: {
    title, description, type: 'website', siteName: site.name,
    images: [{ url: site.logo, width: 512, height: 512, alt: 'IntellixBot logo' }],
  },
  twitter: { card: 'summary', title, description, images: [site.logo] },
};
export const viewport: Viewport = { colorScheme: 'light dark' };
const theme =
  "try{const t=localStorage.getItem('intellix.home.theme');document.documentElement.dataset.theme=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light'}catch{}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={sans.variable + ' ' + mono.variable}>
      <head>
        {process.env.NODE_ENV === 'production' && (
          <meta
            httpEquiv="Content-Security-Policy"
            content="connect-src 'none'; object-src 'none'; base-uri 'self'"
          />
        )}
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'IntellixBot',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://intellix.bot/',
              image: 'https://intellix.bot' + site.logo,
              publisher: {
                '@type': 'Organization',
                name: company.name,
                legalName: company.name,
                url: company.website,
                identifier: company.llpin,
                address: company.registeredAddress,
              },
              description,
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
