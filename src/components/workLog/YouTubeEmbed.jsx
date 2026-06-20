"use client";

import { useEffect, useState } from "react";
import { getYouTubeEmbedUrl } from "@/lib/youtube/getYouTubeEmbedUrl";
import styles from "./workLogViewer.module.css";

export default function YouTubeEmbed({ url }) {
  const [embedUrl, setEmbedUrl] = useState(null);

  useEffect(() => {
    const baseUrl = getYouTubeEmbedUrl(url);

    if (!baseUrl) {
      setEmbedUrl(null);
      return;
    }

    const embed = new URL(baseUrl);
    embed.searchParams.set("origin", window.location.origin);
    setEmbedUrl(embed.toString());
  }, [url]);

  if (!embedUrl) {
    return null;
  }

  return (
    <figure className={styles.videoBlock}>
      <div className={styles.videoWrapper}>
        <iframe
          src={embedUrl}
          title="YouTube video"
          className={styles.videoIframe}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          frameBorder="0"
        />
      </div>
    </figure>
  );
}
