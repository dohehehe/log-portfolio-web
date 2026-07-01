"use client";

import { useCallback, useState } from "react";
import { updateBanner } from "@/hooks/banner/client";

export function useUpdateBanner() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const update = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      return await updateBanner(id, payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { update, loading, error };
}
