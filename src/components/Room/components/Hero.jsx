"use client";


import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Hero({room, locale}){ 
  const [loading, setLoading] = useState(true);
  const pathname = usePathname(); 
  const supportedLocales = ["en", "ru"];
  const firstSegment = pathname.split("/")[1];
  const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  const beRoomTypes = [
    {
      roomId: "standard-room",
      beRoomType: "5039756",
    },
    {
      roomId: "twin-room",
      beRoomType: "5039895",
    },
    {
      roomId: "deluxe-room",
      beRoomType: "5039889",
    },
    {
      roomId: "junior-suite",
      beRoomType: "5039897",
    },
    {
      roomId: "family-suite",
      beRoomType: "5046292",
    },
    {
      roomId: "suite",
      beRoomType: "5039898",
    },
    {
      roomId: "handicap-room",
      beRoomType: "5039911",
    },
  ];
    return(
        <>
  {/* home start */}
  <div className="upper-page bg-dark" id="home">
    {/* hero bg start */}
    <div className="hero-fullscreen">
      <div className="hero-fullscreen-FIX">
        <div className="hero-bg">
          {/* hero slider wrapper start */}
          <div className="swiper-container-wrapper">
            {/* swiper container start */}
            <div className="swiper-container swiper2">
              {/* swiper wrapper start */}
              <div className="swiper-wrapper">
                {/* swiper slider item start */}
                <div className="swiper-slide">
                  <div className="swiper-slide-inner">
                    {/* swiper slider item IMG start */}
                    <div className="swiper-slide-inner-bg rooms-bg overlay overlay-dark" style={{ backgroundImage: `url(${room?.mainImg})` }}></div>
                    {/* swiper slider item IMG end */}
                    {/* swiper slider item txt start */}
                    <div className="swiper-slide-inner-txt-2">
                      {/* section subtitle start */}
                      <div className="star-wrapper fadeIn-element">
                        <span className="ion-ios-star" />
                        <span className="ion-ios-star" />
                        <span className="ion-ios-star" />
                        <span className="ion-ios-star" />
                        <span className="ion-ios-star" />
                      </div>
                      {/* section subtitle end */}
                      {/* divider start */}
                      <div className="divider-m" />
                      {/* divider end */}
                      {/* section title start */}
                      <h1 className="hero-heading hero-heading-home fadeIn-element">
                      {room?.name[currentLocale]}                   </h1>
                      {/* section title end */}
                      {/* divider start */}
                      <div className="divider-m" />
                      {/* divider end */}
                      {/* button start */}
                      <div className="more-wraper-center more-wraper-center-home fadeIn-element">
                        <a className="button button-effect" href={`/${currentLocale}/booking?room-type=${beRoomTypes.find(roomType => pathname.includes(roomType.roomId))?.beRoomType || ''}`}>
                          <div className="more-wraper-inner-home">
                            <i className="pulse" />
                                    <div className="pulsing-circle">
                                        <i className="pulsing-inside" />
                                    </div>
                            <div className="more-button-txt-center more-button-txt-center-home">
                              <span>{translations[currentLocale].bookNow}</span>
                            </div>
                          </div>
                        </a>
                      </div>
                      {/* button end */}
                    </div>
                    {/* swiper slider item txt end */}
                  </div>
                </div>
                {/* swiper slider item end */}
              </div>
              {/* swiper wrapper end */}
            </div>
            {/* swiper container end */}
          </div>
          {/* hero slider wrapper end */}
        </div>
      </div>
    </div>
    {/* hero bg end */}
    {/* scroll indicator start */}
    <div className="scroll-indicator">
      <div className="scroll-indicator-wrapper">
        <div className="scroll-line fadeIn-element" />
      </div>
    </div>
    {/* scroll indicator end */}
  </div>
  {/* home end */}
</>

    )
}

export default Hero;