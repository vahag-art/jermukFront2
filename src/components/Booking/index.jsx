"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Footer from "../Common/Footer";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Hero from "./components/Hero";
import BeBookingForm from "@/components/Booking/components/BeBookingForm";

function BookingPage() {
    const [loading, setLoading] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleLoad = () => {
            setTimeout(() => {
                setFadeOut(true);
                setTimeout(() => setLoading(false), 500);
            }, 1000);
        };

        if (document.readyState === "complete") {
            handleLoad();
        } else {
            window.addEventListener("load", handleLoad);
        }

        return () => window.removeEventListener("load", handleLoad);
    }, []);

    useEffect(() => {
        if (!loading) {
            const tryScroll = () => {
                if (typeof window !== "undefined" && window.location.hash.includes("#contact")) {
                    const element = document.querySelector("#contact");
                    if (element) {
                        const offset = -80; // optional, adjust for navbar
                        const y = element.getBoundingClientRect().top + window.scrollY + offset;
                        window.scrollTo({ top: y, behavior: "smooth" });
                    }
                }
            };

            // 1️⃣ Wait a little more after loader to ensure DOM ready
            setTimeout(() => {
                tryScroll();
            }, 1000); // ⬅️ safer, 0.5s after loader ends
        }
    }, [loading, pathname]);

    return (
        <>
            {loading && (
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
            {!loading && (
                <>
                    <Navbar />
                    <Hero />
                    <BeBookingForm />
                    <Lines />
                    <Footer />
                </>
            )}
        </>
    );
}

export default BookingPage;