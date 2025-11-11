import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import OurServices from "../components/ui/OurServices";

export default function ServiceAndMaintenencePage() {
  return (
    <main className={"space-y-16"}>
      <section>
        <SectionBanner
          imageUrl={"/service-banner-bg.jpg"}
          bannerHeading={"Our Service"}
        >
          <SectionBannerOverlay />
        </SectionBanner>
      </section>
      <OurServices />
    </main>
  );
}
