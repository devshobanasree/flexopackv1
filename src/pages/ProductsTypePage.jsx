import { useLocation } from "react-router-dom";

export default function ProductsTypePage() {
  const pathname = useLocation().pathname;
  // const type = pathname.split("/")[2];
  // console.log("type", type);
  return (
    <main>
      {/* <Outlet /> */}
      <h1 className={"text-center font-medium"}>{pathname}</h1>
    </main>
  );
}
