"use client";
import { useEffect, useState } from "react";

import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import VideoSection from "../Common/VideoSection";
import About from "./components/About";
import Facilities from "./components/Facilities";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import RoomsSuits from "./components/RoomsSuits";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function Home() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setFadeOut(true); // start fading out
        setTimeout(() => setLoading(false), 500); // wait for fade out to finish
      }, 1000); // delay before fading out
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
          <About />
          <VideoSection src={"/vid/2.mp4"} text={translations[currentLocale].homeFirstVideoText} />
          <RoomsSuits />
          <VideoSection src={"/vid/3.mp4"} text={translations[currentLocale].homeSecondVideoText} />
          <Facilities />
          <Gallery />
          <VideoSection src={"/3.mp4"} text={translations[currentLocale].homeThirdVideoText} />
          <Footer />
        </>
      )}
    </>
  );
}

export default Home;