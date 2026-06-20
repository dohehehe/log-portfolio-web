"use client";

import { useCallback, useState } from "react";
import { updateWorkLog } from "@/hooks/workLog/client";

export function useUpdateWorkLog() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const update = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      return await updateWorkLog(id, payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { update, loading, error };
}
