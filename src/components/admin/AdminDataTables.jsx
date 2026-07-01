"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useBanners } from "@/hooks/banner/useBanners";
import { useDeleteBanner } from "@/hooks/banner/useDeleteBanner";
import { useComments } from "@/hooks/comment/useComments";
import { useUpdateComment } from "@/hooks/comment/useUpdateComment";
import { useDeleteQna } from "@/hooks/qna/useDeleteQna";
import { useQnas } from "@/hooks/qna/useQnas";
import { useDeleteWorkLog } from "@/hooks/workLog/useDeleteWorkLog";
import { useWorkLogs } from "@/hooks/workLog/useWorkLogs";
import styles from "./AdminDataTables.module.css";

const VIEWS = {
  WORK_LOG: "work_log",
  COMMENT: "comment",
  QNA: "qna",
  BANNER: "banner",
};

function sortByCreatedAt(items) {
  return [...items].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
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

function extractLogIdFromQnaText(text) {
  const match = text?.match(/\[댓글 삭제 요청 - log: ([^\]]+)\]/);
  return match?.[1] ?? null;
}

export default function AdminDataTables() {
  const router = useRouter();
  const [activeView, setActiveView] = useState(VIEWS.WORK_LOG);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingVisibleId, setUpdatingVisibleId] = useState(null);

  const {
    data: workLogs,
    loading: workLogsLoading,
    error: workLogsError,
    refetch: refetchWorkLogs,
  } = useWorkLogs();

  const { remove } = useDeleteWorkLog();

  const {
    data: comments,
    loading: commentsLoading,
    error: commentsError,
    refetch: refetchComments,
  } = useComments();

  const { update: updateComment } = useUpdateComment();

  const {
    data: qnas,
    loading: qnasLoading,
    error: qnasError,
    refetch: refetchQnas,
  } = useQnas();

  const { remove: removeQna } = useDeleteQna();

  const {
    data: banners,
    loading: bannersLoading,
    error: bannersError,
    refetch: refetchBanners,
  } = useBanners();

  const { remove: removeBanner } = useDeleteBanner();

  const sortedWorkLogs = useMemo(() => sortByCreatedAt(workLogs), [workLogs]);
  const sortedComments = useMemo(() => sortByCreatedAt(comments), [comments]);
  const sortedQnas = useMemo(() => sortByCreatedAt(qnas), [qnas]);
  const sortedBanners = useMemo(() => sortByCreatedAt(banners), [banners]);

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
  const isCommentView = activeView === VIEWS.COMMENT;
  const isQnaView = activeView === VIEWS.QNA;
  const isBannerView = activeView === VIEWS.BANNER;

  const loading = isWorkLogView
    ? workLogsLoading
    : isCommentView
      ? commentsLoading
      : isQnaView
        ? qnasLoading
        : bannersLoading;
  const error = isWorkLogView
    ? workLogsError
    : isCommentView
      ? commentsError
      : isQnaView
        ? qnasError
        : bannersError;

  async function handleDeleteWorkLog(event, workLogId) {
    event.stopPropagation();

    if (!window.confirm("이 work_log를 삭제할까요?")) {
      return;
    }

    setDeletingId(workLogId);

    try {
      await remove(workLogId);
      await refetchWorkLogs();
    } catch (err) {
      window.alert(err.message ?? "삭제에 실패했습니다.");
    } finally {
      setDeletingId(null);
    }
  }

  function handleRowActionClick(event) {
    event.stopPropagation();
  }

  async function handleToggleVisible(event, comment) {
    event.stopPropagation();

    setUpdatingVisibleId(comment.id);

    try {
      await updateComment(comment.id, { visible: !comment.visible });
      await refetchComments();
    } catch (err) {
      window.alert(err.message ?? "visible 변경에 실패했습니다.");
    } finally {
      setUpdatingVisibleId(null);
    }
  }

  async function handleDeleteQna(event, qnaId) {
    event.stopPropagation();

    if (!window.confirm("이 qna를 삭제할까요?")) {
      return;
    }

    setDeletingId(qnaId);

    try {
      await removeQna(qnaId);
      await refetchQnas();
    } catch (err) {
      window.alert(err.message ?? "삭제에 실패했습니다.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleDeleteBanner(event, bannerId) {
    event.stopPropagation();

    if (!window.confirm("이 banner를 삭제할까요?")) {
      return;
    }

    setDeletingId(bannerId);

    try {
      await removeBanner(bannerId);
      await refetchBanners();
    } catch (err) {
      window.alert(err.message ?? "삭제에 실패했습니다.");
    } finally {
      setDeletingId(null);
    }
  }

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
            isCommentView ? styles.toggleButtonActive : ""
          }`}
          type="button"
          onClick={() => setActiveView(VIEWS.COMMENT)}
        >
          comment
        </button>
        <button
          className={`${styles.toggleButton} ${
            isQnaView ? styles.toggleButtonActive : ""
          }`}
          type="button"
          onClick={() => setActiveView(VIEWS.QNA)}
        >
          qna
        </button>
        <button
          className={`${styles.toggleButton} ${
            isBannerView ? styles.toggleButtonActive : ""
          }`}
          type="button"
          onClick={() => setActiveView(VIEWS.BANNER)}
        >
          banner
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
                    <th>작업</th>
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
                      <td className={styles.actionsCell}>
                        <Link
                          className={styles.actionLink}
                          href={`/admin/edit/${workLog.id}`}
                          onClick={handleRowActionClick}
                        >
                          수정
                        </Link>
                        <button
                          className={styles.actionButton}
                          type="button"
                          disabled={deletingId === workLog.id}
                          onClick={(event) =>
                            handleDeleteWorkLog(event, workLog.id)
                          }
                        >
                          {deletingId === workLog.id ? "삭제 중..." : "삭제"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!loading && !error && isCommentView && (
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
                    <th>admin</th>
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
                      <td>{comment.admin ? "true" : "false"}</td>
                      <td>
                        <button
                          className={`${styles.visibleToggle} ${
                            comment.visible ? styles.visibleToggleOn : ""
                          }`}
                          type="button"
                          role="switch"
                          aria-checked={Boolean(comment.visible)}
                          aria-label="visible 토글"
                          disabled={updatingVisibleId === comment.id}
                          onClick={(event) =>
                            handleToggleVisible(event, comment)
                          }
                        >
                          <span className={styles.visibleToggleThumb} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!loading && !error && isQnaView && (
        <>
          {sortedQnas.length === 0 ? (
            <p className={styles.status}>qna 데이터가 없습니다.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>생성일</th>
                    <th>내용</th>
                    <th>작업</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedQnas.map((qna) => {
                    const logId = extractLogIdFromQnaText(qna.text);

                    return (
                      <tr
                        key={qna.id}
                        className={logId ? styles.clickableRow : undefined}
                        onClick={() => {
                          if (logId) {
                            router.push(`/log/${logId}`);
                          }
                        }}
                      >
                        <td>{formatCreatedAt(qna.created_at)}</td>
                        <td className={styles.textCell}>{qna.text ?? "-"}</td>
                        <td className={styles.actionsCell}>
                          <button
                            className={styles.actionButton}
                            type="button"
                            disabled={deletingId === qna.id}
                            onClick={(event) => handleDeleteQna(event, qna.id)}
                          >
                            {deletingId === qna.id ? "삭제 중..." : "삭제"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!loading && !error && isBannerView && (
        <>
          {sortedBanners.length === 0 ? (
            <p className={styles.status}>banner 데이터가 없습니다.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>생성일</th>
                    <th>info_kr</th>
                    <th>info_en</th>
                    <th>web_url</th>
                    <th>click_count</th>
                    <th>작업</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedBanners.map((banner) => (
                    <tr key={banner.id}>
                      <td>{formatCreatedAt(banner.created_at)}</td>
                      <td className={styles.textCell}>
                        {truncateText(banner.info_kr)}
                      </td>
                      <td className={styles.textCell}>
                        {truncateText(banner.info_en)}
                      </td>
                      <td className={styles.textCell}>
                        {truncateText(banner.web_url, 40)}
                      </td>
                      <td>{banner.click_count ?? 0}</td>
                      <td className={styles.actionsCell}>
                        <Link
                          className={styles.actionLink}
                          href={`/admin/banner/edit/${banner.id}`}
                          onClick={handleRowActionClick}
                        >
                          수정
                        </Link>
                        <button
                          className={styles.actionButton}
                          type="button"
                          disabled={deletingId === banner.id}
                          onClick={(event) =>
                            handleDeleteBanner(event, banner.id)
                          }
                        >
                          {deletingId === banner.id ? "삭제 중..." : "삭제"}
                        </button>
                      </td>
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
