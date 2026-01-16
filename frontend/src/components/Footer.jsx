import React from "react";
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "Ride", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Contact", href: "#" },
  ];

  const services = [
    { name: "Real-Time Fare Comparison", href: "#" },
    { name: "Pickup & Drop Intelligence", href: "#" },
    { name: "Direct Booking Redirect", href: "#" },
    { name: "Trust & Safety Services", href: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Car className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Fighter <span className="text-indigo-500">Ride</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Providing safe, reliable, and affordable rides at the tap of a button. Your journey, our priority.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-indigo-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-indigo-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-indigo-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-indigo-500 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-indigo-500 hover:translate-x-1 transition-all inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Our Services</h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="hover:text-indigo-500 hover:translate-x-1 transition-all inline-block">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Stay Updated</h3>
            <p className="text-sm text-gray-400 mb-4">Subscribe to get the latest offers and ride news.</p>
            <form className="flex flex-col space-y-3">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:border-indigo-500 text-white transition-colors"
                />
                <button className="absolute right-2 top-2 bg-indigo-600 p-1.5 rounded-md hover:bg-indigo-700 transition-colors">
                  <ArrowRight size={18} className="text-white" />
                </button>
              </div>
            </form>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-indigo-500" />
                <span>support@fighterride.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-indigo-500" />
                <span>+91 8768687029</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} FighterRide Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;