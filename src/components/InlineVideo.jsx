import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { IconPlayerPlayFilled, IconVolume, IconVolumeOff, IconX } from '@tabler/icons-react';
import { VIDEO_POSTER, VIDEO_URL } from '../config';

const isFileVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(VIDEO_URL);

/** Large screen with a mouse/trackpad — phones and tablets don't autoplay (saves mobile data). */
const isDesktop = () => window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;

/** Run `fn` once the page has fully loaded and the browser is idle, so the video never blocks the page. */
function whenPageIdle(fn) {
  let cancelled = false;
  const run = () => {
    if (cancelled) return;
    if ('requestIdleCallback' in window) window.requestIdleCallback(() => !cancelled && fn(), { timeout: 2000 });
    else setTimeout(() => !cancelled && fn(), 300);
  };
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener('load', run);
  };
}

/**
 * Programme video for the hero.
 *  - Desktop only: autoplays once the page has loaded, with sound when the browser allows it;
 *    otherwise a silent preview plays, and at the first click / key press it restarts from 0:00 with sound.
 *  - Nothing is downloaded before that (preload="none"), so the page renders first.
 *  - While playing, scrolling the hero out of view floats the video in the bottom-right corner
 *    (small on mobile). The float can be muted/unmuted or closed.
 *  - Parent can call ref.current.play() to start with sound (e.g. "Watch the video" button).
 */
