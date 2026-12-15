import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import OffersList from "./components/OffersList";

export default function OffersPage(){
    return(
        <> 
            <Navbar /> 

             <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
                <div className="container">
                    <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            
                        <Heading title="Offers Posts" />

                        <a style={{width: "100%", textAlign: "right", paddingBottom: "30px"}} href="/dashboard/offers/add">Add new post</a>

                        <OffersList />
                        
                    </div> 
                </div> 
            </div> 
       </>
    )
}