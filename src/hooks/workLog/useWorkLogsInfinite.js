"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchWorkLogsPage } from "@/hooks/workLog/client";

const DEFAULT_PAGE_SIZE = 30;

export function useWorkLogsInfinite({
  pageSize = DEFAULT_PAGE_SIZE,
  date,
  enabled = true,
} = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const offsetRef = useRef(0);
  const requestIdRef = useRef(0);
  const inFlightRef = useRef(false);
  const hasMoreRef = useRef(true);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const loadMore = useCallback(async () => {
    if (!enabled || inFlightRef.current || !hasMoreRef.current) {
      return;
    }

    inFlightRef.current = true;
    const requestId = requestIdRef.current;
    const isInitialLoad = offsetRef.current === 0;

    if (isInitialLoad) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    setError(null);

    try {
      const { items, hasMore: nextHasMore } = await fetchWorkLogsPage({
        date,
        limit: pageSize,
        offset: offsetRef.current,
      });

      if (requestId !== requestIdRef.current) {
        return;
      }

      offsetRef.current += items.length;
      hasMoreRef.current = nextHasMore;
      setHasMore(nextHasMore);
      setData((prev) => [...prev, ...items]);
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setError(err);
      }
    } finally {
      inFlightRef.current = false;

      if (requestId === requestIdRef.current) {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  }, [date, enabled, pageSize]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    requestIdRef.current += 1;
    offsetRef.current = 0;
    hasMoreRef.current = true;
    inFlightRef.current = false;
    setData([]);
    setHasMore(true);
    setError(null);
    loadMore();
  }, [enabled, date, pageSize, loadMore]);

  return { data, loading, loadingMore, error, hasMore, loadMore };
}
