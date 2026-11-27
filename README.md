# A Little World for Gundamma ❤️

A dreamy, blue-themed interactive friendship storybook and memory museum dedicated to **Shilpa (Gundamma)** — built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## Automatic Media Pipeline

This project automatically discovers and prepares all supported media at build time using [`scripts/prepare_media.py`](scripts/prepare_media.py) (which runs automatically on `npm run dev` and `npm run build` via `predev` and `prebuild`):

- **Images** scanned from `surprise/` (and `images/` if present): supports `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (unsupported formats such as `.dng` are gracefully skipped).
  - Auto-orients EXIF metadata, preserves original aspect ratios (never crops faces), generates crisp web-optimized images in `public/media/images/` and fast gallery thumbnails in `public/media/thumbs/`.
- **Videos** scanned from `Surprie videos/` (and `videos/` if present): supports `.mp4`, `.webm`, `.mov`.
  - Fast-starts `.mp4` streams and extracts video poster frames into `public/media/video-posters/`.
- **Background Music**:
  - By default, a soft ambient instrumental loop (`Soft Blue Horizon`) is generated into `public/media/audio/dreamy-blue-theme.mp3`.
  - To use your own licensed audio file (`.mp3`, `.wav`, `.ogg`, `.m4a`), create a `music/` folder in the project root, place your audio file inside it, and re-run `npm run build`.
- **Generated Manifest**: `src/generated/mediaManifest.ts` is created automatically so zero browser-side folder scanning is required.

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

---

## Deployment & Privacy Notes

- **Static Hosting**: Deploy the generated `dist/` folder directly to **Vercel**, **Netlify**, or **Cloudflare Pages** (Build command: `npm run build`, Output directory: `dist`).
  - Note: Ensure Python 3 (with `Pillow`) and `ffmpeg` are available if running `prebuild` in CI, OR commit `public/media/` and `src/generated/mediaManifest.ts` after running `npm run prepare:media` locally and use `npx tsc -b && vite build` on the hosting platform.
- **Privacy**: This site does not use passwords, backend databases, or API keys. Anyone who has the deployed shareable link can view the website and the photos/videos included in the build.
