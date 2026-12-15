"use client";
import { useEffect, useState } from "react";  
import { usePathname, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Heading from "../../components/heading"; 
import Editor from "../../../../helpers/Editor";




export default function SingleMylinkPost() {
  const [mylink, setMylink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en");
  const pathname = usePathname();
  const router = useRouter();
  const mylinkId = pathname.split("/").pop();
  const isNewMylink = mylinkId === "add";

  

  useEffect(() => {
    if (isNewMylink) {
      setMylink({
        title: { en: "", ru: "", hy: "" },
        url: { en: "", ru: "", hy: "" },
       // description: { en: "", ru: "", hy: "" },
       // metaTitle: { en: "", ru: "", hy: "" },
       // metaDesc: { en: "", ru: "", hy: "" },
       // mainImg: "",
       // gallery: [],
        alias: "",
       // __v: 0,
      });
      setLoading(false);
    } else {
      async function fetchMylink() {
        try {
          const response = await fetch(`/api/mylink/?id=${mylinkId}`);
          if (!response.ok) throw new Error("Failed to fetch mylink post");
          const data = await response.json();
          setMylink(data);
        } catch (error) {
          console.error("Error fetching mylink post:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchMylink();
    }
  }, [mylinkId, isNewMylink]);

  const handleInputChange = (field, value) => {
    setMylink((prevMylink) => ({
      ...prevMylink,
      [field]: {
        ...prevMylink[field],
        [activeLang]: value,
      },
    }));
  };

  const handleSingleInputChange = (field, value) => {
    setMylink((prevMylink) => ({
      ...prevMylink,
      [field]: value,
    }));
  };

  const handleImageUpload = async (field, file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: reader.result }),
        });

        const data = await response.json();
        if (response.ok) {
          setMylink((prevMylink) => ({
            ...prevMylink,
            [field]: data.url,
          }));
        }
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    };
  };

  const handleGalleryUpload = async (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: reader.result }),
        });

        const data = await response.json();
        if (response.ok) {
          setMylink((prevMylink) => ({
            ...prevMylink,
            gallery: [...prevMylink.gallery, data.url],
          }));
        }
      } catch (error) {
        console.error("Error uploading gallery image:", error);
      }
    };
  };

  const handleRemoveGalleryImage = (index) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    const updatedGallery = mylink.gallery.filter((_, i) => i !== index);
    setMylink((prevMylink) => ({
      ...prevMylink,
      gallery: updatedGallery,
    }));
  };

  const handleSubmit = async () => {
    try {
      const method = isNewMylink ? "POST" : "PUT";
      const response = await fetch(`/api/mylink${isNewMylink ? "" : `/?id=${mylinkId}`}`, {
        method,
        body: JSON.stringify(mylink),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to save mylink post");
      alert(`Mylink ${isNewMylink ? "created" : "updated"} successfully!`);
    } catch (error) {
      console.error("Error saving mylink:", error);
    }
  }; 
   


  return (
    <>
      <Navbar />
      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {loading ? (
              <p>Loading mylink data...</p>
            ) : mylink ? (
              <>
                <Heading title={isNewMylink ? "Add New Mylink" : "Edit Mylink"} />

                <div className="flex border-b mb-4">
                  {["en", "ru", "hy"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`px-4 py-2 border-b-2`}
                      style={{ opacity: activeLang === lang ? 1 : 0.3 }}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="section">
                  <label>Status (show:0 / hidden:1)</label>
                  <input
                    className="form-control"
                    type="text"
                    value={mylink.__v}
                    onChange={(e) => handleSingleInputChange("__v", e.target.value)}
                  />
                </div>
                <div className="section">
                  <label>Alias (Slug)</label>
                  <input
                    className="form-control"
                    type="text"
                    value={mylink.alias}
                    onChange={(e) => handleSingleInputChange("alias", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={mylink.title[activeLang]}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Url</label>
                  <input
                    className="form-control"
                    type="text"
                    value={mylink.url[activeLang]}
                    onChange={(e) => handleInputChange("url", e.target.value)}
                  />
                </div>

               {/* <div className="section">
                  <label>Meta Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={mylink.metaTitle[activeLang]}
                    onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Meta Description</label>
                  <textarea
                    className="form-control"
                    value={mylink.metaDesc[activeLang]}
                    onChange={(e) => handleInputChange("metaDesc", e.target.value)}
                  />
                </div>

                 <div className="section">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    value={mylink.description[activeLang]}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                  />
                </div> 

                <div className="section">
                    <label>Description</label>
 
                    <Editor
                      value={mylink.description[activeLang]}
                      onChange={(val) => handleInputChange("description", val)}
                    />

                    
                </div>

                <div className="section">
                  <label>Main Image</label>
                  <div>
                    {mylink?.mainImg && <img src={mylink.mainImg} alt="Main" className="img-preview" />}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" onChange={(e) => handleImageUpload("mainImg", e.target.files[0])} />
                </div>

                <div className="section">
                  <label>Gallery</label>
                  <div className="gallery-preview" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {mylink.gallery.map((img, index) => (
                      <div key={index} style={{ position: "relative", width: "fit-content" }}>
                        <img src={img} className="img-thumbnail" />
                        <button className="btn-remove-gallery" onClick={() => handleRemoveGalleryImage(index)}>✖</button>
                      </div>
                    ))}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" onChange={(e) => handleGalleryUpload(e.target.files[0])} />
                </div> */}

                <button onClick={handleSubmit} className="btn-submit">
                  {isNewMylink ? "Create Mylink" : "Save Changes"}
                </button>
              </>
            ) : (
              <p>Mylink not found.</p>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .img-preview,
        .img-thumbnail {
          width: 300px;
        }
        .section {
          margin-bottom: 20px;
        }
        label {
          font-weight: bold;
          margin-bottom: 5px;
          display: block;
        }
        .btn-remove-gallery {
          color: red;
          position: absolute;
          top: 0;
          right: 0;
          cursor: pointer;
        }
        .btn-submit {
          margin-top: 20px;
          padding: 10px 15px;
          background: blue;
          color: white;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}