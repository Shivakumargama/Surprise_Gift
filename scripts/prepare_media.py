import json
import math
import os
import re
import shutil
import struct
import subprocess
import wave
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMAGE_DIRS = [ROOT / "surprise", ROOT / "images"]
VIDEO_DIRS = [ROOT / "Surprie videos", ROOT / "videos"]
AUDIO_DIRS = [ROOT / "music", ROOT / "audio"]

OUT_PUBLIC_MEDIA = ROOT / "public" / "media"
OUT_IMAGES = OUT_PUBLIC_MEDIA / "images"
OUT_THUMBS = OUT_PUBLIC_MEDIA / "thumbs"
OUT_VIDEOS = OUT_PUBLIC_MEDIA / "videos"
OUT_POSTERS = OUT_PUBLIC_MEDIA / "video-posters"
OUT_AUDIO = OUT_PUBLIC_MEDIA / "audio"
OUT_MANIFEST = ROOT / "src" / "generated" / "mediaManifest.ts"

SUPPORTED_IMAGES = {".jpg", ".jpeg", ".png", ".webp", ".avif"}
SUPPORTED_VIDEOS = {".mp4", ".webm", ".mov"}
SUPPORTED_AUDIO = {".mp3", ".wav", ".ogg", ".m4a", ".aac"}


def safe_slug(name: str) -> str:
    stem = Path(name).stem
    slug = re.sub(r"[^a-zA-Z0-9_-]+", "-", stem).strip("-").lower()
    return slug or "media"


def extract_date_sort_key(filename: str) -> tuple[str, str]:
    # Extract YYYYMMDD if present in filename for chronological ordering
    m = re.search(r"(20\d{2})[-_]?(\d{2})[-_]?(\d{2})", filename)
    if m:
        return (f"{m.group(1)}-{m.group(2)}-{m.group(3)}", filename.lower())
    return ("9999-99-99", filename.lower())


def format_month_label(filename: str) -> str | None:
    m = re.search(r"(20\d{2})[-_]?(\d{2})[-_]?(\d{2})", filename)
    if not m:
        return None
    year, month, _ = m.groups()
    months = {
        "01": "January", "02": "February", "03": "March", "04": "April",
        "05": "May", "06": "June", "07": "July", "08": "August",
        "09": "September", "10": "October", "11": "November", "12": "December",
    }
    if month in months:
        return f"{months[month]} {year}"
    return None


def needs_update(src: Path, dst: Path) -> bool:
    if not dst.exists():
        return True
    return src.stat().st_mtime > dst.stat().st_mtime


def process_images() -> tuple[list[dict[str, Any]], list[dict[str, str]]]:
    OUT_IMAGES.mkdir(parents=True, exist_ok=True)
    OUT_THUMBS.mkdir(parents=True, exist_ok=True)

    discovered: list[Path] = []
    unsupported: list[dict[str, str]] = []
    seen_names: set[str] = set()

    for folder in IMAGE_DIRS:
        if not folder.exists():
            continue
        for item in sorted(folder.iterdir(), key=lambda p: extract_date_sort_key(p.name)):
            if not item.is_file():
                continue
            ext = item.suffix.lower()
            if ext in SUPPORTED_IMAGES:
                if item.name not in seen_names:
                    seen_names.add(item.name)
                    discovered.append(item)
            else:
                unsupported.append({
                    "filename": item.name,
                    "folder": folder.name,
                    "extension": ext or "(none)",
                    "reason": "Unsupported browser image format",
                })

    discovered.sort(key=lambda p: extract_date_sort_key(p.name))
    items: list[dict[str, Any]] = []

    for idx, src in enumerate(discovered, start=1):
        ext = src.suffix.lower()
        out_ext = ".png" if ext == ".png" else ".jpg"
        base_slug = safe_slug(src.name)
        out_name = f"{idx:02d}-{base_slug}{out_ext}"
        thumb_name = f"{idx:02d}-{base_slug}-thumb.jpg"

        dst_full = OUT_IMAGES / out_name
        dst_thumb = OUT_THUMBS / thumb_name

        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im)
            orig_w, orig_h = im.size

            # Full web-ready image (preserve quality, cap at 2048px long edge)
            if needs_update(src, dst_full):
                full_im = im.copy()
                if max(full_im.size) > 2048:
                    full_im.thumbnail((2048, 2048), Image.Resampling.LANCZOS)
                if out_ext == ".png":
                    full_im.save(dst_full, format="PNG", optimize=True)
                else:
                    if full_im.mode in ("RGBA", "P", "LA"):
                        full_im = full_im.convert("RGB")
                    full_im.save(dst_full, format="JPEG", quality=90, optimize=True, progressive=True)

            # Gallery thumbnail (760px max width, high clarity)
            if needs_update(src, dst_thumb):
                thumb_im = im.copy()
                if thumb_im.mode in ("RGBA", "P", "LA"):
                    thumb_im = thumb_im.convert("RGB")
                thumb_im.thumbnail((760, 1080), Image.Resampling.LANCZOS)
                thumb_im.save(dst_thumb, format="JPEG", quality=84, optimize=True, progressive=True)

        # Read final saved dimensions
        with Image.open(dst_full) as final_im:
            w, h = final_im.size

        orientation = "landscape" if w > h * 1.08 else ("portrait" if h > w * 1.08 else "square")
        month_label = format_month_label(src.name)

        items.append({
            "id": f"photo-{idx:02d}",
            "index": idx,
            "label": f"Memory #{idx:02d}",
            "filename": src.name,
            "src": f"/media/images/{out_name}",
            "thumbSrc": f"/media/thumbs/{thumb_name}",
            "width": w,
            "height": h,
            "originalWidth": orig_w,
            "originalHeight": orig_h,
            "orientation": orientation,
            "dateHint": month_label,
        })

    return items, unsupported


