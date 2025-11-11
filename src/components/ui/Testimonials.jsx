// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper core and required modules
import {
  A11y,
  Autoplay,
  Navigation,
  Pagination,
  Scrollbar,
} from "swiper/modules";

// Import Swiper styles
import { useRef } from "react";
import "swiper/css";
import "swiper/css/a11y";
import "swiper/css/autoplay";
import "swiper/css/navigation";
// import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { testimonials } from "../../../constants";
import SectionHeading from "../shared/SectionHeading";
import SectionHedingsWrapper from "../shared/SectionHedingsWrapper";
import SectionSubHeading from "../shared/SectionSubHeading";
import SectionWrapper from "../shared/SectionWrapper";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  const swiperTestimonialRef = useRef(null);

  const pagination = {
    clickable: true,
    renderBullet: function (index, className) {
      return '<span class="' + className + '">' + (index + 1) + "</span>";
    },
  };

  return (
    <section className={""}>
      <SectionWrapper>
        <div className={"space-y-8 text-center"}>
          <SectionHedingsWrapper>
            <SectionSubHeading>Testimonials</SectionSubHeading>
            <SectionHeading>
              What our customers are saying about us
            </SectionHeading>
          </SectionHedingsWrapper>

          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
            grabCursor={true}
            spaceBetween={20}
            slidesPerView={1}
            draggable={true}
            loop={true}
            edgeSwipeDetection={true}
            touchReleaseOnEdges={true}
            simulateTouch={true}
            rewind={true}
            pagination={pagination}
            className={""}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.2,
                spaceBetween: 20,
              },
              480: {
                slidesPerView: 1.3,
                spaceBetween: 20,
              },
              567: {
                slidesPerView: 1.4,
                spaceBetween: 20,
              },
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 1.6,
                spaceBetween: 20,
              },
              992: {
                slidesPerView: 1.7,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 1.8,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 2.5,
                spaceBetween: 20,
              },
            }}
            // pagination={{ clickable: true }}
            // onSlideChange={() => console.log('slide change')}
            // onSwiper={(swiper) => console.log(swiper)}
            ref={swiperTestimonialRef}
          >
            <div className="">
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className={"mb-16"}>
                  <TestimonialCard testimonial={testimonial} />
                </SwiperSlide>
              ))}
            </div>
          </Swiper>
        </div>
      </SectionWrapper>
    </section>
  );
}
