"use client";

import { useMemo, useState } from "react";
import { useAdminAuth } from "@/hooks/auth/useAdminAuth";
import { useComments } from "@/hooks/comment/useComments";
import { useCreateComment } from "@/hooks/comment/useCreateComment";
import { useDeleteComment } from "@/hooks/comment/useDeleteComment";
import { useCreateQna } from "@/hooks/qna/useCreateQna";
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
  const { create: createQna, loading: creatingQna } = useCreateQna();
  const { isAdmin } = useAdminAuth();
  const [text, setText] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [showDeleteRequest, setShowDeleteRequest] = useState(false);
  const [deleteRequestText, setDeleteRequestText] = useState("");
  const [deleteRequestError, setDeleteRequestError] = useState(null);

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

  function handleOpenDeleteRequest() {
    setDeleteRequestText("");
    setDeleteRequestError(null);
    setShowDeleteRequest(true);
  }

  function handleCloseDeleteRequest() {
    if (creatingQna) {
      return;
    }

    setShowDeleteRequest(false);
    setDeleteRequestText("");
    setDeleteRequestError(null);
  }

  async function handleDeleteRequestSubmit(event) {
    event.preventDefault();

    const trimmed = deleteRequestText.trim();

    if (!trimmed) {
      return;
    }

    setDeleteRequestError(null);

    try {
      await createQna({
        text: `[댓글 삭제 요청 - log: ${logId}]\n${trimmed}`,
      });
      setShowDeleteRequest(false);
      setDeleteRequestText("");
      window.alert("평균 1주일 이내에 확인되는 즉시 삭제됩니다.");
    } catch (err) {
      setDeleteRequestError(err.message);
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
      <footer className={styles.footer}>
        <button
          className={styles.footerButton}
          type="button"
          onClick={handleOpenDeleteRequest}
        >
          - 댓글 삭제 요청은 이곳으로 -
        </button>
      </footer>

      {showDeleteRequest ? (
        <div
          className={styles.modalOverlay}
          onClick={handleCloseDeleteRequest}
        >
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-request-title"
          >
            <h2 className={styles.modalTitle} id="delete-request-title">
              댓글 수정 문의
            </h2>
            <p className={styles.modalDescription}>
              해당 문의는 익명으로 전달됩니다.
            </p>
            <form onSubmit={handleDeleteRequestSubmit}>
              <textarea
                className={styles.modalInput}
                value={deleteRequestText}
                onChange={(event) => setDeleteRequestText(event.target.value)}
                placeholder="지울 댓글을 그대로 입력해주세요"
                rows={4}
                disabled={creatingQna}
                autoFocus
              />
              {deleteRequestError ? (
                <p className={styles.error}>{deleteRequestError}</p>
              ) : null}
              <div className={styles.modalActions}>
                <button
                  className={styles.modalCancelButton}
                  type="button"
                  onClick={handleCloseDeleteRequest}
                  disabled={creatingQna}
                >
                  취소
                </button>
                <button
                  className={styles.modalSubmitButton}
                  type="submit"
                  disabled={creatingQna || !deleteRequestText.trim()}
                >
                  {creatingQna ? "제출 중..." : "제출"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
}
