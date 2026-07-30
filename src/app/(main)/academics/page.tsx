"use client";

import { GraduationCap, BookOpen, Users, Compass, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AcademicsPage() {
  const programs = [
    {
      title: "Primary Level (Grades 1-5)",
      description: "A nurturing environment focusing on foundational skills in literacy, numeracy, and cognitive development through interactive learning approaches.",
      icon: BookOpen,
      href: "/academics/primary-1-3"
    },
    {
      title: "Lower Secondary Level (Grades 6-8)",
      description: "Transitional phase emphasizing analytical thinking, project-based learning, and comprehensive understanding of core subjects.",
      icon: Compass,
      href: "#"
    },
    {
      title: "Secondary Level (Grades 9-10)",
      description: "Rigorous academic preparation for the SEE (Secondary Education Examination) with focused mentoring and extensive practical exposure.",
      icon: Users,
      href: "#"
    },
    {
      title: "Senior High (+2 Level)",
      description: "Specialized streams in Science, Management, and Humanities designed to prepare students for higher education and global careers.",
      icon: GraduationCap,
      href: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      {/* Header Banner */}
      <div className="bg-[#0d1b2a] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Academic Programs</h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Discover our comprehensive educational programs designed to nurture students from primary levels up to senior high school.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {programs.map((prog, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 border border-zinc-100 shadow-md hover:shadow-xl transition-all group">
              <div className="w-16 h-16 rounded-xl bg-[#e3f2fd] text-[#0d47a1] flex items-center justify-center mb-6 group-hover:bg-[#0d47a1] group-hover:text-white transition-colors">
                <prog.icon className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold font-heading text-zinc-900 mb-4">{prog.title}</h2>
              <p className="text-zinc-600 leading-relaxed mb-8">
                {prog.description}
              </p>
              <Button variant="outline" className="text-[#0d47a1] border-[#0d47a1] hover:bg-[#0d47a1] hover:text-white" render={<Link href={prog.href} />}>
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
