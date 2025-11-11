import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";

export default function TeamPage() {
  return (
    <main>
      <section>
        <SectionBanner imageUrl={"/team-banner.jpg"} bannerHeading={"Our Team"}>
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
