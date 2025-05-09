import React from "react";
import CadenImage from "../assets/images/AboutUs/Caden.png";
import GracieImage from "../assets/images/AboutUs/Gracie.jpg";

const AboutUs = () => {
  return (
    <div className="container py-5 font-sans">
      <h1 className="text-center mb-4">About Us</h1>

      <div className="text-center mb-5">
        <p>
          We are students at Iowa State University. We created this project for
          our final assignment in COM S 3190: Construction of User Interfaces.
          We plan to add all of our future work features that we thought of when
          making the future works page in our midterm assignment.
        </p>
      </div>

      <div className="row justify-content-center">
        {/* Caden Timmerman */}
        <div className="col-md-4 text-center mb-4">
          <img
            src={CadenImage}
            alt="Caden Timmerman"
            className="img-fluid rounded-circle mb-3"
            style={{ width: "210px", height: "210px", objectFit: "cover" }}
          />
          <h3>Caden Timmerman</h3>
        </div>

        {/* Gracie Finger */}
        <div className="col-md-4 text-center mb-4">
          <img
            src={GracieImage}
            alt="Gracie Finger"
            className="img-fluid rounded-circle mb-3"
            style={{ width: "210px", height: "210px", objectFit: "cover" }}
          />
          <h3>Gracie Finger</h3>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
