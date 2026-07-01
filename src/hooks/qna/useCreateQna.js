"use client";

import { useCallback, useState } from "react";
import { createQna } from "@/hooks/qna/client";

export function useCreateQna() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const create = useCallback(async (payload) => {
    setLoading(true);
    setError(null);

    try {
      return await createQna(payload);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { create, loading, error };
}
