import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";
export default function FaqPage() {
  return (
    <main>
      <section>
        <SectionBanner
          imageUrl={"/faqs-banner.jpg"}
          bannerHeading={"Client Questions"}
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
  );
}
