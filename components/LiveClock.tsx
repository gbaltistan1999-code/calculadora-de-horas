"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Current time (hh:mm:ss), updated every second. Renders a placeholder on the
 * server and on the first client render so hydration never mismatches. Hidden
 * from screen readers: a value that changes every second would be noise.
 */
export function LiveClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setNow(new Date());
      // Re-align to the start of each second so the display never skips.
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <span aria-hidden className={`num tabular-nums ${className}`}>
      {now ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}` : "--:--:--"}
    </span>
  );
}
