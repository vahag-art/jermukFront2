"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MapPin } from "lucide-react";
import translations from "@/data/translations";

function About(){

  const [contact, setContact] = useState(null);
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  useEffect(() => {
    async function fetchAbout() {
      try {
        const response = await fetch("/api/about");
        if (!response.ok) throw new Error("Failed to fetch about section");

        const data = await response.json();
        
        setAbout(data);

        
      } catch (error) {
        console.error("Error fetching about section:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAbout();
  }, []);


  useEffect(() => {
    async function fetchContact() {
      try {
        const response = await fetch("/api/contact");
        if (!response.ok) {
          throw new Error("Failed to fetch contact");
        }
        const data = await response.json();

        // ✅ Ensure we store only the first contact entry (API returns an array)
        setContact(data.length > 0 ? data[0] : null);
      } catch (error) {
        console.error("Error fetching contact:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchContact();
  }, []);


    return(
        <div id="about" className="section-all bg-dark">
        {/* container start */}
        <div className="container-fluid nopadding nopadding-xs">
          <div className="extra-margin-container">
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
                <div className="post-list">
                  <div className="post-list-content-wrapper">
                    <div className="post-list-wrapper">
                      {/* section item start */}
                      <div className="post-list-item">
                        <div className="container-custom post-list-item-container">
                          <div className="row post-list-row">
                            <div className="col-lg-4-custom col-md-6-custom offset-lg-1-custom">
                              <div className="post-list-content post-list-content-reverse">
                                {/* row start */}
                                <div className="row">
                                  {/* col start */}
                                  <div className="col-md-12">
                                    {/* divider start */}
                                    <div className="divider-l visible-mobile-devices" />
                                    {/* divider end */}
                                    {/* section title start */}
                                    <h2 className="section-heading">
                                      <span>01 </span> {translations[currentLocale].outHotel}
                                    </h2>
                                    {/* section title end */}
                                    {/* divider start */}
                                    <div className="divider-m" />
                                    {/* divider end */}
                                    {/* section title start */}
                                    <h2 className="hero-heading hero-heading-dark">
                                      Moselle Armenia Jermuk
                                    </h2>
                                    {/* section title end */}
                                    {/* divider start */}
                                    <div className="divider-l" />
                                    {/* divider end */}
                                    {/* section txt start */}
                                    <div className="section-txt">
                                      <p>
                                        {about?.description[currentLocale]}
                                      </p>
                                    </div>
                                    {/* section txt end */}
                                    {/* divider start */}
                                    <div className="divider-l" />
                                    {/* divider end */}
                                    {/* section txt start */}
                                    <div className="blog-tag blog-tag-rooms">
                                    {translations[currentLocale].makeReservation}
                                      <span className="ion-ios-telephone" />
                                    </div>
                                    {/* divider start */}
                                    <div className="divider-s" />
                                    {/* divider end */}

                                    <p> 
                                        {translations[currentLocale].callUs} 
                                    </p>


                                    <div style={{ display: "grid", gap: "10px" }}>
                                      {contact?.phones && contact.phones.length > 0 ? (
                                        contact.phones.map((phone, index) => {
                                          const cleanPhone = String(phone)
                                            .replace(/\(.*?\)/g, "") // Remove anything inside parentheses
                                            .replace(/[^+\d]/g, ""); // Keep only + and numbers

                                          const isWhatsApp = String(phone).toLowerCase().includes("whatsapp");

                                          return isWhatsApp ? (
                                            <a href={`https://wa.me/${cleanPhone}`} key={index} target="_blank" rel="noopener noreferrer">
                                              {phone}
                                            </a>
                                          ) : (
                                            <a href={`tel:${cleanPhone}`} key={index}>
                                              {phone}
                                            </a>
                                          );
                                        })
                                      ) : (
                                        ""
                                      )}
                                    </div>

                                    <p>


                                    <a
                                        className="link-effect"
                                        href="/contact/#google-maps-wrapper"
                                        target="blank"
                                        style={{display : "flex", gap: "10px", alignItems : "center", width : "fit-content", marginTop: "10px"}}
                                      >
                                        <MapPin style={{width : "20px"}} />
                                        {translations[currentLocale].ourLocation}
                                      </a>
                                    </p>
                                    {/* section txt end */}
                                    {/* divider start */}
                                    <div className="divider-l visible-mobile-devices" />
                                    {/* divider end */}
                                  </div>
                                  {/* col end */}
                                </div>
                                {/* row end */}
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* section img start */}
                        <div className="post-list-bg post-list-bg-reverse post-list-bg-all about-bg-1" />
                        {/* section img end */}
                      </div>
                      {/* section item end */}
                    </div>
                  </div>
                </div>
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
      </div>
      
    )
}

export default About;