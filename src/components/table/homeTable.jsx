'use client';

import { useMemo } from 'react';
import HomeTableCell from '@/components/table/homeTableCell';
import { useWorkLogs } from '@/hooks/workLog/useWorkLogs';
import styles from "./homeTable.module.css";

function shuffleArray(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function HomeTable() {
  const { data, loading, error } = useWorkLogs();
  const shuffledData = useMemo(() => shuffleArray(data), [data]);

  if (loading) {
    return (
      <main className={styles.homeTableContainer}>
        <p>Loading...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.homeTableContainer}>
        <p>{error.message}</p>
      </main>
    );
  }

  // const rows = chunkIntoRows(data, CELLS_PER_ROW);

  if (shuffledData.length === 0) {
    return (
      <main className={styles.homeTableContainer}>
        <p>No work logs yet.</p>
      </main>
    );
  }

  return (
    <main className={styles.homeTableContainer}>
      <table className={styles.homeTable}>
        <tbody>
          <tr key={shuffledData.map((workLog) => workLog.id)}>
            {shuffledData.map((workLog) => (
              <HomeTableCell key={workLog.id} workLog={workLog} />
            ))}
          </tr>
        </tbody>
      </table>
    </main>
  );
}

export default HomeTable;
