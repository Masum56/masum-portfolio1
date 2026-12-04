import { useEffect, useRef, useState } from "react";
import type HlsType from "hls.js";

interface VideoBackgroundProps {
  src: string;
  reducedMotion?: boolean;
}

export function VideoBackground({ src, reducedMotion = false }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasVideo, setHasVideo] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion) return;

    const video = videoRef.current;
    if (!video) return;

    let hls: HlsType | null = null;
    let cancelled = false;

    const handleCanPlay = () => {
      if (!cancelled) {
        setHasVideo(true);
      }
    };

    const handleError = () => {
      if (!cancelled) {
        setFailed(true);
        setHasVideo(false);
      }
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("error", handleError);

    void (async () => {
      try {
        const { default: Hls } = await import("hls.js");
        if (cancelled) return;

        if (Hls.isSupported()) {
          hls = new Hls({
            enableWorker: true,
            lowLatencyMode: false,
            maxBufferLength: 20,
          });

          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (data.fatal && !cancelled) {
              setFailed(true);
              setHasVideo(false);
              hls?.destroy();
              hls = null;
            }
          });

          hls.loadSource(src);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            void video.play().catch(() => {
              // Autoplay may be restricted; static fallback remains visible beneath
            });
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = src;
          void video.play().catch(() => {
            // Fallback gradient stays visible
          });
        } else {
          setFailed(true);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("error", handleError);
      if (hls) {
        hls.destroy();
        hls = null;
      }
    };
  }, [src, reducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-background" aria-hidden="true">
      {/* Static dark gradient fallback — always rendered underneath so video never blocks first paint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(78, 133, 191, 0.14) 0%, rgba(20, 20, 20, 0.7) 45%, #0A0A0A 100%)",
        }}
      />

      {!reducedMotion && !failed ? (
        <video
          ref={videoRef}
          className={`h-full w-full object-cover transition-opacity duration-1000 ease-editorial ${
            hasVideo ? "opacity-45" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : null}

      {/* Editorial dark vignette and bottom fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.58) 0%, rgba(10,10,10,0.38) 45%, rgba(10,10,10,0.92) 88%, #0A0A0A 100%)",
        }}
      />
    </div>
  );
}
