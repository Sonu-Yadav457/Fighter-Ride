import React from "react";
import { useState ,useRef} from "react";
import { api } from "../api/api.js";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/Footer.jsx";

const Ride = () => {
  let pickupRef = useRef("");
  let dropRef = useRef("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [formData, setFormData] = useState({
    pickup: pickup,
    drop: drop,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };
  const validate = () => {
    let newErrors = {};
    if (!formData.pickup.trim()) newErrors.pickup = "This field is required";
    if (!formData.drop.trim()) newErrors.drop = "This field is required";
    return newErrors;
  };
  const handleSubmit = async (e) => {
      e.preventDefault();
      const validationErrors = validate();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
      } else {
        setIsSubmitting(true);
        console.log("Form Data Submitted:", formData);
        try {
          const response = await api.post('/ride', formData);
          console.log("Ride Response:", response.data);
          pickupRef.current = "";
          dropRef.current = "";
          // alert("Ride Request Successful!");
        } catch (error) {
          console.error("Ride Request Error:", error);
          alert("Ride Request Failed. Please try again.");
        } finally {
          setIsSubmitting(false);
        }
      }
    };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-2">
        <Navbar />
        <form onSubmit={handleSubmit} className="space-y-6 mt-20">
            {/* Pickup Field */}
            <div className="mt-15">
              <label className="block text-sm font-medium text-gray-700 mb-1">Pickup</label>
              <input
                ref={pickupRef}
                type="text"
                name="pickup"
                value={formData.pickup}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition ${
                  errors.pickup ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                }`}
                placeholder="Enter pickup location"
              />
              {errors.pickup && <p className="text-red-500 text-xs mt-1">{errors.pickup}</p>}
            </div>

            {/* Drop Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Drop</label>
              <input
                type="text"
                name="drop"
                value={formData.drop}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition ${
                  errors.drop ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                }`}
                placeholder="Enter drop location"
              />
              {errors.drop && <p className="text-red-500 text-xs mt-1">{errors.drop}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? 'Requesting Ride...' : 'Request Ride'}
            </button>
          </form>
      </div>
      <Footer/>
    </>
  );
};

export default Ride;