def probe_video(path: Path) -> tuple[int, int, float, str, str, str]:
    try:
        cmd = [
            "ffprobe", "-v", "error",
            "-show_entries", "stream=codec_type,codec_name,pix_fmt,width,height,duration",
            "-show_entries", "format=duration",
            "-of", "json",
            str(path),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, check=True)
        data = json.loads(res.stdout)
        streams = data.get("streams") or []
        v_stream = next((s for s in streams if s.get("codec_type") == "video"), {})
        a_stream = next((s for s in streams if s.get("codec_type") == "audio"), {})
        fmt = data.get("format") or {}
        w = int(v_stream.get("width") or 1280)
        h = int(v_stream.get("height") or 720)
        dur = float(v_stream.get("duration") or fmt.get("duration") or 0.0)
        v_codec = str(v_stream.get("codec_name") or "")
        pix_fmt = str(v_stream.get("pix_fmt") or "")
        a_codec = str(a_stream.get("codec_name") or "")
        return w, h, round(dur, 1), v_codec, pix_fmt, a_codec
    except Exception:
        return 1280, 720, 0.0, "", "", ""


def is_browser_compatible_h264(v_codec: str, pix_fmt: str, a_codec: str) -> bool:
    return v_codec == "h264" and pix_fmt == "yuv420p" and (a_codec in ("", "aac", "mp3"))


