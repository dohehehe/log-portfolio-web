"use client";

import { useCallback, useState } from "react";
import { createWorkLog } from "@/hooks/workLog/client";

export function useCreateWorkLog() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const create = useCallback(async (payload) => {
    setLoading(true);
    setError(null);

    try {
      return await createWorkLog(payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { create, loading, error };
}
