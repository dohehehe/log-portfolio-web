'use client';

import HomeTableCellContent from "@/components/table/HomeTableCellContent";
import { getYouTubeWatchUrl } from '@/lib/youtube/getYouTubeEmbedUrl';
import styles from "./homeTable.module.css";

function HomeTableCell({ workLog }) {
  const handleTableClick = () => {
    const watchUrl = getYouTubeWatchUrl(workLog.video_url);

    if (watchUrl) {
      window.open(
        watchUrl,
        `youtube-${workLog.id}`,
        "width=960,height=720,scrollbars=yes"
      );
      return;
    }

    window.open(
      `/log/${workLog.id}`,
      `workLog-${workLog.id}`,
      "width=520,height=720,scrollbars=yes"
    );
  };

  return (
    <td onClick={handleTableClick} className={styles.homeTableCell}>
      <div className={styles.cellContent}>
        <HomeTableCellContent
          contents={workLog.contents}
          video_url={workLog.video_url}
        />
      </div>
    </td>
  );
}

export default HomeTableCell;
