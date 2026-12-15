"use client";
import { useEffect, useState } from "react";

export default function OffersList() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOffers() {
      try {
        const response = await fetch("/api/offers");
        if (!response.ok) {
          throw new Error("Failed to fetch offers");
        }
        const data = await response.json();
        setOffers(data);
      } catch (error) {
        console.error("Error fetching offers:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchOffers();
  }, []);

  const handleRemoveOffers = async (offersId) => {
    if (!confirm("Are you sure you want to delete this offers?")) return;

    try {
      const response = await fetch(`/api/offers/?id=${offersId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete offers");
      }

      setOffers((prev) => prev.filter((offers) => offers._id !== offersId));
      alert("Offers deleted successfully!");
    } catch (error) {
      console.error("Error deleting offers:", error);
      alert("Failed to delete offers. Please try again.");
    }
  };

  if (loading) {
    return <p className="mg-b-20">Loading Offers...</p>;
  }

  if (offers.length === 0) {
    return <p className="mg-b-20">No Offers Available</p>;
  }

  return (
    <>
      <div className="table-responsive">
        <table className="table mg-b-0">
          <thead>
            <tr>
              <th>Title</th>
              <th>start | End</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((offers) => (
              <tr key={offers._id}>
                <td style={{ width: "60%" }}>
                  <a href={`/dashboard/offers/${offers._id}`}>
                    {offers.title?.en || "(No Title)"}
                  </a>
                </td>
				<td style={{ width: "30%" }}>                  
                                 
                  {offers?.startDate.toLocaleString().split('T')[0] || " * "} | {offers?.endDate.toLocaleString().split('T')[0] || " * "}                   
                </td>
                <td style={{ textAlign: "center" }}>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemoveOffers(offers._id)}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
    </>
  );
}