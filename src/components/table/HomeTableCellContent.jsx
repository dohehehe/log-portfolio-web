import EditorContentBlocks from "@/components/workLog/EditorContentBlocks";
import { getYouTubeVideoId } from "@/lib/youtube/getYouTubeEmbedUrl";
import styles from "./homeTableCellContent.module.css";

export default function HomeTableCellContent({
  contents,
  video_url,
  className = "",
}) {
  const videoId = getYouTubeVideoId(video_url);

  return (
    <div className={[styles.container, className].filter(Boolean).join(" ")}>
      {videoId ? (
        <figure className={styles.videoBlock}>
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt="YouTube video thumbnail"
            className={styles.videoThumbnail}
          />
        </figure>
      ) : null}
      <EditorContentBlocks contents={contents} styles={styles} />
    </div>
  );
}
