import { Outlet } from "react-router-dom";
import { ObserverContextProvider } from "src/contexts/ObserverContext";
import FloatingWhatsAppButton from "../components/shared/FloatingWhatsAppButton";
import Footer from "../components/shared/Footer";
import Header from "../components/shared/Header";
import Navbar from "../components/shared/Navbar";

export default function AppLayout() {
  return (
    <>
      <Header />
      <ObserverContextProvider>
        <Navbar />

        <Outlet />
      </ObserverContextProvider>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
