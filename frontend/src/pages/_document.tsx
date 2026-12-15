import Document, { Html, Head, Main, NextScript } from 'next/document';

import config from '@/utils/constants/config.constants';

const APP_NAME = 'Cafe';
const APP_DESCRIPTION = 'App description here';

class MyDocument extends Document {
  render() {
    return (
      <Html lang={config.locale}>
        <Head>
          <meta name="application-name" content={APP_NAME} />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />
          <meta name="apple-mobile-web-app-title" content={APP_NAME} />
          <meta name="description" content={APP_DESCRIPTION} />
          <meta name="format-detection" content="telephone=no" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="theme-color" content="#FFFFFF" />

          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/icons/apple-touch-icon.png"
          />
          <link rel="manifest" href="/manifest.json" />
          <link rel="shortcut icon" href="/favicon.ico" />
        </Head>
        <body>
          <Main />
          <NextScript />
          <div id="myportal" />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
