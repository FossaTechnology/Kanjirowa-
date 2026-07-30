"use client";

import { Compass, Lightbulb, Blocks } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PrimaryAdvancedPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-5xl mx-auto px-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 border border-white/20 backdrop-blur-sm">
             <Compass className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Primary <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">(Classes 4-5)</span>
          </h1>
          <p className="text-white/80 max-w-2xl text-lg md:text-xl font-light">
            Transitioning towards independent thought and comprehensive conceptual understanding.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 lg:p-12">
           <h2 className="text-2xl font-bold font-heading text-primary mb-6">Fostering Independence</h2>
           <p className="text-zinc-600 leading-relaxed text-[15px] mb-8">
             As students enter Grades 4 and 5, structural complexity increases moderately to accommodate their growing cognitive abilities. The focus shifts towards structured learning routines, analytical reasoning, and applying concepts to real-world scenarios. It bridges the transition from play-based foundation elements into more robust academic pursuits.
           </p>
           
           <div className="grid sm:grid-cols-2 gap-6 mt-10">
              <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 flex gap-4 flex-col sm:flex-row items-start">
                 <Blocks className="w-8 h-8 text-secondary shrink-0" />
                 <div>
                    <h3 className="font-bold text-primary mb-2">Skill Building</h3>
                    <p className="text-sm text-zinc-600">Emphasis is actively laid on building literacy proficiency and mathematical problem-solving skills systematically.</p>
                 </div>
              </div>
              <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 flex gap-4 flex-col sm:flex-row items-start">
                 <Lightbulb className="w-8 h-8 text-secondary shrink-0" />
                 <div>
                    <h3 className="font-bold text-primary mb-2">Project Based Learning</h3>
                    <p className="text-sm text-zinc-600">Students begin participating in minor science exhibits, cultural projects, and collaborative group tasks.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
