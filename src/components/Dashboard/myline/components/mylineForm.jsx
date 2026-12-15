"use client";
import { useEffect, useState } from "react";

export default function MylineForm() {
  const [myline, setMyline] = useState({
    title: { en: "", ru: "", hy: "" },
  });
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchMyline() {
      try {
        const response = await fetch("/api/myline");
        if (!response.ok) throw new Error("Failed to fetch myline data");

        const data = await response.json();
        if (data.length > 0) {
			console.log('myline data ', data[0]);
          setMyline(data[0]);
        }
      } catch (error) {
        console.error("Error fetching myline:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMyline();
  }, []);
  
  const handleInputChange = (field, value) => {
    setMyline((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [activeLang]: value,
      },
    }));
  };
  // Handle address input change
 /* const handleAddressChange = (value) => {
    setMyline((prev) => ({
      ...prev,
      address: { ...prev.address, [activeLang]: value },
    }));
  };

  // Handle rstring input change
  const handleRstringChange = (value) => {
    setMyline((prev) => ({
      ...prev,
      rstring: { ...prev.rstring, [activeLang]: value },
    }));
  };*/
  // Handle adding a phone number
  const handleAddPhone = () => {
    setMyline((prev) => ({
      ...prev,
      phones: [...prev.phones, ""],
    }));
  };

  // Handle removing a phone number
  const handleRemovePhone = (index) => {
    setMyline((prev) => ({
      ...prev,
      phones: prev.phones.filter((_, i) => i !== index),
    }));
  };

  // Handle updating a phone number
  const handlePhoneChange = (index, value) => {
    const updatedPhones = [...myline.phones];
    updatedPhones[index] = value;
    setMyline((prev) => ({ ...prev, phones: updatedPhones }));
  };

  // Handle adding an email
  const handleAddMail = () => {
    setMyline((prev) => ({
      ...prev,
      mails: [...prev.mails, ""],
    }));
  };

  // Handle removing an email
  const handleRemoveMail = (index) => {
    setMyline((prev) => ({
      ...prev,
      mails: prev.mails.filter((_, i) => i !== index),
    }));
  };

  // Handle updating an email
  const handleMailChange = (index, value) => {
    const updatedMails = [...myline.mails];
    updatedMails[index] = value;
    setMyline((prev) => ({ ...prev, mails: updatedMails }));
  };

  // Handle adding a social link
  const handleAddSocial = () => {
    setMyline((prev) => ({
      ...prev,
      socials: [...prev.socials, { name: "", link: "" }],
    }));
  };

  // Handle removing a social link
  const handleRemoveSocial = (index) => {
    setMyline((prev) => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== index),
    }));
  };

  // Handle updating a social link
  const handleSocialChange = (index, field, value) => {
    const updatedSocials = [...myline.socials];
    updatedSocials[index][field] = value;
    setMyline((prev) => ({ ...prev, socials: updatedSocials }));
  };

  // Handle Save (API Call)
  const handleSave = async () => {
    setSaving(true);
    try {
      const method = myline._id ? "PUT" : "POST";
      const response = await fetch(`/api/myline${myline._id ? `/?id=${myline._id}` : ""}`, {
        method,
        body: JSON.stringify(myline),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to save myline data");
      alert("myline information saved successfully!");
    } catch (error) {
      console.error("Error saving myline:", error);
      alert("Failed to save myline data.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
        <div>
          {loading ? (
            <p>Loading myline data...</p>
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

              {/* Title Field */}
              <div className="section">
                <label>Title</label>
                <input
                  className="form-control"
                  type="text"
                  value={myline.title[activeLang]}
				  onChange={(e) => handleInputChange("title", e.target.value)}                 
                />
              </div>
			  {/*Rstring
              <div className="section">
                <label>Rstring</label>
                <input
                  className="form-control"
                  type="text"
				  value={activeLang}
                  onChange={(e) => handleInputChange("rstring", e.target.value)}
                />
              </div>			  

               Phone Numbers 
              <div className="section">
                <label>Phone Numbers</label>
                {myline.phones.map((phone, index) => (
                  <div key={index} className="input-group">
                    <input
                      className="form-control"
                      type="text"
                      value={phone}
                      onChange={(e) => handlePhoneChange(index, e.target.value)}
                    />
                    <button onClick={() => handleRemovePhone(index)} className="btn-remove">✖</button>
                  </div>
                ))}
                <button onClick={handleAddPhone} className="btn-add">+ Add Phone</button>
              </div>

               Emails 
              <div className="section">
                <label>Emails</label>
                {myline.mails.map((mail, index) => (
                  <div key={index} className="input-group">
                    <input
                      className="form-control"
                      type="email"
                      value={mail}
                      onChange={(e) => handleMailChange(index, e.target.value)}
                    />
                    <button onClick={() => handleRemoveMail(index)} className="btn-remove">✖</button>
                  </div>
                ))}
                <button onClick={handleAddMail} className="btn-add">+ Add Email</button>
              </div>

               Social Links 
              <div className="section">
                <label>Social Links</label>
                {myline.socials.map((social, index) => (
                  <div key={index} className="input-group">
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Social Name"
                      value={social.name}
                      onChange={(e) => handleSocialChange(index, "name", e.target.value)}
                    />
                    <input
                      className="form-control"
                      type="url"
                      placeholder="Social Link"
                      value={social.link}
                      onChange={(e) => handleSocialChange(index, "link", e.target.value)}
                    />
                    <button onClick={() => handleRemoveSocial(index)} className="btn-remove">✖</button>
                  </div>
                ))}
                <button onClick={handleAddSocial} className="btn-add">+ Add Social</button>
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
        .btn-remove {
          color: red;
          cursor: pointer;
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
    </div>
  );
}