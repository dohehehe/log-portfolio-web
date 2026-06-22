import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/metadata/site";

export const alt = siteConfig.name;
export const size = {
  width: siteConfig.ogImage.width,
  height: siteConfig.ogImage.height,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          color: "#111111",
          fontSize: 96,
          letterSpacing: "-0.04em",
        }}
      >
        {siteConfig.name}
      </div>
    ),
    {
      ...size,
    },
  );
}
