import App from '../src/App.jsx'
import ChatWidget from '../src/components/ChatWidget.jsx'
import '../src/index.css'

export const metadata = {
  title: {
    default: 'BarryTech | Secure Digital Innovations',
    template: '%s | BarryTech',
  },
  description:
    'BarryTech: Secure Digital Innovations. IT infrastructure, cybersecurity, managed IT, physical security, software and AI solutions.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'BarryTech',
    title: 'BarryTech',
    description:
      'Modern IT and cybersecurity solutions that improve efficiency, strengthen security, and support digital transformation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BarryTech',
    description:
      'Modern IT and cybersecurity solutions that improve efficiency, strengthen security, and support digital transformation.',
  },
  verification: {
    google: 'hrLmBhotD0NAnTMY8MvesaoY-WtX99nZNT0VpNxwbJA',
  },
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BarryTech',
  legalName: 'BarryTech Modern IT and Cybersecurity Company',
  slogan: 'Modern Technology. Smarter Solutions. Stronger Security.',
  description:
    'Technology-driven company delivering IT infrastructure, cybersecurity, managed IT, physical security, software, and AI solutions.',
  email: 'info@sai.com.ng',
  telephone: '+2348167337873',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '84, Orimerunmi Road, Olowotedo',
    addressLocality: 'Mowe',
    addressRegion: 'Ogun State',
    addressCountry: 'NG',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#071b30" />
        <meta property="og:image" content="/og-image.png" />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </head>
      <body>
        <App>{children}</App>
        <ChatWidget />
      </body>
    </html>
  )
}
