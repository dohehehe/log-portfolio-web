"use client";

import { useCallback, useState } from "react";
import { createComment } from "@/hooks/comment/client";

export function useCreateComment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const create = useCallback(async (payload) => {
    setLoading(true);
    setError(null);

    try {
      return await createComment(payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { create, loading, error };
}
