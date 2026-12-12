import Header from "@/components/header";
import './globals.css';
import { JetBrains_Mono } from 'next/font/google';
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { LanguageContextProvider } from "@/context/language-context";
import { PortfolioProvider } from "@/context/portfolio-context";
import { Toaster } from 'react-hot-toast';
import Footer from "@/components/footer";
import ThemeToggle from "@/components/theme-toggle";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from 'next/script';

const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'] });

export const metadata = {
  title: 'Semih | Personal Portfolio',
  description: 'Code-driven. Design-minded. ',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark !scroll-smooth ${mono.className}`}>
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="site-grid relative overflow-x-clip bg-[#f6f7fb] text-gray-950 dark:bg-[#07060e] dark:text-white">
        <LanguageContextProvider>
          <PortfolioProvider>
          <ThemeContextProvider>
            <ActiveSectionContextProvider>
              <Header/>
              {children}
              <Footer />
              <ThemeToggle />
              <Toaster position="top-right" /> 
              <SpeedInsights />
   
            </ActiveSectionContextProvider>      
          </ThemeContextProvider>
          </PortfolioProvider>
        </LanguageContextProvider>
      </body>
    </html>
  );
}
