import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";

export default function ConsultencyPage() {
  return (
    <main>
      <main className={"space-y-16"}>
        <section>
          <SectionBanner
            imageUrl={"/service-banner-bg.jpg"}
            bannerHeading={"Our Consultency Services"}
          >
            <SectionBannerOverlay />
          </SectionBanner>
        </section>
        <section>
          <SectionWrapper>
            <div>Content goes here</div>
          </SectionWrapper>
        </section>
      </main>
    </main>
  );
}
