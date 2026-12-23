"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  /** Page to embed. It is rendered at width x height, then scaled down to fit the box. */
  url: string;
  /** Static screenshot shown until the iframe has loaded (and if it never does). */
  poster: string;
  title: string;
  /** Mount the iframe only once this is true (hover / focus / pinned). It stays mounted afterwards. */
  active: boolean;
  caption?: string;
  width?: number;
  height?: number;
};

export default function ProjectPreview({ url, poster, title, active, caption, width = 1280, height = 800 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // The <img> is server-rendered, so a 404 can finish before React attaches onError.
  // Check the already-settled state once after hydration as well.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setPosterFailed(true);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  useEffect(() => {
    if (active) setMounted(true);
  }, [active]);

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-[#0D0D0D]"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {posterFailed ? (
        // Shown instead of a broken-image icon when the poster file is missing or fails to load.
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-4 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#888]">Live preview</span>
          <span className="text-sm text-[#EDEDED]">{title.replace(/ live preview$/, "")}</span>
          <span className="text-xs text-[#888]">{mounted ? (loaded ? "" : "Loading…") : "Hover or press Preview"}</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={img} src={poster} alt="" width={width} height={height} onError={() => setPosterFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
      {mounted && (
        // No `sandbox` attribute on purpose: the embedded app needs scripts and its own origin for its API calls.
        <iframe
          title={title}
          src={url}
          width={width}
          height={height}
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 max-w-none border-0 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{ width, height, transform: `scale(${scale})`, transformOrigin: "0 0", pointerEvents: "none" }}
        />
      )}
      {caption && (
        <div className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-[#EDEDED]">{caption}</div>
      )}
    </div>
  );
}
