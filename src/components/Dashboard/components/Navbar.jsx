"use client"
import { adminNavbarItems } from "@/data/data";
import { SignOutButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

export default function Navbar(){
  const pathname = usePathname(); 

  const last = pathname.split("/").pop(); // Get the last part of the URL


    return(
        <div className="az-header">
        <div className="container">
          <div className="az-header-left">
            <a href="/dashboard" className="az-logo" style={{textTransform: 'capitalize'}}>
              <span /> Moselle
            </a>
            <a href="" id="azMenuShow" className="az-header-menu-icon d-lg-none">
              <span />
            </a>
          </div>
          {/* az-header-left */}
          <div className="az-header-menu">
            <div className="az-header-menu-header">
              <a href="/" className="az-logo">
                <span /> Moselle
              </a>
              <a href="" className="close">
                ×
              </a>
            </div>
            {/* az-header-menu-header */}
            <ul className="nav">
              {
                adminNavbarItems.map((item, index) => (
                    <li className={`nav-item  ${last == item.link || (last == "dashboard" && index==0) ? "active" : ""} `} key={index}>
                      <a href={"/dashboard/" + item.link} className="nav-link"> 
                        {item.name}
                      </a>
                    </li> 
                ))
              }


            </ul>
          </div>
          {/* az-header-menu */}
          <div >

            <SignOutButton redirectUrl={typeof window !== 'undefined' ? window.location.pathname : "/dashboard"} className="nav-link signOut" style={{fontSize: "18px", border: "none", background: "none" }}> 
             SignOut 
            </SignOutButton>
          </div> 
        </div> 
      </div>
      
    )
}