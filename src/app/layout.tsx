import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { LanguageProvider } from "@/components/language-context"
import { ThemeProvider } from "@/components/theme-provider"
import { FirebaseClientProvider } from "@/firebase/client-provider"

export const viewport: Viewport = {
  themeColor: '#070707',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'ग्रामीण विकास ट्रैकर | Rural Development Tracker',
  description: 'कृषि, सहकारिता, पशुपालन और ग्रामीण विकास की निगरानी के लिए व्यापक डैशबोर्ड',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Gramin Tracker',
    startupImage: 'https://placehold.co/1024x1024/07F1D6/000000?text=Gramin+Tracker',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    apple: 'https://placehold.co/180x180/07F1D6/000000?text=GT',
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'application-name': 'Gramin Tracker',
    'apple-mobile-web-app-title': 'Gramin Tracker',
    'msapplication-TileColor': '#070707',
    'msapplication-tap-highlight': 'no',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="https://placehold.co/180x180/07F1D6/000000?text=GT" />
      </head>
      <body className="font-body antialiased bg-background text-foreground transition-colors duration-300 selection:bg-primary/30 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <LanguageProvider>
              {children}
              <Toaster />
            </LanguageProvider>
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
