"use client";

import { GraduationCap, Briefcase, Microscope, CheckCircle2, BookOpen, GraduationCap as Cap, Bus, Library, Monitor, Trophy } from "lucide-react";

export default function SeniorHighPage() {
  const features = [
    { icon: Microscope, title: "+2 Science Program", desc: "Prepares students to pursue diverse fields within pure and applied branches of Science, such as medicine, engineering, biotechnology, and IT." },
    { icon: Briefcase, title: "+2 Management Program", desc: "Producing tomorrow's business entrepreneurs, top global executives, and bankers. Opens up broad ranges of Business Studies and Hotel Management." },
  ];

  const supports = [
    { title: "Study Support & Resources", icon: BookOpen, text: "Periodic performance reviews, individual consultation, and full accessibility to learning environments. Coordinators connect students with academic staff." },
    { title: "Scholarships", icon: Cap, text: "Scholarships are available based on brilliance, need, and academic performance." },
    { title: "Career Guidance", icon: Compass, text: "Information seminars with comprehensive counseling for higher education in Nepal and foreign universities. Dedicated counselor every Wednesday." },
    { title: "Transportation", icon: Bus, text: "Dedicated fleet providing direct transportation for students from Kathmandu, Bhaktapur, and Kavre." },
    { title: "Library", icon: Library, text: "Well-managed library with special collections, e-library facilities, a wi-fi zone, and quiet reading spaces (cat holes)." },
    { title: "Information Tech", icon: Monitor, text: "Substantial network of PCs available. The computer lab opens from 6:30 AM to 5:30 PM." },
    { title: "Extra/Co-Curricular", icon: Trophy, text: "Debates, sports meets (basketball, cricket), cultural shows, and group discussions to foster a competitive yet collaborative environment." },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      
      {/* Hero Header */}
      <div className="bg-primary pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/hero-2.png')] bg-cover bg-center mix-blend-overlay" />
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-white font-bold text-sm tracking-wider uppercase mb-8">
             <GraduationCap className="w-4 h-4" /> Senior High (+2)
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Elevating Ambitions in <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Classes 11 & 12</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Comprehensive pre-university programs opening doors to global opportunities in Science, Business, and beyond.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20">
         
         {/* Course Feature Cards */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {features.map((pkg, i) => (
               <div key={i} className="bg-white rounded-2xl p-10 shadow-xl border border-zinc-100 hover:-translate-y-2 transition-transform duration-500 overflow-hidden relative group">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                     <pkg.icon className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary font-heading mb-4 relative z-10">{pkg.title}</h2>
                  <p className="text-zinc-600 leading-relaxed text-[15px] relative z-10">
                     {pkg.desc}
                  </p>
                  <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                     <pkg.icon className="w-48 h-48 text-primary" />
                  </div>
               </div>
            ))}
         </div>

         {/* Evaluation System Banner */}
         <div className="bg-primary text-white rounded-2xl p-10 lg:p-14 mb-16 relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
               <h2 className="text-3xl font-bold font-heading mb-6">Rigorous Evaluation System</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
                  <div>
                     <p className="text-white/80 leading-relaxed mb-6 font-light">
                        Student assessment is based on a continuous process throughout the year. Comprehensive Aptitude Test (CAT), Terminal, Sent-up tests, and weekly tests are pre-scheduled.
                     </p>
                     <p className="text-white/80 leading-relaxed font-light">
                        80% annual attendance and a minimum GPA of 2.0 are the eligibility criteria for appearing in the Board Examination (NEB).
                     </p>
                  </div>
                  <div>
                     <ul className="space-y-4">
                        {[
                          "Top 10 internal performers receive scholarships",
                          "Discipline and behavioral tracking maintained via computerized data systems",
                          "Individual subject-teacher and parent counseling based on performance",
                          "Full-time faculty assistance and support classes provided"
                        ].map((point, i) => (
                           <li key={i} className="flex gap-3 items-start">
                              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                              <span className="font-medium text-[15px]">{point}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </div>
         </div>

         {/* Support & Resources Grid */}
         <div>
            <div className="text-center mb-12">
               <h2 className="text-3xl font-bold font-heading text-primary">Student Support & Resources</h2>
               <div className="w-16 h-1 bg-secondary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
               {supports.map((sup, idx) => (
                  <div key={idx} className="flex gap-5 p-6 rounded-xl bg-zinc-50 border border-zinc-100 hover:bg-white hover:shadow-lg transition-all duration-300">
                     <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <sup.icon className="w-6 h-6" />
                     </div>
                     <div>
                        <h3 className="font-bold text-lg text-primary font-heading mb-2">{sup.title}</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed">{sup.text}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

// Add simple hero/compass icon fallback
const Compass = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
);
