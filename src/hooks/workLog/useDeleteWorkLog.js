"use client";

import { useCallback, useState } from "react";
import { deleteWorkLog } from "@/hooks/workLog/client";

export function useDeleteWorkLog() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      return await deleteWorkLog(id);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { remove, loading, error };
}
