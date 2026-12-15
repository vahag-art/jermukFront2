"use client";
import { useEffect, useState } from "react";  
import { usePathname, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Heading from "../../components/heading"; 
import Editor from "../../../../helpers/Editor";




export default function SingleBlogPost() {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en");
  const pathname = usePathname();
  const router = useRouter();
  const blogId = pathname.split("/").pop();
  const isNewBlog = blogId === "add";

  

  useEffect(() => {
    if (isNewBlog) {
      setBlog({
        title: { en: "", ru: "", hy: "" },
        description: { en: "", ru: "", hy: "" },
        metaTitle: { en: "", ru: "", hy: "" },
        metaDesc: { en: "", ru: "", hy: "" },
        mainImg: "",
        gallery: [],
        alias: "",
      });
      setLoading(false);
    } else {
      async function fetchBlog() {
        try {
          const response = await fetch(`/api/blog/?id=${blogId}`);
          if (!response.ok) throw new Error("Failed to fetch blog post");
          const data = await response.json();
          setBlog(data);
        } catch (error) {
          console.error("Error fetching blog post:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchBlog();
    }
  }, [blogId, isNewBlog]);

  const handleInputChange = (field, value) => {
    setBlog((prevBlog) => ({
      ...prevBlog,
      [field]: {
        ...prevBlog[field],
        [activeLang]: value,
      },
    }));
  };

  const handleSingleInputChange = (field, value) => {
    setBlog((prevBlog) => ({
      ...prevBlog,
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
          setBlog((prevBlog) => ({
            ...prevBlog,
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
          setBlog((prevBlog) => ({
            ...prevBlog,
            gallery: [...prevBlog.gallery, data.url],
          }));
        }
      } catch (error) {
        console.error("Error uploading gallery image:", error);
      }
    };
  };

  const handleRemoveGalleryImage = (index) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    const updatedGallery = blog.gallery.filter((_, i) => i !== index);
    setBlog((prevBlog) => ({
      ...prevBlog,
      gallery: updatedGallery,
    }));
  };

  const handleSubmit = async () => {
    try {
      const method = isNewBlog ? "POST" : "PUT";
      const response = await fetch(`/api/blog${isNewBlog ? "" : `/?id=${blogId}`}`, {
        method,
        body: JSON.stringify(blog),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to save blog post");
      alert(`Blog ${isNewBlog ? "created" : "updated"} successfully!`);
    } catch (error) {
      console.error("Error saving blog:", error);
    }
  }; 
   


  return (
    <>
      <Navbar />
      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {loading ? (
              <p>Loading blog data...</p>
            ) : blog ? (
              <>
                <Heading title={isNewBlog ? "Add New Blog" : "Edit Blog"} />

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
                  <label>Alias (Slug)</label>
                  <input
                    className="form-control"
                    type="text"
                    value={blog.alias}
                    onChange={(e) => handleSingleInputChange("alias", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={blog.title[activeLang]}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Meta Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={blog.metaTitle[activeLang]}
                    onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Meta Description</label>
                  <textarea
                    className="form-control"
                    value={blog.metaDesc[activeLang]}
                    onChange={(e) => handleInputChange("metaDesc", e.target.value)}
                  />
                </div>

                {/* <div className="section">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    value={blog.description[activeLang]}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                  />
                </div> */}

                <div className="section">
                    <label>Description</label>
 
                    <Editor
                      value={blog.description[activeLang]}
                      onChange={(val) => handleInputChange("description", val)}
                    />

                    
                </div>

                <div className="section">
                  <label>Main Image</label>
                  <div>
                    {blog?.mainImg && <img src={blog.mainImg} alt="Main" className="img-preview" />}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" onChange={(e) => handleImageUpload("mainImg", e.target.files[0])} />
                </div>

                <div className="section">
                  <label>Gallery</label>
                  <div className="gallery-preview" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {blog.gallery.map((img, index) => (
                      <div key={index} style={{ position: "relative", width: "fit-content" }}>
                        <img src={img} className="img-thumbnail" />
                        <button className="btn-remove-gallery" onClick={() => handleRemoveGalleryImage(index)}>✖</button>
                      </div>
                    ))}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" onChange={(e) => handleGalleryUpload(e.target.files[0])} />
                </div>

                <button onClick={handleSubmit} className="btn-submit">
                  {isNewBlog ? "Create Blog" : "Save Changes"}
                </button>
              </>
            ) : (
              <p>Blog not found.</p>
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