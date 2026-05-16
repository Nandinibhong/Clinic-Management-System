import React from "react";
const Biography = ({ imageUrl }) => {
  return (
    <div className="container biography">
      <div className="banner">
        <img src={imageUrl} alt=" Image" />
      </div>
      <div className="banner">
        <p>Biography</p>
        <h1>Who we are</h1>
        <p>
          The TRP Clinic Management System was created with a vision to
          transform healthcare delivery through innovation and efficiency. Built
          to support doctors, nurses, and administrative staff, the platform
          integrates patient records, appointment scheduling, and communication
          tools into one seamless experience. By reducing paperwork and
          automating routine tasks, TRP empowers healthcare professionals to
          focus on what matters most—providing compassionate, high‑quality care.
          With its user‑friendly design and reliable performance, the system
          stands as a trusted partner in modern healthcare, ensuring patients
          receive timely attention while clinics operate with greater precision
          and ease.
        </p>
      </div>
    </div>
  );
};
export default Biography;
