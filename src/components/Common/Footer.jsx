"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Footer() {

  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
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

  // Show a loading message before the data is available
  if (loading) {
    return <div className="text-center" style={{ padding: "50px", color: "#fff" }}>Loading Contact...</div>;
  }

  // Show a message if no contact data is found
  if (!contact) {
    return <div className="text-center" style={{ padding: "50px", color: "#fff" }}>No Contact Information Available</div>;
  }


  return (
    <div id="contact" className="section-all bg-light">
  {/* container start */}
  <div className="container-fluid">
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
    {/* row start */}
    <div className="row">
      {/* col start */}
      <div className="col-lg-12">
        {/* parallax wrapper start */}
        <div className="parallax-title">
          {/* HTML5 video URL start */}
          <video autoPlay={true} muted={true} loop={true}>
            <source
               src="/1-2.mp4"
              type="video/mp4"
            />
          </video>
          {/* HTML5 video URL end */}
          {/* page title start */}
          <div className="parallax-title-content font-raleway">
            Moselle 
            <br />
            Armenia
          </div>
          {/* page title end */}
        </div>
        {/* parallax wrapper end */}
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
  <div className="container">

      <div className="row" style={pathname.includes("contact") ? {display: "none"} : {}}>
        <div className="post-spacing-3">
          {/* Address Section */}
          <div className="col-md-4 col-sm-12">
            <div className="blog-tag">{translations[currentLocale].theAdress}</div>
            <div className="divider-m" />
            <div className="section-txt-2">
              <p>{contact?.address[currentLocale] || "Address not available"}</p>
            </div>
            <div className="divider-l visible-mobile-devices" />
          </div>

          {/* Email Section */}
          <div className="col-md-4 col-sm-12">
            <div className="blog-tag">{translations[currentLocale].theEmail}</div>
            <div className="divider-m" />
            <div className="section-txt-2">
              {contact?.mails && contact.mails.length > 0 ? (
                contact.mails.map((email, index) => (
                  <p key={index}>
                    <a className="link-effect" href={`mailto:${email}`}>{email}</a>
                  </p>
                ))
              ) : (
                <p>No emails available</p>
              )}
            </div>
            <div className="divider-l visible-mobile-devices" />
          </div>

          {/* Phone Section */}
          <div className="col-md-4 col-sm-12">
            <div className="blog-tag">{translations[currentLocale].thePhone}</div>
            <div className="divider-m" />
            <div className="section-txt-2">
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
            </div>
          </div>
        </div>
      </div>


      <div style={pathname.includes("contact") ? {display: "none"} : {}} className="row" id="use-the-form">
        <div className="col-lg-12">
          <div className="divider-l" />
          <div className="the-line" />
          <div className="divider-l" />
        </div>
      </div>
 
    </div>
  {/* container end */}
  {/* container start */}
  <div className="container-fluid">
    {/* row start */}
    <div className="row footer-credits">
      {/* footer logo start */}
      <div className="footer-credits-logo">
        <a href="#">
          <img alt="Logo Footer" src="/img/logo-footer.png" />
        </a>
      </div>
      {/* footer logo end */}
      {/* divider start */}
      <div className="divider-l" />
      {/* divider end */}
      {/* col start */}
      <div className="col-lg-12">
        {/* social icons start */}
        <div className="social-icons">
          <ul>

             {contact?.socials && contact.socials.length > 0 ? (
                contact.socials.map((social, index) => (
                  <li key={index}>
                    <a className={"ion-social-"+ String(social.name).toLowerCase() } href={social.link} target={`_blank`}>
                      <span>{social.name}</span>
                    </a>
                  </li>
                ))
              ) : (
                <p>No </p>
              )} 


          </ul>
        </div>
        {/* social icons end */}
        {/* divider start */}
        <div className="divider-l" />
        {/* divider end */}
      </div>
      {/* col end */}
      {/* col start */}
      <div className="col-lg-12">
        {/* copyright start */}
        <div className="copyright">© All Rights Reserved.</div>
        {/* copyright end */}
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
</div>

  );
}

export default Footer;