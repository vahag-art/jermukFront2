"use client";
import { useEffect, useState } from "react";  
import { usePathname } from "next/navigation";
import translations from "@/data/translations";
//import "../styles/rsting.css";
import { isWithinInterval } from 'date-fns';
function Otheroffers2(curr_alias="") {
	
const pathname = usePathname(); 
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const alias = pathname.split("/").pop();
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
        const data = await response.json();//.filter(data => data.alias != `${alias}`);
		const dt = data.sort((a, b) => a.title[currentLocale] < b.title[currentLocale] ? -1 : 1, );
        //const data = await response.json();//.filter(mylinks => mylinks.__v = 1);
		//const d = data.filter( data => isWithinInterval(new Date(), {start:data.startDate, end:data.endDate} ));
//console.log('filter date ',data.filter( data => isWithinInterval(new Date(), {start:data.startDate, end:data.endDate} )).length > 0 ? data : null);
//setMyoffers( data.filter( data => isWithinInterval(new Date(), {start:data.startDate, end:data.endDate} )).length > 0 ? data : null);

		console.log('all data2',  curr_alias.curr_alias);
		//setMyoffers(data.filter(data => data.alias != `${alias}`).length > 0 ? data.filter(data => data.alias != `${alias}`) : null);
		if(curr_alias)
		setMyoffers(dt.filter(dt => dt.alias != `${curr_alias.curr_alias}`).length > 0 ? dt.filter(dt => dt.alias != `${curr_alias.curr_alias}`) : null);
        else
			setMyoffers(dt.length > 0 ? dt : null);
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
<div className="col-md-12">
<section  className="my-"  rel={ `${alias}` }>

<div  className="md-" >
<p className="oA">{translations[currentLocale].prevoffers}</p>
<ul className="other">
	{

		
		myoffers.map((myoffer) => ( 
<li>
	<a  className="mylink" href={`${currentLocale === "hy" ? "" : `/${currentLocale}`}/offers/${myoffer.alias}`} key={myoffer._id}>
	<strong>{new Date(myoffer.startDate).toLocaleDateString()}  -  {new Date(myoffer.endDate).toLocaleDateString()} | { myoffer?.title[currentLocale] || "myoffer not available"}</strong>
	</a>	
</li>	
		) 
	
	)}

</ul>
	</div>
</section>
</div>
<style jsx>{`
.oA { padding: 60px 2rem 0 2rem; text-align: center; font-size: 2em; }
ul.other{ margin: 20px 40px 20px 40px;}
ul.other li { padding: 20px  40px; font-size: 18px;}
	
`}</style>
</>
);	
	
}


export default Otheroffers2;