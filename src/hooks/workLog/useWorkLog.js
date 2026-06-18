"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWorkLog } from "@/hooks/workLog/client";

export function useWorkLog(id, { enabled = true } = {}) {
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
      const log = await fetchWorkLog(id);
      setData(log);
      return log;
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

    async function loadWorkLog() {
      setLoading(true);
      setError(null);

      try {
        const log = await fetchWorkLog(id);

        if (!cancelled) {
          setData(log);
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

    loadWorkLog();

    return () => {
      cancelled = true;
    };
  }, [enabled, id]);

  return { data, loading, error, refetch };
}
