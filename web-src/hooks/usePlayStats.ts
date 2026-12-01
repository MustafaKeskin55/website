import { useEffect, useState } from 'react';

export interface PlayReview {
  author: string;
  stars: number;
  text: string;
  dateLabel?: string;
}

export interface PlayStatsPayload {
  success: boolean;
  source: 'live' | 'fallback' | string;
  appName: string;
  packageId: string;
  playUrl: string;
  downloads: string;
  exactDownloads: number;
  ratingText: string;
  ratingValue: number;
  ratingCount: number;
  reviewsCount: number;
  version: string;
  reviews: PlayReview[];
  fetchedAt?: string;
}

export function usePlayStats() {
  const [data, setData] = useState<PlayStatsPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch('/api/play-stats', {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PlayStatsPayload>;
      })
      .then((json) => {
        if (!active) return;
        if (json && json.success) {
          setData(json);
          setError(false);
        } else {
          setError(true);
        }
      })
      .catch((err) => {
        if (!active || err?.name === 'AbortError') return;
        setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { data, loading, error };
}

