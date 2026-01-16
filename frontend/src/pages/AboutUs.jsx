import React from "react";
// 1. IMPORT YOUR IMAGE HERE (assuming it's in the same folder)
// Replace './hero-motorcycle.png' with your actual filename
import heroBg from "../assets/aboutBike.png"; 

import { 
  Navigation, 
  Users, 
  CloudRain, 
  Clock, 
  Calendar, 
  MapPin, 
  Cpu, 
  Zap, 
  ArrowRightLeft 
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

const AboutUs = () => {
  const autoFeatures = [
    { name: "Distance", icon: <Navigation size={20} />, desc: "Live route tracking via GPS APIs" },
    { name: "Weather", icon: <CloudRain size={20} />, desc: "Real-time weather surge monitoring" },
    { name: "Hour of Day", icon: <Clock size={20} />, desc: "Peak hour vs Off-peak analysis" },
    { name: "Weekend/Holiday", icon: <Calendar size={20} />, desc: "Automatic date-based price scaling" },
  ];

  const userFeatures = [
    { name: "Pickup Location", icon: <MapPin size={20} />, desc: "Your current starting point" },
    { name: "Drop Location", icon: <MapPin size={20} />, desc: "Your final destination" },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans">
        <Navbar/>
      
      {/* HERO SECTION WITH IMAGE BACKGROUND */}
      <section 
        className="relative h-[500px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        {/* Blue Tint Overlay to make text pop */}
        <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
            Smart Fare Intelligence
          </h1>
          <p className="text-white text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-md">
            We bridge the gap between Uber, Ola, and Rapido. Our Machine Learning model 
            analyzes live city data to tell you not just the current price, but the 
            <span className="text-blue-200"> best time to book.</span>
          </p>
        </div>
      </section>

      {/* Logic Breakdown Section (Remains the same Blue/White style) */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-4 uppercase tracking-tight">How Our ML Model Predicts Fares</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Column 1: User Inputs (Tick marks) */}
          <div className="bg-white p-8 rounded-2xl border-2 border-blue-50 shadow-xl shadow-blue-100/50">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Users size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 uppercase text-sm tracking-widest">User Provided</h3>
            </div>
            
            <div className="space-y-4">
              {userFeatures.map((f, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-xl bg-blue-50/50 border border-blue-100 hover:border-blue-300 transition-colors">
                  <div className="text-blue-600">{f.icon}</div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-blue-900">{f.name}</h4>
                  </div>
                  <div className="text-green-500 font-bold bg-green-50 px-3 py-1 rounded-full text-xs">USER INPUT</div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Auto-Calculated (Cross marks logic) */}
          <div className="bg-blue-900 p-8 rounded-2xl shadow-2xl shadow-blue-200">
            <div className="flex items-center gap-3 mb-8 text-white">
              <div className="bg-blue-500 p-2 rounded-lg">
                <Cpu size={24} />
              </div>
              <h3 className="text-2xl font-bold uppercase text-sm tracking-widest">ML Calculated (Live)</h3>
            </div>
            
            <div className="space-y-4">
              {autoFeatures.map((f, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="text-blue-300">{f.icon}</div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-white">{f.name}</h4>
                  </div>
                  <div className="text-blue-400 font-bold bg-blue-800/50 px-3 py-1 rounded-full text-xs uppercase tracking-tighter">AI Auto</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Impact Icons */}
      <section className="bg-blue-50 py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12 text-center">
            <div>
                <ArrowRightLeft className="text-blue-600 mx-auto mb-4" size={32} />
                <h4 className="font-bold text-blue-900 mb-2">Compare Prices</h4>
                <p className="text-slate-500 text-sm italic">Uber vs Ola vs Rapido in real-time.</p>
            </div>
            <div>
                <Zap className="text-blue-600 mx-auto mb-4" size={32} />
                <h4 className="font-bold text-blue-900 mb-2">ML Predictions</h4>
                <p className="text-slate-500 text-sm italic">Data-driven future cost forecasting.</p>
            </div>
            <div>
                <Navigation className="text-blue-600 mx-auto mb-4" size={32} />
                <h4 className="font-bold text-blue-900 mb-2">Fast Booking</h4>
                <p className="text-slate-500 text-sm italic">One-click redirection to ride apps.</p>
            </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default AboutUs;