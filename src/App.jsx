import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "../src/components/Navbar";

import Home from "../Pages/Home";
import FullGallery from "../Pages/Gallery";
import ComingSoon from "../Pages/ComingSoon";
import Footer from "./components/Footer";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/gallery" element={<FullGallery />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
      </Routes>
       <Footer />
    </>
  );
}