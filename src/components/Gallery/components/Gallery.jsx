"use client";
import { useEffect, useState } from "react";

function Gallery() {
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const response = await fetch("/api/gallery");
        if (!response.ok) throw new Error("Failed to fetch gallery");
        const data = await response.json();
        setGallery(data);
      } catch (error) {
        console.error("Error fetching gallery:", error);
      }
    }

    fetchGallery();
  }, []);

  // Initialize PhotoSwipe after images render
  useEffect(() => {
    if (gallery.length > 0) {
      // Slight delay to ensure DOM is updated
      setTimeout(() => {
        if (typeof window.initPhotoSwipeFromDOM === "function") {
          window.initPhotoSwipeFromDOM(".legendary-gallery");
        } else {
          console.warn("PhotoSwipe init function not found");
        }
      }, 100);
    }
  }, [gallery]);

  return (
    <>
      {/* gallery IMG start */}
      <div id="gallery-img" className="bg-light">
        
        <div className="divider-m-2" />
        <div className="container-fluid">
          
          <div className="row">
            <div className="legendary-gallery">
              {gallery.map((item, index) => (
                <figure
                  className="col-sm-12 col-md-4 hover-effect-img move-down"
                  key={index}
                >
                  <a data-size="1280x913" href={item.img}>
                    <img
                      alt={`Gallery image ${index + 1}`}
                      className="img-responsive"
                      src={item.img}
                    />
                  </a>
                  <figcaption>
                    <span className="img-caption">Item description {index + 1}</span>
                    <div className="hover-effect" />
                    <div className="hover-icons">
                      <a className="ion-plus" href="#" />
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Gallery;