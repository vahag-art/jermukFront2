"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function Contact() {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);

  const [formMessage, setFormMessage] = useState();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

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
        setContact(data.length > 0 ? data[0] : null);
      } catch (error) {
        console.error("Error fetching contact:", error);
      } finally {
        setLoading(false);
      }
    }

    async function fetchRooms() {
      try {
        const response = await fetch("/api/room");
        if (!response.ok) {
          throw new Error("Failed to fetch rooms");
        }
        const data = await response.json();
        setRooms(data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    }

    fetchContact();
    fetchRooms();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault(); // Prevent default form submission

    const formData = new FormData(e.target);
    const roomCategory = formData.get("roomCategory");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const requests = formData.get("requests");
    const name = formData.get("name");

    // Format dates manually
    const arrival = startDate ? startDate.toLocaleDateString('en-GB') : '';
    const departure = endDate ? endDate.toLocaleDateString('en-GB') : '';

    const subject = "New Reservation Request";
    const html = `
      <h1>New Reservation Request</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Date of Arrival:</strong> ${arrival}</p>
      <p><strong>Date of Departure:</strong> ${departure}</p>
      <p><strong>Room Category:</strong> ${roomCategory}</p>
      <p><strong>Contact Phone:</strong> ${phone}</p>
      <p><strong>Contact Email:</strong> ${email}</p>
      <p><strong>Additional Requests:</strong><br>${requests}</p>
    `;

    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "info@mosellearmenia.com",
          subject,
          text: "", 
          html,
        }),
      });

      const result = await res.json();
      if (res.ok) {
        setFormMessage(translations[currentLocale].form_message_succes);
        setStartDate(null);
        setEndDate(null);
        e.target.reset(); 
      } else {
        setFormMessage("Failed to send request. Please try again later.");
        console.error(result.error);
      }
    } catch (error) {
      console.error("Error sending request:", error);
      setFormMessage("Failed to send request.");
    }
  }

  if (loading) {
    return <div className="text-center" style={{ padding: "50px", color: "#fff" }}>Loading Contact...</div>;
  }

  if (!contact) {
    return <div className="text-center" style={{ padding: "50px", color: "#fff" }}>No Contact Information Available</div>;
  }

  return (
    <>
      {/* Contact Start */}
      <div id="contact" className="section-all bg-light">
        <div className="container">

           
          <div className="contact-form-wrapper">
            <h2 className="contact-form-title">{translations[currentLocale].form_title}</h2>

            <form className="contact-form" onSubmit={handleSubmit}> 

              {/* Contact Name */}
              <div className="form-group">
                <label htmlFor="name">{translations[currentLocale].form_name}</label>
                <input type="name" id="name" name="name" required className="form-input" placeholder={translations[currentLocale].form_name_placeholder} />
              </div>
              
              
              {/* Arrival Date */}
              <div className="form-group">
                <label htmlFor="arrival">{translations[currentLocale].form_dateA}</label>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  dateFormat="dd/MM/yyyy"
                  placeholderText={translations[currentLocale].date_format}
                  id="arrival"
                  name="arrival"
                  className="form-input"
                  required
                />
              </div>

              {/* Departure Date */}
              <div className="form-group">
                <label htmlFor="departure">{translations[currentLocale].form_dateD}</label>
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  dateFormat="dd/MM/yyyy"
                  placeholderText={translations[currentLocale].date_format}
                  id="departure"
                  name="departure"
                  className="form-input"
                  required
                />
              </div>

              {/* Room Category */}
              <div className="form-group">
                <label htmlFor="roomCategory">{translations[currentLocale].form_room}</label>
                <select id="roomCategory" name="roomCategory" required className="form-input">
                  {rooms.map((room) => (
                    <option key={room._id} value={room.alias}>
                      {room.name[currentLocale]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact Phone */}
              <div className="form-group">
                <label htmlFor="phone">{translations[currentLocale].form_phone}</label>
                <input type="tel" id="phone" name="phone" required className="form-input" placeholder="+374 55 15 11 15" />
              </div>

              {/* Contact Email */}
              <div className="form-group">
                <label htmlFor="email">{translations[currentLocale].form_email}</label>
                <input type="email" id="email" name="email" required className="form-input" placeholder="you@example.com" />
              </div>

              {/* Additional Requests */}
              <div className="form-group">
                <label htmlFor="requests">{translations[currentLocale].form_requset}</label>
                <textarea id="requests" name="requests" rows="4" className="form-textarea" placeholder={translations[currentLocale].form_requset_placeholder}></textarea>
              </div>

              {/* Submit Button */}
              <div className="form-submit">
                <button type="submit" className="submit-button">{translations[currentLocale].form_submit}</button>
              </div>

              {/* Success/Error Message */}
              <div>
                <p style={{ color: "green" }}>{formMessage}</p>
              </div>

            </form>
          </div>


          
  
        </div>
      </div>

      <div className="container">

<div className="row">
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

    <div className="container-fluid">
    <div className="row">
         {/* google maps wrapper start */}
         <div id="google-maps-wrapper">
           {/* google maps start */}
           <div className="google-maps">
           <iframe src="https://www.google.com/maps/d/u/0/embed?mid=16m17uiYQah59PVwGi2YqbeV_srbAOxY&ehbc=2E312F&noprof=1" width="640" height="480"></iframe>
           </div>
           {/* google maps end */}
         </div>
         {/* google maps wrapper end */}
       </div>
       {/* row end */}
    </div>
    </>
  );
}

export default Contact;