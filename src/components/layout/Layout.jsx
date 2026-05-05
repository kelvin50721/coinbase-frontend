import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import WarningBanner from "../common/WarningBanner";
import FooterDisclaimer from "../common/FooterDisclaimer";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <WarningBanner />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <FooterDisclaimer />
    </div>
  );
}

export default Layout;