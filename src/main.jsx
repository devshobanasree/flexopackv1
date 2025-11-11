import 'animate.css';
import React from 'react';
import ReactDOM from 'react-dom/client';

import { ErrorBoundary } from 'react-error-boundary';
import { RouterProvider } from 'react-router-dom';
import ErrorFallback from './components/shared/ErrorFallback.jsx';
import './index.css';
import { router } from './routes/router.jsx';

// import App from './App.jsx';
// import ErrorBoundary from './components/ErrorBoundary.jsx';
// import AboutUsPage from './pages/AboutUsPage.jsx';
// import BlogPage from './pages/BlogPage.jsx';
// import BlogsPage from './pages/BlogsPage.jsx';
// import ContactUsPage from './pages/ContactUsPage.jsx';
// import Homepage from './pages/Homepage.jsx';
// import NotFoundPage from './pages/NotFoundPage.jsx';
// import ProductsPage from './pages/ProductsPage.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error) => {
        console.log(error);
      }}
      onReset={(details) => {
        console.log(details);
      }}>
      <RouterProvider
        router={router}
        fallbackElement={<div>Something went wrong 💣</div>}
      />
    </ErrorBoundary>

    {/* <Router>
      <ErrorBoundary
        fallback={<div>Something went wrong</div>}
        onError={logError}>
        <App />
      </ErrorBoundary>
    </Router> */}
  </React.StrictMode>
);
