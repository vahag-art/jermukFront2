"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Footer from "../Common/Footer";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Otheroffers3 from "../Common/Otheroffers3";
import Content from "./components/Content";
import Hero from "./components/Hero";

function OffersSinglePage() {
  const [offers, setOffers] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const pathname = usePathname();
  const alias = pathname.split("/").pop();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  useEffect(() => {
    async function fetchOffers() {
      try {
        const response = await fetch(`/api/offers/?alias=${alias}`);
        if (!response.ok) throw new Error("Failed to fetch offers post");
        const data = await response.json();
        setOffers(data);
      } catch (error) {
        console.error("Error loading offers:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500);
        }, 1000);
      }
    }

    if (alias) {
      fetchOffers();
    }
  }, [alias]);
  
  function gImg(offers, currentLocale) {
	  
	  
	    let img ;

  switch (currentLocale) {
    case "en":
      img = offers.mainImgen ? offers.mainImgen : offers.mainImg;
      break;

    case "ru":
      img = offers.mainImgru ? offers.mainImgru : offers.mainImg;
      break;
	  
    default:
    case "hy":
      img = offers.mainImg;
      break;


  }
	  
	   
	 
	  
	  return img;
  }
  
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
      {dataLoaded && offers ? (
        <>
          <Navbar />
          <Hero offers={offers} locale={currentLocale} />
          <Lines />
          <Content descriptionHtml={offers?.description[currentLocale]} gallery={offers.gallery}  img={ gImg(offers, currentLocale)} offer={offers} title={offers?.title[currentLocale]}/>
		  <Otheroffers3 curr_alias={offers.alias}/>
          <Footer />
        </>
      ) : dataLoaded && !offers ? (
        <p style={{ padding: "2rem", textAlign: "center" }}>Offers not found</p>
      ) : null}
    </>
  );
}

export default OffersSinglePage;