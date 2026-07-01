'use client';

import { useEffect, useRef, useState } from 'react';
import HomeTableCell from '@/components/table/homeTableCell';
import HomeQna from '@/components/home/homeQna';
import TableSort, {
  SORT_OPTIONS,
  sortWorkLogs,
} from '@/components/table/tableSort';
import { useWorkLogsInfinite } from '@/hooks/workLog/useWorkLogsInfinite';
import styles from "./homeTable.module.css";

const PAGE_SIZE = 30;

function HomeTable({ isBannerOpen = false, onBannerToggle }) {
  const containerRef = useRef(null);
  const sentinelRef = useRef(null);
  const prevDataLengthRef = useRef(0);
  const prevSortOrderRef = useRef(SORT_OPTIONS.LATEST);
  const [sortOrder, setSortOrder] = useState(SORT_OPTIONS.LATEST);
  const [displayData, setDisplayData] = useState([]);
  const containerClassName = `${styles.homeTableContainer}${
    isBannerOpen ? ` ${styles.homeTableContainerDimmed}` : ""
  }`;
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
      prevDataLengthRef.current = 0;
      setDisplayData([]);
      return;
    }

    const sortChanged = prevSortOrderRef.current !== sortOrder;
    const dataReset = data.length < prevDataLengthRef.current;
    const isInitial = prevDataLengthRef.current === 0 || dataReset;
    const hasNewItems = data.length > prevDataLengthRef.current;

    if (sortChanged || isInitial) {
      setDisplayData(sortWorkLogs(data, sortOrder));
    } else if (hasNewItems && sortOrder === SORT_OPTIONS.RANDOM) {
      const newItems = data.slice(prevDataLengthRef.current);
      setDisplayData((prev) => [
        ...prev,
        ...sortWorkLogs(newItems, SORT_OPTIONS.RANDOM),
      ]);
    } else if (hasNewItems) {
      setDisplayData(sortWorkLogs(data, sortOrder));
    }

    prevSortOrderRef.current = sortOrder;
    prevDataLengthRef.current = data.length;
  }, [data, sortOrder]);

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
      <main className={containerClassName}>
        <p className={styles.statusMessage}>Loading...</p>
      </main>
    );
  }

  if (error && displayData.length === 0) {
    return (
      <main className={containerClassName}>
        <p className={styles.statusMessage}>{error.message}</p>
      </main>
    );
  }

  if (displayData.length === 0) {
    return (
      <main className={containerClassName}>
        <p className={styles.statusMessage}>No work logs yet.</p>
      </main>
    );
  }

  return (
    <>
      <main ref={containerRef} className={containerClassName}>
        <TableSort value={sortOrder} onChange={setSortOrder} />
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
      <HomeQna
        isBannerOpen={isBannerOpen}
        onBannerToggle={onBannerToggle}
      />
    </>
  );
}

export default HomeTable;
