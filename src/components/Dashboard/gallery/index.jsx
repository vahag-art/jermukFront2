import Navbar from "../components/Navbar";
import GalleryList from "./components/GalleryList";
import Heading from "../components/heading";

export default function GalleryDashboard(){
    return(
        <> 
            <Navbar /> 
            <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
                <div className="container">
                    <div className="az-content-body pd-lg-l-40 d-flex flex-column">
                        <Heading title="Gallery" />
                        <GalleryList />
                    </div>
                </div>
            </div>
        </>
    )
}