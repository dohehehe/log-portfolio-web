"use client";

import { useCallback, useState } from "react";
import { updateQna } from "@/hooks/qna/client";

export function useUpdateQna() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const update = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      return await updateQna(id, payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { update, loading, error };
}
