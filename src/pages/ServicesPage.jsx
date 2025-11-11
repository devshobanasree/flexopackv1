import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import OurServices from "../components/ui/OurServices";

export default function ServicesPage() {
  //service-banner-bg.jpg
  return (
    <main>
      <section>
        <SectionBanner
          imageUrl={"/service-banner-bg.jpg"}
          bannerHeading={"Our Service"}
        >
          <SectionBannerOverlay />
        </SectionBanner>

        <OurServices />
      </section>
    </main>
  );
}
