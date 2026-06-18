'use client';

import EditorContentViewer from '@/components/workLog/EditorContentViewer';
import styles from "./homeTable.module.css";

function HomeTableCell({ workLog }) {
  const handleTableClick = () => {
    window.open(
      `/log/${workLog.id}`,
      `workLog-${workLog.id}`,
      "width=520,height=720,scrollbars=yes"
    );
  };

  return (
    <td onClick={handleTableClick} className={styles.homeTableCell}>
      <div className={styles.cellContent}>
        <EditorContentViewer
          contents={workLog.contents}
          variant="compact"
        />
      </div>
    </td>
  );
}

export default HomeTableCell;
