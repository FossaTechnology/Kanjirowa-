"use client";

import { Handshake, HeartHandshake, Globe2, Users } from "lucide-react";

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      
      {/* Header Banner */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white mx-auto mb-6 backdrop-blur-sm border border-white/20">
             <Handshake className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Associations & <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Collaborations</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Working closely with institutions, communities, and parents locally and globally to ensure holistic student development.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-10 relative z-20 space-y-12">
         
         {/* Associates Section */}
         <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 lg:p-12">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <HeartHandshake className="w-6 h-6" />
               </div>
               <h2 className="text-2xl font-bold font-heading text-primary">Academic Associates</h2>
            </div>
            
            <div className="space-y-6 text-zinc-600 leading-relaxed text-[15px]">
               <p>
                  Kanjirowa team has another well-established secondary school named <strong>Kathmandu Pragya Kunja School</strong> that provides activity-based education from Play Group to Secondary Level.
               </p>
               <p>
                  Besides this, it is associated with full-fledged Undergraduate and Graduate programs in Management (BBA, MBA & EMBA) at <strong>Kathmandu Don Bosco College</strong> which runs classes in collaboration with Little Angel's College and Xavier Academy at Lazimpat.
               </p>
               <div className="p-6 bg-zinc-50 border-l-4 border-secondary rounded-r-xl mt-8">
                  <h4 className="font-bold text-primary mb-2">STEM & Social Partnerships</h4>
                  <p className="text-sm">
                     The <strong>Robotics Association of Nepal (RAN)</strong> is our partner guiding students in science, technology, and arts. We also collaborate with Bullis School Potomac (Maryland, USA) on STEM Programs, covering drone building and Model UN Conferences. Furthermore, we actively manage student exchanges and community services with rural institutions like Kalika School in Nagarkot.
                  </p>
               </div>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Global Partnership */}
            <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 lg:p-10 hover:-translate-y-1 transition-transform">
               <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mb-6">
                  <Globe2 className="w-6 h-6" />
               </div>
               <h2 className="text-2xl font-bold font-heading text-primary mb-6">Global Partnership</h2>
               <p className="text-zinc-600 leading-relaxed text-[15px]">
                  Kanjirowa has extended its hands to various institutions abroad—especially in the USA, Thailand, and Switzerland. It works closely with Embassies in Nepal, frequently inviting Ambassadors to share their experiences. International school trips, replicated Model UN conferences, and global STEM projects are central to our global readiness mission.
               </p>
            </div>

            {/* Parental Involvement */}
            <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 lg:p-10 hover:-translate-y-1 transition-transform">
               <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mb-6">
                  <Users className="w-6 h-6" />
               </div>
               <h2 className="text-2xl font-bold font-heading text-primary mb-6">Parental Involvement</h2>
               <p className="text-zinc-600 leading-relaxed text-[15px]">
                  Home-school collaboration is essential. The school holds frequent parent-teacher interactions regarding behavioral and academic achievements. We also launch experience-sharing programs with parents who have expertise in distinctive fields, welcoming all feedback to fuel continuous institutional growth.
               </p>
            </div>

         </div>

      </div>
    </div>
  );
}
