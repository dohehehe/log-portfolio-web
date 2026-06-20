"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchComment } from "@/hooks/comment/client";

export function useComment(id, { enabled = true } = {}) {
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
      const comment = await fetchComment(id);
      setData(comment);
      return comment;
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

    async function loadComment() {
      setLoading(true);
      setError(null);

      try {
        const comment = await fetchComment(id);

        if (!cancelled) {
          setData(comment);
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

    loadComment();

    return () => {
      cancelled = true;
    };
  }, [enabled, id]);

  return { data, loading, error, refetch };
}
