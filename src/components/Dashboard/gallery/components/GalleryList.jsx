"use client";
import { useEffect, useState } from "react";

export default function GalleryList() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingItem, setSavingItem] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [editedItems, setEditedItems] = useState({});

  useEffect(() => {
    async function fetchGallery() {
      try {
        const response = await fetch(`/api/gallery`);
        if (!response.ok) throw new Error("Failed to fetch gallery");
        const data = await response.json();
        setGallery(data);
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  // **Handle Image Upload**
  const handleImageUpload = async (index, file) => {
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
          setGallery((prevGallery) => {
            const updatedGallery = [...prevGallery];
            updatedGallery[index].img = data.url;
            return updatedGallery;
          });

          // Mark item as edited
          setEditedItems((prev) => ({ ...prev, [index]: true }));
        } else {
          console.error("Upload failed:", data.error);
        }
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    };
  };

  // **Handle Input Change for Multi-Lang Name**
  const handleInputChange = (index, lang, value) => {
    setGallery((prevGallery) => {
      const updatedGallery = [...prevGallery];
      updatedGallery[index].name[lang] = value;
      return updatedGallery;
    });

    // Mark item as edited
    setEditedItems((prev) => ({ ...prev, [index]: true }));
  };

  // **Handle Delete Image**
  const handleDelete = (id) => {
    setConfirmDelete(id);
  };

  const confirmDeleteAction = async (id) => {
    try {
      const response = await fetch(`/api/gallery/?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete image");

      setGallery(gallery.filter((item) => item._id !== id));
      setConfirmDelete(null);
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };

  // **Handle Add New Gallery Item**
  const handleAddNewItem = () => {
    const newItem = {
      img: "",
      name: { en: "", ru: "", hy: "" },
      isNew: true,
    };

    setGallery([...gallery, newItem]);
    setEditedItems((prev) => ({ ...prev, [gallery.length]: true }));
  };

  // **Handle Individual Item Save**
  const handleSaveItem = async (index, item) => {
    // Prevent saving if any input is empty
    if (Object.values(item.name).some((name) => !name.trim()) || !item.img) {
      alert("All fields must be filled before saving.");
      return;
    }
  
    setSavingItem(index);
  
    try {
      // Determine if the item is new based on `_id` existence
      const isNewItem = !item._id;
  
      // Prepare request body
      const requestBody = isNewItem
        ? { img: item.img, name: item.name } // Only send img & name when creating
        : { _id: item._id, img: item.img, name: item.name }; // Include _id when updating
  
      // Make API request
      const response = await fetch(`/api/gallery${isNewItem ? "" : `/?id=${item._id}`}`, {
        method: isNewItem ? "POST" : "PUT",
        body: JSON.stringify(requestBody),
        headers: { "Content-Type": "application/json" },
      });
  
      if (!response.ok) throw new Error("Failed to save item");
  
      // Parse response data
      const savedData = await response.json();
  
      alert("Gallery item saved successfully!");
  
      setEditedItems((prev) => {
        const newEditedItems = { ...prev };
        delete newEditedItems[index];
        return newEditedItems;
      });
  
      setGallery((prevGallery) => {
        const updatedGallery = [...prevGallery];
        
        // Update existing item with the returned ID (if newly created)
        updatedGallery[index] = {
          ...updatedGallery[index],
          ...savedData, // Ensure _id is added if it was created
        };
        
        return updatedGallery;
      });
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save item.");
    } finally {
      setSavingItem(null);
    }
  };

  return (
     <>
      <div > 
          {loading ? (
            <p>Loading gallery data...</p>
          ) : (
            <>
              {/* Add New Item Button */}
              <div className="gallery-actions">
                <button onClick={handleAddNewItem} className="add-btn">+ Add New Image</button>
              </div>

              {/* Gallery Grid */}
              <div className="gallery-grid">
                {gallery.map((item, index) => (

                    
                  <div key={index} className="gallery-item">
                    {/* Image Upload */}
                    {/* Action Buttons */}
                    <div className="image-actions" style={{display: "flex", justifyItems: "end", width: "100%"}}>
                      {confirmDelete === item._id ? (
                        <span className="delete-alert">
                          Are you sure? 
                          <button className="confirm-delete" onClick={() => confirmDeleteAction(item._id)}>Yes</button>
                          <button className="cancel-delete" onClick={() => setConfirmDelete(null)}>No</button>
                        </span>
                      ) : (
                        <button className="delete-btn" onClick={() => handleDelete(item._id)}>🗑 Delete</button>
                      )}
                      
                    </div>


                    <label className="image-upload">
                      <input type="file" onChange={(e) => handleImageUpload(index, e.target.files[0])} />
                      <img src={item.img || "/placeholder.jpg"} alt="Gallery" loading="lazy" />
                    </label>

                    {/* Multi-Language Input Fields */}
                    <div className="input-fields" style={{display: "grid", gap: "10px"}}>
                      {["en", "ru", "hy"].map((lang) => (
                        <input
                          key={lang}
                          type="text"
                          placeholder={`${lang.toUpperCase()} Name`}
                          value={item.name[lang]}
                          onChange={(e) => handleInputChange(index, lang, e.target.value)}
                        />
                      ))}
                    </div>

                    

                    {/* Save Button (Only when edited or new) */}
                    {editedItems[index] && (
                      <button
                        className="save-btn"
                        onClick={() => handleSaveItem(index, item)}
                        disabled={savingItem === index}
                      >
                        {savingItem === index ? "Saving..." : "💾 Save"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )} 
      </div>

      {/* ✅ Improved Styles */}
      <style jsx>{`
        .gallery-actions {
          display: flex;
          justify-content: flex-start;
          margin-bottom: 10px;
        }

        .add-btn {
          padding: 8px 12px;
          background: #007bff;
          color: white;
          border: none;
          cursor: pointer;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          padding: 10px;
        }

        .gallery-item {
          position: relative;
          width: 100%;
          padding: 10px;
          background-color: #f0f0f0;
        }

        .image-upload img {
          width: 100%;
          height: 180px;
          object-fit: contain;
        }

        .save-btn {
          background: green;
          color: white;
          border: none;
          padding: 6px 12px;
          cursor: pointer;
          margin-top: 10px;
        }
      `}</style>
    </>
  );
}