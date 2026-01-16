import React from "react";
import Navbar from "../components/navbar.jsx";
import HeroSection from "../components/HeroSection.jsx";
import Footer from "../components/Footer";
// import HelpSection from "./HelpSection";
const Home = () => {
  return (
    <>
      <div className="min-h-screen font-sans">
        <Navbar />
        <HeroSection />
        {/* <HelpSection/> */}
        <Footer/>
      </div>
    </>
  );
};

export default Home;
