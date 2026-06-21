"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchQna } from "@/hooks/qna/client";

export function useQna(id, { enabled = true } = {}) {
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
      const qna = await fetchQna(id);
      setData(qna);
      return qna;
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

    async function loadQna() {
      setLoading(true);
      setError(null);

      try {
        const qna = await fetchQna(id);

        if (!cancelled) {
          setData(qna);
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

    loadQna();

    return () => {
      cancelled = true;
    };
  }, [enabled, id]);

  return { data, loading, error, refetch };
}
