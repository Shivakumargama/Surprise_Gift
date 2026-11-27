import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MEDIA_MANIFEST } from '../generated/mediaManifest';

interface MusicControllerProps {
  hasEntered: boolean;
}

const SESSION_PREF_KEY = 'gundamma_music_muted';

export function MusicController({ hasEntered }: MusicControllerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [audioFailed, setAudioFailed] = useState(false);
  const attemptedAutoStart = useRef(false);

  // Start soft instrumental only after user interacts / enters
  useEffect(() => {
    if (!hasEntered || attemptedAutoStart.current || audioFailed) return;
    attemptedAutoStart.current = true;

    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.35;
    el.muted = isMuted;

    if (!isMuted) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser may block if gesture timing expired; user can tap Play button anytime
          setIsPlaying(false);
        });
    }
  }, [hasEntered, isMuted, audioFailed]);

  const togglePlayPause = async () => {
    const el = audioRef.current;
    if (!el || audioFailed) return;

    if (el.paused) {
      try {
        el.volume = 0.35;
        await el.play();
        setIsPlaying(true);
        if (isMuted) {
          el.muted = false;
          setIsMuted(false);
          try {
            sessionStorage.setItem(SESSION_PREF_KEY, 'false');
          } catch {
            // ignore storage errors
          }
        }
      } catch {
        setAudioFailed(true);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = audioRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      sessionStorage.setItem(SESSION_PREF_KEY, String(nextMuted));
    } catch {
      // ignore storage errors
    }
    if (el) {
      el.muted = nextMuted;
      if (!nextMuted && el.paused && !audioFailed) {
        el.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  return (
    <div className="fixed right-3 bottom-20 z-50 sm:right-5 sm:bottom-5">
      <audio
        ref={audioRef}
        src={MEDIA_MANIFEST.audio.src}
        loop
        preload="none"
        onError={() => setAudioFailed(true)}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="glass-blue flex items-center gap-2 rounded-full px-3 py-2 shadow-2xl">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full bg-sky-400/20 text-sky-200 ${
            isPlaying && !isMuted ? 'animate-pulse' : ''
          }`}
          title={MEDIA_MANIFEST.audio.title}
        >
          <Music className="h-3.5 w-3.5" />
        </span>

        <span className="hidden max-w-[140px] truncate text-xs font-medium text-sky-100/90 md:inline">
          {audioFailed ? 'Audio unavailable' : MEDIA_MANIFEST.audio.title}
        </span>

        {!audioFailed && (
          <>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-200/25 bg-sky-500/25 text-white transition hover:bg-sky-500/45"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-200/20 bg-white/5 text-sky-100 transition hover:bg-sky-500/30"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
