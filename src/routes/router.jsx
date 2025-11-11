import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

// import { BlogLoader } from '../actions/index.js';

import App from "../App.jsx";
import ErrorElement from "../components/shared/ErrorElement.jsx";
import SuspenseLoader from "../components/ui/SuspenseLoader.jsx";

// import BlogPage from '../pages/BlogPage.jsx';

const Homepage = lazy(() => import("../pages/Homepage.jsx"));
const AboutUsPage = lazy(() => import("../pages/AboutUsPage.jsx"));
const ProductsPage = lazy(() => import("../pages/ProductsPage.jsx"));
const ProductPage = lazy(() => import("../pages/ProductPage.jsx"));
// const PackingMachinesPage = lazy(
//   () => import("../pages/PackingMachinesPage.jsx"),
// );
const ProductsTypePage = lazy(() => import("../pages/ProductsTypePage.jsx"));
const BlogsPage = lazy(() => import("../pages/BlogsPage.jsx"));
const BlogPage = lazy(() => import("../pages/BlogPage.jsx"));
const ServiceAndMaintenencePage = lazy(
  () => import("../pages/ServiceAndMaintenencePage.jsx"),
);
const ConsultencyPage = lazy(() => import("../pages/ConsultencyPage.jsx"));
const ContactUsPage = lazy(() => import("../pages/ContactUsPage.jsx"));
const FaqsPage = lazy(() => import("../pages/FaqPage.jsx"));
const TeamPage = lazy(() => import("../pages/TeamPage.jsx"));

const NotFoundPage = lazy(() => import("../pages/NotFoundPage.jsx"));

export const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <ErrorElement />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <Homepage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "about-us",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <AboutUsPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "products",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <ProductsPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
        children: [
          {
            path: "/products/:type",
            element: (
              <Suspense fallback={<SuspenseLoader />}>
                <ProductsTypePage />
              </Suspense>
            ),
            errorElement: <ErrorElement />,
          },
        ],
      },
      // {
      //   children: [
      //     {
      //       path: "products/:type",
      //       element: (
      //         <Suspense fallback={<SuspenseLoader />}>
      //           <ProductsTypePage />
      //         </Suspense>
      //       ),
      //       errorElement: <ErrorElement />,
      //     },
      //   ],
      // },

      // ok
      {
        path: "product/:id",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <ProductPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "blogs",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <BlogsPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "blog/:id/:title",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <BlogPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
        // loader: ({ request, params }) => {
        //   console.log("", request, params);
        //   // console.log(request, params);
        //   // BlogLoader(request, params);
        // },
      },
      {
        path: "service-and-maintainence",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <ServiceAndMaintenencePage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "consultency",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <ConsultencyPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "contact-us",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <ContactUsPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "faqs",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <FaqsPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "team",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <TeamPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<SuspenseLoader />}>
            <NotFoundPage />
          </Suspense>
        ),
        errorElement: <ErrorElement />,
      },
    ],
  },
  // {
  //   path: "*",
  //   element: (
  //     <Suspense fallback={<SuspenseLoader />}>
  //       <NotFoundPage />
  //     </Suspense>
  //   ),
  //   errorElement: <ErrorElement />,
  // },
]);

// console.log('router', router.routes);
