"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Additional({ facility, locale }) {
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";  const [loading, setLoading] = useState(false);
  // Initialize Owl Carousel after facilitys are loaded
  useEffect(() => {
    if (!loading && facility?.services.length > 0) {
      $("#owl-carousel-facilities").owlCarousel({
        loop: false,
        center: false,
        autoplay: false,
        autoplaySpeed: 1000,
        autoplayTimeout: 5000,
        smartSpeed: 450,
        nav: false,
        nav: true,
        navText: ["<i class='ion-chevron-left'></i>", "<i class='ion-chevron-right'></i>"],
        navContainer: '.owl-nav-custom-all',
        responsive: {
            0: {
                items: 1,
                margin: 20
            },
            768: {
                items: 1,
                margin: 20
            },
            980: {
                items: 2,
                margin: 50
            },
            1240: {
                items: 3,
                margin: 50
            }
        }
    });
    }
  }, [facility]); 


    return(
        <div id="facilities" className="section-all bg-dark">
  {/* container start */}
  <div className="container">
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
      {/* col start */}
      <div className="col-lg-12">
        {/* section title start */}
        <h2 className="section-heading">
          <span>02 </span> {translations[currentLocale].explorOur}
        </h2>
        {/* section title end */}
        {/* divider start */}
        <div className="divider-m" />
        {/* divider end */}
        {/* section title start */}
        <h2 className="hero-heading hero-heading-dark">{translations[currentLocale].facilities}</h2>
        {/* section title end */}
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
  {/* container end */}
  {/* container start */}

  <div className="container-fluid nopadding">
      <div className="carousel-item-img-wrapper carousel-item-img-wrapper-all">
        <div className="owl-carousel owl-carousel-facilities"  id="owl-carousel-facilities">
          {facility?.services.map((item, index) => (
            <div className="halves" key={index}>
              {index % 2 === 0 ? (
                <>
                  <div className="half post-bg-all all-bg-right" style={{ backgroundImage: `url(${item?.img})` }} />
                  
                  <div className="half half-color" style={{height: "700px"}}>
                    <div className="row post-all-txt">
                      <div className="col-md-12">
                        <div className="divider-l" />
                        <h2>{item.name[currentLocale]}</h2>
                        <div className="divider-l" />
                        <p>{item.desc[currentLocale]}</p>
                        <div className="divider-l" />
                        
                        <div className="divider-l" />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="half half-color" style={{height: "700px"}}>
                    <div className="row post-all-txt">
                      <div className="col-md-12">
                        <div className="divider-l" />
                        <h2>{item.name[currentLocale]}</h2>
                        <div className="divider-l" />
                        <p>{item.desc[currentLocale]}</p>
                        <div className="divider-l" />
                        
                        <div className="divider-l" />
                      </div>
                    </div>
                  </div>
                  <div className="half post-bg-all all-bg-left" style={{ backgroundImage: `url(${item?.img})` }} />
                  
                </>
              )}
            </div>
          ))}
        </div>

        <div className="owl-nav owl-nav-custom-all" />
      </div>

        <div className="divider-l" />
        <div className="owl-nav owl-nav-custom-facilitys" />
        <div className="row">
          <div className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
          </div>
        </div>
      </div>
  {/* container end */}
</div>

    )
}

export default Additional;