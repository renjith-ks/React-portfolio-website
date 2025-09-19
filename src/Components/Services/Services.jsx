import React from 'react'
import './Services.css'
import theme from "../../assets/theme_pattern.svg";
import services_data from '../../assets/services_data'
import arrow_icons from "../../assets/arrow_icon.svg"
function Services() {
  return (
    <div id="Services" className='Services'>
      <div className="service-title">
        <h1>My Services</h1>
        <img src={theme} alt="" />
      </div>
      <div className="service-container">
         {services_data.map((service, index)=>{
          return <div key={index} className='services-format'>
                  <h3>{service.s_no}</h3>
                  <h2>{service.s_name}</h2>
                  <p>{service.s_desc}</p>
                  <div className='services-read'>
                    <p>Read More</p>
                    <img src={arrow_icons} alt="" />
                  </div>
          </div>
         })}
      </div>
    </div>
  )
}

export default Services