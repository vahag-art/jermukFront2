import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import MylinkList from "./components/MylinkList";

export default function MylinkPage(){
    return(
        <> 
            <Navbar /> 

             <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
                <div className="container">
                    <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            
                        <Heading title="MylinkList Posts" />

                        <a style={{width: "100%", textAlign: "right", paddingBottom: "30px"}} href="/dashboard/mylink/add">Add new post</a>

                        <MylinkList />
                        
                    </div> 
                </div> 
            </div> 
       </>
    )
}