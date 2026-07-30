"use client";

import { Trophy, GraduationCap, Target } from "lucide-react";

export default function SecondaryPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Secondary <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">(Classes 8-10)</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Comprehensive preparation for National Level Board Examinations and pre-university readiness.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 mt-16">
         <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
               <h2 className="text-3xl font-bold font-heading text-primary">Academic Excellence</h2>
               <p className="text-zinc-600 text-[15px] leading-relaxed">
                  Grades 8 to 10 represent the culmination of secondary schooling. At Kanjirowa, we ensure that students are meticulously prepared for the Secondary Education Examination (SEE). Beyond rote learning, the focus remains fiercely locked on analytical interpretation and conceptual clarity, ensuring our students rank amongst the nation's best.
               </p>
               <ul className="space-y-4 pt-4">
                  <li className="flex items-center gap-3 text-zinc-700 font-medium">
                     <Target className="w-5 h-5 text-secondary" /> Intensive Board Preparation & Mocks
                  </li>
                  <li className="flex items-center gap-3 text-zinc-700 font-medium">
                     <GraduationCap className="w-5 h-5 text-secondary" /> Dedicated Career Counseling Modules
                  </li>
                  <li className="flex items-center gap-3 text-zinc-700 font-medium">
                     <Trophy className="w-5 h-5 text-secondary" /> National Level Co-curricular Competitions
                  </li>
               </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8">
               <div className="flex bg-primary/5 rounded-xl p-6 border-l-4 border-primary">
                  <p className="text-primary italic font-medium leading-relaxed">
                     "Our secondary graduates consistently secure phenomenal aggregates, moving on to accept placements into Kanjirowa's highly competitive +2 batches seamlessly."
                  </p>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
