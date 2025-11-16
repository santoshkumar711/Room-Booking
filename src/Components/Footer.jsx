import React from "react";

const Footer = () => {
  return (
    <footer className= "bg-dark text-light pt-4 pb-3 mt-0">

      <div className= "container">

        <div className= "row">

          <div className= "col-md-4 mb-3">
            <h5>About Hotel</h5>
            <p>
              Experience luxury rooms, premium service, and world-className=  hospitality.
            </p>
          </div>

          <div className= "col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className= "list-unstyled">
              <li>Home</li>
              <li>Rooms</li>
              <li>Booking</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className= "col-md-4 mb-3">
            <h5>Contact</h5>
            <p>📍 New Delhi, India</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 info@hotel.com</p>
          </div>

        </div>

        <div className= "text-center border-top pt-3 mt-3">
          © {new Date().getFullYear()} Luxury Hotel — All Rights Reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;
