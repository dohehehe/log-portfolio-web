"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchBanner } from "@/hooks/banner/client";

export function useBanner(id, { enabled = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(enabled && id));
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    if (!id) {
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const banner = await fetchBanner(id);
      setData(banner);
      return banner;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!enabled || !id) {
      return;
    }

    let cancelled = false;

    async function loadBanner() {
      setLoading(true);
      setError(null);

      try {
        const banner = await fetchBanner(id);

        if (!cancelled) {
          setData(banner);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBanner();

    return () => {
      cancelled = true;
    };
  }, [enabled, id]);

  return { data, loading, error, refetch };
}
