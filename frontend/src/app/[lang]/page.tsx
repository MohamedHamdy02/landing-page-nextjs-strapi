import { headers } from "next/headers";
import "swiper/css";
import "swiper/css/navigation";
import HeroSlider from "@/components/Home/HeroSlider/HeroSlider";
import Team from "@/components/Home/Team/Team";
import Clients from "@/components/Home/Clients/Clients";
import { getHomeData } from "@/lib/getHomeData";

type Props = { params: Promise<{ lang: string }> };

export default async function Home(props: Props) {
  const params = await props.params;

  const headersList = await headers();
  const deviceType = headersList.get("x-device-type") as "mobile" | "desktop";

  const [heroSection, teamSection, clientSection] = await Promise.all([
    getHomeData(params.lang, "hero-section", "populate[slider][populate]=*"),
    getHomeData(params.lang, "team-section", "populate[team][populate]=*"),
    getHomeData(params.lang, "clients-section", "populate[client][populate]=*"),
  ]);

  return (
    <main>
      <HeroSlider sliders={heroSection?.data?.slider ?? []} />
      <Team team={teamSection?.data ?? []} deviceType={deviceType} />
      <Clients clients={clientSection?.data ?? []} params={params} />
    </main>
  );
}
