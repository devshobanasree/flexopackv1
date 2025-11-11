import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export default function ErrorElement() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    console.error("Error element", error);

    return (
      <div>
        <h1 className={"text-center font-semibold text-red-500"}>Oops!</h1>
        <h2>{error.status}</h2>
        <p>{error.statusText}</p>
        {error.data?.message && <p>{error.data.message}</p>}
      </div>
    );
  } else {
    return (
      <div className={"grid h-screen content-center text-center text-red-500"}>
        <h1 className={"text-2xl font-semibold"}>Oops! 🤨</h1>
        <h2>No Routes matched</h2>
      </div>
    );
  }
}
