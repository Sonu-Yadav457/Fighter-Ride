import React, { useState } from 'react';
import { Droplets, Menu, X } from 'lucide-react';
import {useNavigate} from 'react-router-dom';
import { Link } from 'react-router-dom';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About us', href: '/aboutus' },
    { name: 'Ride', href: '/ride' },
    { name: 'Contact', href: '/contact' },
  ];
    const handleGetStarted=()=>{
        navigate('/ride');
    }

  return (
    <nav className="fixed top-0 left-0 w-full py-4 px-6 md:px-12 flex items-center justify-between bg-white z-50 shadow">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Droplets className="text-white w-6 h-6" />
        </div>
        <span className="text-2xl font-bold text-slate-800 tracking-tight">Fighter Ride</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link key={link.name} to={link.href} className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
            {link.name}
          </Link>
        ))}
        <button className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg transition-all transform hover:-translate-y-0.5" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>

      {/* Mobile Toggle Button */}
      <div className="lg:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col p-6 gap-4 lg:hidden animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.href} className="text-lg text-gray-700 font-medium">
              {link.name}
            </Link>
          ))}
          <button className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-3 rounded-xl font-semibold w-full mt-2" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;