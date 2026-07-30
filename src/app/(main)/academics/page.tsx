"use client";

import { GraduationCap, BookOpen, Users, Compass, ArrowRight, BookMarked, BrainCircuit, ShieldCheck, Activity, Target } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AcademicsPage() {
  const programs = [
    {
      title: "Primary Level (Grades 1-5)",
      description: "A nurturing environment focusing on foundational skills in literacy, numeracy, and cognitive development through interactive learning approaches.",
      icon: BookOpen,
      href: "/academics/primary-1-5"
    },
    {
      title: "Lower Secondary Level (Grades 6-8)",
      description: "Transitional phase emphasizing analytical thinking, project-based learning, and comprehensive understanding of core subjects.",
      icon: Compass,
      href: "/academics/lower-secondary-6-8"
    },
    {
      title: "Secondary Level (Grades 9-10)",
      description: "Rigorous academic preparation for the SEE (Secondary Education Examination) with focused mentoring and extensive practical exposure.",
      icon: Users,
      href: "/academics/secondary-9-10"
    },
    {
      title: "Senior High (+2 Level)",
      description: "Specialized streams in Science and Management designed to prepare students for higher education and global careers.",
      icon: GraduationCap,
      href: "/academics/senior-high"
    }
  ];

  const strengths = [
    {
      title: "Reading Culture & Communication",
      desc: "Avid reading is deeply integrated into our culture. Students engage in Book Talks, Readers Conference, and Critical Reviews, promoting Higher Order Thinking and effective communications in English.",
      icon: BookMarked
    },
    {
      title: "Strong Resource Based Approach",
      desc: "Classrooms and laboratories are replete with modern ICT resources. We prioritize Experiential Learning models where resources are purposefully linked with daily project-based activities.",
      icon: BrainCircuit
    },
    {
      title: "Specialized Individual Attention",
      desc: "Acknowledging Multiple Intelligences, we track every child's learning process. With a standard safety measure, each teacher maintains an individual profile of each student to personalize guidance.",
      icon: ShieldCheck
    },
    {
      title: "Rigorous Assessment System",
      desc: "Continuous Assessment System assesses Cognitive, Affective, and Psychomotor domains following Bloom's Taxonomy. Every trait from analytical skills to social etiquette is systematically recorded.",
      icon: Target
    },
    {
      title: "Co-curricular Activities",
      desc: "Providing platforms to demonstrate talent through debate competitions, sports meets, excursions, STEM clubs, SAARC/UN Mock Conferences, and varied environmental awareness campaigns.",
      icon: Activity
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header Banner */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading">Academic Programs</h1>
          <p className="text-white/70 max-w-3xl mx-auto text-lg md:text-xl">
            Discover our comprehensive educational programs designed to nurture students from primary levels up to senior high school, supported by our robust academic strengths.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 mt-16 mb-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading text-primary mb-4">Paths of Progression</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">Our structured programs cater to cognitive development, critical analysis, and ultimate professional preparation.</p>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
           {programs.map((prog, idx) => (
             <div key={idx} className="bg-white rounded-xl p-8 lg:p-10 border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all group flex flex-col h-full">
               <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white group-hover:-translate-y-1 group-hover:shadow-lg transition-all duration-300">
                 <prog.icon className="w-8 h-8" />
               </div>
               <h2 className="text-2xl font-bold font-heading text-primary mb-4">{prog.title}</h2>
               <p className="text-zinc-600 leading-relaxed flex-1 mb-8">
                 {prog.description}
               </p>
               <Button variant="outline" className="w-fit text-primary border-primary hover:bg-primary hover:text-white" render={<Link href={prog.href} />}>
                 Learn More <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
             </div>
           ))}
         </div>
      </div>

      <div className="bg-zinc-50 py-24 border-t border-zinc-100">
         <div className="container max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Our Academic <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Strengths</span></h2>
               <p className="text-zinc-500 max-w-2xl mx-auto text-lg">The foundational methodologies that define the Kanjirowa learning experience.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {strengths.map((strength, i) => (
                  <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100">
                     <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-6">
                        <strength.icon className="w-6 h-6" />
                     </div>
                     <h3 className="text-xl font-bold text-primary font-heading mb-4">{strength.title}</h3>
                     <p className="text-zinc-500 text-[15px] leading-relaxed">
                        {strength.desc}
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
