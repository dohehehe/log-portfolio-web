"use client";

import { useCallback, useState } from "react";
import { deleteComment } from "@/hooks/comment/client";

export function useDeleteComment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      return await deleteComment(id);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { remove, loading, error };
}
