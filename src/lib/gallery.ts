/**
 * Auto-discovered gallery images from `src/assets/image/gallery/`.
 *
 * Uses Vite's build-time `import.meta.glob` so dropping any new image
 * (`.webp`, `.png`, `.jpg`, `.jpeg`, `.avif`, `.gif`) into the folder
 * automatically registers it across the main gallery overlay, the `/computer`
 * virtual filesystem, and the Windows/macOS Photos apps — no code edits needed.
 */

export interface GalleryImage {
  /** 1-based string identifier derived from the sorted order. */
  id: string;
  /** Original filename with extension (e.g. `6.webp`). */
  filename: string;
  /** Filename without extension (e.g. `6`). */
  name: string;
  /** Vite-resolved asset URL. */
  src: string;
}

const modules = import.meta.glob<string>(
  '../assets/image/gallery/*.{webp,png,jpg,jpeg,avif,gif}',
  { eager: true, import: 'default' },
);

/**
 * Natural numeric-aware comparator so `2.webp` sorts before `10.webp`.
 */
const naturalCompare = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

export const GALLERY_IMAGES: GalleryImage[] = Object.entries(modules)
  .sort(([pathA], [pathB]) => {
    const fileA = pathA.split('/').pop() ?? pathA;
    const fileB = pathB.split('/').pop() ?? pathB;
    return naturalCompare(fileA, fileB);
  })
  .map(([path, src], index) => {
    const filename = path.split('/').pop() ?? `${index + 1}.webp`;
    const name = filename.replace(/\.[^.]+$/, '');
    return {
      id: String(index + 1),
      filename,
      name,
      src,
    };
  });

/** Flat list of resolved image URLs in sorted order. */
export const GALLERY_SRCS: string[] = GALLERY_IMAGES.map((img) => img.src);
