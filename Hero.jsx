import React from "react";
const Hero = ({ title, imageUrl }) => {
  return (
    <div className="hero container">
      <div className="banner">
        <h1>{title}</h1>
        <p>
          Welcome to the TRP Clinic Management System. Our platform is designed
          to streamline patient care, simplify scheduling, and provide
          healthcare professionals with the tools they need to deliver excellent
          service. Experience efficient, intuitive, and reliable care management
          all in one place.
        </p>
      </div>
      <div className="banner">
        <img src={imageUrl} alt="Hero Image" className="animated-image" />
        <span>
          <img src="/Vector.png" alt="Vector image not found " />
        </span>
      </div>
    </div>
  );
};
export default Hero;
