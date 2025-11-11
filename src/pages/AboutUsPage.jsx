import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";
import AboutFlexopack from "../components/ui/AboutFlexopack";
import UserFaqSection from "../components/ui/UserFaqSection";
import WhoWeAre from "../components/ui/WhoWeAre";

import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

import Image from "../components/shared/Image";

import { teamMembers } from "../../constants/index";
import SectionDescription from "../components/shared/SectionDescription.jsx";
import SectionHeading from "../components/shared/SectionHeading.jsx";
import SectionHedingsWrapper from "../components/shared/SectionHedingsWrapper.jsx";
import SectionSubHeading from "../components/shared/SectionSubHeading";

export default function AboutUsPage() {
  return (
    <main>
      <section className={"space-y-16"}>
        <SectionBanner
          imageUrl={"/about-us-banner.jpg"}
          bannerHeading={"About Us"}
        >
          <SectionBannerOverlay />
        </SectionBanner>

        <AboutFlexopack />

        <WhoWeAre />
        <UserFaqSection />

        <OurTeamSection />
      </section>
    </main>
  );
}

function OurTeamSection() {
  return (
    <>
      <SectionWrapper>
        <div className={"space-y-12"}>
          <div className={"text-center"}>
            <SectionHedingsWrapper>
              <SectionSubHeading>Our Team</SectionSubHeading>
              <SectionHeading>The Professional Team</SectionHeading>
              <SectionDescription>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </SectionDescription>
            </SectionHedingsWrapper>
          </div>

          <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div key={index} className="group relative">
                <div className="aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={500}
                    className="h-full w-full object-cover"
                  />
                  {/* <div className="absolute bottom-1 left-1/2 right-10 -translate-x-1/2 transform bg-white p-2 text-center">
                    <h3 className="mb-2 text-xl font-bold">{member.name}</h3>
                    <p className="text-gray-500">{member.role}</p>
                  </div> */}
                </div>

                <div
                  className={"absolute left-0 top-0 h-full w-full bg-red-300"}
                />

                <div className="group-hoverr:translate-y-0 absolute left-0 top-0 flex h-full w-full translate-y-full transform items-center justify-center bg-black bg-opacity-60 transition delay-150 duration-500 ease-in-out">
                  <div className="flex gap-4">
                    <Link
                      to={member.socialMedia.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-500 px-2 py-1 text-lg text-white"
                    >
                      <span className={"sr-only"}>facebook</span>
                      <FaFacebookF />
                    </Link>
                    <Link
                      to={member.socialMedia.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-500 px-2 py-1 text-lg text-white"
                    >
                      <span className={"sr-only"}>twitter</span>
                      <FaTwitter />
                    </Link>
                    <Link
                      to={member.socialMedia.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-500 px-2 py-1 text-lg text-white"
                    >
                      <span className={"sr-only"}>instagram</span>
                      <FaInstagram />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

/*
 <SectionWrapper>
        <div className=''>
          <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
            <div>
              <h2 className='mb-2 text-lg font-semibold text-orange-600'>
                About AstroBot
              </h2>
              <h1 className='mb-4 text-4xl font-bold'>
                Whatever Your Industry <br />
                You Can Make it Automated and Fast
              </h1>
              <p className='mb-6 text-gray-600'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
                commodo ligula eget dolor. Aenean massa. Cum sociis natoque
                penatibus et magnis dis parturient montes, nascetur ridiculus
                mus. Donec quam felis, ultricies nec, pellentesque eu, pretium
                quis, sem. Nulla consequat massa quis enim. Donec pede justo,
                fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo,
                rhoncus ut, imperdiet a, venenatis vitae, justo.
              </p>
              <div>
                <p className='font-semibold'>Marlie Varga</p>
                <p className='text-gray-500'>Cohubz CEO</p>
              </div>
            </div>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <div className='relative '>
                <img
                  src='https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/industrial-robots-768x549.jpg'
                  alt='Solid Quality'
                  className='object-cover w-full h-full'
                />
                <div className='absolute p-4 transform -translate-x-1/2 max-md:w-64 bg-white bottom-[-16px] w-44 left-1/2 '>
                  <h3 className='font-semibold'>Solid Quality</h3>
                  <p className='text-sm text-gray-600'>
                    Lorem ipsum dolor sitatu amet teturarisa.
                  </p>
                </div>
              </div>
              <div className='relative '>
                <img
                  src='https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/industrial-robots-768x549.jpg'
                  alt='Smart System'
                  className='object-cover w-full h-full'
                />
                <div className='absolute p-4 transform -translate-x-1/2 max-md:w-64 bg-white bottom-[-16px] w-44 left-1/2 '>
                  <h3 className='font-semibold'>Smart System</h3>
                  <p className='text-sm text-gray-600'>
                    Lorem ipsum dolor sitatu amet teturarisa.
                  </p>
                </div>
              </div>
              <div className='relative sm:col-span-2'>
                <img
                  src='https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/robot-s-hand-holding-an-artificial-intelligence-computer-processor-unit-768x410.jpg'
                  alt='AI Integrated'
                  className='object-cover w-full h-full'
                />
                <div className='absolute bottom-[-16px] w-64 p-4 transform -translate-x-1/2 bg-white left-1/2 '>
                  <h3 className='font-semibold'>AI Integrated</h3>
                  <p className='text-sm text-gray-600'>
                    Lorem ipsum dolor sitatu amet teturarisa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
*/
