import {
  FaArrowsAltH,
  FaBalanceScale,
  FaBook,
  FaCogs,
  FaIndustry,
  FaList,
  FaLock,
  FaPlug,
  FaRobot,
  FaRuler,
  FaShieldAlt,
  FaTape,
  FaUsers,
  FaWeight,
  FaWind,
  FaWrench,
} from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { products } from "../../constants/index";
import Image from "../components/shared/Image";
import SectionBanner from "../components/shared/SectionBanner";
import SectionBannerOverlay from "../components/shared/SectionBannerOverlay";
import SectionWrapper from "../components/shared/SectionWrapper";
import ContactSlide from "../components/ui/ContactSlide";

export default function ProductPage() {
  let { id } = useParams();
  const product = products.find((product) => product.id === id);

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <main>
      <section className="">
        <SectionBanner
          key={"product_page"}
          imageUrl={"/product-banner.jpg"}
          bannerHeading={"Product Page"}
        >
          <SectionBannerOverlay />
        </SectionBanner>

        <SectionWrapper>
          <div className={"grid w-full grid-cols-1 p-8 md:grid-cols-3"}>
            <div className="col-span-full lg:col-span-2">
              <div className="">
                <h1 className="mb-4 text-4xl font-bold">{product.itemName}</h1>
                <span className="rounded-md bg-indigo-600 px-6 py-2 text-sm text-white md:text-base lg:text-xl">
                  {product.modelNo}
                </span>
                <div className="aspect-square">
                  <Image
                    src={product.image}
                    alt={product.itemName}
                    className="h-full w-full scale-90 object-contain transition-all delay-150 duration-300 ease-in-out hover:scale-100 hover:cursor-pointer"
                    width={400}
                    height={400}
                  />
                </div>
                <h3 className="mb-2 text-2xl font-bold text-orange-600">
                  Specifications
                </h3>
                <ProductSpecifications specification={product.specification} />
              </div>
            </div>

            <div className="col-span-full grid p-4 lg:col-span-1">
              <div className="h-full w-full">
                <div className="bg-white p-4 shadow-md">
                  <h2 className="mb-4 text-xl font-bold">
                    This Service Include
                  </h2>
                  <ul className="list-none">
                    <li className="mb-2 flex items-center">
                      <FaRobot className="mr-2 text-orange-500" /> Robot
                      Installation
                    </li>
                    <li className="mb-2 flex items-center">
                      <FaBook className="mr-2 text-orange-500" /> Manual Book
                    </li>
                    <li className="mb-2 flex items-center">
                      <FaShieldAlt className="mr-2 text-orange-500" /> 1-Year
                      Guarantee
                    </li>
                    <li className="mb-2 flex items-center">
                      <FaLock className="mr-2 text-orange-500" /> Electronically
                      & Securely
                    </li>
                  </ul>
                  <div className="mb-4">
                    <button className="mt-4 rounded-full bg-orange-500 px-4 py-2 text-white">
                      Booking Now
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white p-4 text-center shadow-md">
                  <FaWrench className="mx-auto mb-2 text-4xl text-orange-600" />
                  <h3 className="text-xl font-bold">Proper Equipment</h3>
                  <p className="text-gray-600">
                    Lorem ipsum dolor amet sare consectetur adipiscing elitpero
                    eiusmod.
                  </p>
                  <Link to="#!" className="font-bold text-orange-500">
                    Read More
                  </Link>
                </div>
                <div className="bg-white p-4 text-center shadow-md">
                  <FaUsers className="mx-auto mb-2 text-4xl text-orange-500" />
                  <h3 className="text-xl font-bold">Professional Team</h3>
                  <p className="text-gray-600">
                    Lorem ipsum dolor amet sare consectetur adipiscing elitpero
                    eiusmod.
                  </p>
                  <Link to="#!" className="font-bold text-orange-500">
                    Read More
                  </Link>
                </div>
                <div className="bg-white p-4 text-center shadow-md">
                  <FaShieldAlt className="mx-auto mb-2 text-4xl text-orange-500" />
                  <h3 className="text-xl font-bold">Secure & Safety</h3>
                  <p className="text-gray-600">
                    Lorem ipsum dolor amet sare consectetur adipiscing elitpero
                    eiusmod.
                  </p>
                  <Link to="#!" className="font-bold text-orange-500">
                    Read More
                  </Link>
                </div>
              </div>

              <ContactSlide />
            </div>
          </div>
        </SectionWrapper>
      </section>
    </main>
  );
}

function ProductSpecifications({ specification }) {
  return (
    <ul className="mb-4 space-y-2 pl-5">
      <li className="flex items-center">
        <FaList className="mr-2 text-orange-500" />
        Products: {specification.products}
      </li>
      <li className="flex items-center">
        <FaCogs className="mr-2 text-orange-500" />
        Filling System: {specification.fillingSystem}
      </li>
      <li className="flex items-center">
        <FaBalanceScale className="mr-2 text-orange-500" />
        Filling Accuracy: {specification.fillingAccuracy}
      </li>
      <li className="flex items-center">
        <FaTape className="mr-2 text-orange-500" />
        Seal Type: {specification.sealType}
      </li>
      <li className="flex items-center">
        <FaRuler className="mr-2 text-orange-500" />
        Filling Range: {specification.fillingRange}
      </li>
      <li className="flex items-center">
        <FaTape className="mr-2 text-orange-500" />
        Packing Material: {specification.packingMaterial}
      </li>
      <li className="flex items-center">
        <FaArrowsAltH className="mr-2 text-orange-500" />
        Pouch Dimensions: {specification.pouchDimensions}
      </li>
      <li className="flex items-center">
        <FaPlug className="mr-2 text-orange-500" />
        Power Consumption: {specification.powerConsumption}
      </li>
      <li className="flex items-center">
        <FaWind className="mr-2 text-orange-500" />
        Compressed Air Required: {specification.compressedAirRequired}
      </li>
      <li className="flex items-center">
        <FaIndustry className="mr-2 text-orange-500" />
        Production Output: {specification.productionOutput}
      </li>
      <li className="flex items-center">
        <FaWeight className="mr-2 text-orange-500" />
        Weight: {specification.Weight}
      </li>
      <li className="flex items-center">
        <FaArrowsAltH className="mr-2 text-orange-500" />
        Machine Size: {specification.machineSize}
      </li>
    </ul>
  );
}
