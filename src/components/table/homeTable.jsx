'use client';

import { useEffect, useRef, useState } from 'react';
import HomeTableCell from '@/components/table/homeTableCell';
import { useWorkLogsInfinite } from '@/hooks/workLog/useWorkLogsInfinite';
import styles from "./homeTable.module.css";

const PAGE_SIZE = 30;

function shuffleArray(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function HomeTable() {
  const containerRef = useRef(null);
  const sentinelRef = useRef(null);
  const renderedCountRef = useRef(0);
  const [displayData, setDisplayData] = useState([]);
  const {
    data,
    loading,
    loadingMore,
    error,
    hasMore,
    loadMore,
  } = useWorkLogsInfinite({ pageSize: PAGE_SIZE });

  useEffect(() => {
    if (data.length === 0) {
      renderedCountRef.current = 0;
      setDisplayData([]);
      return;
    }

    if (data.length < renderedCountRef.current) {
      renderedCountRef.current = 0;
    }

    if (renderedCountRef.current === 0) {
      setDisplayData(shuffleArray(data));
      renderedCountRef.current = data.length;
      return;
    }

    if (data.length > renderedCountRef.current) {
      const newItems = data.slice(renderedCountRef.current);
      setDisplayData((prev) => [...prev, ...shuffleArray(newItems)]);
      renderedCountRef.current = data.length;
    }
  }, [data]);

  useEffect(() => {
    const container = containerRef.current;
    const sentinel = sentinelRef.current;

    if (!container || !sentinel || !hasMore || loading || loadingMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      {
        root: container,
        rootMargin: "200px",
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, loadMore, loading, loadingMore, displayData.length]);

  if (loading && displayData.length === 0) {
    return (
      <main className={styles.homeTableContainer}>
        <p className={styles.statusMessage}>Loading...</p>
      </main>
    );
  }

  if (error && displayData.length === 0) {
    return (
      <main className={styles.homeTableContainer}>
        <p className={styles.statusMessage}>{error.message}</p>
      </main>
    );
  }

  if (displayData.length === 0) {
    return (
      <main className={styles.homeTableContainer}>
        <p className={styles.statusMessage}>No work logs yet.</p>
      </main>
    );
  }

  return (
    <main ref={containerRef} className={styles.homeTableContainer}>
      <table className={styles.homeTable}>
        <tbody>
          <tr key={displayData.map((workLog) => workLog.id).join("-")}>
            {displayData.map((workLog) => (
              <HomeTableCell key={workLog.id} workLog={workLog} />
            ))}
          </tr>
        </tbody>
      </table>
      {loadingMore ? (
        <p className={styles.statusMessage}>Loading more...</p>
      ) : null}
      <div
        ref={sentinelRef}
        className={styles.loadMoreSentinel}
        aria-hidden="true"
      />
    </main>
  );
}

export default HomeTable;
