import { useEffect, useState } from 'react';

export function useTimeAgo(dateStr: string, fallbackAfterDays: number = 3): string {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    function calculateTimeAgo(): string {
      if (!dateStr) return ''; // Skip if no date

      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return ''; // Invalid date check

      const now = new Date();
      const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
      const days = seconds / 86400;

      if (days > fallbackAfterDays) {
        return date.toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
      }

      const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
      const ranges: Record<string, number> = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60,
        second: 1,
      };

      for (const key in ranges) {
        const delta = Math.floor(seconds / ranges[key]);
        if (delta !== 0) {
          return rtf.format(-delta, key as Intl.RelativeTimeFormatUnit);
        }
      }

      return 'just now';
    }

    const result = calculateTimeAgo();
    setTimeAgo(result);

    const interval = setInterval(() => {
      const updated = calculateTimeAgo();
      setTimeAgo(updated);
    }, 60000);

    return () => clearInterval(interval);
  }, [dateStr, fallbackAfterDays]);

  return timeAgo;
}
