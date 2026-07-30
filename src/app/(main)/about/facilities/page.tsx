"use client";

import { Monitor, Bus, Microscope, Library, Wifi, Coffee } from "lucide-react";

export default function FacilitiesPage() {
  const facilities = [
    {
      title: "Computer Lab",
      icon: Monitor,
      desc: "Our computer lab is equipped with a large number of PCs running the latest software and technologies, all connected to a high-speed broadband internet connection available round the clock."
    },
    {
      title: "Science Laboratories",
      icon: Microscope,
      desc: "Laboratories play a crucial role in modern science and technical education. Kanjirowa prides itself on its high-tech laboratories which offer students ample opportunities to study and experiment with different equipment."
    },
    {
      title: "Transportation",
      icon: Bus,
      desc: "Kanjirowa operates its own fleet of comfortable, well-maintained buses that ply through major routes across Kathmandu, Lalitpur, and Bhaktapur to safely transport day scholars."
    },
    {
      title: "Library & E-Library",
      icon: Library,
      desc: "A well-managed library featuring special collections of material, quiet study spaces ('cat holes'), and a fully equipped e-library zone."
    },
    {
      title: "Wi-Fi Campus",
      icon: Wifi,
      desc: "Secure, high-speed wireless connectivity available across the premises to support digital learning and research."
    },
    {
      title: "Cafeteria",
      icon: Coffee,
      desc: "A hygienic and spacious cafeteria providing nutritious meals and refreshments for all students and staff during breaks."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header Banner */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/hero-1.png')] bg-cover bg-center mix-blend-overlay" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Campus <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Facilities</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Modern infrastructure supporting holistic development, academic rigor, and a superior student experience.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {facilities.map((fac, i) => (
             <div key={i} className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-zinc-100 flex flex-col p-8 lg:p-10 hover:-translate-y-2 relative">
                
                {/* Decorative background icon */}
                <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                   <fac.icon className="w-64 h-64 text-primary" />
                </div>
                
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-8 group-hover:bg-secondary group-hover:text-white transition-colors">
                   <fac.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-primary font-heading mb-4 relative z-10">{fac.title}</h3>
                
                <p className="text-zinc-600 text-[15px] leading-relaxed relative z-10">
                   {fac.desc}
                </p>
                
             </div>
           ))}
        </div>

      </div>
    </div>
  );
}
