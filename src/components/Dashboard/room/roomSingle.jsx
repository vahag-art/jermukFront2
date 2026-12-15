"use client";
import { useEffect, useState } from "react";  
import { usePathname, useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import { icons } from "@/data/icons";
import IconSelect from "./components/IconSelect";

function RoomSingle() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIcons = Object.entries(icons).filter(([key]) =>
    key.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en"); // Default language tab
  const pathname = usePathname();
  const router = useRouter();
  const roomId = pathname.split("/").pop(); // Get the last part of the URL
  const isNewRoom = roomId === "add"; // Check if adding a new room

  useEffect(() => {
    if (isNewRoom) {
      setRoom({
        name: { en: "", ru: "", hy: "" },
        description: { en: "", ru: "", hy: "" },
        metaTitle: { en: "", ru: "", hy: "" },
        metaDesc: { en: "", ru: "", hy: "" },
        overview: [{ en: "", ru: "", hy: "", icon: "" }],        
        details: [],
        secondDesc: { en: "", ru: "", hy: "" },
        shortSDesc: { en: "", ru: "", hy: "" },
        quote: { en: "", ru: "", hy: "" },
        mainImg: "",
        gallery: [],
        alias: "",
      });
      setLoading(false);
    } else {
      async function fetchRoom() {
        try {
          const response = await fetch(`/api/room/?id=${roomId}`);
          if (!response.ok) throw new Error("Failed to fetch room");
          const data = await response.json();
          setRoom(data);
        } catch (error) {
          console.error("Error fetching room:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchRoom();
    }
  }, [roomId, isNewRoom]);

  // Handle input changes for localized fields
  const handleInputChange = (field, value) => {
    setRoom((prevRoom) => ({
      ...prevRoom,
      [field]: {
        ...prevRoom[field],
        [activeLang]: value,
      },
    }));
  };

  

  // Handle independent text field change (alias, images, etc.)
  const handleSingleInputChange = (field, value) => {
    setRoom((prevRoom) => ({
      ...prevRoom,
      [field]: value,
    }));
  };
  
  
  const handleRemoveGalleryImage = async (index) => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    const updatedGallery = room.gallery.filter((_, i) => i !== index);
    setRoom((prevRoom) => ({
      ...prevRoom,
      gallery: updatedGallery,
    }));


  }

  // Handle removing an item from an array field
  const handleRemoveArrayItem = (field, index) => {
    if (!confirm(`Are you sure you want to delete this item?`)) return;

    setRoom((prevRoom) => ({
      ...prevRoom,
      [field]: prevRoom[field].filter((_, i) => i !== index),
    }));
  };

  // Handle image upload to Cloudinary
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
          setRoom((prevRoom) => ({
            ...prevRoom,
            [field]: data.url, // Store image URL in the respective field
          }));
        } else {
          console.error("Upload failed:", data.error);
        }
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    };
  };


const handleAddArrayItem = (field) => {
  const newItem = field === "overview"
    ? { en: "", ru: "", hy: "", icon: "" }
    : { en: "", ru: "", hy: "" };

  setRoom((prevRoom) => ({
    ...prevRoom,
    [field]: [...prevRoom[field], newItem],
  }));
};

const handleOverviewChange = (index, updatedItem) => {
  const updatedOverview = [...room.overview];
  updatedOverview[index] = updatedItem;
  setRoom((prevRoom) => ({
    ...prevRoom,
    overview: updatedOverview,
  }));
};


  // Handle gallery image upload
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
          setRoom((prevRoom) => ({
            ...prevRoom,
            gallery: [...prevRoom.gallery, data.url], // Append new image URL
          }));
        } else {
          console.error("Upload failed:", data.error);
        }
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    };
  };

  // Submit form and send data to API (PUT for update, POST for new)
  const handleSubmit = async () => {
    try {
      const method = isNewRoom ? "POST" : "PUT";
      const response = await fetch(`/api/room${isNewRoom ? "" : `/?id=${roomId}`}`, {
        method,
        body: JSON.stringify(room),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error(`Failed to ${isNewRoom ? "create" : "update"} room`);
      alert(`Room ${isNewRoom ? "created" : "updated"} successfully!`);
    } catch (error) {
      console.error("Error saving room:", error);
    }
  };
 

  // Handle input change for array fields
  const handleArrayInputChange = (field, index, value) => {
    const updatedArray = [...room[field]];
    updatedArray[index][activeLang] = value;
    setRoom((prevRoom) => ({
      ...prevRoom,
      [field]: updatedArray,
    }));
  };


  return (
    <>
      <Navbar />

      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {loading ? (
              <p>Loading room data...</p>
            ) : room ? (
              <>
                {/* Heading */}
                <Heading title={isNewRoom ? "Add New Room" : "Edit Room"} />

                {/* Language Tabs */}
                <div className="flex border-b mb-4">
                  {["en", "ru", "hy"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`px-4 py-2 border-b-2`}
                      style={{
                        opacity: activeLang === lang ? 1 : 0.3,
                      }}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Editable Multi-language Fields */}
                <div className="section">
                  <label>Room Name</label>
                  <input className="form-control" type="text" value={room.name[activeLang]} onChange={(e) => handleInputChange("name", e.target.value)} />
                </div>

                <div className="section">
                  <label>Description</label>
                  <textarea className="form-control" value={room.description[activeLang]} onChange={(e) => handleInputChange("description", e.target.value)} />
                </div>


                <div className="section">
                  <label>Second Description</label>
                  <textarea className="form-control" value={room.secondDesc[activeLang]} onChange={(e) => handleInputChange("secondDesc", e.target.value)} />
                </div>


                <div className="section">
                  <label>Short Description</label>
                  <textarea className="form-control" value={room.shortSDesc[activeLang]} onChange={(e) => handleInputChange("shortSDesc", e.target.value)} />
                </div>


                <div className="section">
                  <label>Quote</label>
                  <textarea className="form-control" value={room.quote[activeLang]} onChange={(e) => handleInputChange("quote", e.target.value)} />
                </div>

                {/* SEO Fields */}
                <div className="section">
                  <label>Meta Title</label>
                  <input className="form-control" type="text" value={room.metaTitle[activeLang]} onChange={(e) => handleInputChange("metaTitle", e.target.value)} />
                </div>

                <div className="section">
                  <label>Meta Description</label>
                  <textarea className="form-control" value={room.metaDesc[activeLang]} onChange={(e) => handleInputChange("metaDesc", e.target.value)} />
                </div>

                {/* Overview (Array) */}
                <div className="section">
                  <label>Overview</label>
                  {room.overview.map((item, index) => (
                    <div key={index} style={{ display: "grid", gap: "20px", padding: "20px 0px", borderBottom: "1px solid" }}>
                      <div className="input-group">
                        <input
                          className="form-control"
                          type="text"
                          value={item[activeLang]}
                          onChange={(e) =>
                            handleArrayInputChange("overview", index, e.target.value)
                          }
                        />
                        <button onClick={() => handleRemoveArrayItem("overview", index)} className="btn-remove">
                          ✖
                        </button>
                      </div>
                      <p style={{color: "blue"}}><strong>Selected Icon :</strong> {item?.icon}</p>
                      {/* Icon selector for each overview item */}
                      <IconSelect
                        value={item.icon}
                        onChange={(iconKey) =>
                          handleOverviewChange(index, {
                            ...item,
                            icon: iconKey,
                          })
                        }
                      />
                    </div>
                  ))}
                  <button onClick={() => handleAddArrayItem("overview")} className="btn-add">+ Add Overview</button>
                </div>


                {/* Details (Array) */}
                <div className="section">
                  <label>Details</label>
                  {room.details.map((item, index) => (
                    <div key={index} className="input-group">
                      <input className="form-control" type="text" value={item[activeLang]} onChange={(e) => handleArrayInputChange("details", index, e.target.value)} />
                      <button onClick={() => handleRemoveArrayItem("details", index)} className="btn-remove">✖</button>
                    </div>
                  ))}
                  <button onClick={() => handleAddArrayItem("details")} className="btn-add">+ Add Detail</button>
                </div>


                 {/* Main Image Upload */}
                <div className="section">
                  <label>Main Image</label>
                  <div>
                    {room?.mainImg && <img src={room?.mainImg} alt="Main Room" className="img-preview" />}
                  </div>
                  <input type="file" style={{marginTop: "20px"}} accept="image/*" onChange={(e) => handleImageUpload("mainImg", e.target.files[0])} />
                </div>

                {/* Gallery Upload */}
                <div className="section">
                  <label>Gallery</label>
                  <div className="gallery-preview" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {room?.gallery.map((img, index) => (
                      <div key={index} style={{position: "relative", width: "fit-content"}} >
                        <img src={img} alt={`Gallery ${index}`} className="img-thumbnail" />
                        <button onClick={() => handleRemoveGalleryImage(index)} className="btn-remove-gallery">✖</button>
                      </div>
                    ))}
                  </div> 
                  <input type="file" style={{marginTop: "20px"}} accept="image/*" onChange={(e) => handleGalleryUpload(e.target.files[0])} />
                </div>


                {/* Independent Fields */}
                <div className="section">
                  <label>Alias (Slug)</label>
                  <input className="form-control" type="text" value={room.alias} onChange={(e) => handleSingleInputChange("alias", e.target.value)} />
                </div>

                {/* Submit Button */}
                <button onClick={handleSubmit} className="btn-submit">{isNewRoom ? "Create Room" : "Save Changes"}</button>
              </>
            ) : (
              <p>Room not found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .img-preview,
        .img-thumbnail{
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
        .input-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .btn-remove,
        .btn-remove-gallery {
          color: red;
          cursor: pointer;
        }

        .btn-remove-gallery{
          position: absolute;
          top: 0;
          right: 0;
        }

        .btn-add {
          margin-top: 10px;
          color: blue;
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

export default RoomSingle;