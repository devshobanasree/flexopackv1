import { useRef, useState } from "react";
import { products } from "../../../constants/index";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// import Swiper core and required modules
import { A11y, Scrollbar, Thumbs } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import { classNames } from "../../../utils/helpers";
import SectionDescription from "../shared/SectionDescription";
import SectionHeading from "../shared/SectionHeading";
import SectionHedingsWrapper from "../shared/SectionHedingsWrapper";
import SectionSubHeading from "../shared/SectionSubHeading";
import SectionWrapper from "../shared/SectionWrapper";
import ProductCard from "./ProductCard";

export default function ProductsCategory() {
  // const [selectedCategory, setSelectedCategory] = useState([
  //   ...new Set(products.map((product) => product.itemName)),
  // ]);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);

  const swiperRef = useRef(null);

  function handlePrev() {
    swiperRef.current.swiper.slidePrev();
  }

  function handleNext() {
    swiperRef.current.swiper.slideNext();
  }

  function handleSelectProduct(selectedProduct) {
    let currentSelectedProduct = products.find(
      (product) => product.id === selectedProduct,
    );
    // console.log(currentSelectedProduct);
    setSelectedProduct(currentSelectedProduct);
  }

  return (
    <section>
      <SectionWrapper>
        <div className={"space-y-6 text-center"}>
          <SectionHedingsWrapper>
            <SectionSubHeading>Our Products</SectionSubHeading>
            <SectionHeading>Product Gallery</SectionHeading>
            <SectionDescription>
              Choose from a wide range of categories to find the perfect product
              for you.
            </SectionDescription>
          </SectionHedingsWrapper>

          <div className={"flex items-center gap-x-4"}>
            <button
              onClick={handlePrev}
              className={"rounded-full px-3 py-3 ring-1"}
            >
              ⬅️
            </button>
            <Swiper
              spaceBetween={20}
              slidesPerView={4}
              grabCursor={true}
              // draggable={true}
              // edgeSwipeDetection={true}
              ref={swiperRef}
              modules={[Scrollbar, A11y, Thumbs]}
              scrollbar={{ draggable: true }}
              className={""}
              breakpoints={{
                0: {
                  slidesPerView: 1.5,
                },
                640: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
            >
              {products.map((product) => (
                <SwiperSlide
                  key={product.id}
                  className={
                    "my-4 w-full rounded-lg text-center text-sm text-white"
                  }
                >
                  <button
                    className={classNames(
                      selectedProduct?.id === product.id
                        ? "bg-blue-500 text-white"
                        : "border border-blue-500 bg-white text-blue-500",
                      "w-full rounded-lg px-4 py-2 text-center text-sm",
                    )}
                    onClick={() => handleSelectProduct(product.id)}
                  >
                    {product.itemName.length > 8
                      ? product.itemName.slice(0, 20) + "..."
                      : product.itemName}
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
            <button
              onClick={handleNext}
              className={"rounded-full px-3 py-3 shadow-md ring-1 hover:shadow"}
            >
              ➡️
            </button>
          </div>

          <ProductCard product={selectedProduct} />
        </div>
      </SectionWrapper>
    </section>
  );
}
