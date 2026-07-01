import EditorContentBlocks from "@/components/workLog/EditorContentBlocks";
import styles from "./editorContentViewer.module.css";

export default function EditorContentViewer({ contents, className = "" }) {
  return (
    <EditorContentBlocks
      contents={contents}
      styles={styles}
      className={className}
    />
  );
}