def process_videos() -> tuple[list[dict[str, Any]], list[dict[str, str]]]:
    OUT_VIDEOS.mkdir(parents=True, exist_ok=True)
    OUT_POSTERS.mkdir(parents=True, exist_ok=True)

    discovered: list[Path] = []
    unsupported: list[dict[str, str]] = []
    seen_names: set[str] = set()

    for folder in VIDEO_DIRS:
        if not folder.exists():
            continue
        for item in sorted(folder.iterdir(), key=lambda p: extract_date_sort_key(p.name)):
            if not item.is_file():
                continue
            ext = item.suffix.lower()
            if ext in SUPPORTED_VIDEOS:
                if item.name not in seen_names:
                    seen_names.add(item.name)
                    discovered.append(item)
            else:
                unsupported.append({
                    "filename": item.name,
                    "folder": folder.name,
                    "extension": ext or "(none)",
                    "reason": "Unsupported browser video format",
                })

    discovered.sort(key=lambda p: extract_date_sort_key(p.name))
    items: list[dict[str, Any]] = []

    for idx, src in enumerate(discovered, start=1):
        ext = src.suffix.lower()
        base_slug = safe_slug(src.name)
        out_name = f"video-{idx:02d}-{base_slug}.mp4"
        poster_name = f"video-{idx:02d}-{base_slug}.jpg"

        dst_video = OUT_VIDEOS / out_name
        dst_poster = OUT_POSTERS / poster_name

        # Also re-encode if existing output video is not H.264 + yuv420p (e.g., HEVC)
        existing_needs_transcode = False
        if dst_video.exists():
            _, _, _, dst_vcodec, dst_pix, dst_acodec = probe_video(dst_video)
            if not is_browser_compatible_h264(dst_vcodec, dst_pix, dst_acodec):
                existing_needs_transcode = True

        if needs_update(src, dst_video) or existing_needs_transcode:
            _, _, _, src_vcodec, src_pix, src_acodec = probe_video(src)
            if ext == ".mp4" and is_browser_compatible_h264(src_vcodec, src_pix, src_acodec):
                try:
                    subprocess.run(
                        ["ffmpeg", "-y", "-i", str(src), "-c", "copy", "-movflags", "+faststart", str(dst_video)],
                        capture_output=True,
                        check=True,
                    )
                except Exception:
                    shutil.copy2(src, dst_video)
            else:
                # Transcode HEVC/yuvj420p/other formats into universal browser H.264 + AAC MP4
                try:
                    subprocess.run(
                        [
                            "ffmpeg", "-y", "-i", str(src),
                            "-c:v", "libx264", "-preset", "fast", "-crf", "21",
                            "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.1",
                            "-c:a", "aac", "-b:a", "128k",
                            "-movflags", "+faststart",
                            str(dst_video),
                        ],
                        capture_output=True,
                        check=True,
                    )
                except Exception:
                    shutil.copy2(src, dst_video)

        w, h, dur, _, _, _ = probe_video(dst_video)

        if needs_update(src, dst_poster):
            seek = "0.6" if dur > 1.0 else "0.0"
            try:
                subprocess.run(
                    [
                        "ffmpeg", "-y", "-ss", seek, "-i", str(dst_video),
                        "-vframes", "1", "-q:v", "3",
                        "-vf", "scale='min(960,iw)':-2",
                        str(dst_poster),
                    ],
                    capture_output=True,
                    check=True,
                )
            except Exception:
                pass

        items.append({
            "id": f"video-{idx:02d}",
            "index": idx,
            "label": f"Moment #{idx:02d}",
            "filename": src.name,
            "src": f"/media/videos/{out_name}",
            "posterSrc": f"/media/video-posters/{poster_name}" if dst_poster.exists() else None,
            "width": w,
            "height": h,
            "durationSeconds": dur,
            "orientation": "landscape" if w >= h else "portrait",
            "dateHint": format_month_label(src.name),
        })

    return items, unsupported


