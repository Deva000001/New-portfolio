'use client';

import { useEffect, useState } from 'react';

interface LocalClockProps {
  timezone: string;
  location: string;
}

export function LocalClock({ timezone, location }: LocalClockProps) {
  const [timeText, setTimeText] = useState<string>('--:--');

  useEffect(() => {
    const formatTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZoneName: 'short',
        }).format(now);
        setTimeText(formatted);
      } catch {
        setTimeText('--:--');
      }
    };

    formatTime();
    const interval = window.setInterval(formatTime, 15_000);
    return () => window.clearInterval(interval);
  }, [timezone]);

  return (
    <div className="mono-label flex items-center gap-2 text-[var(--muted)]">
      <span>{location}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={timeText} className="text-[var(--ink)]">
        {timeText}
      </time>
    </div>
  );
}
