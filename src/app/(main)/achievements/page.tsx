"use client";

import { Award, Trophy, Medal } from "lucide-react";

export default function AchievementsPage() {
  const achievements = [
    { title: "National Science Fair Winners 2026", desc: "Our team secured the gold medal at the National Level Science and Innovation Fair for their autonomous robotics project.", icon: Trophy },
    { title: "Top 10 Schools in the Valley", desc: "Ranked among the top 10 secondary institutions for outstanding SEE aggregates consecutively for 5 years.", icon: Award },
    { title: "Interschool Basketball Champions", desc: "Kanjirowa boys and girls teams swept the 3x3 Interschool Basketball Tournament 2079.", icon: Medal },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <Award className="w-16 h-16 text-secondary mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Achievements</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Celebrating the milestones of excellence accomplished by our talented students and dedicated faculty.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
         <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((ach, idx) => (
               <div key={idx} className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                     <ach.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-primary text-center font-heading mb-4">{ach.title}</h3>
                  <p className="text-zinc-600 text-[15px] leading-relaxed text-center">
                     {ach.desc}
                  </p>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
