"use client";

import EditorContentViewer from "@/components/workLog/EditorContentViewer";
import WorkLogComments from "@/components/workLog/WorkLogComments";
import YouTubeEmbed from "@/components/workLog/YouTubeEmbed";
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

  const hasVideo = Boolean(data.video_url?.trim());

  return (
    <main className={styles.workLogViewer}>
      <p className={styles.date}>{formatDisplayDate(data)}</p>
      {hasVideo ? <YouTubeEmbed url={data.video_url} /> : null}
      <EditorContentViewer contents={data.contents} />
      {!hasVideo ? <WorkLogComments logId={id} /> : null}
    </main>
  );
}
