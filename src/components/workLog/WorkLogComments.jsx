"use client";

import { useMemo, useState } from "react";
import { useAdminAuth } from "@/hooks/auth/useAdminAuth";
import { useComments } from "@/hooks/comment/useComments";
import { useCreateComment } from "@/hooks/comment/useCreateComment";
import { useDeleteComment } from "@/hooks/comment/useDeleteComment";
import styles from "./workLogComments.module.css";

function formatCreatedAt(value) {
  if (!value) {
    return "";
  }

  return new Date(value).toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WorkLogComments({ logId }) {
  const { data, loading, error, refetch } = useComments({
    logId,
    visible: true,
  });
  const { create, loading: creating } = useCreateComment();
  const { remove } = useDeleteComment();
  const { isAdmin } = useAdminAuth();
  const [text, setText] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const sortedComments = useMemo(
    () =>
      [...data].sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      ),
    [data],
  );

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmed = text.trim();

    if (!trimmed) {
      return;
    }

    setSubmitError(null);

    try {
      await create({ text: trimmed, log_id: logId });
      setText("");
      await refetch();
    } catch (err) {
      setSubmitError(err.message);
    }
  }

  async function handleDelete(commentId) {
    setDeletingId(commentId);

    try {
      await remove(commentId);
      await refetch();
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className={styles.commentSection}>
      {loading ? <p className={styles.status}>Loading comments...</p> : null}
      {error ? (
        <p className={`${styles.status} ${styles.error}`}>{error.message}</p>
      ) : null}

      <ul className={styles.list}>
        {sortedComments.map((comment) => (
          <li key={comment.id} className={styles.item}>
            <div className={styles.commentBody}>
              {/* <div className={styles.meta}>
                {comment.admin ? (
                  <span className={styles.adminBadge}>관리자</span>
                ) : null}
              </div> */}
              <p className={styles.text}>{comment.text}</p>
            </div>
            {isAdmin ? (
              <button
                className={styles.deleteButton}
                type="button"
                onClick={() => handleDelete(comment.id)}
                disabled={deletingId === comment.id}
              >
                {deletingId === comment.id ? "삭제 중..." : "삭제"}
              </button>
            ) : null}
          </li>
        ))}
      </ul>

      <form className={styles.form} onSubmit={handleSubmit}>
        <textarea
          className={styles.input}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="익명의 조잘조잘... \ chatting by unknown"
          rows={3}
          disabled={creating}
        />
        <div className={styles.formActions}>
          {submitError ? (
            <p className={styles.error}>{submitError}</p>
          ) : (
            <span />
          )}
          <button
            className={styles.submitButton}
            type="submit"
            disabled={creating || !text.trim()}
          >
            {creating ? "등록 중..." : "등록"}
          </button>
        </div>
      </form>
    </section>
  );
}
