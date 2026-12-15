"use client"
import { usePathname } from "next/navigation";

function Hero({ blog, locale }) {
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  return (
  <>
<style>{`
  .tshd {
    color: #fff;
    -webkit-text-fill-color: #fff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.85),
                 0 4px 14px rgba(0, 0, 0, 0.65);
  }
`}</style>  
    <div className="upper-page bg-dark" id="home">
      <div className="hero-fullscreen">
        <div className="hero-fullscreen-FIX">
          <div className="hero-bg">
            <div className="swiper-container-wrapper">
              <div className="swiper-container swiper2">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="swiper-slide-inner">
                      <div
                        className="swiper-slide-inner-bg blog-single-bg "
                        style={{ backgroundImage: `url(${blog.mainImg})` }}
                      />
                      <div className="swiper-slide-inner-txt-2">
                        <div className="blog-tag blog-tag-light fadeIn-element">
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </div>
                        <div className="divider-m" />
<h1 className="hero-heading hero-heading-home fadeIn-element tshd" >
                          {blog?.title[currentLocale]} 
                        </h1>
                        <div className="divider-m" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-indicator-wrapper">
          <div className="scroll-line fadeIn-element" />
        </div>
      </div>
    </div>
	</>
  );
}

export default Hero;