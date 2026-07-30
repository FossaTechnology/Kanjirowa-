"use client";

import { Puzzle, Star, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PrimaryFoundationPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-5xl mx-auto px-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 border border-white/20 backdrop-blur-sm">
             <Puzzle className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Primary <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">(Classes 1-3)</span>
          </h1>
          <p className="text-white/80 max-w-2xl text-lg md:text-xl font-light">
            Our foundation stage focuses on joyful, experiential learning, nurturing young minds to explore their world with curiosity.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 lg:p-12">
           <h2 className="text-2xl font-bold font-heading text-primary mb-6">Building the Foundation</h2>
           <p className="text-zinc-600 leading-relaxed text-[15px] mb-8">
             Grades 1 through 3 at Kanjirowa are designated to foster an initial love for learning. The curriculum is heavily integrated with arts, crafts, and interactive storytelling. We utilize a highly engaging thematic approach where students learn core mathematical and linguistic concepts through play-based and inquiry-based activities.
           </p>
           
           <div className="grid sm:grid-cols-2 gap-6 mt-10">
              <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 flex gap-4">
                 <Star className="w-8 h-8 text-secondary shrink-0" />
                 <div>
                    <h3 className="font-bold text-primary mb-2">Holistic Development</h3>
                    <p className="text-sm text-zinc-600">Cognitive, social, and physical growth are balanced ensuring each child feels confident and supported.</p>
                 </div>
              </div>
              <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 flex gap-4">
                 <ShieldCheck className="w-8 h-8 text-secondary shrink-0" />
                 <div>
                    <h3 className="font-bold text-primary mb-2">Safe Environment</h3>
                    <p className="text-sm text-zinc-600">A physically and emotionally secure classroom culture where students are encouraged to express and experiment.</p>
                 </div>
              </div>
           </div>
           
           <div className="mt-12 pt-8 border-t border-zinc-100 text-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold h-12 px-8" render={<Link href="/admissions/apply" />}>
                 Inquire About Admissions
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
