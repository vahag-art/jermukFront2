"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import translations from "@/data/translations";
//import "../styles/rsting.css";
function Rstring() {
	
const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";	
const [loading, setLoading] = useState(true);
const [myline, setMyline] = useState(null);	

  useEffect(() => {
    async function fetchMyline() {
      try {
        const response = await fetch("/api/myline");
        if (!response.ok) {
          throw new Error("Failed to fetch myline");
        }
        const data = await response.json();

        // ✅ Ensure we store only the first myline entry (API returns an array)
        setMyline(data.length > 0 ? data[0] : null);
      } catch (error) {
        console.error("Error fetching myline:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMyline();
  }, []);

  // Show a loading message before the data is available
  if (loading) {
    return <div className="text-center" style={{ padding: "50px", color: "#fff" }}>Loading Myline...</div>;
  }

  // Show a message if no contact data is found
  if (!myline) {
    return <div className="text-center" style={{ padding: "50px", color: "#fff" }}>No Myline Information Available</div>;
  }
////////////////
function createMarkup(html) {
    return {__html: html};
}

function MyComponent({html}) {
    return <div dangerouslySetInnerHTML={createMarkup(html)} />;
}
////////////////
return(
<div>
	<div className="mrq" ><marquee  height= "50" width= "100%" scrollamount= "3"  >{ myline?.title[currentLocale] || "myline not available"}
{/*translations[currentLocale].rstring*/}</marquee></div>
</div>
);	
	
}


export default Rstring;