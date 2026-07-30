"use client";

import { Newspaper, CalendarDays, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewsPage() {
  const newsItems = [
    {
      id: 1,
      title: "Admission Inquiries 2083",
      date: "August 10, 2026",
      desc: "Kanjirowa National Secondary School announces the commencement of admission inquiries for all students from Grades 1 to 10 for the upcoming academic session. Please review our detailed admissions procedure.",
      link: "/admissions"
    },
    {
      id: 2,
      title: "Admission Inquiries FOR PLUS 2 (2083)",
      date: "July 25, 2026",
      desc: "Inquiries are now open for the highly anticipated +2 Science and Management curriculums. Pre-university aspirants are requested to review scholarship eligibility and schedule an interactive session.",
      link: "/academics/senior-high"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 border border-white/20 backdrop-blur-sm">
             <Newspaper className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Kanjirowa <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">News</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Stay informed on all the latest developments, achievements, and announcements from the Kanjirowa community.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 -mt-10 relative z-20">
        <div className="space-y-8">
           {newsItems.map((news) => (
              <div key={news.id} className="bg-white rounded-2xl p-8 lg:p-10 shadow-xl border border-zinc-100 hover:shadow-2xl transition-all duration-300">
                 <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-600 font-bold text-xs tracking-wider uppercase mb-6">
                    <CalendarDays className="w-4 h-4" /> {news.date}
                 </div>
                 <h2 className="text-2xl font-bold text-primary font-heading mb-4 leading-tight">{news.title}</h2>
                 <p className="text-zinc-600 text-[15.5px] leading-relaxed mb-8">
                    {news.desc}
                 </p>
                 <Button variant="outline" className="text-primary border-primary hover:bg-primary hover:text-white" render={<Link href={news.link} />}>
                   Read Full Story <ArrowRight className="w-4 h-4 ml-2" />
                 </Button>
              </div>
           ))}
        </div>
      </div>
    </div>
  );
}
