"use client";

import { useBanners } from "@/hooks/banner/useBanners";
import styles from "./homeBanner.module.css";

function getBannerInfo(banner) {
  return banner.info_kr || banner.info_en || "";
}

function BannerItem({ banner }) {
  const info = getBannerInfo(banner);
  const titleProps = info ? { title: info } : {};

  const image = (
    <img
      className={styles.bannerImage}
      src={banner.img_url}
      alt={info || "banner"}
      width={200}
      height={40}
      draggable={false}
    />
  );

  if (banner.web_url) {
    return (
      <a
        className={styles.bannerLink}
        href={banner.web_url}
        target="_blank"
        rel="noopener noreferrer"
        {...titleProps}
      >
        {image}
      </a>
    );
  }

  return (
    <div className={styles.bannerLink} {...titleProps}>
      {image}
    </div>
  );
}

export default function HomeBanner() {
  const { data: banners, loading, error } = useBanners();
  const visibleBanners = banners.filter((banner) => banner.img_url);

  if (loading || error || visibleBanners.length === 0) {
    return null;
  }

  return (
    <>
      <aside className={styles.bannerContainer} aria-label="배너">
        <ul className={styles.bannerList}>
          {visibleBanners.map((banner) => (
            <li key={banner.id} className={styles.bannerItem}>
              <BannerItem banner={banner} />
            </li>
          ))}
        </ul>
      </aside>
      <button className={styles.bannerButton}>☞</button>
    </>
  );
}
