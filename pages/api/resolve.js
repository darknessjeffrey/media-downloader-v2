/**
 * /api/resolve  – unified video resolver using cobalt.tools (free, open-source)
 * Supports: YouTube, TikTok, Instagram (reels/stories/highlights), Facebook, Twitter/X, etc.
 */

export const config = { api: { bodyParser: true } };

// Multiple cobalt instances for fallback reliability
const COBALT_INSTANCES = [
  'https://cobalt.api.timelessnesses.me',
  'https://cob.friiiiend.xyz',
  'https://cobalt.seev.es',
  'https://cobalt-api.ayo.tf',
];

const PLATFORM_CONFIG = {
  youtube: {
    qualities: ['144', '360', '480', '720', '1080', '1440', '2160', 'max'],
    defaultQuality: '1080',
    audioFormats: ['mp3', 'ogg', 'wav', 'opus'],
    defaultAudioFormat: 'mp3',
  },
  tiktok: {
    qualities: ['max'],
    defaultQuality: 'max',
    audioFormats: ['mp3'],
    defaultAudioFormat: 'mp3',
  },
  instagram: {
    qualities: ['max'],
    defaultQuality: 'max',
    audioFormats: ['mp3'],
    defaultAudioFormat: 'mp3',
  },
  facebook: {
    qualities: ['max'],
    defaultQuality: 'max',
    audioFormats: ['mp3'],
    defaultAudioFormat: 'mp3',
  },
};

function detectPlatform(url) {
  if (/youtube\.com|youtu\.be/i.test(url)) return 'youtube';
  if (/tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com/i.test(url)) return 'tiktok';
  if (/instagram\.com|instagr\.am/i.test(url)) return 'instagram';
  if (/facebook\.com|fb\.com|fb\.watch|web\.facebook/i.test(url)) return 'facebook';
  if (/twitter\.com|x\.com/i.test(url)) return 'twitter';
  return 'other';
}

async function callCobalt(instance, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`${instance}/`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'VaultDL/1.0',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = await res.json();
    if (data?.status === 'error' || data?.error) return null;
    return data;
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

async function resolveWithFallback(payload) {
  for (const instance of COBALT_INSTANCES) {
    const result = await callCobalt(instance, payload);
    if (result) return result;
  }
  return null;
}

function buildDownloads(cobaltResponse, platform, audioOnly, audioFormat) {
  const downloads = [];

  if (!cobaltResponse) return downloads;

  const { status, url, urls, filename, picker } = cobaltResponse;

  if (status === 'redirect' || status === 'tunnel') {
    downloads.push({
      label: audioOnly
        ? `Audio – ${audioFormat?.toUpperCase() || 'MP3'}`
        : platform === 'youtube'
          ? 'Video (selected quality)'
          : 'Video – Best Quality',
      url,
      filename: filename || (audioOnly ? `audio.${audioFormat || 'mp3'}` : 'video.mp4'),
      type: audioOnly ? 'audio' : 'video',
      primary: true,
    });
  }

  // Picker = carousel / multiple items (Instagram albums, etc.)
  if (status === 'picker' && picker?.length) {
    picker.forEach((item, i) => {
      downloads.push({
        label: item.type === 'photo'
          ? `Image ${i + 1}`
          : `Video ${i + 1}`,
        url: item.url,
        thumb: item.thumb,
        filename: `item_${i + 1}.${item.type === 'photo' ? 'jpg' : 'mp4'}`,
        type: item.type === 'photo' ? 'image' : 'video',
        primary: i === 0,
      });
    });
    // Also include audio track if present
    if (cobaltResponse.audio) {
      downloads.push({
        label: 'Background Audio',
        url: cobaltResponse.audio,
        filename: 'audio.mp3',
        type: 'audio',
        primary: false,
      });
    }
  }

  return downloads;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const {
    url,
    platform: forcePlatform,
    quality = 'max',
    audioOnly = false,
    audioFormat = 'mp3',
    noWatermark = true,
  } = req.body || {};

  if (!url?.trim()) return res.status(400).json({ error: 'URL is required' });

  const platform = forcePlatform || detectPlatform(url.trim());

  const payload = {
    url: url.trim(),
    videoQuality: quality,
    downloadMode: audioOnly ? 'audio' : 'auto',
    filenameStyle: 'pretty',
    audioFormat: audioFormat || 'mp3',
    ...(platform === 'tiktok' && noWatermark ? { tiktokFullAudio: true } : {}),
    ...(platform === 'instagram' ? {} : {}),
  };

  try {
    const cobaltData = await resolveWithFallback(payload);

    if (!cobaltData) {
      return res.status(502).json({
        error: 'Could not fetch media. Make sure the content is public and the URL is correct.',
        tip: platform === 'instagram'
          ? 'Instagram stories/highlights require the link to be public.'
          : platform === 'facebook'
            ? 'Only public Facebook videos are supported.'
            : undefined,
      });
    }

    const downloads = buildDownloads(cobaltData, platform, audioOnly, audioFormat);

    if (!downloads.length) {
      return res.status(404).json({ error: 'No downloadable media found in this URL.' });
    }

    return res.status(200).json({
      success: true,
      platform,
      downloads,
      meta: {
        status: cobaltData.status,
        isMultiple: cobaltData.status === 'picker',
      },
    });
  } catch (err) {
    console.error('[Resolve Error]', err);
    return res.status(500).json({ error: 'Internal server error. Please try again.' });
  }
}
