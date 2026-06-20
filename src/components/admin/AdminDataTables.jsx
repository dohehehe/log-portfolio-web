"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useComments } from "@/hooks/comment/useComments";
import { useWorkLogs } from "@/hooks/workLog/useWorkLogs";
import styles from "./AdminDataTables.module.css";

const VIEWS = {
  WORK_LOG: "work_log",
  COMMENT: "comment",
};

function sortByCreatedAt(items) {
  return [...items].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  );
}

function formatCreatedAt(value) {
  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function truncateText(text, maxLength = 80) {
  if (!text) {
    return "-";
  }

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength)}...`;
}

export default function AdminDataTables() {
  const router = useRouter();
  const [activeView, setActiveView] = useState(VIEWS.WORK_LOG);

  const {
    data: workLogs,
    loading: workLogsLoading,
    error: workLogsError,
  } = useWorkLogs();

  const {
    data: comments,
    loading: commentsLoading,
    error: commentsError,
  } = useComments();

  const sortedWorkLogs = useMemo(() => sortByCreatedAt(workLogs), [workLogs]);
  const sortedComments = useMemo(() => sortByCreatedAt(comments), [comments]);

  const commentCounts = useMemo(() => {
    const counts = {};

    for (const comment of comments) {
      if (!comment.log_id) {
        continue;
      }

      counts[comment.log_id] = (counts[comment.log_id] ?? 0) + 1;
    }

    return counts;
  }, [comments]);

  const isWorkLogView = activeView === VIEWS.WORK_LOG;
  const loading = isWorkLogView ? workLogsLoading : commentsLoading;
  const error = isWorkLogView ? workLogsError : commentsError;

  return (
    <section className={styles.section}>
      <div className={styles.toggleGroup}>
        <button
          className={`${styles.toggleButton} ${
            isWorkLogView ? styles.toggleButtonActive : ""
          }`}
          type="button"
          onClick={() => setActiveView(VIEWS.WORK_LOG)}
        >
          work_log
        </button>
        <button
          className={`${styles.toggleButton} ${
            !isWorkLogView ? styles.toggleButtonActive : ""
          }`}
          type="button"
          onClick={() => setActiveView(VIEWS.COMMENT)}
        >
          comment
        </button>
      </div>

      {loading && <p className={styles.status}>Loading...</p>}

      {!loading && error && (
        <p className={`${styles.status} ${styles.error}`}>{error.message}</p>
      )}

      {!loading && !error && isWorkLogView && (
        <>
          {sortedWorkLogs.length === 0 ? (
            <p className={styles.status}>work_log 데이터가 없습니다.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>생성일</th>
                    <th>date</th>
                    <th>댓글</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedWorkLogs.map((workLog) => (
                    <tr
                      key={workLog.id}
                      className={styles.clickableRow}
                      onClick={() => router.push(`/log/${workLog.id}`)}
                    >
                      <td>{formatCreatedAt(workLog.created_at)}</td>
                      <td>{workLog.date ?? "-"}</td>
                      <td>{commentCounts[workLog.id] ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!loading && !error && !isWorkLogView && (
        <>
          {sortedComments.length === 0 ? (
            <p className={styles.status}>comment 데이터가 없습니다.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>생성일</th>
                    <th>내용</th>
                    <th>visible</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedComments.map((comment) => (
                    <tr
                      key={comment.id}
                      className={styles.clickableRow}
                      onClick={() => {
                        if (comment.log_id) {
                          router.push(`/log/${comment.log_id}`);
                        }
                      }}
                    >
                      <td>{formatCreatedAt(comment.created_at)}</td>
                      <td className={styles.textCell}>
                        {truncateText(comment.text)}
                      </td>
                      <td>{comment.visible ? "true" : "false"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
