import React from "react";
import Navbar from "../components/navbar.jsx";
import HeroSection from "../components/HeroSection.jsx";
import Footer from "../components/Footer";
import HelpSection from "../components/HelpSection.jsx";
import AppChat from "../components/OndemandChatbot.jsx";
const Home = () => {
  return (
    <>
      <div className="min-h-screen font-sans">
        <Navbar />
        <HeroSection />
        <HelpSection/>
        <Footer/>
        {/* Chatbot rendered fixed at bottom right */}
        <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
          <AppChat />
        </div>
      </div>
    </>
  );
};

export default Home;
