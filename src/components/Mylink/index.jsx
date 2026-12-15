"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Footer from "../Common/Footer";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Mylink from "./components/Mylink";
import Hero from "./components/Hero";

function MylinkPage() {
  const [mylink, setMylink] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  useEffect(() => {
    async function fetchMylink() {
      try {
        const response = await fetch(`/api/mylink/`);
        if (!response.ok) throw new Error("Failed to fetch mylink post");
        const data = await response.json();
        setMylink(data);
      } catch (error) {
        console.error("Error loading mylink:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500); // allow fade-out
        }, 1000); // 1s delay before fade
      }
    }

    fetchMylink();
  }, []);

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
      {dataLoaded && mylink ? (
        <>
          <Navbar />
          <Hero />
          <Lines />
          <Mylink mylink={mylink} />
          <Footer />
        </>
      ) : dataLoaded && !mylink ? (
        <p style={{ padding: "2rem", textAlign: "center" }}>Mylink not found</p>
      ) : null}
    </>
  );
}

export default MylinkPage;