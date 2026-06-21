"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchBanners } from "@/hooks/banner/client";

export function useBanners({ enabled = true } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const banners = await fetchBanners();
      setData(banners);
      return banners;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;

    async function loadBanners() {
      setLoading(true);
      setError(null);

      try {
        const banners = await fetchBanners();

        if (!cancelled) {
          setData(banners);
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

    loadBanners();

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { data, loading, error, refetch };
}
