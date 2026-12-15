"use client";

import { useEffect, useState } from "react";  
import Link from "next/link";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";
//import "../styles/rsting.css";
import { isWithinInterval } from 'date-fns';
function Otheroffers3(curr_alias="") {
	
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
		//const dt = data.sort((a, b) => a.title[currentLocale] < b.title[currentLocale] ? -1 : 1, );
		const dt = data.sort((a, b) => a.endDate > b.endDate ? -1 : 1, );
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

return(<>
    <div className="post-wrapper">
      <div className="lower-page lower-page-post">
        <div className="container">
		{/* blogs */}	
		<p className="oA">{translations[currentLocale].prevoffers}</p>
          <div className="extra-margin-container extra-margin-container-post">
            {myoffers.map((item) => (
              <div key={item._id} className="row">
                <div className="col-lg-12"> 

                  <div className="text">
                    <div className="blog-tag pXY-1">
                      {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
                    </div>
                    {/*<div className="divider-m" />*/}
					<div className="blog-tag"><a  className="mylink p010" style={{marginTop:`10px`, fontSize:`18px`}} href={`${currentLocale === "hy" ? "" : `/${currentLocale}`}/offers/${item.alias}`}>
                    <strong>  {item.title[currentLocale]}</strong>
					</a></div>
                    <div className="divider-m" />
                  </div>

                  {/* <p className="text" dangerouslySetInnerHTML={{ __html: item.description[currentLocale].slice(0, 300) + "..." }} /> */}


					  {/*<div className="divider-l" />
			<div className="the-line" /> */}
                </div>
              </div>
            ))}
          </div>		
		{/* blogs */}		
        </div>
      </div>
    </div>
	<style jsx>{`
	.p010{padding:0 10px !important;text-transform:none;}
.pXY-1 { padding: 10px ;  }
.oA { padding: 60px 1rem 0 1rem; text-align: center; font-size: 1.5em; }
ul.other{ margin: 20px 40px 20px 40px;}
ul.other li { padding: 20px  40px; font-size: 18px;}
	
`}</style>
	</>


);	
	
}


export default Otheroffers3;