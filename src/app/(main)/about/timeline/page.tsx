"use client";

import { History, Target, Flag } from "lucide-react";

export default function TimelinePage() {
  const milestones = [
    { year: "2007", title: "Foundation", desc: "Kanjirowa National School was established initially as Kathmandu Don Bosco School with a vision to deliver world-class education." },
    { year: "2012", title: "Expansion to Higher Secondary", desc: "Introduced the highly successful +2 programs in Science and Management." },
    { year: "2015", title: "Global Partnership Initiatives", desc: "Began international collaborations, including STEM projects and Model UN programs with US Embassies." },
    { year: "2020", title: "Digital Integration", desc: "Pioneered seamless online and hybrid learning ecosystems during global shifts." },
    { year: "2026", title: "Modern Campus Redevelopment", desc: "Upgraded cutting-edge facility infrastructure prioritizing holistic and experiential education." }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
         <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
               Our <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Timeline</span>
             </h1>
             <p className="text-white/80 text-lg md:text-xl font-light">
               Tracing the legacy of academic excellence from our foundation to our present-day growth.
             </p>
         </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 mt-16">
         <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-zinc-300 before:to-transparent">
            {milestones.map((milestone, idx) => (
               <div key={idx} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}>
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-zinc-50 bg-secondary text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                     <span className="text-xs font-bold">{milestone.year.slice(-2)}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-2xl shadow-xl border border-zinc-100 group-hover:border-secondary/50 group-hover:shadow-secondary/5 transition-all duration-300">
                     <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-primary font-heading text-xl">{milestone.title}</h3>
                        <span className="text-secondary font-bold font-heading">{milestone.year}</span>
                     </div>
                     <p className="text-zinc-600 text-[15px] leading-relaxed">{milestone.desc}</p>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
