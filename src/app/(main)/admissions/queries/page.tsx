"use client";

import { HelpCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function QueriesPage() {
  const faqs = [
    { q: "What is the admission procedure?", a: "Parents must submit a completed application form online or interactively at the school. This is followed by a diagnostic placement test and an interactive session with the parents." },
    { q: "Do you offer scholarships?", a: "Yes, merit-based and need-based scholarships are available for deserving students, particularly highly competitive in the +2 Science and Management sectors." },
    { q: "Is transportation available?", a: "Kanjirowa operates a large fleet of very well-maintained buses covering major areas across Kathmandu, Lalitpur, and Bhaktapur." },
    { q: "How can I check the fee structure?", a: "Detailed fee structures are provided to parents during their interactive session or can be found on our secure Downloads portal." }
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
          <HelpCircle className="w-16 h-16 text-secondary mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
            Admission <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Queries</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light">
            Find answers to frequently asked questions regarding the enrollment process at Kanjirowa.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 mt-16">
         <div className="space-y-6">
            {faqs.map((faq, i) => (
               <div key={i} className="bg-zinc-50 border border-zinc-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bold text-primary font-heading mb-4 flex items-start gap-3">
                     <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                     {faq.q}
                  </h3>
                  <p className="text-zinc-600 leading-relaxed text-[15px] pl-9">
                     {faq.a}
                  </p>
               </div>
            ))}
         </div>

         <div className="mt-16 bg-primary/5 rounded-2xl p-10 border border-primary/10 text-center">
            <h3 className="text-2xl font-bold text-primary font-heading mb-4">Still have questions?</h3>
            <p className="text-zinc-600 mb-8 max-w-lg mx-auto">
               Reach out to our admission counselors directly via phone or email for a detailed one-on-one setup.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
               <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold h-12" render={<Link href="/contact" />}>
                  Contact Counselors <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
               <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white h-12" render={<Link href="/admissions/apply" />}>
                  Start Application
               </Button>
            </div>
         </div>
      </div>
    </div>
  );
}
