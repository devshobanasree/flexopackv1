import Divider from "../shared/Divider";
import SectionDescription from "../shared/SectionDescription";
import SectionHeading from "../shared/SectionHeading";
import SectionHedingsWrapper from "../shared/SectionHedingsWrapper";
import SectionSubHeading from "../shared/SectionSubHeading";
import SectionWrapper from "../shared/SectionWrapper";
import ProgressBar from "./ProgressBar";

import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "../shared/Image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";

export default function WhatWeDo() {
  return (
    <>
      <section>
        <SectionWrapper>
          <div className={"space-y-8"}>
            <div
              className={"grid h-full w-full grid-cols-1 gap-6 xl:grid-cols-2"}
            >
              {/* Left side */}
              <div className={"h-full w-full md:col-span-full lg:col-span-1"}>
                <div
                  className={
                    "grid h-full grid-cols-1 items-center justify-items-center gap-y-4 sm:grid-cols-3 sm:gap-x-4"
                  }
                >
                  <ProgressBar percentage={87} labelName={"Build Quality"} />
                  <ProgressBar percentage={96} labelName={"Technology"} />
                  <ProgressBar percentage={80} labelName={"Sustainability"} />
                </div>
              </div>

              {/* Right side */}
              <div className={"h-full w-full md:col-span-full lg:col-span-1"}>
                <SectionHedingsWrapper>
                  <SectionSubHeading>What We Do</SectionSubHeading>
                  <SectionHeading>
                    The Best Quality of Robotic Manufacturing
                  </SectionHeading>
                  <SectionDescription>
                    We provide the best service for the modern industry.
                    Flexopack is a leading manufacturer of flexible packaging
                    products in the region. We provide high-quality packaging
                    solutions for the food and beverage, pharmaceutical, and
                    industrial sectors.
                  </SectionDescription>
                </SectionHedingsWrapper>
                <div className="divide-y-2 divide-dashed divide-slate-700/95"></div>
              </div>
            </div>
            <Divider />
          </div>
          <div>
            <Customers />
          </div>
        </SectionWrapper>
      </section>
    </>
  );
}

function Customers() {
  return (
    <>
      <Swiper
        modules={[A11y, Autoplay]}
        slidesPerView={7}
        spaceBetween={20}
        draggable={true}
        edgeSwipeDetection={true}
        grabCursor={true}
        loop={true}
        rewind={true}
        autoplay={{
          delay: 500,
          disableOnInteraction: true,
        }}
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          480: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          567: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          640: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          992: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 50,
          },
        }}
        className="mySwiper"
      >
        {customers.map((customer) => (
          <SwiperSlide key={customer.id} className={"mx-4 px-4 py-6"}>
            <Image
              src={customer.logo}
              alt="customer-logo"
              width={300}
              height={100}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}

const customers = [
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-3-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-2-300x74.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/Logo-partner1-300x72.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-7-300x73.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-6-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-4-300x72.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-3-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-2-300x74.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-6-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-3-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-2-300x74.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/Logo-partner1-300x72.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-7-300x73.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-6-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-4-300x72.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-3-300x75.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-2-300x74.png",
  },
  {
    id: crypto.randomUUID(),
    logo: "https://templatekit.jegtheme.com/astrobot/wp-content/uploads/sites/285/2022/05/partner-6-300x75.png",
  },
];
