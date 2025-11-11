import { lazy, Suspense } from "react";

import { FaSpinner } from "react-icons/fa6";
import ContactUsInformation from "src/components/ui/ContactUsInformation";
import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";
import ContactUsForm from "../components/ui/ContactUsForm";

const ContactUsMap = lazy(() => import("../components/ui/ContactUsMap"));

export default function ContactUsPage() {
  return (
    <main>
      <section>
        <SectionBanner
          imageUrl={"/about-us-banner.jpg"}
          bannerHeading={"Contact Us"}
        >
          <SectionBannerOverlay />
        </SectionBanner>
      </section>
      <section>
        <SectionWrapper>
          <div className="grid grid-cols-[1fr_minmax(30px,_100px)_1fr] gap-y-8 p-4 md:p-8 lg:p-12">
            <ContactUsForm />

            <div className={"hidden lg:block"} />
            <ContactUsInformation />
          </div>
        </SectionWrapper>
      </section>
      <section>
        {/* MAP */}
        <Suspense
          fallback={
            <div className={"h-full w-full"}>
              <span className={"sr-only"}>Loading...</span>
              <span>
                <FaSpinner className="animate-spin" />
              </span>
            </div>
          }
        >
          <ContactUsMap />
        </Suspense>
      </section>
    </main>
  );
}
