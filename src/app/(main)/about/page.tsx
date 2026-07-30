"use client";

import { Target, BookOpen, Users, Compass, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header Banner */}
      <div className="bg-[#0d1b2a] pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading border-l-4 border-[#d32f2f] pl-6">
            About Kanjirowa
          </h1>
          <p className="text-white/70 max-w-2xl text-lg md:text-xl pl-6">
            An independent co-educational institution providing education in a resourceful, friendly and caring environment.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        
        {/* Intro Section */}
        <div className="bg-white rounded-xl shadow-xl border border-zinc-100 overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-14 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-[#0d47a1] font-heading mb-6">Our History</h2>
              <div className="space-y-4 text-zinc-600 leading-relaxed text-lg">
                <p>
                  Established in 1998 as Kathmandu Don Bosco H. S. School in New Baneshwar, Kanjirowa is run by a team of professionals with wide national and international exposures in education.
                </p>
                <p>
                  Now, located in Koteshwar, it is widely recognized for its institutional growth, dynamic curriculum, innovative methodologies, learner-friendly environment and enriched co-curricular activities. The learning process is the most distinctive feature at Kanjirowa. New teaching approaches and programs are regularly introduced.
                </p>
                <p>
                  We aim at making the students autonomous, lifelong learners, excelling academically and in all manners, growing up as good human beings and responsible citizens.
                </p>
              </div>
            </div>
            <div className="bg-[#e3f2fd] relative min-h-75 lg:min-h-full hidden md:block">
               <img src="/hero-2.png" alt="Students studying" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Principal's Message */}
        <div className="bg-white rounded-xl shadow-xl border border-[#1565c0]/10 overflow-hidden mb-16 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-50"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8">
            <div className="lg:col-span-4 bg-[#0d1b2a] relative min-h-100">
               <img src="/principle.png" alt="Principal of Kanjirowa National Secondary School" className="absolute inset-0 w-full h-full object-cover object-top opacity-90" />
               <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0d1b2a] via-[#0d1b2a]/90 to-transparent p-6 pt-24 text-center">
                  <h3 className="text-xl font-bold text-white font-heading">Mahendra Khanal</h3>
                  <p className="text-[#64b5f6] font-medium text-sm">Principal / Executive Director</p>
               </div>
            </div>
            <div className="lg:col-span-8 p-10 lg:p-14 flex flex-col justify-center relative">
              <div className="absolute top-10 right-10 opacity-5">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              </div>
              <h2 className="text-3xl font-bold text-[#0d47a1] font-heading mb-6 relative z-10">Message from the Principal</h2>
              <div className="space-y-6 text-zinc-600 leading-relaxed text-lg relative z-10 italic">
                <p>
                  "Welcome to Kanjirowa National Secondary School! We are committed to fostering a vibrant learning environment where students are challenged to reach their full potential."
                </p>
                <p>
                  "In today’s rapidly changing world, education must transcend beyond textbooks. Our pedagogy emphasizes experiential learning, critical thinking, and character building. We believe that true education empowers students not just to succeed professionally, but to lead meaningful lives as responsible global citizens."
                </p>
                <p className="font-semibold text-zinc-800">
                  - Mahendra Khanal
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#0d1b2a] rounded-xl p-10 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Compass className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <Compass className="w-12 h-12 text-[#64b5f6] mb-6" />
              <h2 className="text-3xl font-bold font-heading mb-4">Our Vision</h2>
              <p className="text-white/80 text-xl leading-relaxed font-light">
                To provide life skills in the global context.
              </p>
            </div>
          </div>

          <div className="bg-[#1565c0] rounded-xl p-10 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Target className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <Target className="w-12 h-12 text-white mb-6" />
              <h2 className="text-3xl font-bold font-heading mb-4">Our Mission</h2>
              <p className="text-white/90 text-xl leading-relaxed font-light">
                To enhance students' learning, enlighten their minds and mold their personalities so that they become responsible global citizens.
              </p>
            </div>
          </div>
        </div>

        {/* Features & Pedagogy */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-1 border-r lg:border-zinc-200 lg:pr-12">
            <h2 className="text-3xl font-bold text-[#0d47a1] font-heading mb-8">Curriculum & Pedagogy</h2>
            <div className="space-y-6 text-zinc-600 leading-relaxed">
              <p>
                The school firmly believes that no real learning takes place unless the learner desires to learn. Therefore, the curriculum is designed to help students explore and exploit their own learning process.
              </p>
              <p className="bg-blue-50 border-l-4 border-[#d32f2f] p-4 text-[#0d47a1] font-medium rounded-r-md">
                At the conceptual level, the school follows the Experiential Learning Model based on Constructionism. 
              </p>
              <p>
                Instead of learning being teacher-led delivery of knowledge, the teacher and students construct knowledge together; learners can question, critique and contribute creatively to make the learning experience a way of life.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-[#0d47a1] font-heading mb-8">Main Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "A wide variety of teaching learning methods in a motivational environment",
                "Acknowledge unique potentials of each child",
                "Use of a variety of modern educational resources and technologies",
                "Balanced co-curricular activities",
                "Participatory, Project Based and Experiential Learning",
                "Rich in reading culture, research and innovation",
                "Board-based dynamic curriculum",
                "Team spirit of qualified, well-trained and innovative teachers",
                "Specialised individual care and safe school environment",
                "Inclusion of students from diverse cultural locations"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-lg hover:bg-white border border-transparent hover:border-zinc-100 hover:shadow-md transition-all">
                  <CheckCircle2 className="w-6 h-6 text-[#1e88e5] shrink-0 mt-0.5" />
                  <span className="text-zinc-700 font-medium leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-zinc-900 rounded-xl p-12 text-center text-white relative overflow-hidden">
           <div className="absolute inset-0 opacity-20">
              <img src="/hero-1.png" alt="Background" className="w-full h-full object-cover" />
           </div>
           <div className="relative z-10">
              <h2 className="text-3xl font-bold font-heading mb-4">Ready to joining Kanjirowa?</h2>
              <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">Discover the perfect environment for your child to grow academically, socially, and morally.</p>
              <div className="flex justify-center gap-4 flex-wrap">
                 <Button size="lg" className="bg-[#d32f2f] hover:bg-[#b71c1c] font-bold" render={<Link href="/admissions/apply" />}>
                   Apply For Admission
                 </Button>
                 <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white" render={<Link href="/contact" />}>
                   Contact Us
                 </Button>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
