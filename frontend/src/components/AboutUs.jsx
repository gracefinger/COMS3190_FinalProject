import { useEffect} from "react";
import CadenImage from "../assets/images/AboutUs/Caden.png";
import GracieImage from "../assets/images/AboutUs/Gracie.jpg";

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "2rem",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <h1 style={{ textAlign: "center" }}>About Us</h1>

      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <p>
          We are students at Iowa State University. We created this project for
          our final assignment in COM S 3190: Construction of User Interfaces.
          We plan to add all of our future work features that we thought of when
          making the future works page in our midterm assignment.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginTop: "2rem",
        }}
      >
        {/* Caden Timmerman */}
        <div style={{ textAlign: "center", width: "200px" }}>
          <div style={{ marginBottom: "1rem" }}>
            <img
              src={CadenImage}
              alt="Caden Timmerman"
              style={{
                width: "210px",
                height: "210px",
                objectFit: "cover",
                marginBottom: "1rem",
              }}
            />
          </div>
          <h3>Caden Timmerman</h3>
        </div>

        {/* Gracie Finger */}
        <div style={{ textAlign: "center", width: "200px" }}>
          <div style={{ marginBottom: "1rem" }}>
            <img
              src={GracieImage}
              alt="Person 2"
              style={{
                width: "210px",
                height: "210px",
                objectFit: "cover",
                marginBottom: "1rem",
              }}
            />
          </div>
          <h3>Gracie Finger</h3>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
