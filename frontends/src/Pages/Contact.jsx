import React from "react";
import "./Contact.css";
const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-us">
        <p>
          Contact <span>US</span>
        </p>
      </div>
      <div className="contact-image">
        <img src="Images/doctor-consultation.png" alt="" />
      </div>
      <div className="contact-details">
        <p>Our Offices</p>
        <p>
          1009 Wagtail Bend <br />
          Hazyview{" "}
        </p>
        <p>
          tel: 093-223-3940 <br />
          Email:Brown@gmail.com
        </p>
        <p>Next-Gen Medical</p>
        <p>Learn more about our team</p>
        <div className="button">
          <button>Explore Jobs</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
