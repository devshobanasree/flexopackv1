import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main>
      <section className="section-background-Notfound h-screen w-full">
        <div className="section-content mb-6 flex h-[100vh] flex-col items-center justify-center bg-[#00091D] p-4 text-white opacity-[78%] shadow-md">
          <div className="text-center">
            <h1 className="text-9xl font-bold text-orange-500">404</h1>
            <p className="mt-4 text-3xl text-white">Page Not Found</p>
            <p className="mt-2 text-lg text-gray-400">
              The page you are looking for might have been removed, had its name
              changed, or is temporarily unavailable.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block rounded bg-orange-500 px-6 py-3 text-lg font-medium text-white hover:bg-orange-600"
            >
              Back To Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
