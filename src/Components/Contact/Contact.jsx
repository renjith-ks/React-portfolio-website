import React from "react";
import "./Contact.css";
import theme from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import location from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";
function Contact() {
  return (
    <div id="Contact" className="Contact">
      <div className="Contact-title">
        <h1>Get in touch</h1>
        <img src={theme} alt="" />
      </div>
      <div className="Contact-section">
        <div className="Contact-left">
          <h1>Let's talk</h1>

          <p>
            I'm currently available to take on new projects, so feel free to
            send me a message about anything that you wants me to work on. You
            can contact me anytime.
          </p>
          <div className="Contact-details">
            <div className="Contact-detail">
              <img src={mail_icon} alt="" />
              <p>alex1663@gmail.com</p>
            </div>
            <div className="Contact-detail">
              <img src={call_icon} alt="" />
              <p>+77-665-632</p>
            </div>
            <div className="Contact-detail">
              <img src={location} alt="" />
              <p>CA, United States</p>
            </div>
          </div>
        </div>
        <form action="" className="Contact-right">
          <label htmlFor="">Your Name</label>
          <input type="text" name="" id=""  placeholder="Enter Your name"/>
                    <label htmlFor="">Email</label>
          <input type="email" name="" id=""  placeholder="Enter Your email"/>
                    <label htmlFor="">Write your message here</label>
<textarea name="message" rows="8" placeholder="Enter your message"></textarea>
<button className="Contact-submit">Submit now</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
