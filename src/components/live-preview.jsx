import { useEffect, useRef, useState } from "react";

// Desktop viewport the site is rendered at before being scaled to fit the card.
const VIEWPORT_WIDTH = 1440;
const VIEWPORT_HEIGHT = 900;

/**
 * Renders a live, non-interactive, scaled-down view of `url`.
 * The iframe is only mounted once the card gets close to the viewport, so a
 * page with many cards doesn't load every site at once. `fallbackImg` (or a
 * plain placeholder) shows until the site has loaded.
 */
function LivePreview({ url, title, fallbackImg }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const resize = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / VIEWPORT_WIDTH);
    });
    resize.observe(el);

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          visibility.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    visibility.observe(el);

    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-56 overflow-hidden bg-quinary"
    >
      {!loaded &&
        (fallbackImg ? (
          <img
            className="absolute inset-0 w-full h-full object-cover object-top"
            src={fallbackImg}
            alt={title}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center animate-pulse bg-gradient-to-br from-primary/20 to-quinary">
            <span className="text-tertiary/70 font-poppins text-lg">{title}</span>
          </div>
        ))}

      {inView && scale > 0 && (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          className="absolute top-0 left-0 border-0 pointer-events-none origin-top-left transition-opacity duration-500"
          style={{
            width: VIEWPORT_WIDTH,
            height: VIEWPORT_HEIGHT,
            transform: `scale(${scale})`,
            opacity: loaded ? 1 : 0,
          }}
        />
      )}

      {loaded && (
        <span className="absolute top-2 right-2 z-10 flex items-center gap-1.5 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
          Live
        </span>
      )}
    </div>
  );
}

export default LivePreview;
