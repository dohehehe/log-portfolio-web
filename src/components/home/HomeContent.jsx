"use client";

import { useState } from "react";
import HomeTable from "@/components/table/homeTable";
import HomeBanner from "@/components/home/homeBanner";
import VideoBackground from "@/components/background/videoBackground";

export default function HomeContent() {
  const [isBannerOpen, setIsBannerOpen] = useState(false);

  function handleBannerToggle() {
    setIsBannerOpen((prev) => !prev);
  }

  return (
    <>
      <VideoBackground />
      <HomeTable
        isBannerOpen={isBannerOpen}
        onBannerToggle={handleBannerToggle}
      />
      <HomeBanner isOpen={isBannerOpen} />
    </>
  );
}
