"use client";

import { useEffect, useMemo, useState } from "react";

interface CountdownTimerProps {
  target: string;
}

function formatRemaining(ms: number) {
  if (ms <= 0) {
    return "0h 00m 00s";
  }

  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
}

export function CountdownTimer({ target }: CountdownTimerProps) {
  const targetTime = useMemo(() => new Date(target).getTime(), [target]);
  const [remaining, setRemaining] = useState(() => targetTime - Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(targetTime - Date.now());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [targetTime]);

  return (
    <span className="font-mono text-sm text-neutral-300">
      {formatRemaining(remaining)}
    </span>
  );
}
