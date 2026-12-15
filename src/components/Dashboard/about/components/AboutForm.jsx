"use client";
import { useEffect, useState } from "react";

export default function AboutForm() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en"); // Default language tab
  const [saving, setSaving] = useState(false);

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

  const handleInputChange = (field, value) => {
    setAbout((prevAbout) => ({
      ...prevAbout,
      [field]: {
        ...prevAbout[field],
        [activeLang]: value,
      },
    }));
  };

  const handleImageUpload = async (file) => {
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
          setAbout((prevAbout) => ({
            ...prevAbout,
            mainImg: data.url,
          }));
        } else {
          console.error("Upload failed:", data.error);
        }
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    };
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const method = about._id ? "PUT" : "POST";
      const response = await fetch(`/api/about${about._id ? `/?id=${about._id}` : ""}`, {
        method,
        body: JSON.stringify(about),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to save about section");
      alert("About section saved successfully!");
    } catch (error) {
      console.error("Error saving about section:", error);
      alert("Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40"> 
        <div>
          {loading ? (
            <p>Loading about section...</p>
          ) : (
            <>
              {/* Language Tabs */}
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

              {/* Editable Fields */}
              <div className="section">
                <label>Description</label>
                <textarea
                  className="form-control"
                  value={about.description[activeLang]}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                />
              </div>

              {/* SEO Fields */}
              <div className="section">
                <label>Meta Title</label>
                <input
                  className="form-control"
                  type="text"
                  value={about.metaTitle[activeLang]}
                  onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                />
              </div>

              <div className="section">
                <label>Meta Description</label>
                <textarea
                  className="form-control"
                  value={about.metaDesc[activeLang]}
                  onChange={(e) => handleInputChange("metaDesc", e.target.value)}
                />
              </div>

              {/* Image Upload
              <div className="section">
                <label>Main Image</label>
                <div>
                  {about?.mainImg && <img src={about.mainImg} alt="Main" className="img-preview" />}
                </div>
                <input
                  type="file"
                  style={{ marginTop: "20px" }}
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files[0])}
                />
              </div> */}

              {/* Save Button */}
              <button onClick={handleSave} className="btn-submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </>
          )} 
        </div>

      {/* Custom Styles */}
      <style jsx>{`
        .img-preview {
          width: 300px;
          height: auto;
        }

        .section {
          margin-bottom: 20px;
        }
        label {
          font-weight: bold;
          margin-bottom: 5px;
          display: block;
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
    </div>
  );
}