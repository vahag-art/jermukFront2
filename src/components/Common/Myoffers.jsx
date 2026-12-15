"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import translations from "@/data/translations";
//import "../styles/rsting.css";
import { isWithinInterval } from 'date-fns';
function Myoffers() {
	
const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";	
const [loading, setLoading] = useState(true);
const [myoffers, setMyoffers] = useState(null);	
const hidelink = 1;
  useEffect(() => {
    async function fetchMyoffers() {
      try {
        const response = await fetch("/api/offers");
        if (!response.ok) {
          throw new Error("Failed to fetch myoffer");
        }
        const data = await response.json();//.filter(mylinks => mylinks.__v = 1);
		const today = new Date(); today.setHours(0, 0, 0, 0);
		const d = data.filter( data => isWithinInterval(today, {start:data.startDate, end:data.endDate} ));
//console.log('filter date ',data.filter( data => isWithinInterval(new Date(), {start:data.startDate, end:data.endDate} )).length > 0 ? data : null);
//setMyoffers( data.filter( data => isWithinInterval(new Date(), {start:data.startDate, end:data.endDate} )).length > 0 ? data : null);

		//console.log('all data2',  d);
        setMyoffers(d.length > 0 ? d : null);
      } catch (error) {
        console.error("Error fetching myoffer:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMyoffers();
  }, []);

  // Show a loading message before the data is available
  if (loading) {
    return <div className="text-center" style={{ display:"none", padding: "50px", color: "#fff" }}>Loading Myoffers...</div>;
  }

  // Show a message if no contact data is found
  if (!myoffers) {
    return <div className="text-center" style={{ display:"none", padding: "50px", color: "#fff" }}>No Myoffers Information Available</div>;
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

		
		myoffers.map((myoffer) => ( 

	<a  className="mylink" href={`${currentLocale === "hy" ? "" : `/${currentLocale}`}/offers/${myoffer.alias}`} key={myoffer._id}>{ myoffer?.title[currentLocale] || "myoffer not available"}</a>
	
	
		) 
	
	)}


	{

		
		myoffers.map((myoffer) => ( 

	<a  className="mylink" href={`${currentLocale === "hy" ? "" : `/${currentLocale}`}/offers/${myoffer.alias}`} key={myoffer._id}>{ myoffer?.title[currentLocale] || "myoffer not available"}</a>
	
	
		) 
	
	)}
	
	{

		
		myoffers.map((myoffer) => ( 

	<a  className="mylink" href={`${currentLocale === "hy" ? "" : `/${currentLocale}`}/offers/${myoffer.alias}`} key={myoffer._id}>{ myoffer?.title[currentLocale] || "myoffer not available"}</a>
	
	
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


export default Myoffers;