"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Width of the chart's box in CSS px, clamped to [min, max]. Charts draw with
 * a viewBox of exactly this width, so their text stays at its real size on a
 * phone instead of shrinking with the whole drawing. The server renders at
 * `max`; the first effect corrects it.
 */
export function useChartWidth<T extends HTMLElement>(max: number, min = 300) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(max);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      setWidth(Math.max(min, Math.min(max, w)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [max, min]);

  return [ref, width] as const;
}
