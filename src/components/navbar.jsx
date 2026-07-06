import './navbar.css'
import { useState } from "react"
export default function NavBar(){
    const [hover,sethover]=useState(false)
    return(
        <>
        <div className="navbar">
            <nav>
                <div className="nav-logo">Evolution</div>
            <div className="nav-links">
              <a href="" >home </a>
              
              <a href=""  >explore</a>
              <a href="">About</a>
              <a href="" className="contact"  >contact</a>
              </div>
            </nav>
        </div>
        </>
    )
}