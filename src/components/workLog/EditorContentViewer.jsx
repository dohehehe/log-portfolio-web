import { normalizeBlocks } from "@/lib/editorjs/normalizeBlocks";
import styles from "./editorContentViewer.module.css";

function ParagraphBlock({ data }) {
  if (!data?.text) {
    return null;
  }

  return (
    <p
      className={styles.paragraph}
      dangerouslySetInnerHTML={{ __html: data.text }}
    />
  );
}

function HeaderBlock({ data }) {
  if (!data?.text) {
    return null;
  }

  const level = data.level ?? 2;
  const headerClassName = {
    1: styles.header1,
    2: styles.header2,
    3: styles.header3,
  }[level] ?? styles.header2;

  const Tag = `h${Math.min(Math.max(level, 1), 6)}`;

  return (
    <Tag
      className={`${styles.header} ${headerClassName}`}
      dangerouslySetInnerHTML={{ __html: data.text }}
    />
  );
}

function EmbedBlock({ data }) {
  const embedUrl = data?.embed;

  if (!embedUrl) {
    return null;
  }

  return (
    <figure className={styles.embedBlock}>
      <div className={styles.embedWrapper}>
        <iframe
          src={embedUrl}
          title={data.caption || data.source || "Embedded content"}
          className={styles.embedIframe}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          frameBorder="0"
        />
      </div>
      {data.caption ? (
        <figcaption className={styles.caption}>{data.caption}</figcaption>
      ) : null}
    </figure>
  );
}

function ImageBlock({ data }) {
  const url = data?.file?.url;

  if (!url) {
    return null;
  }

  const imageClassName = data.stretched
    ? styles.imageStretched
    : styles.imageDefault;

  return (
    <figure className={styles.imageBlock}>
      <img
        src={url}
        alt={data.caption ?? ""}
        className={`${styles.image} ${imageClassName}`}
      />
      {data.caption ? (
        <figcaption className={styles.caption}>{data.caption}</figcaption>
      ) : null}
    </figure>
  );
}

const BLOCK_RENDERERS = {
  paragraph: ParagraphBlock,
  header: HeaderBlock,
  embed: EmbedBlock,
  image: ImageBlock,
};

function EditorBlock({ block }) {
  const BlockComponent = BLOCK_RENDERERS[block.type];

  if (!BlockComponent) {
    return (
      <p className={styles.unknownBlock}>
        Unsupported block type: {block.type}
      </p>
    );
  }

  return <BlockComponent data={block.data} />;
}

export default function EditorContentViewer({
  contents,
  className = "",
  variant = "default",
}) {
  const blocks = normalizeBlocks(contents);
  const contentClassName = [
    styles.editorContent,
    variant === "compact" ? styles.compact : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (blocks.length === 0) {
    return <p className={contentClassName}>No content.</p>;
  }

  return (
    <article className={contentClassName}>
      {blocks.map((block) => (
        <EditorBlock key={block.id} block={block} />
      ))}
    </article>
  );
}
