"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWorkLogs } from "@/hooks/workLog/client";

export function useWorkLogs({ date, enabled = true } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const logs = await fetchWorkLogs({ date });
      setData(logs);
      return logs;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;

    async function loadWorkLogs() {
      setLoading(true);
      setError(null);

      try {
        const logs = await fetchWorkLogs({ date });

        if (!cancelled) {
          setData(logs);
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

    loadWorkLogs();

    return () => {
      cancelled = true;
    };
  }, [enabled, date]);

  return { data, loading, error, refetch };
}
