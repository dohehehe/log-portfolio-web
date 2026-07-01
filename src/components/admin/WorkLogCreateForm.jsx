"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Editor from "@/components/admin/Editor";
import { useCreateWorkLog } from "@/hooks/workLog/useCreateWorkLog";
import styles from "./WorkLogCreateForm.module.css";

export default function WorkLogCreateForm() {
  const router = useRouter();
  const editorRef = useRef(null);
  const [date, setDate] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [submitError, setSubmitError] = useState(null);
  const { create, loading } = useCreateWorkLog();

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

      const workLog = await create({
        contents,
        date: date.trim() || null,
        video_url: videoUrl.trim() || null,
      });

      router.push(`/log/${workLog.id}`);
    } catch (error) {
      setSubmitError(error.message ?? "work_log 생성에 실패했습니다.");
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>work_log 생성</h1>
          <p className={styles.description}>
            Editor.js로 내용을 작성하고 저장하세요.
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

        <Editor ref={editorRef} />

        {submitError && <p className={styles.error}>{submitError}</p>}

        <button className={styles.submitButton} type="submit" disabled={loading}>
          {loading ? "저장 중..." : "work_log 저장"}
        </button>
      </form>
    </div>
  );
}
