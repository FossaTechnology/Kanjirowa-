"use client";

import { FileText, ClipboardList, CheckCircle2, Users, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdmissionsPage() {
  const processSteps = [
    {
      title: "Assessment Activities",
      desc: "Candidates attend various assessment activities evaluating skills across parameters such as language (listening, speaking, reading, writing), numeracy, and analytical/motor skills via observation and demonstration.",
      icon: ClipboardList
    },
    {
      title: "Interactive Session",
      desc: "Parents/Guardians participate in an interaction session that focuses on sharing the cumulative findings from the assessment activities.",
      icon: Users
    },
    {
      title: "Committee Decision",
      desc: "The Admission Committee reviews the assessments and decides whether the candidate meets the required skills and abilities for admission into the particular class.",
      icon: CheckCircle2
    }
  ];

  const documents = [
    "A complete Admission Form duly filled and signed.",
    "A copy of a character/transfer certificate.",
    "Marks-sheet and/or assessment reports from the last school attended.",
    "A copy of a birth-certificate issued by the concerned local administration."
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      
      {/* Hero Header */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Admissions <span className="text-secondary">Process</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Take the first step towards a comprehensive educational journey. Discover our eligibility criteria and enrollment process.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
         
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            
            {/* The Process */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl p-10 border border-zinc-100">
               <h2 className="text-3xl font-bold font-heading text-primary mb-8 border-b border-zinc-100 pb-4">Our Process</h2>
               <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-zinc-200 before:to-transparent">
                  {processSteps.map((step, idx) => (
                     <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                           <step.icon className="w-5 h-5" />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-zinc-50 p-6 rounded-xl border border-zinc-100 shadow-sm group-hover:shadow-md transition-shadow">
                           <h3 className="font-bold text-lg text-primary mb-2 font-heading">{step.title}</h3>
                           <p className="text-zinc-600 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
               
               <div className="mt-12 bg-primary/5 rounded-xl p-6 text-center border border-primary/10">
                  <p className="text-primary font-medium text-[15px]">
                     After the decision, the candidate should be admitted within the schedule given by the Admissions Office.
                  </p>
               </div>
            </div>

            {/* Required Documents / Form Side Panel */}
            <div className="lg:col-span-5 space-y-8">
               <div className="bg-primary rounded-2xl p-8 lg:p-10 shadow-2xl relative overflow-hidden text-white">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                     <FileText className="w-32 h-32" />
                  </div>
                  <div className="relative z-10">
                     <h2 className="text-2xl font-bold font-heading mb-6">Required Documents</h2>
                     <ul className="space-y-4">
                        {documents.map((doc, i) => (
                           <li key={i} className="flex gap-3 leading-relaxed text-[15px] text-white/90">
                              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                              <span className="font-light">{doc}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>

               <div className="bg-zinc-50 border border-zinc-100 p-8 rounded-2xl shadow-sm text-center">
                  <h3 className="text-xl font-bold font-heading text-primary mb-3">Begin Your Application</h3>
                  <p className="text-sm text-zinc-500 mb-6">
                     You can choose to apply internally through our portal or use the quick Ingrails admission systems.
                  </p>
                  <div className="flex flex-col gap-3">
                     <Button className="w-full text-[15px] h-12 bg-secondary hover:bg-secondary/90 transition-transform hover:-translate-y-0.5 shadow-lg" render={<Link href="/admissions/apply" />}>
                        Apply via Portal <ArrowRight className="ml-2 w-4 h-4" />
                     </Button>
                     <Button variant="outline" className="w-full text-[15px] h-12 border-primary text-primary hover:bg-primary/5" render={<a href="https://ingrails.com/school/admission/form/kanjirowa" target="_blank" rel="noreferrer" />}>
                        Ingrails Form (Grade 1-10) <ExternalLink className="ml-2 w-4 h-4" />
                     </Button>
                     <Button variant="outline" className="w-full text-[15px] h-12 border-primary text-primary hover:bg-primary/5" render={<a href="https://ingrails.com/school/admission/form/kanjirowa?format=2" target="_blank" rel="noreferrer" />}>
                        Ingrails Form (Class 11) <ExternalLink className="ml-2 w-4 h-4" />
                     </Button>
                  </div>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
