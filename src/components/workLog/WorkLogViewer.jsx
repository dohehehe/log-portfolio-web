"use client";

import EditorContentViewer from "@/components/workLog/EditorContentViewer";
import WorkLogComments from "@/components/workLog/WorkLogComments";
import { useWorkLog } from "@/hooks/workLog/useWorkLog";
import styles from "./workLogViewer.module.css";

function formatDisplayDate(workLog) {
  if (workLog.date) {
    return workLog.date;
  }

  return new Date(workLog.created_at).toISOString().slice(0, 10);
}

export default function WorkLogViewer({ id }) {
  const { data, loading, error } = useWorkLog(id);

  if (loading) {
    return <p className={styles.status}>Loading...</p>;
  }

  if (error) {
    return <p className={`${styles.status} ${styles.error}`}>{error.message}</p>;
  }

  if (!data) {
    return <p className={styles.status}>Work log not found.</p>;
  }

  return (
    <main className={styles.workLogViewer}>
      <p className={styles.date}>{formatDisplayDate(data)}</p>
      <EditorContentViewer contents={data.contents} />
      <WorkLogComments logId={id} />
    </main>
  );
}
