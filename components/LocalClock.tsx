'use client';

import { useEffect, useState } from 'react';
import { isPlaceholder } from '@/lib/placeholders';

interface LocalClockProps {
  timezone: string;
  location: string;
  isDev: boolean;
}

export function LocalClock({ timezone, location, isDev }: LocalClockProps) {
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

  const locationDisplay = isPlaceholder(location) ? (isDev ? location : 'Local time') : location;

  return (
    <div className="mono-label flex items-center gap-2 text-[var(--muted)]">
      <span>{locationDisplay}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={timeText} className="text-[var(--ink)]">
        {timeText}
      </time>
    </div>
  );
}