const InlineVideo = forwardRef(function InlineVideo({ className = '' }, ref) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const previewRef = useRef(false); // true while the silent (muted) autoplay preview is running

  const floating = isFileVideo && started && playing && !inView && !dismissed;

  // 1. Desktop only: autoplay after the page is loaded — with sound if the browser allows it.
  //    Browsers block autoplay with sound until the visitor has interacted with the site, so if that
  //    is refused we start muted and switch the sound on at the visitor's first click / key press.
  useEffect(() => {
    if (!isFileVideo || !isDesktop()) return undefined;
    let removeUnmuteListeners = () => {};

    const cancelIdle = whenPageIdle(async () => {
      const v = videoRef.current;
      if (!v || !v.paused) return;
      try {
        v.muted = false;
        await v.play();
        // Some browsers accept play() with sound and then pause the video right away.
        // Check it is really playing before treating it as a success.
        await new Promise((r) => setTimeout(r, 400));
        if (v.paused) throw new Error('paused by browser autoplay policy');
        setMuted(false); // set directly: no 'volumechange' fires if the element was never muted
        setStarted(true);
        return;
      } catch {
        /* sound blocked — fall back to muted */
      }
      try {
        // Silent preview until the visitor interacts; then it restarts from 0:00 with sound.
        v.muted = true;
        await v.play();
        previewRef.current = true;
        setMuted(true);
        setStarted(true);
        const startWithSound = (e) => {
          const el = e.target instanceof Element ? e.target : null;
          const onVideo = el && wrapRef.current?.contains(el);
          // Ignore buttons, links, form fields and dialogs elsewhere on the page (e.g. Enroll Now),
          // so the video doesn't start loudly behind the checkout form.
          if (!onVideo && el?.closest('a, button, input, textarea, select, label, [role="dialog"]')) return;
          removeUnmuteListeners();
          if (previewRef.current) restartWithSound();
        };
        const events = ['pointerdown', 'keydown'];
        events.forEach((ev) => window.addEventListener(ev, startWithSound, { capture: true }));
        removeUnmuteListeners = () =>
          events.forEach((ev) => window.removeEventListener(ev, startWithSound, { capture: true }));
      } catch {
        /* autoplay fully blocked — the thumbnail + play button stays */
      }
    });

    return () => {
      cancelIdle();
      removeUnmuteListeners();
    };
  }, []);

  // 2. Track whether the hero slot is on screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 3. Keep React state in sync with the <video> element.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVolume = () => setMuted(v.muted);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onPause);
    v.addEventListener('volumechange', onVolume);
    return () => {
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onPause);
      v.removeEventListener('volumechange', onVolume);
    };
  }, []);

  // Leaves the silent preview: rewind to the start so the visitor hears the video from 0:00.
  function restartWithSound() {
    const v = videoRef.current;
    if (!v) return;
    previewRef.current = false;
    v.currentTime = 0;
    v.muted = false;
    setMuted(false);
    v.play().catch(() => {});
  }

  const playWithSound = () => {
    setStarted(true);
    setDismissed(false);
    if (previewRef.current) {
      restartWithSound();
      return;
    }
    const v = videoRef.current;
    if (v) {
      v.muted = false;
      setMuted(false);
      v.play().catch(() => {});
    }
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    const v = videoRef.current;
    if (previewRef.current) {
      restartWithSound();
      return;
    }
    if (v) {
      v.muted = !v.muted;
      setMuted(v.muted);
    }
  };

  const closeFloat = (e) => {
    e.stopPropagation();
    setDismissed(true);
    videoRef.current?.pause();
  };

  useImperativeHandle(ref, () => ({ play: playWithSound }));

  if (!isFileVideo) {
    // Embed (YouTube/Vimeo) fallback: click to load the iframe.
    return (
      <div className={`relative aspect-video w-full overflow-hidden rounded-3xl bg-brand-950 ${className}`}>
        {started ? (
          <iframe
            src={VIDEO_URL}
            title="Career 360° programme video"
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <PosterButton onClick={() => setStarted(true)} />
        )}
      </div>
    );
  }

  return (
    // The slot keeps its size in the hero while the video floats, so the layout never jumps.
    <div ref={wrapRef} className={`relative aspect-video w-full rounded-3xl bg-brand-50 ${floating ? '' : className}`}>
      <div
        className={
          floating
            ? 'fixed bottom-[84px] right-3 z-[60] aspect-video w-[170px] overflow-hidden rounded-xl bg-black shadow-2xl ring-1 ring-black/10 sm:w-[260px] md:bottom-5 md:right-5 md:w-[360px] md:rounded-2xl'
            : 'absolute inset-0 overflow-hidden rounded-3xl bg-brand-950'
        }
      >
        <video
          ref={videoRef}
          src={VIDEO_URL}
          poster={VIDEO_POSTER}
          className="h-full w-full object-cover"
          controls={started && !floating && !muted}
          playsInline
          muted
          preload="none"
          onClick={floating ? toggleMute : undefined}
        />

        {/* Before playback: thumbnail with play button */}
        {!started && <PosterButton onClick={playWithSound} />}

        {/* Muted autoplay in the hero: unmute prompt */}
        {started && !floating && muted && (
          <button
            type="button"
            onClick={playWithSound}
            className="absolute inset-0 flex cursor-pointer items-end justify-start border-0 bg-transparent p-3"
            aria-label="Play video with sound"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
              <IconVolume size={15} /> Click to play with sound
            </span>
          </button>
        )}

        {/* Floating mini-player controls */}
        {floating && (
          <>
            <button
              type="button"
              onClick={closeFloat}
              aria-label="Close video"
              className="absolute right-1.5 top-1.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 bg-black/60 text-white backdrop-blur"
            >
              <IconX size={15} />
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="absolute bottom-1.5 left-1.5 flex h-7 cursor-pointer items-center gap-1 rounded-full border-0 bg-black/60 px-2 text-[11px] font-medium text-white backdrop-blur"
            >
              {muted ? <IconVolumeOff size={15} /> : <IconVolume size={15} />}
              <span className="hidden sm:inline">{muted ? 'Unmute' : 'Mute'}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
});

function PosterButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Play programme video"
      className="group absolute inset-0 flex cursor-pointer items-center justify-center border-0 bg-cover bg-center p-0 text-white"
      style={{ backgroundImage: `url(${VIDEO_POSTER})` }}
    >
      <span className="absolute inset-0 bg-brand-950/15 transition group-hover:bg-brand-950/30" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-800 text-white shadow-xl ring-8 ring-white/40 transition group-hover:scale-105">
        <IconPlayerPlayFilled size={26} />
      </span>
      <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium backdrop-blur">
        ▶ Watch before you enrol · 10 min
      </span>
    </button>
  );
}

export default InlineVideo;
