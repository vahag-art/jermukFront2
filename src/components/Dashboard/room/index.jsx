import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import RoomsLists from "./components/RoomLists";

function DashboardRoom() {
  return (
    <>
        <Navbar /> 


        <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
          <div className="container">
            <div className="az-content-body pd-lg-l-40 d-flex flex-column">

                <Heading title="Rooms" />

                <a style={{width: "100%", textAlign: "right", paddingBottom: "30px"}} href="/dashboard/rooms/add">Add new room</a>

                <RoomsLists />


              </div> 
          </div> 
        </div> 


    </>
  )
}

export default DashboardRoom;