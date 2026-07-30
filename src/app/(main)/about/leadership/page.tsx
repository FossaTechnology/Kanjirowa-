"use client";

import { UserCircle2, Mail, Phone } from "lucide-react";
import Image from "next/image";

export default function LeadershipPage() {
  const board = [
    { name: "Mr. Ambika Prasad Paudel", role: "Executive Chairman", desc: "Visionary leader guiding the strategic expansion and physical infrastructural development of Kanjirowa." },
    { name: "Mr. Mahendra Khanal", role: "Executive Director", desc: "Driving academic growth and holistic transformation for Kanjirowa National Secondary School over the past two decades." },
    { name: "Mr. Ranjeet Thapa", role: "Principal", desc: "Empowering students with necessary knowledge, value systems, and discipline to become responsible global citizens." },
    { name: "Mr. Kedar Karki", role: "Director", desc: "Overseeing key operational strategies and ensuring the smooth day-to-day administrative functions of the school." }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Leadership</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Meet the Management Board behind Kanjirowa's vision, growth, and commitment to educational excellence.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 -mt-10 relative z-20">
        
        {/* Core Board Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {board.map((member, i) => (
             <div key={i} className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500 border border-zinc-100 flex flex-col items-center text-center p-8 relative">
                
                {/* Accent Header */}
                <div className="absolute top-0 inset-x-0 h-2 bg-linear-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                
                {/* Photo Placeholder */}
                <div className="w-32 h-32 rounded-full mb-6 bg-zinc-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center text-zinc-300 relative group-hover:border-primary/20 transition-colors">
                   <UserCircle2 className="w-20 h-20" />
                </div>
                
                <h3 className="text-xl font-bold text-primary font-heading mb-1">{member.name}</h3>
                <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">{member.role}</p>
                <div className="w-12 h-px bg-zinc-200 mb-4" />
                
                <p className="text-zinc-500 text-[15px] leading-relaxed mb-6 font-light">
                   {member.desc}
                </p>

                {/* Social Links Placeholder */}
                <div className="mt-auto flex gap-3">
                   <a href="#" className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-colors border border-zinc-100"><Phone className="w-4 h-4" /></a>
                   <a href="#" className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-secondary hover:text-white transition-colors border border-zinc-100"><Mail className="w-4 h-4" /></a>
                </div>
             </div>
           ))}
        </div>

      </div>
    </div>
  );
}
