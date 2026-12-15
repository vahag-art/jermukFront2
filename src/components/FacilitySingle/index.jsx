"use client";

import { useEffect, useState } from "react";  
import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import VideoSection from "../Common/VideoSection";
import About from "./components/About";
import Etiquette from "./components/Etiquette";
import Hero from "./components/Hero";
import Additional from "./components/Additional";
import { usePathname } from "next/navigation";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function FacilitySingle() {
  const [facility, setFacility] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  const alias = pathname.split("/").pop();

  useEffect(() => {
    async function fetchFacility() {
      try {
        const response = await fetch(`/api/facility/?alias=${alias}`);
        if (!response.ok) throw new Error("Failed to fetch facility");
        const data = await response.json();
        setFacility(data);
      } catch (error) {
        console.error("Error fetching facility:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500);
        }, 1000); // Wait 1s, then fade out for 0.5s
      }
    }

    fetchFacility();
  }, [alias]);

  return (
    <>
      {/* Fullscreen Loader */}
      {!dataLoaded && (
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
      {dataLoaded && facility ? (
        <>
          <Navbar />
          <Hero facility={facility} locale={currentLocale} />
          <BeSearchForm />
          <Lines />
          <Myoffers />
          <About facility={facility} locale={currentLocale} />
          <Additional facility={facility} locale={currentLocale} />
          <Etiquette facility={facility} locale={currentLocale} />
          <Footer />
        </>
      ) : dataLoaded && !facility ? (
        <p style={{ padding: "2rem", textAlign: "center" }}>Facility not found</p>
      ) : null}
    </>
  );
}

export default FacilitySingle;