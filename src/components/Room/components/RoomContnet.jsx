"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BedDouble, Coffee, ConciergeBell, Refrigerator, ShowerHead, Wifi } from "lucide-react";

import translations from "@/data/translations";
import { icons } from "@/data/icons";

function RoomContnet({room, locale}){
  const [loading, setLoading] = useState(true);
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  useEffect(() => {
    if (room?.gallery?.length > 0) {
      // Destroy previous carousel instance before reinitializing
      const $carousel = $("#owl-carousel-all");
      $carousel.trigger("destroy.owl.carousel");
      $carousel.html(""); // Clear previous items to prevent duplicates

      // Append only the actual images (fixing extra blank item issue)
      room.gallery.forEach((img, index) => {
        $carousel.append(`
          <div class="section-item">
            <img alt="Room Image" src="${img}" /> 
          </div>
        `);
      });

      // Reinitialize Owl Carousel
      setTimeout(() => {
        $carousel.owlCarousel({
          loop: true,
          center: false,
          autoplay: true,
          autoplaySpeed: 1000,
          autoplayTimeout: 1000,
          smartSpeed: 450,
          nav: true,
          navText: ["<i class='ion-chevron-left'></i>", "<i class='ion-chevron-right'></i>"],
          navContainer: '.owl-nav-custom-all',
          responsive: {
            0: { items: 1, margin: 20 },
            768: { items: 1, margin: 20 },
            980: { items: 2, margin: 50 },
            1240: { items: 2, margin: 50 }
          }
        });
      }, 500); // Delay initialization for images to load
    }
  }, [room?.gallery]); // Re-run effect when gallery changes


  return (
    <>
  {/* post wrapper start */}
  <div className="post-wrapper">
    {/* post content start */}
    <div className="lower-page lower-page-post">
      <div className="post-content">
        {/* container start */}
        <div className="container">
          <div className="extra-margin-container extra-margin-container-post">
            {/* row start */}
            <div style={{opacity: 0}} className="row">
          <div  className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
          </div>
        </div>

        <div className="section-lines">
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container center">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
        </div>
            {/* row end */}
             
            {/* row start */}
            <div className="row" style={{ display: 'flex', flexWrap: 'wrap',}}>
              {room?.overview?.map((item, index) => {
                const Icon = item.icon && icons[item.icon] ? icons[item.icon] : null;

                return (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: "10px 20px"
                    }}
                  >
                    {Icon && (
                      <span style={{ flexShrink: 0 }}>
                        {React.createElement(Icon, { size: 20 })}
                      </span>
                    )}
                    <span style={{ fontSize: '14px', lineHeight: '1.5' }}>{item[currentLocale]}</span>
                  </div>
                );
              })}
            </div>
            {/* row end */}
            {/* row start */}
            <div className="row">
              {/* col start */}
              <div className="col-md-12">
                {/* divider start */}
                <div className="divider-l" />
                {/* divider end */}
                {/* section txt start */}
                <div className="blog-quote">
                  <p>
                   {room?.quote[currentLocale]}
                  </p>
                </div>
                {/* section txt end */}
                {/* divider start */}
                <div className="divider-l" />
                {/* divider end */}
                {/* section txt start */}
                <p className="text">
                  {room?.description[currentLocale]}
                </p>
                {/* section txt end */}
              </div>
              {/* col end */}
            </div>
            {/* row end */}
            {/* row start */}
            <div className="row">
              {/* col start */}
              <div className="col-lg-12">
                {/* divider start */}
                <div className="divider-l" />
                {/* divider end */}
                {/* line start */}
                <div className="the-line" />
                {/* line end */}
                {/* divider start */}
                <div className="divider-l" />
                {/* divider end */}
              </div>
              {/* col end */}
            </div>
            {/* row end */}
          </div>
        </div>
        {/* container end */}



        {/* Gallery Carousel */}
      <div className="container-fluid nopadding">
        <div className="row">
          <div className="col-md-12 col-sm-12">
            <div className="carousel-item-img-wrapper carousel-item-img-wrapper-all">
              <div className="owl-carousel" id="owl-carousel-all"></div>
            </div>
            {/* Navigation */}
            <div className="owl-nav owl-nav-custom-all" />
          </div>
        </div>
      </div>



        {/* container start */}
        <div className="container">
          <div className="extra-margin-container extra-margin-container-post">
            {/* row start */}
            <div style={{opacity: 0}} className="row">
          <div  className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
          </div>
        </div>

        <div className="section-lines">
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container center">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
        </div>
            {/* row end */}
            {/* row start */}
            <div className="row">
              

              {
                room?.details?.map((item, index)=>(
                    <div className="col-md-3" key={index}>
                    {/* section subtitle start */}
                    <div className="blog-tag blog-tag-rooms">
                    {
                      (() => {
                        switch (index) {
                          case 0:
                            return translations[currentLocale].view;
                          case 1:
                            return translations[currentLocale].bedding;
                          case 2:
                            return translations[currentLocale].occupancy;
                          case 3:
                            return translations[currentLocale].size;
                          default:
                            return "";
                        }
                      })()
                    }
                    </div>
                    {/* section subtitle end */}
                    {/* divider start */}
                    <div className="divider-m" />
                    {/* divider end */}
                    <p>{item[currentLocale]}</p>
                    {/* divider start */}
                    <div className="divider-m visible-mobile-devices" />
                    {/* divider end */}
                  </div>
                ))
              }
              

            </div>
            {/* row end */}
            {/* row start */}
            <div className="row">
              {/* col start */}
              <div className="col-lg-12">
                {/* divider start */}
                <div className="divider-l" />
                {/* divider end */}
                {/* section txt start */}
                <p className="text">
                  {room?.secondDesc[currentLocale]}
                </p>
                {/* section txt end */}
              </div>
              {/* col end */}
            </div>
            {/* row end */}
          </div>
        </div>
        {/* container end */}
        



      </div>
    </div>
    {/* post content end */}
  </div>
  {/* post wrapper end */}
</>

  );
}

export default  RoomContnet;