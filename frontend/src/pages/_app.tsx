/* eslint-disable no-console */
import { useEffect } from 'react';

import { AppProps } from 'next/app';
import Head from 'next/head';
import { Session } from 'next-auth';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import '@fontsource/montserrat/400';
import '@fontsource/montserrat/500';
import '@fontsource/montserrat/700';
import '../styles/main.css';
import '../styles/stream.css';
import '../styles/scroll.css';
import { QueryClientProvider, QueryClient } from 'react-query';
import { ReactQueryDevtools } from 'react-query/devtools';
import { ToastContainer } from 'react-toastify';

import { SessionHandler } from '@/utils/helpers/SessionHandler';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const MyApp = ({ Component, pageProps }: AppProps<{ session?: Session }>) => {
  useEffect(() => {
    const appHeight = () => {
      const doc = document.documentElement;
      const height = document.documentElement.clientHeight;

      doc.style.setProperty('--app-height', `${height}px`);
    };
    window.addEventListener('resize', appHeight);
    appHeight();

    return () => {
      window.removeEventListener('resize', appHeight);
    };
  }, []);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta
          property="og:title"
          content="Soma Cafe - The Livestreaming Revolution"
        />
        <meta
          property="og:description"
          content="The Livestreaming Revolution - Soma Cafe brings you the latest in livestreaming technology. Join us for an immersive experience!"
        />
        <meta
          name="twitter:title"
          content="Soma Cafe - The Livestreaming Revolution"
        />
        <meta
          name="twitter:description"
          content="The Livestreaming Revolution - Soma Cafe brings you the latest in livestreaming technology. Join us for an immersive experience!"
        />
        <meta name="twitter:image" content="/images/favicon.png" />

        <meta name="apple-mobile-web-app-title" content="Soma Cafe" />
        <meta name="application-name" content="Soma Cafe" />
        <meta name="description" content="The Livestreaming Revolution" />
        <meta
          name="theme-color"
          content="#f4f4f5"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#18181b"
          media="(prefers-color-scheme: dark)"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, user-scalable=0, viewport-fit=cover"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link
          rel="apple-touch-icon"
          sizes="57x57"
          href="/images/apple-touch-icon-57x57.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="72x72"
          href="/images/apple-touch-icon-72x72.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="76x76"
          href="/images/apple-touch-icon-76x76.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="114x114"
          href="/images/apple-touch-icon-114x114.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="120x120"
          href="/images/apple-touch-icon-120x120.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="144x144"
          href="/images/apple-touch-icon-144x144.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="152x152"
          href="/images/apple-touch-icon-152x152.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/apple-touch-icon-180x180.png"
        />
        <link rel="icon" type="image/png" href="/images/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <QueryClientProvider client={queryClient}>
        <SessionProvider session={pageProps.session}>
          <ThemeProvider defaultTheme="light" attribute="class">
            <Component {...pageProps} />
          </ThemeProvider>
          <SessionHandler />
        </SessionProvider>

        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
      <ToastContainer
        hideProgressBar
        closeButton={false}
        pauseOnHover={false}
        autoClose={1000}
      />
    </>
  );
};

export default MyApp;
