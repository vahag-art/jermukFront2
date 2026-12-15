import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import FacilityLists from "./components/FacilityLists";

function DashboardRoom() {
  return (
    <>
        <Navbar /> 


        <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
          <div className="container">
            <div className="az-content-body pd-lg-l-40 d-flex flex-column">

                <Heading title="Facilities" />


                <a style={{width: "100%", textAlign: "right", paddingBottom: "30px"}} href="/dashboard/facilities/add">Add new facility</a>

                <FacilityLists />
                  

              </div> 
          </div> 
        </div> 


    </>
  )
}

export default DashboardRoom;