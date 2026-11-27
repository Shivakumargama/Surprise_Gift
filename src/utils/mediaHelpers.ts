import { MEDIA_MANIFEST, type MediaImage } from '../generated/mediaManifest';

/**
 * Find an image by exact or partial filename from the build-time manifest,
 * falling back safely to an available image at fallbackIndex so no image path ever breaks.
 */
export function pickImage(preferredFilename?: string, fallbackIndex = 0): MediaImage | undefined {
  const images = MEDIA_MANIFEST.images;
  if (images.length === 0) return undefined;

  if (preferredFilename) {
    const exact = images.find((img) => img.filename === preferredFilename);
    if (exact) return exact;

    const lower = preferredFilename.toLowerCase();
    const partial = images.find((img) => img.filename.toLowerCase().includes(lower));
    if (partial) return partial;
  }

  return images[Math.abs(fallbackIndex) % images.length];
}

/**
 * Pick multiple verified images by filenames, filling any missing slots without duplicates.
 */
export function pickImages(preferredFilenames: string[], count: number): MediaImage[] {
  const images = MEDIA_MANIFEST.images;
  if (images.length === 0) return [];

  const chosen: MediaImage[] = [];
  const usedIds = new Set<string>();

  for (const name of preferredFilenames) {
    const found = images.find((img) => img.filename === name && !usedIds.has(img.id));
    if (found) {
      chosen.push(found);
      usedIds.add(found.id);
    }
    if (chosen.length >= count) return chosen;
  }

  for (const img of images) {
    if (!usedIds.has(img.id)) {
      chosen.push(img);
      usedIds.add(img.id);
    }
    if (chosen.length >= count) break;
  }

  return chosen;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
