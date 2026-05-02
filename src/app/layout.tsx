import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jonathan Aina — Product Manager & Researcher',
  description: 'Personal portfolio of Jonathan Aina — product management, research, strategy, and insights.',
  openGraph: {
    title: 'Jonathan Aina',
    description: 'Product Manager & Researcher',
    url: 'https://jonathan.theryters.com',
    siteName: 'Jonathan Aina',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jonathan Aina',
    description: 'Product Manager & Researcher',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
