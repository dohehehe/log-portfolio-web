"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchComments } from "@/hooks/comment/client";

export function useComments({ logId, visible, enabled = true } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const comments = await fetchComments({ logId, visible });
      setData(comments);
      return comments;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [logId, visible]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;

    async function loadComments() {
      setLoading(true);
      setError(null);

      try {
        const comments = await fetchComments({ logId, visible });

        if (!cancelled) {
          setData(comments);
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

    loadComments();

    return () => {
      cancelled = true;
    };
  }, [enabled, logId, visible]);

  return { data, loading, error, refetch };
}
