import React, { useState } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.svg"
import underline from "../../assets/nav_underline.svg"
import AnchorLink from 'react-anchor-link-smooth-scroll'
function Navbar() {
  const[menu, setMenu]=useState("About Me");
  return (
    <div className='Navbar'>
      <img src={logo} alt="" />
      <ul className='nav-menu'>
        <li><AnchorLink className="anchor-link" offset={50} href="#home"><p onClick={()=>setMenu("home")}>Home</p></AnchorLink> {menu==="home"?<img src={underline} alt="" />:<></>}</li>
        <li> <AnchorLink className="anchor-link" offset={50} href="#About Me"><p onClick={()=>setMenu("About Me")}>About Me</p></AnchorLink>{menu==="About Me"?<img src={underline} alt="" />:<></>}</li>
        <li><AnchorLink className="anchor-link" offset={50}href="#Services"><p onClick={()=>setMenu("Services")}>Services</p></AnchorLink>{menu==="Services"?<img src={underline} alt="" />:<></>}</li>
        <li><AnchorLink className="anchor-link" offset={50} href="#Portfolio"><p onClick={()=>setMenu("Portfolio")}>Portfolio</p></AnchorLink>{menu==="Portfolio"?<img src={underline} alt="" />:<></>}</li>
        <li><AnchorLink className="anchor-link" offset={50}href="#Contact"><p onClick={()=>setMenu("Contact")}>Contact</p></AnchorLink>{menu==="Contact"?<img src={underline} alt="" />:<></>}</li>
      </ul>
      <div className="nav-connect"><AnchorLink className="anchor-link" offset={50}href="#Contact"><p onClick={()=>setMenu("Contact")}> Connect With Me</p></AnchorLink>
       
      </div>
    </div>
  )
}

export default Navbar