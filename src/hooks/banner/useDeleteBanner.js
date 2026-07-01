"use client";

import { useCallback, useState } from "react";
import { deleteBanner } from "@/hooks/banner/client";

export function useDeleteBanner() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      return await deleteBanner(id);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { remove, loading, error };
}
