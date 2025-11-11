// import { Route, Routes } from 'react-router-dom';

import AppLayout from './layouts/AppLayout';
// import SuspenseLoader from './components/ui/SuspenseLoader';

// import { Suspense } from 'react';
// import AboutUsPage from './pages/AboutUsPage';
// import BlogPage from './pages/BlogPage';
// import BlogsPage from './pages/BlogsPage';
// import ContactUsPage from './pages/ContactUsPage';
// import Homepage from './pages/Homepage';
// import NotFoundPage from './pages/NotFoundPage';
// import ProductPage from './pages/ProductPage';
// import ProductsPage from './pages/ProductsPage';

export default function App() {
  return (
    <>
      {/* <Navbar />
      <main className={'max-w-7xl mx-auto'}>
        <Outlet /> */}
      {/* <Homepage /> */}
      {/* <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/about-us' element={<AboutUsPage />} />
          <Route path='/products' element={<ProductsPage />} />
          <Route path='/blogs' element={<BlogsPage />} />
          <Route
            path='/blog/:id/:title'
            element={
              <Suspense fallback={<SuspenseLoader />}>
                <BlogPage />
              </Suspense>
            }
          />
          <Route
            path='/product/:id'
            element={
              <Suspense fallback={<SuspenseLoader />}>
                <ProductPage />
              </Suspense>
            }
          />
          <Route path={'contact-us'} element={<ContactUsPage />} />
          <Route path='*' element={<NotFoundPage />} />
        </Routes> */}
      {/* </main>
      <Footer />
      <FloatingWhatsAppButton /> */}
      <AppLayout />
    </>
  );
}
