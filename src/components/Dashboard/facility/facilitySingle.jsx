"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import Navbar from "../components/Navbar";
import Heading from "../components/heading";

function FacilitySingle() {
  const [facility, setFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en"); 
  const pathname = usePathname();
  const facilityId = pathname.split("/").pop();
  const isNewFacility = facilityId === "add";

  useEffect(() => {
    if (isNewFacility) {
      setFacility({
        name: { en: "", ru: "", hy: "" },
        secondName: { en: "", ru: "", hy: "" },
        desc: { en: "", ru: "", hy: "" },
        shortDesc : { en: "", ru: "", hy: "" },
        metaTitle: { en: "", ru: "", hy: "" },
        metaDesc: { en: "", ru: "", hy: "" },
        services: [],
        etiquetteGuide: [],
        diningAndEvent: false,
        img: "",
        secondImg: "",
        alias: "",
      });
      setLoading(false);
    } else {
      async function fetchFacility() {
        try {
          const response = await fetch(`/api/facility/?id=${facilityId}`);
          if (!response.ok) throw new Error("Failed to fetch facility");
          const data = await response.json();
          setFacility(data);
        } catch (error) {
          console.error("Error fetching facility:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchFacility();
    }
  }, [facilityId, isNewFacility]);

  // Handle input changes for text fields
  const handleInputChange = (field, value) => {
    setFacility((prevFacility) => ({
      ...prevFacility,
      [field]: {
        ...prevFacility[field],
        [activeLang]: value,
      },
    }));
  };

  // Handle independent text field change (alias, img, etc.)
  const handleSingleInputChange = (field, value) => {
    setFacility((prevFacility) => ({
      ...prevFacility,
      [field]: value,
    }));
  };

  // Handle adding a new service
  const handleAddService = () => {
    setFacility((prevFacility) => ({
      ...prevFacility,
      services: [
        ...prevFacility.services,
        { name: { en: "", ru: "", hy: "" }, desc: { en: "", ru: "", hy: "" }, img: "" },
      ],
    }));
  };

  // Handle removing a service
  const handleRemoveService = (index) => {
    setFacility((prevFacility) => ({
      ...prevFacility,
      services: prevFacility.services.filter((_, i) => i !== index),
    }));
  };

  // Handle service input changes
  const handleServiceInputChange = (index, field, value) => {
    const updatedServices = [...facility.services];
    updatedServices[index][field][activeLang] = value;
    setFacility((prevFacility) => ({
      ...prevFacility,
      services: updatedServices,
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
          setFacility((prevRoom) => ({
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


  const handleServiceImageUpload = async (index, file) => {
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
          const updatedServices = [...facility.services];
          updatedServices[index].img = data.url; // Store new image URL
  
          setFacility((prevFacility) => ({
            ...prevFacility,
            services: updatedServices,
          }));
        } else {
          console.error("Upload failed:", data.error);
        }
      } catch (error) {
        console.error("Error uploading service image:", error);
      }
    };
  };

  // Handle service image change
  const handleServiceImageChange = (index, value) => {
    const updatedServices = [...facility.services];
    updatedServices[index].img = value;
    setFacility((prevFacility) => ({
      ...prevFacility,
      services: updatedServices,
    }));
  };

  // Handle adding new etiquette guide
const handleAddEtiquetteGuide = () => {
  setFacility((prevFacility) => ({
    ...prevFacility,
    etiquetteGuide: [
      ...prevFacility.etiquetteGuide,
      { title: { en: "", ru: "", hy: "" }, desc: { en: "", ru: "", hy: "" } },
    ],
  }));
};

// Handle removing an etiquette guide
const handleRemoveEtiquetteGuide = (index) => {
  setFacility((prevFacility) => ({
    ...prevFacility,
    etiquetteGuide: prevFacility.etiquetteGuide.filter((_, i) => i !== index),
  }));
};

// Handle etiquette guide field input
const handleEtiquetteGuideInputChange = (index, field, value) => {
  const updatedGuides = [...facility.etiquetteGuide];
  updatedGuides[index][field][activeLang] = value;

  setFacility((prevFacility) => ({
    ...prevFacility,
    etiquetteGuide: updatedGuides,
  }));
};

  // Submit form and send data to API (PUT request)
  const handleSubmit = async () => {
    try {
      const method = isNewFacility ? "POST" : "PUT";
      const response = await fetch(`/api/facility${isNewFacility ? "" : `/?id=${facilityId}`}`, {
        method: method,
        body: JSON.stringify(facility),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error(`Failed to ${isNewFacility ? "create" : "update"} facility`);
      alert(`Facility ${isNewFacility ? "created" : "updated"} successfully!`);
    } catch (error) {
      console.error("Error updating facility:", error);
    } 
  };

  const handleToggleDiningAndEvent = () => {
    setFacility((prevFacility) => ({
      ...prevFacility,
      diningAndEvent: !prevFacility.diningAndEvent, // Toggle between true/false
    }));
  };

  return (
    <>
      <Navbar />

      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {loading ? (
              <p>Loading facility data...</p>
            ) : facility ? (
              <>
                {/* Heading */} 
                <Heading title={isNewFacility ? "Add New Facility" : "Edit Facility"} />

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

                {/* Editable Multi-language Fields */}
                <div className="section">
                  <label>Facility Name</label>
                  <input
                    className="form-control"
                    type="text"
                    value={facility.name[activeLang]}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Second Name</label>
                  <input
                    className="form-control"
                    type="text"
                    value={facility.secondName[activeLang]}
                    onChange={(e) => handleInputChange("secondName", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    value={facility.desc[activeLang]}
                    onChange={(e) => handleInputChange("desc", e.target.value)}
                  />
                </div> 

                <div className="section">
                  <label>Short Description</label>
                  <textarea
                    className="form-control"
                    value={facility.shortDesc[activeLang]}
                    onChange={(e) => handleInputChange("shortDesc", e.target.value)}
                  />
                </div>

                {/* SEO Fields */}
                <div className="section">
                  <label>Meta Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={facility.metaTitle[activeLang]}
                    onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Meta Description</label>
                  <textarea
                    className="form-control"
                    value={facility.metaDesc[activeLang]}
                    onChange={(e) => handleInputChange("metaDesc", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Dining and Event</label>
                  <div className="toggle-container">
                    <span>Disabled</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={facility.diningAndEvent}
                        onChange={handleToggleDiningAndEvent}
                      />
                      <span className="slider round"></span>
                    </label>
                    <span>Enabled</span>
                  </div>
                </div>

                {/* Services (Array) */}
                <div className="section">
                  <label>Services</label>
                  {facility.services.map((service, index) => (
                    <div key={index} className="input-group">
                      <input
                        className="form-control"
                        type="text"
                        style={{width: "100%"}}
                        placeholder="Service Name"
                        value={service.name[activeLang]}
                        onChange={(e) => handleServiceInputChange(index, "name", e.target.value)}
                      />
                      <textarea
                        className="form-control"
                        style={{width: "100%"}}
                        placeholder="Service Description"
                        value={service.desc[activeLang]}
                        onChange={(e) => handleServiceInputChange(index, "desc", e.target.value)}
                      /> 
                      
                      <div>
                        <div>
                          {service.img ? (
                            <div>
                              <img src={service.img} alt="Service" className="img-thumbnail" />
                            </div>
                          ) : (
                            <p>No Image</p>
                          )}
                        </div>

                        {/* Service Image Upload */}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleServiceImageUpload(index, e.target.files[0])}
                          style={{margin: "10px 0px 30px 0px"}}
                        />
                      </div>


                      <button onClick={() => handleRemoveService(index)} className="btn-remove">
                        ✖
                      </button>
                    </div>
                  ))}
                  <button onClick={handleAddService} className="btn-add">
                    + Add Service
                  </button>
                </div>

                {/* Independent Fields */}
                <div className="section">
                  <label>Alias (Slug)</label>
                  <input
                    className="form-control"
                    type="text"
                    value={facility.alias}
                    onChange={(e) => handleSingleInputChange("alias", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Main Image</label>
                  <div>
                    {facility?.img && <img src={facility?.img} alt="Main Room" className="img-preview" />}
                  </div>
                  <input type="file" style={{marginTop: "20px"}} accept="image/*" onChange={(e) => handleImageUpload("img", e.target.files[0])} />
                </div>

                <div className="section">
                  <label>Second Image</label>
                  <div>
                    {facility?.secondImg && <img src={facility?.secondImg} alt="Main Room" className="img-preview" />}
                  </div>
                  <input type="file" style={{marginTop: "20px"}} accept="image/*" onChange={(e) => handleImageUpload("secondImg", e.target.files[0])} />
                </div>



{/* Etiquette Guide Section */}
<div className="section">
  <label>Etiquette Guide</label>
  {facility.etiquetteGuide.map((guide, index) => (
    <div key={index} className="input-group">
      <input
        className="form-control"
        type="text"
        placeholder="Title"
        value={guide.title[activeLang]}
        onChange={(e) =>
          handleEtiquetteGuideInputChange(index, "title", e.target.value)
        }
        style={{ width: "100%" }}
      />
      <textarea
        className="form-control"
        placeholder="Description"
        value={guide.desc[activeLang]}
        onChange={(e) =>
          handleEtiquetteGuideInputChange(index, "desc", e.target.value)
        }
        style={{ width: "100%" }}
      />
      <button
        onClick={() => handleRemoveEtiquetteGuide(index)}
        className="btn-remove"
      >
        ✖
      </button>
    </div>
  ))}
  <button onClick={handleAddEtiquetteGuide} className="btn-add">
    + Add Etiquette Guide
  </button>
</div>


                {/* Submit Button */}
                <button onClick={handleSubmit} className="btn-submit">
                  {isNewFacility ? "Create Facility" : "Save Changes"}
                </button>
              </>
            ) : (
              <p>Facility not found.</p>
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
        .toggle-container {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        /* Toggle Switch */
        .switch {
          position: relative;
          display: inline-block;
          width: 40px;
          height: 20px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: 0.4s;
          border-radius: 20px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 14px;
          width: 14px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: blue;
        }

        input:checked + .slider:before {
          transform: translateX(20px);
}
      `}</style>
    </>
  );
}

export default FacilitySingle;