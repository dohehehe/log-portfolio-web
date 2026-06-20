export function getYouTubeVideoId(url) {
  if (!url?.trim()) {
    return null;
  }

  try {
    const parsed = new URL(url.trim());

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1).split("/")[0] || null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const embedMatch = parsed.pathname.match(/^\/embed\/([^/?]+)/);
      if (embedMatch) {
        return embedMatch[1];
      }

      const videoId = parsed.searchParams.get("v");
      if (videoId) {
        return videoId;
      }

      const shortsMatch = parsed.pathname.match(/^\/shorts\/([^/?]+)/);
      if (shortsMatch) {
        return shortsMatch[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function getYouTubeEmbedUrl(url) {
  const videoId = getYouTubeVideoId(url);

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}

export function getYouTubeWatchUrl(url) {
  const videoId = getYouTubeVideoId(url);

  return videoId ? `https://www.youtube.com/watch?v=${videoId}` : url?.trim() || null;
}
