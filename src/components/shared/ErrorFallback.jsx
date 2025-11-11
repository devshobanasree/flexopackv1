import { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

export default function ErrorFallback({ error, resetErrorBoundary }) {
  // const navigate = useNavigate();
  // Call resetErrorBoundary() to reset the error boundary and retry the render.

  useEffect(() => {
    // Do something with the error
    console.log('Fallback error', error);
    // if (error) {
    //   navigate('/');
    // }
  }, [error]);

  return (
    <div role='alert'>
      <p>Something went wrong:</p>
      <pre style={{ color: 'red' }}>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}
