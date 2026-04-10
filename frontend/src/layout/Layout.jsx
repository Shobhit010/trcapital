import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";

export default function Layout() {
  return (
    <>
      <Header />
      <ScrollToTop />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
