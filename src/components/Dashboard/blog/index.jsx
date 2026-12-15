import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import BlogList from "./components/BlogList";

export default function BlogPage(){
    return(
        <> 
            <Navbar /> 

             <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
                <div className="container">
                    <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            
                        <Heading title="Blog Posts" />

                        <a style={{width: "100%", textAlign: "right", paddingBottom: "30px"}} href="/dashboard/blog/add">Add new post</a>

                        <BlogList />
                        
                    </div> 
                </div> 
            </div> 
       </>
    )
}