"use client";
import { useEffect, useState } from "react";  


import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function RoomsSuits() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);



  const pathname = usePathname();
  const alias = pathname.split("/").pop(); // Extract ID from path
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  useEffect(() => {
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
      } finally {
        setLoading(false);
      }
    }

    fetchRooms();
  }, []);

  // Initialize Owl Carousel after rooms are loaded
  useEffect(() => {
    if (!loading && rooms.length > 0) {
      $(".owl-carousel-rooms").owlCarousel({
        loop: false,
        center: false,
        autoplay: false,
        autoplaySpeed: 1000,
        autoplayTimeout: 5000,
        smartSpeed: 450,
        nav: false,
        nav: true,
        navText: ["<i class='ion-chevron-left'></i>", "<i class='ion-chevron-right'></i>"],
        navContainer: '.owl-nav-custom-rooms',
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
  }, [loading, rooms]); // Runs after rooms are fetched

  if (loading) {
    return <div className="section-all bg-dark text-center" style={{ padding: "50px", color: "#fff" }}><h2>Loading Rooms...</h2></div>;
  }

  if (rooms.length === 0) {
    return <div className="section-all bg-dark text-center" style={{ padding: "50px", color: "#fff" }}><h2>No Rooms Available</h2></div>;
  }

  return (
    <div id="rooms" className="section-all bg-dark">
      <div className="container">
        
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

        <div className="row">
          <div className="col-lg-12">
            <h2 className="section-heading"><span>02 </span> {translations[currentLocale].insideThe}</h2>
            <div className="divider-m" />
            <h2 className="hero-heading hero-heading-dark">{translations[currentLocale].roomAndSuites}</h2>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
          </div>
        </div>
      </div>

      <div className="container-fluid nopadding">
        <div className="owl-carousel owl-carousel-rooms">
          {rooms.map((room, index) => (
            <div className="halves" key={room._id}>
              {index % 2 === 0 ? (
                <>
                  <div className="half post-bg-all all-bg-right" style={{ backgroundImage: `url(${room.mainImg})` }} />
                  <a className="popup-photo" href={room.mainImg} title={room.name[currentLocale]}>
                    <div className="image-caption">{room.name[currentLocale]}</div>
                  </a>
                  <div className="half half-color half-room">
                    <div className="row post-all-txt">
                      <div className="col-md-12">
                        <div className="divider-l" />
                        <h2>{room.name[currentLocale]}</h2>
                        <div className="divider-l" />
                        <p>{room.shortSDesc[currentLocale]}</p>
                        <div className="divider-l" />
                        <div className="more-wraper-center">
                          <a href={`/rooms/${room.alias}`}>
                            <div className="more-button-bg-center more-button-bg-center-dark more-button-bg-center-dark-close more-button-circle" />
                            <div className="more-button-txt-center more-button-txt-center-close">
                              <span>{translations[currentLocale].details}</span>
                            </div>
                          </a>
                        </div>
                        <div className="divider-l" />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="half half-color half-room">
                    <div className="row post-all-txt">
                      <div className="col-md-12">
                        <div className="divider-l" />
                        <h2>{room.name[currentLocale]}</h2>
                        <div className="divider-l" />
                        <p>{room.shortSDesc[currentLocale]}</p>
                        <div className="divider-l" />
                        <div className="more-wraper-center">
                          <a href={`/rooms/${room.alias}`}>
                            <div className="more-button-bg-center more-button-bg-center-dark more-button-bg-center-dark-close more-button-circle" />
                            <div className="more-button-txt-center more-button-txt-center-close">
                              <span>{translations[currentLocale].details}</span>
                            </div>
                          </a>
                        </div>
                        <div className="divider-l" />
                      </div>
                    </div>
                  </div>
                  <div className="half post-bg-all all-bg-left" style={{ backgroundImage: `url(${room.mainImg})` }} />
                  <a className="popup-photo" href={room.mainImg} title={room.name[currentLocale]}>
                    <div className="image-caption">{room.name[currentLocale]}</div>
                  </a>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="divider-l" />
        <div className="owl-nav owl-nav-custom-rooms" />
        <div className="row">
          <div className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomsSuits;