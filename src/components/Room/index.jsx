"use client";

import { useEffect, useState } from "react";  
import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Hero from "./components/Hero";
import RoomContnet from "./components/RoomContnet";
import { usePathname } from "next/navigation";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function Room() {
  const [room, setroom] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  const alias = pathname.split("/").pop();

  useEffect(() => {
    async function fetchroom() {
      try {
        const response = await fetch(`/api/room/?alias=${alias}`);
        if (!response.ok) {
          throw new Error("Failed to fetch room");
        }
        const data = await response.json();
        setroom(data);
      } catch (error) {
        console.error("Error fetching room:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500); // wait for fade to complete
        }, 1000);
      }
    }

    fetchroom();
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
      {dataLoaded && (
        <>
          <Navbar />
          <Hero room={room} locale={currentLocale} />
          <BeSearchForm />
          <Lines />
          <Myoffers />
          <RoomContnet room={room} locale={currentLocale} />
          <Footer />
        </>
      )}
    </>
  );
}

export default Room;