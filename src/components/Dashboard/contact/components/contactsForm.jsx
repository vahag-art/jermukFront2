"use client";
import { useEffect, useState } from "react";

export default function ContactsForm() {
  const [contact, setContact] = useState({
    address: { en: "", ru: "", hy: "" },
    phones: [],
    mails: [],
    socials: [],
  });
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchContact() {
      try {
        const response = await fetch("/api/contact");
        if (!response.ok) throw new Error("Failed to fetch contact data");

        const data = await response.json();
        if (data.length > 0) {
          setContact(data[0]);
        }
      } catch (error) {
        console.error("Error fetching contact:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchContact();
  }, []);

  // Handle address input change
  const handleAddressChange = (value) => {
    setContact((prev) => ({
      ...prev,
      address: { ...prev.address, [activeLang]: value },
    }));
  };

  // Handle adding a phone number
  const handleAddPhone = () => {
    setContact((prev) => ({
      ...prev,
      phones: [...prev.phones, ""],
    }));
  };

  // Handle removing a phone number
  const handleRemovePhone = (index) => {
    setContact((prev) => ({
      ...prev,
      phones: prev.phones.filter((_, i) => i !== index),
    }));
  };

  // Handle updating a phone number
  const handlePhoneChange = (index, value) => {
    const updatedPhones = [...contact.phones];
    updatedPhones[index] = value;
    setContact((prev) => ({ ...prev, phones: updatedPhones }));
  };

  // Handle adding an email
  const handleAddMail = () => {
    setContact((prev) => ({
      ...prev,
      mails: [...prev.mails, ""],
    }));
  };

  // Handle removing an email
  const handleRemoveMail = (index) => {
    setContact((prev) => ({
      ...prev,
      mails: prev.mails.filter((_, i) => i !== index),
    }));
  };

  // Handle updating an email
  const handleMailChange = (index, value) => {
    const updatedMails = [...contact.mails];
    updatedMails[index] = value;
    setContact((prev) => ({ ...prev, mails: updatedMails }));
  };

  // Handle adding a social link
  const handleAddSocial = () => {
    setContact((prev) => ({
      ...prev,
      socials: [...prev.socials, { name: "", link: "" }],
    }));
  };

  // Handle removing a social link
  const handleRemoveSocial = (index) => {
    setContact((prev) => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== index),
    }));
  };

  // Handle updating a social link
  const handleSocialChange = (index, field, value) => {
    const updatedSocials = [...contact.socials];
    updatedSocials[index][field] = value;
    setContact((prev) => ({ ...prev, socials: updatedSocials }));
  };

  // Handle Save (API Call)
  const handleSave = async () => {
    setSaving(true);
    try {
      const method = contact._id ? "PUT" : "POST";
      const response = await fetch(`/api/contact${contact._id ? `/?id=${contact._id}` : ""}`, {
        method,
        body: JSON.stringify(contact),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to save contact data");
      alert("Contact information saved successfully!");
    } catch (error) {
      console.error("Error saving contact:", error);
      alert("Failed to save contact data.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
        <div>
          {loading ? (
            <p>Loading contact data...</p>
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

              {/* Address Field */}
              <div className="section">
                <label>Address</label>
                <input
                  className="form-control"
                  type="text"
                  value={contact.address[activeLang]}
                  onChange={(e) => handleAddressChange(e.target.value)}
                />
              </div>

              {/* Phone Numbers */}
              <div className="section">
                <label>Phone Numbers</label>
                {contact.phones.map((phone, index) => (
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

              {/* Emails */}
              <div className="section">
                <label>Emails</label>
                {contact.mails.map((mail, index) => (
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

              {/* Social Links */}
              <div className="section">
                <label>Social Links</label>
                {contact.socials.map((social, index) => (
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
              </div>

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