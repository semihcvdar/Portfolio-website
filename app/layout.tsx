import Header from "@/components/header";
import './globals.css';
import { Inter } from 'next/font/google';
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { LanguageContextProvider } from "@/context/language-context";
import { PortfolioProvider } from "@/context/portfolio-context";
import { Toaster } from 'react-hot-toast';
import Footer from "@/components/footer";
import ThemeToggle from "@/components/theme-toggle";
import LanguageToggle from "@/components/language-toggle";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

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
    <html lang="en" className="!scroll-smooth">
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
      <body className={`${inter.className} relative overflow-x-hidden bg-gray-50 pt-28 text-gray-950 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90 sm:pt-36`}>
        <div
          className="bg-blob pointer-events-none absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full bg-[#ff8fab] blur-[7rem]
          sm:w-[68.75rem] dark:bg-[#be185d]"></div>

        <div className="bg-blob bg-blob-delay pointer-events-none absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full bg-[#a78bfa] blur-[7rem]
          sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#6d28d9]"></div>

        <div className="bg-blob-slow pointer-events-none absolute top-[32rem] -z-10 right-[-12rem] h-[24rem] w-[24rem] rounded-full bg-[#2dd4bf] opacity-80 blur-[7rem] dark:bg-[#0f766e]"></div>

        <LanguageContextProvider>
          <PortfolioProvider>
          <ThemeContextProvider>
            <ActiveSectionContextProvider>
              <Header/>
              {children}
              <Footer />
              <ThemeToggle />
              <LanguageToggle />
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
