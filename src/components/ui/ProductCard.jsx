import { Link } from "react-router-dom";
import Image from "../shared/Image";

export default function ProductCard({ product }) {
  return (
    <div className="">
      <div className="group mx-2 mt-10 grid grid-cols-1 space-x-8 overflow-hidden rounded-lg border text-gray-700 shadow transition hover:shadow-lg sm:mx-auto sm:grid-cols-5">
        <Link
          to="#"
          className="col-span-2 text-left text-gray-600 hover:text-gray-700"
        >
          <div className="group relative aspect-square h-full w-full overflow-hidden">
            <Image
              src={product?.image ?? "/No-Image-Placeholder.svg"}
              alt={product?.itemName}
              width={500}
              height={500}
              className="h-full w-full border-none object-contain text-gray-700 transition-all delay-150 duration-500 ease-in-out group-hover:scale-125"
            />
            <span className="absolute left-2 top-2 rounded-full bg-blue-200 px-2 text-xs font-semibold text-blue-600">
              {product?.modelNo}
            </span>
          </div>
        </Link>
        <div className="col-span-3 grid content-start space-y-3 text-left">
          <Link
            to={`product/${product?.id}`}
            className="mt-3 overflow-hidden text-2xl font-semibold"
          >
            <h3>{product?.itemName}</h3>
          </Link>
          <p className="text-sm font-medium">
            {product?.subCategory.length === 0 ? "N/A" : product?.subCategory}
          </p>

          <div>
            <div className="overflow-hidden rounded-lg border border-gray-300 shadow-sm">
              <table className="w-full text-sm leading-5">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">
                      Specifications
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Products:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.products?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      No of Tracks:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.noOfTracks}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Weigh Head Nos:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.weighHeadNos?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Filling System:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.fillingSystem}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Filling Accuracy:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.sealType?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Seal Type:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.fillingSystem}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Filling Range:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.packagingMaterial?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Laminate Specs:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.laminateSpecs?.join(", ")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Length Of Pouch:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.lengthOfPouch}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Pouch Dimensions:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.pouchDimensions?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Power Consumption:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.powerConsumption?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Compressed Air Required:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.compressedAirRequired}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Touch Screen:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.touchScreen}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Production Output:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.productionOutput}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Weight:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.Weight}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Material Of Chasis:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.materialOfChasis}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Hopper:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.hopper?.join(", ")}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Conveyor:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.conveyor}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Thickness Of Bucket:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.thicknessOfBucket}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Machine Size:
                    </td>
                    <td className="px-4 py-3 text-left">
                      {product?.specification?.machineSize}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-left font-medium text-gray-600">
                      Product Information:
                    </td>
                    <td className="px-4 py-3 text-left">
                      <Link
                        to={`product/${product?.id}`}
                        className="my-5 rounded-md bg-blue-600 px-5 py-2 text-center text-white transition hover:scale-105 sm:ml-auto"
                      >
                        Know more{" "}
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* <div className="flex flex-col text-gray-700 sm:flex-row"> */}
          {/* <div className='flex flex-col space-x-2 text-sm font-medium'>
              <div className='rounded-full bg-green-100 px-2 py-0.5 text-green-700'>
                Advance level
              </div>

              <div className='rounded-full bg-blue-100 px-2 py-0.5 text-blue-700'>
                160 purchased
              </div>
            </div> */}
          {/* <Link
            to={`product/${product?.id}`}
            className="my-5 rounded-md bg-blue-600 px-5 py-2 text-center text-white transition hover:scale-105 sm:ml-auto"
          >
            Know more{" "}
          </Link> */}
          {/* </div> */}
        </div>
      </div>
    </div>
  );
}
