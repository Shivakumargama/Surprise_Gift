import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Film,
  Loader2,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MEDIA_MANIFEST, type MediaVideo } from '../generated/mediaManifest';
import { formatDuration } from '../utils/mediaHelpers';
import { LotusDivider } from './LotusMotif';

export function VideoGallery() {
  const videos = MEDIA_MANIFEST.videos;
  const [selectedVideo, setSelectedVideo] = useState<MediaVideo | null>(videos[0] ?? null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(selectedVideo?.durationSeconds ?? 0);
    setVideoError(false);
    setIsBuffering(false);
  }, [selectedVideo?.id, selectedVideo?.durationSeconds]);

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el || videoError) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof DOMException && err.name === 'NotAllowedError') {
          el.muted = true;
          setIsMuted(true);
          try {
            await el.play();
            setIsPlaying(true);
          } catch {
            setIsPlaying(false);
          }
          return;
        }
        setVideoError(true);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (nextVol: number) => {
    const el = videoRef.current;
    setVolume(nextVol);
    if (el) {
      el.volume = nextVol;
      if (nextVol > 0 && isMuted) {
        el.muted = false;
        setIsMuted(false);
      }
    }
  };

  const handleSeek = (nextTime: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = async () => {
    const container = playerContainerRef.current;
    const el = videoRef.current;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container?.requestFullscreen) {
        await container.requestFullscreen();
      } else if (el && 'webkitEnterFullscreen' in el) {
        (el as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.();
      }
    } catch {
      // Fallback safely if fullscreen is blocked by browser
    }
  };

  if (videos.length === 0) return null;

  return (
    <section
      id="videos"
      className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-sky-300/85 uppercase">
          Moments in Motion 🎬
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
          Stories captured alive
        </h2>
        <LotusDivider label={`${videos.length} Videos`} />
      </motion.div>

      {/* Dark Cinematic Theater Player */}
      {selectedVideo && (
        <div
          ref={playerContainerRef}
          className="mt-10 overflow-hidden rounded-[2rem] border border-sky-300/20 bg-[#030816]/95 p-3 shadow-[0_30px_80px_-20px_rgba(2,8,23,0.9)] sm:p-5"
        >
          <div className="relative flex max-h-[70vh] min-h-[240px] w-full items-center justify-center overflow-hidden rounded-2xl bg-black">
            {videoError ? (
              <div className="flex flex-col items-center justify-center gap-3 p-10 text-center text-sky-100/80">
                <AlertCircle className="h-10 w-10 text-sky-300" />
                <p className="font-medium">Unable to play this video right now.</p>
                <p className="text-xs text-sky-200/60">
                  Please try selecting another moment below or check your connection.
                </p>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  key={selectedVideo.id}
                  src={selectedVideo.src}
                  poster={selectedVideo.posterSrc ?? undefined}
                  preload="metadata"
                  playsInline
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPlaying={() => setIsBuffering(false)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onWaiting={() => setIsBuffering(true)}
                  onCanPlay={() => setIsBuffering(false)}
                  onLoadedMetadata={(e) => {
                    const el = e.currentTarget;
                    el.volume = volume;
                    el.muted = isMuted;
                    setDuration(el.duration || selectedVideo.durationSeconds);
                  }}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onError={() => setVideoError(true)}
                  className="max-h-[66vh] w-full cursor-pointer object-contain"
                />

                {!isPlaying && !isBuffering && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play video"
                    className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-sky-200/50 bg-sky-500/80 text-white shadow-[0_0_35px_rgba(56,189,248,0.65)] backdrop-blur-md transition hover:scale-105"
                  >
                    <Play className="ml-1 h-7 w-7 fill-white" />
                  </button>
                )}

                {isBuffering && (
                  <div className="pointer-events-none absolute flex h-14 w-14 items-center justify-center rounded-full bg-slate-950/75 text-sky-200">
                    <Loader2 className="h-7 w-7 animate-spin" />
                  </div>
                )}
              </>
            )}
          </div>

          {/* Custom Player Controls */}
          <div className="mt-4 flex flex-col gap-3 px-1">
            <div className="flex items-center gap-3">
              <span className="w-10 text-right text-xs tabular-nums text-sky-200/75">
                {formatDuration(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={currentTime}
                onChange={(e) => handleSeek(Number(e.target.value))}
                aria-label="Seek video timeline"
                className="h-1.5 w-full cursor-pointer accent-sky-400"
              />
              <span className="w-10 text-xs tabular-nums text-sky-200/75">
                {formatDuration(duration)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-200/30 bg-sky-500/25 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-500/40"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-200/20 bg-white/5 text-sky-100 transition hover:bg-sky-500/25"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Video volume"
                  className="hidden h-1 w-20 cursor-pointer accent-sky-400 sm:block"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-sky-200/80">
                  {selectedVideo.label}
                  {selectedVideo.dateHint ? ` • ${selectedVideo.dateHint}` : ''}
                </span>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen video"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-200/20 bg-white/5 text-sky-100 transition hover:bg-sky-500/25"
                >
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Thumbnails Grid */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {videos.map((vid) => {
          const isActive = selectedVideo?.id === vid.id;
          return (
            <button
              key={vid.id}
              type="button"
              onClick={() => setSelectedVideo(vid)}
              className={`group overflow-hidden rounded-2xl border p-1.5 text-left transition ${
                isActive
                  ? 'border-sky-300 bg-sky-500/25 shadow-[0_0_25px_-5px_rgba(56,189,248,0.6)]'
                  : 'border-sky-200/15 bg-slate-950/55 hover:border-sky-300/45'
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-900">
                {vid.posterSrc ? (
                  <img
                    src={vid.posterSrc}
                    alt={vid.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sky-300/60">
                    <Film className="h-7 w-7" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute right-2 bottom-2 left-2 flex items-center justify-between text-[11px] font-medium text-white">
                  <span>{vid.label}</span>
                  <span className="rounded bg-black/55 px-1.5 py-0.5 tabular-nums">
                    {formatDuration(vid.durationSeconds)}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
