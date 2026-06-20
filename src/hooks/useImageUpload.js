"use client";

import { useCallback } from "react";
import { checkAndCompressImage } from "@/utils/imageCompression";

export function useImageUpload({ maxSizeInMB = 0.5 } = {}) {
  const uploadImageToServer = useCallback(
    async (file) => {
      try {
        const compressedFile = await checkAndCompressImage(file, maxSizeInMB);
        const formData = new FormData();
        formData.append("file", compressedFile);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          return {
            success: false,
            error: data.error ?? "Image upload failed.",
          };
        }

        return {
          success: true,
          file: { url: data.url },
        };
      } catch (error) {
        return {
          success: false,
          error: error.message ?? "Image upload failed.",
        };
      }
    },
    [maxSizeInMB],
  );

  return { uploadImageToServer };
}
