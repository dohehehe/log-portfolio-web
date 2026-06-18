'use client';

import HomeTableCell from '@/components/table/homeTableCell';
import { useWorkLogs } from '@/hooks/workLog/useWorkLogs';
import styles from "./homeTable.module.css";


function HomeTable() {
  const { data, loading, error } = useWorkLogs();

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

  if (data.length === 0) {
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
          <tr key={data.map((workLog) => workLog.id)}>
            {data.map((workLog) => (
              <HomeTableCell key={workLog.id} workLog={workLog} />
            ))}
          </tr>
        </tbody>
      </table>
    </main>
  );
}

export default HomeTable;
