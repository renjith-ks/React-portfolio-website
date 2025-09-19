import React from 'react'
import "./Hero.css"
import profile from "../../assets/profile_img.svg"
import AnchorLink from 'react-anchor-link-smooth-scroll'
function Hero() {
  return (
    <div id="home" className='hero'>
      <img src={profile} alt="" />
      <h1><span>I'm Alex Bennett,</span> frontend developer based in USA.</h1>
     
     <p>I am a frontend developer from California, USA with 10 years of experience in multiple companies like Microsoft, Tesla and Apple.</p>
     <div className="hero-button">
      <div className='hero-connect'> <AnchorLink className="anchor-link" offset={50}href="#Contact"> Connect With Me</AnchorLink></div>
      <div className='hero-resume'>My resume</div>
     </div>
    </div>
  )
}

export default Hero