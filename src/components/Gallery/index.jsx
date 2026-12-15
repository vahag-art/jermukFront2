"use client";

import { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import VideoSection from "../Common/VideoSection";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function GalleryPage() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => setLoading(false), 500); // fade out duration
      }, 1000); // initial delay before fade
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <>
      {/* Fullscreen Loader */}
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "#fff",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: fadeOut ? 0 : 1,
            transition: "opacity 0.5s ease-in-out",
          }}
        >
          <img src="/loader.gif" alt="Loading..." style={{ width: 100, height: 100 }} />
        </div>
      )}

      {/* Page Content */}
      {!loading && (
        <>
          <Navbar />
          <Hero />
          <BeSearchForm />
          <Lines />
          <Myoffers />
          <Gallery />
          <VideoSection src={"/vid/2.mp4"} />
          <Footer />
        </>
      )}
    </>
  );
}

export default GalleryPage;