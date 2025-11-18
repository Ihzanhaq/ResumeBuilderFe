import React from "react";
import { FaEnvelope, FaInstagram, FaLinkedin, FaMobile, FaPhone, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg text-light">
      <div className="text-center  p-5">
        <h4>Contact Us</h4>
        <h6>
          <FaEnvelope /> rbuilder@gmail.com
        </h6>
        <h6>
          <FaMobile /> 9898989898
        </h6>
        <br />
        <h5>Connect with Us</h5>
        <div className="d-flex justify-content-center align-items-center gap-3 fs-4">
          <FaWhatsapp />
          <FaInstagram />
          <FaLinkedin />
        </div>
        <p className="mt-3 fst-italic">Designed & built with ❤️ using React</p>
      </div>
    </div>
  );
};

export default Footer;
