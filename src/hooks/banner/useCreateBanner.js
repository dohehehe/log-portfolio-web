"use client";

import { useCallback, useState } from "react";
import { createBanner } from "@/hooks/banner/client";

export function useCreateBanner() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const create = useCallback(async (payload) => {
    setLoading(true);
    setError(null);

    try {
      return await createBanner(payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { create, loading, error };
}
