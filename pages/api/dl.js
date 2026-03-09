/**
 * /api/dl  – proxy download endpoint
 * Forces browser to download instead of opening the video in a new tab.
 * Streams directly from source → no storage used.
 */

export const config = {
  api: {
    bodyParser: false,
    responseLimit: false,
  },
};

const ALLOWED_HOSTS = [
  'cobalt',
  'youtube',
  'googlevideo',
  'ytimg',
  'tiktok',
  'ttwm',
  'instagram',
  'cdninstagram',
  'facebook',
  'fbcdn',
  'twimg',
  'tikwm',
  'redd',
  'cdn.',
];

function isAllowedHost(urlStr) {
  try {
    const { hostname } = new URL(urlStr);
    return ALLOWED_HOSTS.some((h) => hostname.includes(h));
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  const { url, name } = req.query;

  if (!url) return res.status(400).send('Missing url');

  const decodedUrl = decodeURIComponent(url);

  if (!isAllowedHost(decodedUrl)) {
    return res.status(403).send('Host not allowed');
  }

  try {
    const upstream = await fetch(decodedUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.google.com/',
        'Accept': '*/*',
        'Accept-Encoding': 'identity',
        'Range': req.headers.range || '',
      },
    });

    if (!upstream.ok && upstream.status !== 206) {
      return res.status(upstream.status).send('Upstream error');
    }

    const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    const contentLength = upstream.headers.get('content-length');
    const contentRange = upstream.headers.get('content-range');

    const filename = decodeURIComponent(name || 'download.mp4').replace(/[^a-zA-Z0-9._\-\u0600-\u06FF ]/g, '_');

    // Force download
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', contentType);
    if (contentLength) res.setHeader('Content-Length', contentLength);
    if (contentRange) res.setHeader('Content-Range', contentRange);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Access-Control-Allow-Origin', '*');

    if (upstream.status === 206) res.status(206);

    // Stream the response
    if (upstream.body) {
      const reader = upstream.body.getReader();
      const pump = async () => {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const canContinue = res.write(value);
          if (!canContinue) {
            await new Promise((r) => res.once('drain', r));
          }
        }
        res.end();
      };
      await pump();
    } else {
      res.end();
    }
  } catch (err) {
    console.error('[Proxy Error]', err);
    if (!res.headersSent) res.status(500).send('Proxy error');
  }
}
