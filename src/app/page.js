import HomeTable from "@/components/table/homeTable";
import HomeBanner from "@/components/home/homeBanner";
import VideoBackground from '@/components/background/videoBackground';

export default function Home() {
  return (
    <div>
      <VideoBackground />
      <HomeTable />
      <HomeBanner />
    </div>
  );
}
