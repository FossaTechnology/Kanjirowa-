"use client";

import { BookOpen, FlaskConical, Users2 } from "lucide-react";

export default function LowerSecondaryPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Lower Secondary <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">(Classes 6-7)</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Stepping into specialized subject disciplines and deepening the analytical mindset.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 lg:p-12">
           <h2 className="text-2xl font-bold font-heading text-primary mb-6">Subject Specialization</h2>
           <p className="text-zinc-600 leading-relaxed text-[15px] mb-10">
             The lower secondary tier is a pivotal transition period. Subject boundaries become distinct, and students engage with specialized educators for disciplines such as Science, Mathematics, Literature, and Social Studies. The methodology is rigorous yet engaging, demanding a higher degree of self-organization and critical thinking.
           </p>

           <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-6 text-center hover:border-secondary/50 transition-colors">
                 <FlaskConical className="w-10 h-10 text-primary mx-auto mb-4" />
                 <h3 className="font-bold text-primary mb-2">Lab Introductions</h3>
                 <p className="text-sm text-zinc-600">Students actively engage in introductory practical experiments in our Science Laboratories.</p>
              </div>
              <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-6 text-center hover:border-secondary/50 transition-colors">
                 <BookOpen className="w-10 h-10 text-primary mx-auto mb-4" />
                 <h3 className="font-bold text-primary mb-2">Extensive Reading</h3>
                 <p className="text-sm text-zinc-600">A massive push towards our "Reading Culture", utilizing library resources effectively.</p>
              </div>
              <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-6 text-center hover:border-secondary/50 transition-colors">
                 <Users2 className="w-10 h-10 text-primary mx-auto mb-4" />
                 <h3 className="font-bold text-primary mb-2">Clubs & Societies</h3>
                 <p className="text-sm text-zinc-600">Integration into varied school clubs, augmenting leadership and teamwork abilities.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
