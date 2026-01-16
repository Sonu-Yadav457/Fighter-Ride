import React, { useState } from "react";
import { api } from "../api/api.js";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/Footer.jsx";
import { MapPin, Navigation, ArrowRight, Circle, Sparkles, Car, Bike, Trophy } from "lucide-react";

const Ride = () => {
  const [formData, setFormData] = useState({ pickup: "", drop: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // New state to store ranked results
  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
    // Clear results if user starts changing locations to keep UI clean
    if(results) setResults(null);
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.pickup.trim()) newErrors.pickup = "Pickup location is required";
    if (!formData.drop.trim()) newErrors.drop = "Drop location is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setIsSubmitting(true);
      try {
        // API CALL SIMULATION
        const response = await api.post("/ride", formData);
        console.log("Ride Response:",formData)
        
        // LOGIC: Hardcoded prices as requested
        const rideData = [
          { id: 1, provider: "Ola", price: 30, type: "Mini", icon: <Car size={20}/> },
          { id: 2, provider: "Uber", price: 40, type: "UberGo", icon: <Car size={20}/> },
          { id: 3, provider: "Rapido", price: 50, type: "Bike", icon: <Bike size={20}/> },
        ];

        // RANKING LOGIC: Sort by price Low to High
        const sortedResults = rideData.sort((a, b) => a.price - b.price);
        
        // Artificial delay to simulate ML processing
        setTimeout(() => {
          setResults(sortedResults);
          setIsSubmitting(false);
        }, 1500);

      } catch (error) {
        console.error("Ride Request Error:", error);
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center px-4 pt-28 pb-12">
        <div className="max-w-xl w-full">
          
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-blue-900">Compare & Save</h1>
            <p className="text-slate-500 mt-2">Our ML model predicts the cheapest fare for your route.</p>
          </div>

          {/* Input Card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-blue-100 p-6 border border-blue-50 mb-8">
            <form onSubmit={handleSubmit} className="relative">
              <div className="absolute left-[19px] top-[40px] bottom-[105px] w-0.5 bg-slate-200 border-l border-dashed border-slate-400"></div>

              <div className="flex flex-col gap-4">
                {/* Pickup */}
                <div className="flex items-center gap-4">
                  <Circle className="text-blue-600 fill-blue-600 z-10 bg-white" size={12} />
                  <input
                    type="text"
                    name="pickup"
                    value={formData.pickup}
                    onChange={handleChange}
                    className="w-full pl-4 py-3 bg-slate-50 rounded-xl border border-transparent focus:border-blue-500 outline-none transition-all"
                    placeholder="Enter Pickup Location"
                  />
                </div>

                {/* Drop */}
                <div className="flex items-center gap-4">
                  <MapPin className="text-red-500 fill-red-500 z-10 bg-white" size={16} />
                  <input
                    type="text"
                    name="drop"
                    value={formData.drop}
                    onChange={handleChange}
                    className="w-full pl-4 py-3 bg-slate-50 rounded-xl border border-transparent focus:border-blue-500 outline-none transition-all"
                    placeholder="Enter Destination"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                       <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                       <span>ML Analyzing...</span>
                    </div>
                  ) : (
                    <>Compare & Predict Prices <ArrowRight size={20}/></>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* RESULTS SECTION - RANKING LOGIC */}
          {results && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center gap-2 mb-4 text-blue-900 font-bold px-2">
                <Sparkles size={20} className="text-blue-500" />
                <h2>AI Predicted Best Options</h2>
              </div>

              <div className="space-y-3">
                {results.map((ride, index) => (
                  <div 
                    key={ride.id} 
                    className={`relative overflow-hidden bg-white p-5 rounded-2xl border-2 flex items-center justify-between transition-all hover:shadow-md ${
                        index === 0 ? "border-blue-500 shadow-lg shadow-blue-100" : "border-gray-100"
                    }`}
                  >
                    {/* Rank Badge */}
                    <div className={`absolute top-0 left-0 px-3 py-1 text-[10px] font-black uppercase tracking-tighter rounded-br-lg ${
                        index === 0 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                    }`}>
                        Rank {index + 1}
                    </div>

                    <div className="flex items-center gap-4 mt-2">
                        <div className={`p-3 rounded-xl ${index === 0 ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'}`}>
                            {ride.icon}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-gray-900">{ride.provider}</h3>
                                {index === 0 && (
                                    <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold">CHEAPEST</span>
                                )}
                            </div>
                            <p className="text-xs text-gray-400">{ride.type} • Predicted Fare</p>
                        </div>
                    </div>

                    <div className="text-right">
                        <div className="text-2xl font-black text-blue-900">
                            ₹{ride.price}
                        </div>
                        <button className={`mt-1 text-xs font-bold px-4 py-1.5 rounded-lg transition-all ${
                             index === 0 ? "bg-blue-600 text-white" : "bg-white border border-gray-200 text-gray-600"
                        }`}>
                            Book
                        </button>
                    </div>
                    
                    
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Ride;