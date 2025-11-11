import { Link, Outlet } from "react-router-dom";
import { products } from "../../constants/index";

export default function ProductsPage() {
  return (
    <main>
      <Outlet />
      <div className={"space-y-12 bg-stone-100 py-12"}>
        <div>
          <h2 className="text-center text-3xl font-bold text-stone-700">
            Our Products
          </h2>
          <p className="text-center text-xl text-stone-700">
            Check out our latest products below
          </p>
        </div>
        <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex w-full max-w-xs flex-col self-center overflow-hidden rounded-lg border border-gray-100/30 bg-gray-700 shadow-md"
            >
              <Link
                className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl"
                to="#"
              >
                <img
                  className="peer absolute right-0 top-0 h-full w-full object-cover"
                  src={product.image}
                  alt="product-image"
                />
                <img
                  className="peer absolute -right-96 top-0 h-full w-full object-cover transition-all delay-100 duration-1000 hover:right-0 peer-hover:right-0"
                  src={product.image}
                  alt="product-image"
                />

                <svg
                  className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto text-3xl text-white transition-opacity group-hover:animate-ping group-hover:opacity-30 peer-hover:opacity-0"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  width="1em"
                  height="1em"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                >
                  <path
                    fill="currentColor"
                    d="M2 10a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v10a4 4 0 0 1-2.328 3.635a2.996 2.996 0 0 0-.55-.756l-8-8A3 3 0 0 0 14 17v7H6a4 4 0 0 1-4-4V10Zm14 19a1 1 0 0 0 1.8.6l2.7-3.6H25a1 1 0 0 0 .707-1.707l-8-8A1 1 0 0 0 16 17v12Z"
                  />
                </svg>
              </Link>
              <div className="mt-4 px-5 pb-5">
                <Link to="#">
                  <h5 className="text-xl tracking-tight text-white">
                    {product.itemName}
                  </h5>
                </Link>
                <div className="mb-5 mt-2 flex items-center justify-between gap-x-2">
                  <p>
                    <span className="text-3xl font-bold text-white">$449</span>
                    <span className="text-sm text-white line-through">
                      $699
                    </span>
                  </p>
                </div>

                <div className={"flex gap-x-4"}>
                  <Link
                    to="/contact-us"
                    className="flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:border-white/40 focus:outline-none focus:ring-4 focus:ring-blue-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-2 h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Contact us
                  </Link>
                  <Link
                    to={`/product/${product.id}`}
                    className="flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:border-white/40 focus:outline-none focus:ring-4 focus:ring-blue-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-2 h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Know more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
