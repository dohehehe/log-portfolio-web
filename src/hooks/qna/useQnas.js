"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchQnas } from "@/hooks/qna/client";

export function useQnas({ enabled = true } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const qnas = await fetchQnas();
      setData(qnas);
      return qnas;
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

    async function loadQnas() {
      setLoading(true);
      setError(null);

      try {
        const qnas = await fetchQnas();

        if (!cancelled) {
          setData(qnas);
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

    loadQnas();

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { data, loading, error, refetch };
}
