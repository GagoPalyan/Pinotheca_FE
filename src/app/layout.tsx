import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { twMerge } from 'tailwind-merge';
import layoutMetadata from '@/configs/metadata';
import { inter, lora, playfair, roboto } from '@/configs/fonts';
import getHeaderData from '@/server/get-header-data';
import Header from '@/components/layout/header';
import { ReactQueryProvider } from '@/providers/ReactQueryProvider';
import Footer from '@/components/layout/footer';
import { ToastContainer } from 'react-toastify';
import '@/styles/globals.css';

export const metadata = layoutMetadata;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const headerData = await getHeaderData();

  return (
    <html lang={locale}>
      <body
        className={twMerge(
          'antialiased w-full min-h-screen',
          roboto.variable,
          inter.variable,
          lora.variable,
          playfair.variable,
        )}
      >
        <NextIntlClientProvider>
          <Header info={headerData} />
          <main className="flex flex-col items-center justify-center h-layout w-full">
            <ReactQueryProvider>{children}</ReactQueryProvider>
          </main>
          <Footer />
          <ToastContainer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
