import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Hero from "./components/Hero";
import RoomsList from "./components/RoomsList";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function Rooms() {
  return (
    <>
        <Navbar />

        <Hero />

        <BeSearchForm />

        <Lines /> 
        <Myoffers />
        <RoomsList /> 

        <Footer />
    </>
  );
}

export default Rooms;