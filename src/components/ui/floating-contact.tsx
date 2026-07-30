"use client";

import { useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";
import { FaWhatsapp, FaFacebookMessenger } from "react-icons/fa";

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Options Menu */}
      <div 
        className={`flex flex-col gap-3 mb-4 transition-all duration-300 origin-bottom ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/9779801234567"
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative group"
          aria-label="Contact on WhatsApp"
        >
          <FaWhatsapp className="w-6 h-6" />
          <span className="absolute right-14 bg-black/80 text-white text-xs px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Message on WhatsApp
          </span>
        </a>

        {/* Facebook Messenger Button */}
        <a 
          href="https://m.me/KanjirowaNationalSchool"
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#0084FF] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative group"
          aria-label="Message on Facebook Messenger"
        >
          <FaFacebookMessenger className="w-5 h-5" />
          <span className="absolute right-14 bg-black/80 text-white text-xs px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat on Messenger
          </span>
        </a>

        {/* Direct Call Button */}
        <a 
          href="tel:+977015100433"
          className="w-12 h-12 bg-[#0d47a1] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative group"
          aria-label="Call Directly"
        >
          <Phone className="w-5 h-5" />
          <span className="absolute right-14 bg-black/80 text-white text-xs px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Call 01-5100433
          </span>
        </a>
      </div>

      {/* Main Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#d32f2f] text-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(211,47,47,0.4)] hover:bg-[#b71c1c] active:scale-95 transition-all duration-300 z-50"
        aria-label="Toggle Contact Menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
