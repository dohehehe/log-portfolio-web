"use client";

import { useCallback, useState } from "react";
import { updateComment } from "@/hooks/comment/client";

export function useUpdateComment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const update = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      return await updateComment(id, payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { update, loading, error };
}
