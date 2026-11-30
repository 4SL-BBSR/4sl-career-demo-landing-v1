import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { IconPlayerPlayFilled } from '@tabler/icons-react';
import { VIDEO_POSTER, VIDEO_URL } from '../config';

const isFileVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(VIDEO_URL);

/**
 * Programme video that plays in place. Shows the thumbnail with a play button until started.
 * Parent can call ref.current.play() (e.g. from a "Watch the video" button).
 */
const InlineVideo = forwardRef(function InlineVideo({ className = '' }, ref) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  useImperativeHandle(ref, () => ({ play }));

  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-3xl bg-brand-950 ${className}`}>
      {isFileVideo ? (
        <video
          ref={videoRef}
          src={VIDEO_URL}
          poster={VIDEO_POSTER}
          className="h-full w-full object-cover"
          controls={started}
          playsInline
          preload="metadata"
        />
      ) : (
        started && (
          <iframe
            src={VIDEO_URL}
            title="Career 360° programme video"
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )
      )}

      {!started && (
        <button
          type="button"
          onClick={play}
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
      )}
    </div>
  );
});

export default InlineVideo;
