import { useObserver } from "src/contexts/ObserverContext";
import SectionWrapper from "../shared/SectionWrapper";
import HeroSectionContent from "./HeroSectionContent";
import HeroSectionLayer from "./HeroSectionLayer";

export default function HeroSection() {
  const { ref } = useObserver();

  return (
    <section
      ref={ref}
      className="relative aspect-[7/9] h-full w-full bg-hero-bg bg-cover bg-no-repeat md:aspect-[14/9] lg:aspect-video"
    >
      <SectionWrapper>
        <HeroSectionLayer />

        <div
          className={
            "absolute left-0 grid h-full w-full grid-cols-2 p-4 sm:p-16 md:p-24 lg:p-28"
          }
        >
          <div
            className={
              "col-span-full grid h-full w-full place-items-center lg:col-span-1"
            }
          >
            <HeroSectionContent />
          </div>
          <div className={"hidden h-full w-full lg:col-span-1 lg:block"} />
        </div>
      </SectionWrapper>
    </section>
  );
}
