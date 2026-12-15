"use client"
import { useEffect, useState } from "react";
import GalleryBlock from "./GalleryBlock"; // This will be your custom gallery renderer

function Content({ descriptionHtml = "", gallery = [] , img=""}) {
  // Replace [gallery] with a unique placeholder
  const parts = descriptionHtml.split("[gallery]");

  return (
    <div className="post-wrapper">
      <div className="lower-page lower-page-post">
        <div className="post-content">
          <div className="container">
            <div className="extra-margin-container extra-margin-container-post">
              <div className="row">
                <div className="col-md-12">
                  {/* Render dynamic parts */}
                  {parts.map((part, index) => (
                    <div key={index}>
                      <div
                        className="text blog-content"
                        dangerouslySetInnerHTML={{ __html: part }}
                      />
                      {index < parts.length - 1 && (
                        <GalleryBlock gallery={gallery} />
                      )}
                    </div>
                  ))}
				  <div className="box-img">
                    <div className="img-fullwidth-all">
                      <img alt={`img`} src={`https://res.cloudinary.com/de5qemlnb/image/upload/v1772534817/admin_uploads/trzeqttpefwoy05upobe.jpg`} />
                    </div> 
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}

export default Content;