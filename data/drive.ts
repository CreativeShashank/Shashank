import mediaCacheJson from './media-cache.json';

type MediaCache = {
  files: Record<string, string>;
};

const cache = mediaCacheJson as MediaCache;
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY ??
  new URL(Object.values(cache.files)[0]).searchParams.get('key') ?? '';

/** Stream a public Drive file directly through the Drive API. */
function driveFileUrl(fileId: string): string {
  return cache.files[fileId] ?? `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${apiKey}`;
}

/** Direct Drive API URL for a still image. */
export const driveImageUrl = driveFileUrl;

export function driveVideoUrl(fileId: string): string {
  return driveFileUrl(fileId).replace('googleapis.com/drive/', 'googleapis.com/download/drive/');
}

/** Direct video URL with a media fragment so the browser shows a real frame. */
export function driveFrameUrl(fileId: string, seconds = 6): string {
  return `${driveVideoUrl(fileId)}#t=${seconds}`;
}
