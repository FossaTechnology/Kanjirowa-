"use client";

import { Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CareersPage() {
  const openings = [
    { title: "Secondary Mathematics Teacher", exp: "Min 3 Years", type: "Full Time" },
    { title: "Lower Secondary Science Teacher", exp: "Min 2 Years", type: "Full Time" },
    { title: "Front Desk Administrator", exp: "Min 1 Year", type: "Contract" },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
          <Briefcase className="w-16 h-16 text-secondary mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
            Join Our <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Team</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light max-w-xl mx-auto">
            Become a part of Kanjirowa's leading academic faculty and professional administrative staff.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 mt-16">
         <h2 className="text-2xl font-bold text-primary font-heading mb-8">Current Openings</h2>
         
         <div className="space-y-6 mb-16">
            {openings.map((job, idx) => (
               <div key={idx} className="bg-zinc-50 border border-zinc-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-lg transition-shadow group">
                  <div>
                     <h3 className="text-xl font-bold text-primary font-heading mb-2">{job.title}</h3>
                     <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-zinc-500 uppercase tracking-wider">
                        <span className="bg-zinc-200 px-3 py-1 rounded">{job.type}</span>
                        <span className="bg-zinc-200 px-3 py-1 rounded">Exp: {job.exp}</span>
                     </div>
                  </div>
                  <Button className="bg-secondary hover:bg-secondary/90 text-white font-bold md:w-auto w-full group-hover:scale-105 transition-transform">
                     Apply Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
               </div>
            ))}
         </div>

         <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-primary font-heading mb-6">Why work with us?</h2>
            <ul className="space-y-4">
               <li className="flex items-center gap-4 text-zinc-700 font-medium text-[15px]">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" /> Highly competitive remuneration mapping industry standards paired with provident funds (PF) and allowances.
               </li>
               <li className="flex items-center gap-4 text-zinc-700 font-medium text-[15px]">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" /> Focus on continuous capability development via advanced teacher trainings and seminars.
               </li>
               <li className="flex items-center gap-4 text-zinc-700 font-medium text-[15px]">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" /> Vibrant, supportive, and technologically-endowed work environment.
               </li>
            </ul>
         </div>
      </div>
    </div>
  );
}
