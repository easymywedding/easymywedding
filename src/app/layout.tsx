
'use client';
import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { Chatbot } from '@/components/chatbot';
import Loading from './loading';
import { useState } from 'react';


const metadata: Metadata = {
  title: 'Ease My Wedding',
  description: 'Your one-stop platform for planning the perfect Kerala wedding.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased min-h-screen flex flex-col'
        )}
      >
        <FirebaseClientProvider>
          <Header setIsLoading={setIsLoading} />
          <main className="flex-grow">{children}</main>
          <Footer />
          <Toaster />
          <Chatbot />
          <Loading isLoading={isLoading} />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
