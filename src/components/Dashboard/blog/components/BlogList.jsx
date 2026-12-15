"use client";
import { useEffect, useState } from "react";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const response = await fetch("/api/blog");
        if (!response.ok) {
          throw new Error("Failed to fetch blogs");
        }
        const data = await response.json();
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  const handleRemoveBlog = async (blogId) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      const response = await fetch(`/api/blog/?id=${blogId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete blog");
      }

      setBlogs((prev) => prev.filter((blog) => blog._id !== blogId));
      alert("Blog deleted successfully!");
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("Failed to delete blog. Please try again.");
    }
  };

  if (loading) {
    return <p className="mg-b-20">Loading Blogs...</p>;
  }

  if (blogs.length === 0) {
    return <p className="mg-b-20">No Blogs Available</p>;
  }

  return (
    <>
      <div className="table-responsive">
        <table className="table mg-b-0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog._id}>
                <td style={{ width: "100%" }}>
                  <a href={`/dashboard/blog/${blog._id}`}>
                    {blog.title?.en || "(No Title)"}
                  </a>
                </td>
                <td style={{ textAlign: "center" }}>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemoveBlog(blog._id)}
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