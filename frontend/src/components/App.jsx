import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.css";
import Artists from "./Artists";
import AddArtists from "./AddArtists";
import ConfirmInfo from "./ConfirmInfo";
import AboutUs from "./AboutUs";
import Admin from "./Admin";
import Login from "./Login"; // Separate Login component
import Signup from "./Signup"; // Separate Signup component
import NavBar from "./NavBar";
import UpdateArtist from "./UpdateArtist";

const App = () => {
  const [step, setStep] = useState("artists");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [userInfo, setUserInfo] = useState({
    id: 0,
    username: "",
    email: "",
    password: "",
    isAdmin: 0,
    isLoggedIn: 0,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [artistInfo, setArtistInfo] = useState({
    id: 0,
    name: "",
    description: "",
    genre: "",
    url: null,
    topSongs0: "",
    topSongs1: "",
    topSongs2: "",
    submittedBy: "",
    adminSubmission: "",
  });

  const [searchTerm, setSearchTerm] = useState("");

  // Handle logout
  const handleLogout = () => {
    setUserInfo({
      id: 0,
      username: "",
      email: "",
      password: "",
      isAdmin: 0,
      isLoggedIn: 0, // User is logged out
    });
    setStep("login"); // Redirect to login page after logout
  };

  return (
    <div className="app-container">
      <NavBar setStep={setStep} />

      {/* Conditionally render Login or Signup components based on the current step */}
      {step === "login" && (
        <Login
          userInfo={userInfo}
          setUserInfo={setUserInfo}
          setStep={setStep}
        />
      )}

      {step === "signup" && (
        <Signup
          userInfo={userInfo}
          setUserInfo={setUserInfo}
          setStep={setStep}
        />
      )}

      {step === "artists" && (
        <Artists
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          artistInfo={artistInfo}
          setArtistInfo={setArtistInfo}
          userInfo={userInfo}
          setStep={setStep}
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
        />
      )}

      {step === "add" && (
        <AddArtists
          userInfo={userInfo}
          artistInfo={artistInfo}
          setArtistInfo={setArtistInfo}
          setStep={setStep}
        />
      )}

      {step === "update" && (
        <UpdateArtist
          setStep={setStep}
          artistInfo={artistInfo}
          setArtistInfo={setArtistInfo}
          userInfo={userInfo}
        />
      )}

      {step === "confirm" && (
        <ConfirmInfo
          artistInfo={artistInfo}
          userInfo={userInfo}
          setArtistInfo={setArtistInfo}
          setStep={setStep}
        />
      )}

      {step === "admin" && (
        <Admin
          userInfo={userInfo}
          setUserInfo={setUserInfo}
          artistInfo={artistInfo}
          setArtistInfo={setArtistInfo}
          setStep={setStep}
        />
      )}

      {step === "about" && <AboutUs setStep={setStep} />}

      {/* Show Logout button if the user is logged in */}
      {/* {userInfo.isLoggedIn === 1 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )} */}
    </div>
  );
};

export default App;
