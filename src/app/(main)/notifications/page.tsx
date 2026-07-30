"use client";

import { BellRing, CalendarClock, ChevronRight, UserRoundCheck } from "lucide-react";
import Link from "next/link";

export default function NotificationsPage() {
  const notices = [
    {
      id: 1,
      title: "Walk-in Interview for Teaching Positions",
      metadata: "Urgent",
      icon: UserRoundCheck,
      desc: "Kanjirowa National Secondary School requires highly qualified, experienced, and dedicated teaching professionals for various academic departments. Please bring your updated CV and essential documents.",
    },
    {
      id: 2,
      title: "First Midterm/Assessment Results and PTM",
      metadata: "Academic",
      icon: CalendarClock,
      desc: "Dear Parents/Guardians, Greetings! We hope this message finds you well. The evaluation reports for the First Midterm assessments have been published. Parent-Teacher meetings are scheduled for upcoming weeks.",
    },
    {
      id: 3,
      title: "School Open on 14 & 15 Jestha 2083",
      metadata: "Administration",
      icon: BellRing,
      desc: "Dear Parents/Guardians, Greetings! Hope this message finds you well! Please note that the school will operate regularly on 14 and 15 Jestha to account for past public holiday closures.",
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('/hero-1.png')] bg-cover bg-center mix-blend-overlay" />
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-white mb-8 border border-secondary/20 backdrop-blur-sm">
             <BellRing className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
            Notice <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Board</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Important administrative updates, schedule changes, and official notifications.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 divide-y divide-zinc-100 overflow-hidden">
           {notices.map((notice) => (
              <div key={notice.id} className="p-8 lg:p-10 hover:bg-zinc-50 transition-colors group">
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1 ext-primary group-hover:bg-primary group-hover:text-white transition-colors">
                       <notice.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                          <h3 className="text-xl font-bold text-primary font-heading">{notice.title}</h3>
                          <span className="inline-block px-3 py-1 bg-zinc-200/50 text-zinc-500 font-bold text-xs uppercase tracking-wider rounded-md">
                             {notice.metadata}
                          </span>
                       </div>
                       <p className="text-zinc-600 text-[15px] leading-relaxed line-clamp-3">
                          {notice.desc}
                       </p>
                       <Link href="#" className="inline-flex flex-row items-center font-bold text-sm text-secondary hover:text-primary transition-colors mt-6">
                          View details <ChevronRight className="w-4 h-4 ml-1" />
                       </Link>
                    </div>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </div>
  );
}
