import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import Navbar from '../components/navbar.jsx';
import Footer from './../components/Footer.jsx';

const Contact = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Animated Background Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], x: [0, -50, 0] }}
          transition={{ duration: 12, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 -left-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60 -z-10"
        />

        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-6">
              Let's Start a <span className="text-blue-600">Conversation</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Have questions about fare comparison? Our team is ready to help you 
              scale your operations with smart technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Side: Contact Info */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <motion.div variants={itemVariants} className="flex items-start gap-5 p-6 rounded-2xl bg-blue-50/50 border border-blue-100">
                <div className="bg-blue-600 p-3 rounded-xl text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-950 text-xl">Call Us</h3>
                  <p className="text-gray-600">24 x 7</p>
                  <p className="text-blue-600 font-semibold mt-1">+91 8257598659</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-start gap-5 p-6 rounded-2xl bg-blue-50/50 border border-blue-100">
                <div className="bg-blue-600 p-3 rounded-xl text-white">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-950 text-xl">Email Us</h3>
                  <p className="text-gray-600">Our team is here to help.</p>
                  <p className="text-blue-600 font-semibold mt-1">support@fighterrider.in</p>
                </div>
              </motion.div>

              

              {/* Live Chat Suggestion */}
              <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-xl shadow-blue-200">
                <MessageCircle size={40} className="mb-4 opacity-80" />
                <h3 className="text-2xl font-bold mb-2">Need urgent help?</h3>
                <p className="mb-6 opacity-90">Our live chat support is available 24/7 for technical emergencies.</p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold hover:bg-blue-50 transition-colors">
                  Start Live Chat
                </button>
              </motion.div>
            </motion.div>

            {/* Right Side: Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl shadow-blue-900/10 border border-gray-50"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-950">First Name</label>
                    <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-950">Last Name</label>
                    <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-950">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-950">Inquiry Type</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all">
                    <option>OLA - Fair</option>
                    <option>RAPIDO - Fair</option>
                    <option>UBER - Fair</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-950">Message</label>
                  <textarea rows="4" placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  Send Message <Send size={20} />
                </motion.button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;