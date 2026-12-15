"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MapPin } from "lucide-react";
import translations from "@/data/translations";


function About({ facility, locale }) {
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  const [contact, setContact] = useState(null);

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
      } 
    }

    fetchContact();
  }, []);


    return(
        <div id="about" className="section-all ">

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
    </div>
        {/* container start */}
        <div className="container-fluid nopadding nopadding-xs">
          <div className="extra-margin-container">
            {/* row start */}
            <div style={{opacity: 0}} className="row">
           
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
                            <div className="col-lg-4-custom col-md-6-custom offset-lg-7-custom">
                              <div className="post-list-content">
                                {/* row start */}
                                <div className="row">
                                  {/* col start */}
                                  <div className="col-md-12">
                                    {/* divider start */}
                                    <div className="divider-l visible-mobile-devices" />
                                    {/* divider end */}
                                    {/* section title start */}
                                    <h2 className="section-heading">
                                      <span>01 </span> {translations[currentLocale].explorOur}
                                    </h2>
                                    {/* section title end */}
                                    {/* divider start */}
                                    <div className="divider-m" />
                                    {/* divider end */}
                                    {/* section title start */}
                                    <h2 className="hero-heading hero-heading-dark">
                                      {facility?.name[currentLocale]}
                                    </h2>
                                    {/* section title end */}
                                    {/* divider start */}
                                    <div className="divider-l" />
                                    {/* divider end */}
                                    {/* section txt start */}
                                    <div className="section-txt">
                                      <p>
                                        {facility?.desc[currentLocale]}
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
                        <div className="post-list-bg facilities-bg-2" style={{ backgroundImage: `url(${facility?.secondImg})` }} />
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