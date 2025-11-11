import SectionDescription from "../shared/SectionDescription";
import SectionHeading from "../shared/SectionHeading";
import SectionHedingsWrapper from "../shared/SectionHedingsWrapper";
import SectionSubHeading from "../shared/SectionSubHeading";
import SectionWrapper from "../shared/SectionWrapper";
import AboutBlogCard from "./AboutBlogCard";
import AboutProductInfoCard from "./AboutProductInfoCard";

export default function AboutFlexopack() {
  return (
    <section className={""}>
      <SectionWrapper>
        <div
          className={
            "grid grid-cols-1 items-center gap-y-8 lg:gap-x-8 xl:grid-cols-2"
          }
        >
          {/* Left side */}
          <div className={"grid h-full w-full items-center"}>
            <div
              className={"grid h-full w-full grid-cols-2 gap-y-6 sm:gap-x-4"}
            >
              <AboutProductInfoCard
                imageUrl={
                  "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/industrial-robots-1024x732.jpg"
                }
                title={"Solid Quality"}
                description={
                  " Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, quod"
                }
              />
              <AboutProductInfoCard
                imageUrl={
                  "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/fibre-laser-robotic-remote-cutting-system-800x1199.jpg"
                }
                title={"Smart System"}
                description={
                  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, quod"
                }
              />
            </div>
          </div>

          {/* Right side */}
          <div className={"grid h-full w-full gap-4"}>
            <SectionHedingsWrapper>
              <SectionSubHeading>About Flexopack</SectionSubHeading>
              <SectionHeading>
                We Provide The Best Service for the Modern Industry
              </SectionHeading>
              <SectionDescription>
                Flexopack is a leading manufacturer of flexible packaging
                products in the region. We provide high-quality packaging
                solutions for the food and beverage, pharmaceutical, and
                industrial sectors.
              </SectionDescription>
            </SectionHedingsWrapper>

            <AboutBlogCard />
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
