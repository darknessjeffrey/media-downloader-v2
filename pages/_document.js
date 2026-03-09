import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="Free video downloader for YouTube, TikTok, Instagram, and Facebook. Download videos in highest quality." />
        <meta name="keywords" content="video downloader, youtube downloader, tiktok downloader, instagram downloader, facebook downloader" />
        <meta property="og:title" content="VaultDL – Free Video Downloader" />
        <meta property="og:description" content="Download videos from YouTube, TikTok, Instagram, and Facebook for free." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
