import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, CheckCircle, ArrowRight } from 'lucide-react';
import Img from '../assets/ride.png'
import { useNavigate } from 'react-router';

const HeroSection = () => {
  const navigate = useNavigate();
  const handlePricing = () =>{
    // navigate('/pricing')
  }
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col lg:flex-row items-center overflow-hidden bg-white px-6 md:px-12 py-12 lg:py-0 mt-8">
      
      {/* --- MOBILE ATTRACTION ELEMENTS (Visible only on small screens) --- */}
      <div className="lg:hidden absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Gradient Blob 1 */}
        <motion.div 
          animate={{ x: [0, 30, 0], y: [0, 50, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400/20 blur-3xl rounded-full"
        />
        {/* Animated Gradient Blob 2 */}
        <motion.div 
          animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 -right-20 w-80 h-80 bg-blue-600/10 blur-3xl rounded-full"
        />
        {/* Floating Droplets (Mobile specific decoration) */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 right-10 text-blue-200"
        >
          <Droplets size={40} />
        </motion.div>
      </div>

      {/* --- Left Content Column --- */}
      <div className="w-full lg:w-1/2 z-10 text-center lg:text-left">
        {/* Feature Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full text-blue-600 font-bold text-xs uppercase tracking-widest mb-6"
        >
          <CheckCircle size={14} /> #1 Real-time fare comparision
        </motion.div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-950 leading-tight mb-6">
          Rapid Ride <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">Provider</span>
        </h1>
        
        <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
          Fighter Ride is a trusted platform which gives you real-time fare comparision Service of Ola, Uber and Rapido
        </p>

        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
          <button className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-200 hover:scale-105 transition-all flex items-center justify-center gap-2">
            Have A Ride <ArrowRight size={20} />
          </button>
          <button className="border-2 border-slate-300 text-slate-600 px-8 py-4 rounded-xl font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all" onClick={handlePricing}>
            Support
          </button>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col items-center lg:items-start">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Trust Line</p>
          <p className="text-gray-500 font-medium italic text-sm">
            "Trusted by over 10,000+ users worldwide for reliable and affordable rides."
          </p>
        </div>
      </div>

      {/* --- Right Design Column (Desktop Only) --- */}
      <div className="hidden lg:flex w-1/2 h-full absolute right-0 top-0 items-center justify-center">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-400 to-white"
          style={{ clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        ></div>
        
        {/* Your Illustration Code Here */}
        <div className="relative z-20">
           <img src={Img} alt="HeroSectionPiC" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;