"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useBanner } from "@/hooks/banner/useBanner";
import { useDeleteBanner } from "@/hooks/banner/useDeleteBanner";
import { useUpdateBanner } from "@/hooks/banner/useUpdateBanner";
import { useImageUpload } from "@/hooks/useImageUpload";
import styles from "./WorkLogCreateForm.module.css";
import bannerStyles from "./BannerForm.module.css";

export default function BannerEditForm({ id }) {
  const router = useRouter();
  const [webUrl, setWebUrl] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [clickCount, setClickCount] = useState("");
  const [infoKr, setInfoKr] = useState("");
  const [infoEn, setInfoEn] = useState("");
  const [submitError, setSubmitError] = useState(null);
  const [uploading, setUploading] = useState(false);

  const { data: banner, loading, error } = useBanner(id);
  const { update, loading: updating } = useUpdateBanner();
  const { remove, loading: deleting } = useDeleteBanner();
  const { uploadImageToServer } = useImageUpload({
    maxSizeInMB: 1,
    endpoint: "/api/upload/banner",
  });

  useEffect(() => {
    if (banner) {
      setWebUrl(banner.web_url ?? "");
      setImgUrl(banner.img_url ?? "");
      setClickCount(
        banner.click_count === null || banner.click_count === undefined
          ? ""
          : String(banner.click_count),
      );
      setInfoKr(banner.info_kr ?? "");
      setInfoEn(banner.info_en ?? "");
    }
  }, [banner]);

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setSubmitError(null);
    setUploading(true);

    try {
      const result = await uploadImageToServer(file);

      if (!result.success) {
        setSubmitError(result.error ?? "이미지 업로드에 실패했습니다.");
        return;
      }

      setImgUrl(result.file.url);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    const trimmedClickCount = clickCount.trim();

    if (trimmedClickCount && Number.isNaN(Number(trimmedClickCount))) {
      setSubmitError("click_count는 숫자여야 합니다.");
      return;
    }

    try {
      await update(id, {
        web_url: webUrl.trim() || null,
        img_url: imgUrl.trim() || null,
        click_count: trimmedClickCount ? Number(trimmedClickCount) : null,
        info_kr: infoKr.trim() || null,
        info_en: infoEn.trim() || null,
      });

      router.push("/admin");
    } catch (err) {
      setSubmitError(err.message ?? "banner 수정에 실패했습니다.");
    }
  }

  async function handleDelete() {
    if (!window.confirm("이 banner를 삭제할까요?")) {
      return;
    }

    setSubmitError(null);

    try {
      await remove(id);
      router.push("/admin");
    } catch (err) {
      setSubmitError(err.message ?? "banner 삭제에 실패했습니다.");
    }
  }

  if (loading) {
    return (
      <div className={styles.card}>
        <p className={styles.description}>banner를 불러오는 중...</p>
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

  if (!banner) {
    return (
      <div className={styles.card}>
        <p className={styles.error}>banner를 찾을 수 없습니다.</p>
        <Link className={styles.backLink} href="/admin">
          목록으로
        </Link>
      </div>
    );
  }

  const isSaving = updating || deleting || uploading;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>banner 수정</h1>
          <p className={styles.description}>
            배너 정보를 수정하거나 삭제할 수 있습니다.
          </p>
        </div>
        <Link className={styles.backLink} href="/admin">
          목록으로
        </Link>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          web_url (선택)
          <input
            className={styles.textInput}
            type="url"
            placeholder="https://example.com"
            value={webUrl}
            onChange={(event) => setWebUrl(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          img_url (선택)
          <input
            className={styles.textInput}
            type="url"
            placeholder="https://..."
            value={imgUrl}
            onChange={(event) => setImgUrl(event.target.value)}
          />
        </label>

        <div className={bannerStyles.uploadRow}>
          <label className={bannerStyles.fileLabel}>
            <input
              className={bannerStyles.fileInput}
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={handleImageUpload}
            />
            {uploading ? "업로드 중..." : "이미지 업로드"}
          </label>
        </div>

        {imgUrl && (
          <div className={bannerStyles.previewWrap}>
            <img
              className={bannerStyles.previewImage}
              src={imgUrl}
              alt="배너 미리보기"
            />
          </div>
        )}

        <label className={styles.label}>
          click_count (선택)
          <input
            className={styles.input}
            type="number"
            min="0"
            step="1"
            placeholder="0"
            value={clickCount}
            onChange={(event) => setClickCount(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          info_kr (선택)
          <textarea
            className={bannerStyles.textarea}
            rows={4}
            placeholder="배너 설명 (한국어)"
            value={infoKr}
            onChange={(event) => setInfoKr(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          info_en (선택)
          <textarea
            className={bannerStyles.textarea}
            rows={4}
            placeholder="배너 설명 (English)"
            value={infoEn}
            onChange={(event) => setInfoEn(event.target.value)}
          />
        </label>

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
