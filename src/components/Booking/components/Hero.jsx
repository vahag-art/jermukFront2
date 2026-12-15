"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Hero() {
    const pathname = usePathname();
    const supportedLocales = ["en", "ru"];
    const firstSegment = pathname.split("/")[1];
    const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";    return (
        <>
            {/* home start */}
            <div className="upper-page bg-dark be-page" id="home">
                {/* hero bg start */}
                <div className="hero-fullscreen">
                    <div className="hero-fullscreen-FIX">
                        <div className="hero-bg hero-bg-show">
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
                                                <div className="swiper-slide-inner-bg overlay overlay-dark">
                                                    {/* HTML5 video URL start */}
                                                    <video autoPlay={true} muted={true} loop={true}>
                                                        <source
                                                            src="/vid/1.mp4"
                                                            type="video/mp4"
                                                        />
                                                    </video>
                                                    {/* HTML5 video URL end */}
                                                </div>
                                                {/* swiper slider item IMG end */}
                                                {/* swiper slider item txt start */}
                                                <div className="swiper-slide-inner-txt-2">
                                                    {/* section subtitle start */}
                                                    {/* section subtitle end */}
                                                    {/* divider start */}
                                                    <div className="divider-m" />
                                                    {/* divider end */}
                                                    {/* section title start */}
                                                    <h1 className="hero-heading hero-heading-home fadeIn-element">
                                                        {translations[currentLocale].booking}
                                                    </h1>
                                                    {/* section title end */}
                                                    {/* divider start */}
                                                    <div className="divider-m" />
                                                    {/* divider end */}
                                                    {/* button start */}


                                                    {/* <div className="more-wraper-center more-wraper-center-home fadeIn-element">
                                <a className="button button-effect" href="#rooms">
                                <div className="more-wraper-inner-home">
                                    <i className="pulse" />
                                    <div className="pulsing-circle">
                                        <i className="pulsing-inside" />
                                    </div>
                                    <div className="more-button-txt-center more-button-txt-center-home">
                                    <span>Explore rooms</span>
                                    </div>
                                </div>
                                </a>
                            </div> */}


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
                <div className="scroll-indicator scroll-indicator-home">
                    <div className="scroll-indicator-wrapper">
                        <div className="scroll-line fadeIn-element" />
                    </div>
                </div>
                {/* scroll indicator end */}
            </div>
            {/* home end */}
        </>

    );
}

export default Hero;