def ensure_ambient_audio() -> dict[str, Any]:
    OUT_AUDIO.mkdir(parents=True, exist_ok=True)

    # Check if user provided a custom audio file in music/ or audio/
    for folder in AUDIO_DIRS:
        if folder.exists():
            for item in sorted(folder.iterdir()):
                if item.is_file() and item.suffix.lower() in SUPPORTED_AUDIO:
                    dst = OUT_AUDIO / item.name
                    if needs_update(item, dst):
                        shutil.copy2(item, dst)
                    return {
                        "src": f"/media/audio/{item.name}",
                        "title": item.stem.replace("-", " ").replace("_", " ").title(),
                        "isCustom": True,
                    }

    # Generate a gentle, soft dreamy ambient instrumental loop (warm piano/bell chords)
    mp3_dst = OUT_AUDIO / "dreamy-blue-theme.mp3"
    if mp3_dst.exists() and mp3_dst.stat().st_size > 10000:
        return {
            "src": "/media/audio/dreamy-blue-theme.mp3",
            "title": "Soft Blue Horizon (Instrumental)",
            "isCustom": False,
        }

    wav_tmp = OUT_AUDIO / "_temp_theme.wav"
    sr = 22050
    duration = 24.0
    n_samples = int(sr * duration)

    # Gentle Fmaj9 -> Dm9 -> Bbmaj7 -> Csus4 progression (6s each)
    chords = [
        (0.0, [174.61, 220.00, 261.63, 329.63, 392.00]),   # Fmaj9
        (6.0, [146.83, 220.00, 261.63, 329.63, 440.00]),   # Dm9
        (12.0, [116.54, 174.61, 220.00, 293.66, 349.23]),  # Bbmaj7
        (18.0, [130.81, 196.00, 261.63, 293.66, 392.00]),  # C9sus4
    ]

    # Gentle arpeggio bell notes over each chord
    arpeggios: list[tuple[float, float]] = []
    for start_t, notes in chords:
        pattern = [notes[1], notes[2], notes[3], notes[4], notes[2], notes[3]]
        for step, freq in enumerate(pattern):
            arpeggios.append((start_t + step * 0.95, freq * 2.0))

    samples = [0.0] * n_samples
    for i in range(n_samples):
        t = i / sr
        val = 0.0
        # Warm pad layer
        for start_t, notes in chords:
            local_t = t - start_t
            if -0.5 <= local_t < 6.5:
                # smooth cosine fade in/out for crossfading pads
                if local_t < 0:
                    env = 0.5 * (1.0 + math.cos(math.pi * (-local_t / 0.5)))
                elif local_t > 5.5:
                    env = 0.5 * (1.0 + math.cos(math.pi * ((local_t - 5.5) / 1.0)))
                else:
                    env = 1.0
                for idx_n, freq in enumerate(notes):
                    weight = 0.14 if idx_n < 3 else 0.08
                    val += env * weight * math.sin(2.0 * math.pi * freq * t)
                    val += env * (weight * 0.25) * math.sin(2.0 * math.pi * (freq * 2.0) * t)

        # Gentle celesta-like plucks
        for note_t, freq in arpeggios:
            dt = t - note_t
            if 0.0 <= dt < 3.2:
                attack = min(1.0, dt / 0.06)
                decay = math.exp(-dt * 1.45)
                val += 0.11 * attack * decay * (
                    math.sin(2.0 * math.pi * freq * dt)
                    + 0.18 * math.sin(2.0 * math.pi * freq * 2.0 * dt)
                )

        # Global seamless loop edge fade
        loop_env = 1.0
        if t < 0.4:
            loop_env = t / 0.4
        elif t > duration - 0.4:
            loop_env = (duration - t) / 0.4

        samples[i] = max(-0.85, min(0.85, val * loop_env * 0.42))

    with wave.open(str(wav_tmp), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for s in samples:
            frames.extend(struct.pack("<h", int(s * 32767)))
        wf.writeframes(bytes(frames))

    try:
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(wav_tmp), "-codec:a", "libmp3lame", "-qscale:a", "4", str(mp3_dst)],
            capture_output=True,
            check=True,
        )
        wav_tmp.unlink(missing_ok=True)
        return {
            "src": "/media/audio/dreamy-blue-theme.mp3",
            "title": "Soft Blue Horizon (Instrumental)",
            "isCustom": False,
        }
    except Exception:
        wav_dst = OUT_AUDIO / "dreamy-blue-theme.wav"
        wav_tmp.replace(wav_dst)
        return {
            "src": "/media/audio/dreamy-blue-theme.wav",
            "title": "Soft Blue Horizon (Instrumental)",
            "isCustom": False,
        }


def main() -> None:
    images, unsupported_images = process_images()
    videos, unsupported_videos = process_videos()
    audio = ensure_ambient_audio()

    OUT_MANIFEST.parent.mkdir(parents=True, exist_ok=True)

    manifest = {
        "generated": True,
        "images": images,
        "videos": videos,
        "audio": audio,
        "unsupportedFiles": unsupported_images + unsupported_videos,
    }

    ts_content = f"""// Auto-generated by scripts/prepare_media.py at build time.
// Do not edit manually; add files to surprise/ or Surprie videos/ and rebuild.

export interface MediaImage {{
  id: string;
  index: number;
  label: string;
  filename: string;
  src: string;
  thumbSrc: string;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  orientation: 'landscape' | 'portrait' | 'square';
  dateHint: string | null;
}}

export interface MediaVideo {{
  id: string;
  index: number;
  label: string;
  filename: string;
  src: string;
  posterSrc: string | null;
  width: number;
  height: number;
  durationSeconds: number;
  orientation: 'landscape' | 'portrait';
  dateHint: string | null;
}}

export interface MediaAudio {{
  src: string;
  title: string;
  isCustom: boolean;
}}

export interface UnsupportedMedia {{
  filename: string;
  folder: string;
  extension: string;
  reason: string;
}}

export const MEDIA_MANIFEST: {{
  generated: boolean;
  images: MediaImage[];
  videos: MediaVideo[];
  audio: MediaAudio;
  unsupportedFiles: UnsupportedMedia[];
}} = {json.dumps(manifest, indent=2)};
"""

    OUT_MANIFEST.write_text(ts_content, encoding="utf-8")
    print(
        f"[prepare_media] Processed {len(images)} images, {len(videos)} videos, "
        f"skipped {len(manifest['unsupportedFiles'])} unsupported files."
    )


if __name__ == "__main__":
    main()
