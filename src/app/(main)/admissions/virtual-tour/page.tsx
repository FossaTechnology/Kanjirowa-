"use client";

import { PlayCircle, Map } from "lucide-react";
import Link from "next/link";

export default function VirtualTourPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <Map className="w-16 h-16 text-secondary mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
            Virtual <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Campus Tour</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light">
            Explore the state-of-the-art facilities and expansive grounds of Kanjirowa from the comfort of your home.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
         <div className="bg-white p-4 rounded-3xl shadow-2xl border border-zinc-100">
            <div className="w-full aspect-video bg-zinc-900 rounded-2xl relative flex items-center justify-center overflow-hidden group cursor-pointer">
               {/* Background Placeholder */}
               <div className="absolute inset-0 bg-[#0d47a1]/20 mix-blend-overlay z-10" />
               <div className="absolute inset-0 bg-[url('/hero-2.png')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" />
               
               {/* Play Button Overlay */}
               <div className="relative z-20 w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50 group-hover:bg-secondary group-hover:border-secondary transition-colors duration-500">
                  <PlayCircle className="w-12 h-12 text-white ml-2" />
               </div>
            </div>
         </div>
         
         <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-primary font-heading mb-4">Want to see it in person?</h3>
            <p className="text-zinc-500 mb-8 max-w-xl mx-auto">
               We welcome parents and students to visit our campus. Schedule a guided physical tour with our administrative team.
            </p>
            <Link href="/contact" className="inline-flex px-8 py-3 bg-primary text-white rounded-full font-bold hover:bg-secondary transition-colors shadow-lg">
               Schedule a Visit
            </Link>
         </div>
      </div>
    </div>
  );
}
