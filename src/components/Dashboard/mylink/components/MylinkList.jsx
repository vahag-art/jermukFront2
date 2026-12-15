"use client";
import { useEffect, useState } from "react";

export default function MylinkList() {
  const [mylinks, setMylinks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMylinks() {
      try {
        const response = await fetch("/api/mylink");
        if (!response.ok) {
          throw new Error("Failed to fetch mylinks");
        }
        const data = await response.json();
        setMylinks(data);
      } catch (error) {
        console.error("Error fetching mylinks:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMylinks();
  }, []);

  const handleRemoveMylink = async (mylinkId) => {
    if (!confirm("Are you sure you want to delete this mylink?")) return;

    try {
      const response = await fetch(`/api/mylink/?id=${mylinkId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete mylink");
      }

      setMylinks((prev) => prev.filter((mylink) => mylink._id !== mylinkId));
      alert("Mylink deleted successfully!");
    } catch (error) {
      console.error("Error deleting mylink:", error);
      alert("Failed to delete mylink. Please try again.");
    }
  };

  if (loading) {
    return <p className="mg-b-20">Loading Mylinks...</p>;
  }

  if (mylinks.length === 0) {
    return <p className="mg-b-20">No Mylinks Available</p>;
  }

  return (
    <>
      <div className="table-responsive">
        <table className="table mg-b-0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {mylinks.map((mylink) => (
              <tr key={mylink._id}>
                <td style={{ width: "70%" }}>
                  <a href={`/dashboard/mylink/${mylink._id}`}>
                    {mylink.title?.en || "(No Title)"}
                  </a>
                </td>
                <td style={{ width: "20%" }}>                  
                    
                  {mylink.__v==1 ? <p style={{color:"red"}}>hidden</p> : <p style={{color:"green"}}>show</p>}
                </td>				
                <td style={{ textAlign: "center" }}>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemoveMylink(mylink._id)}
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