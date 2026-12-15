"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import translations from "@/data/translations";
//import "../styles/rsting.css";
function Mylinks() {
	
const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";	
const [loading, setLoading] = useState(true);
const [mylinks, setMylinks] = useState(null);	
const hidelink = 1;
  useEffect(() => {
    async function fetchMylinks() {
      try {
        const response = await fetch("/api/mylink");
        if (!response.ok) {
          throw new Error("Failed to fetch mylink");
        }
        const data = await response.json();//.filter(mylinks => mylinks.__v = 1);
		//const dt   = data.filter(data => data.__v = 1);
		 //     data = dt;
        //console.log(data.filter(data => data.__v = 1));
        // ✅ Ensure we store only the first mylink entry (API returns an array)
        setMylinks(data.filter(data => data.__v == 0).length > 0 ? data : null);
      } catch (error) {
        console.error("Error fetching mylink:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMylinks();
  }, []);

  // Show a loading message before the data is available
  if (loading) {
    return <div className="text-center" style={{ display:"none", padding: "50px", color: "#fff" }}>Loading Mylinks...</div>;
  }

  // Show a message if no contact data is found
  if (!mylinks) {
    return <div className="text-center" style={{ display:"none", padding: "50px", color: "#fff" }}>No Mylinks Information Available</div>;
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
<>
<div>
<section  className="my"  ><div  className="md" >
	{

		
		mylinks.map((mylink) => ( 

	<a  className="mylink" href={`${mylink.url[currentLocale]}`} key={mylink._id}>{ mylink?.title[currentLocale] || "mylink not available"}</a>
	
	
		) 
	
	)}


	{

		
		mylinks.map((mylink) => ( 

	<a  className="mylink" href={`${mylink.url[currentLocale]}`} key={mylink._id}>{ mylink?.title[currentLocale] || "mylink not available"}</a>
	
	
		) 
	
	)}

	{

		
		mylinks.map((mylink) => ( 

	<a  className="mylink" href={`${mylink.url[currentLocale]}`} key={mylink._id}>{ mylink?.title[currentLocale] || "mylink not available"}</a>
	
	
		) 
	
	)}
	
	</div>
</section>
</div>
<style jsx>{`

	
`}</style>
</>
);	
	
}


export default Mylinks;