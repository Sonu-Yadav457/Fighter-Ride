import React from 'react';
import { 
  Headset, 
  MessageSquare, 
  HelpCircle, 
  Users, 
  ArrowRight 
} from 'lucide-react';

const HelpSection = () => {
  const helpCards = [
    {
      title: "Compare Ride Fares",
      description: "Talk to our sales team about implementing Go Water for your municipality or society.",
      linkText: "compare fares",
      icon: <Headset className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Contact Support",
      description: "Submit a request to get help from our technical water management experts.",
      linkText: "Contact support",
      icon: <MessageSquare className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "How It Works",
      description: "Read helpful articles, watch tutorials, and get started with the Go Water platform.",
      linkText: "Explore",
      icon: <HelpCircle className="w-8 h-8 text-blue-600" />,
    }
  ];

  return (
    <section className="relative bg-slate-50 pb-20">
      {/* Dark Header Section */}
      <div className="bg-gradient-to-br  from-blue-300 to-white via-blue-400 pt-20 pb-40 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          How can we help?
        </h2>
        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
          Get in touch and let us know how we can help you optimize your Rides.
        </p>
      </div>

      {/* Cards Container - Overlapping the header */}
      <div className="max-w-7xl mx-auto px-6 -mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-30">
          {helpCards.map((card, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 flex flex-col items-start transition-transform hover:-translate-y-2 duration-300"
            >
              {/* Icon */}
              <div className="mb-6 p-3 bg-blue-50 rounded-2xl">
                {card.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-blue-950 mb-4">
                {card.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                {card.description}
              </p>

              {/* Link */}
              <a 
                href="#" 
                className="group flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-700 transition-colors"
              >
                {card.linkText}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HelpSection;