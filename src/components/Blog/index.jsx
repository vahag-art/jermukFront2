"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Blog from "./components/Blog";
import Hero from "./components/Hero";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function BlogPage() {
  const [blog, setBlog] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  useEffect(() => {
    async function fetchBlog() {
      try {
        const response = await fetch(`/api/blog/`);
        if (!response.ok) throw new Error("Failed to fetch blog post");
        const data = await response.json();
        setBlog(data);
      } catch (error) {
        console.error("Error loading blog:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500); // allow fade-out
        }, 1000); // 1s delay before fade
      }
    }

    fetchBlog();
  }, []);

  return (
    <>
      {/* Fullscreen Loader */}
      {!dataLoaded && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "#fff",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: fadeOut ? 0 : 1,
            transition: "opacity 0.5s ease-in-out",
          }}
        >
          <img src="/loader.gif" alt="Loading..." style={{ width: 100, height: 100 }} />
        </div>
      )}

      {/* Page Content */}
      {dataLoaded && blog ? (
        <>
          <Navbar />
          <Hero />
          <BeSearchForm />
          <Lines />
		  <Myoffers />
          <Blog blog={blog} />
          <Footer />
        </>
      ) : dataLoaded && !blog ? (
        <p style={{ padding: "2rem", textAlign: "center" }}>Blog not found</p>
      ) : null}
    </>
  );
}

export default BlogPage;