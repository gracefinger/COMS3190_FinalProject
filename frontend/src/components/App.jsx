import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.css";
import Artists from './Artists'
import AddArtists from './AddArtists'
import ConfirmInfo from './ConfirmInfo'
import AboutUs from './AboutUs'
import Admin from './Admin'
import LoginSignup from './LoginSignup'
import NavBar from './NavBar'
import UpdateArtist from './UpdateArtist';

const App = () => {
  const [step, setStep] = useState("artists");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [userInfo, setUserInfo] = useState({
    id: 0, 
    username: "gracie", 
    email: "laidbvldjbv", 
    password: "1234", 
    isAdmin: true, 
    isLoggedIn: true,
  });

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
    adminSubmission: ""
  });

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="app-container">
      <NavBar setStep={setStep}/>
      {step === "login" && <LoginSignup userInfo={userInfo} setUserInfo={setUserInfo} setStep={setStep}/>}
      {step === "artists" && <Artists searchTerm={searchTerm} setSearchTerm={setSearchTerm} artistInfo={artistInfo} setArtistInfo={setArtistInfo} userInfo={userInfo} setStep={setStep} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre}/>}
      {step === "add" && <AddArtists userInfo={userInfo} artistInfo={artistInfo} setArtistInfo={setArtistInfo} setStep={setStep}/>}
      {step === "update" && <UpdateArtist setStep={setStep} artistInfo={artistInfo} setArtistInfo={setArtistInfo} userInfo={userInfo}/>}
      {step === "confirm" && <ConfirmInfo artistInfo={artistInfo} userInfo={userInfo} setArtistInfo={setArtistInfo} setStep={setStep}/>}
      {step === "admin" && <Admin userInfo={userInfo} setUserInfo={setUserInfo} artistInfo={artistInfo} setArtistInfo={setArtistInfo} setStep={setStep}/>}
      {step === "about" && <AboutUs setStep={setStep}/>}
    </div>
  )
}

export default App
