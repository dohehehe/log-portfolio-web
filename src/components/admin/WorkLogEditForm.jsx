"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Editor from "@/components/admin/Editor";
import { useDeleteWorkLog } from "@/hooks/workLog/useDeleteWorkLog";
import { useUpdateWorkLog } from "@/hooks/workLog/useUpdateWorkLog";
import { useWorkLog } from "@/hooks/workLog/useWorkLog";
import styles from "./WorkLogCreateForm.module.css";

export default function WorkLogEditForm({ id }) {
  const router = useRouter();
  const editorRef = useRef(null);
  const [date, setDate] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [submitError, setSubmitError] = useState(null);

  const { data: workLog, loading, error } = useWorkLog(id);
  const { update, loading: updating } = useUpdateWorkLog();
  const { remove, loading: deleting } = useDeleteWorkLog();

  useEffect(() => {
    if (workLog) {
      setDate(workLog.date ?? "");
      setVideoUrl(workLog.video_url ?? "");
    }
  }, [workLog]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    if (!editorRef.current?.isReady()) {
      setSubmitError("에디터가 아직 준비되지 않았습니다.");
      return;
    }

    try {
      const contents = await editorRef.current.save();

      if (!contents.blocks?.length) {
        setSubmitError("내용을 입력해 주세요.");
        return;
      }

      await update(id, {
        contents,
        date: date.trim() || null,
        video_url: videoUrl.trim() || null,
      });

      router.push(`/log/${id}`);
    } catch (err) {
      setSubmitError(err.message ?? "work_log 수정에 실패했습니다.");
    }
  }

  async function handleDelete() {
    if (!window.confirm("이 work_log를 삭제할까요?")) {
      return;
    }

    setSubmitError(null);

    try {
      await remove(id);
      router.push("/admin");
    } catch (err) {
      setSubmitError(err.message ?? "work_log 삭제에 실패했습니다.");
    }
  }

  if (loading) {
    return (
      <div className={styles.card}>
        <p className={styles.description}>work_log를 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.card}>
        <p className={styles.error}>{error.message}</p>
        <Link className={styles.backLink} href="/admin">
          목록으로
        </Link>
      </div>
    );
  }

  if (!workLog) {
    return (
      <div className={styles.card}>
        <p className={styles.error}>work_log를 찾을 수 없습니다.</p>
        <Link className={styles.backLink} href="/admin">
          목록으로
        </Link>
      </div>
    );
  }

  const isSaving = updating || deleting;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>work_log 수정</h1>
          <p className={styles.description}>
            내용을 수정하거나 삭제할 수 있습니다.
          </p>
        </div>
        <Link className={styles.backLink} href="/admin">
          목록으로
        </Link>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          date (선택)
          <input
            className={styles.input}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          video_url (선택)
          <input
            className={styles.textInput}
            type="url"
            placeholder="https://www.youtube.com/watch?v=..."
            value={videoUrl}
            onChange={(event) => setVideoUrl(event.target.value)}
          />
        </label>

        <Editor ref={editorRef} data={workLog.contents} />

        {submitError && <p className={styles.error}>{submitError}</p>}

        <div className={styles.formActions}>
          <button
            className={styles.deleteButton}
            type="button"
            disabled={isSaving}
            onClick={handleDelete}
          >
            {deleting ? "삭제 중..." : "삭제"}
          </button>

          <button
            className={styles.submitButton}
            type="submit"
            disabled={isSaving}
          >
            {updating ? "저장 중..." : "변경사항 저장"}
          </button>
        </div>
      </form>
    </div>
  );
}
