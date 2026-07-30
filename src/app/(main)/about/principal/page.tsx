"use client";

import { Quote, User } from "lucide-react";

export default function PrincipalsMessagePage() {
  const leadership = [
    {
      name: "Ambika Prasad Paudel",
      role: "Chairman",
      message: (
        <>
          <p>Having a physical infrastructure of its own, Kanjirowa has a new strength, confidence and a long-term vision, which has been reflected in our programs for the last couple of years.</p>
          <p>We have always believed in developing the personality of the students in a holistic manner. Our focus is to inspire the students to be global citizens, to cope with the world they live in today, whose features are fast-changing.</p>
        </>
      ),
    },
    {
      name: "Mahendra Khanal",
      role: "Executive Director",
      message: (
        <>
          <p>The management team of Kanjirowa would like to welcome you and your child on board for your journey of learning and academic growth.</p>
          <p>Times change, societies transform and so do institutions like schools. Kanjirowa National Secondary School has come through a relatively long and proud journey of over two decades from its earlier incarnation as Kathmandu Don Bosco H.S. School.</p>
        </>
      ),
    },
    {
      name: "Ranjeet Thapa",
      role: "Principal",
      message: (
        <>
          <p>We not only empower them with the necessary knowledge and training, we also put our efforts in making them confident citizens who have certain goals in life, and who internalize a value system to contribute to society.</p>
          <p>We motivate them to truly learn to be skilled, confident, knowledgeable, disciplined and - more importantly - good human beings.</p>
          <p>We would like to take this opportunity to thank our parents and well-wishers for their unfaltering trust in our efforts to expand and re-invent our more ambitious plan of the last few years. We welcome our new students for their academic journey at Kanjirowa!</p>
        </>
      ),
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header Banner */}
      <div className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">
            Message from the <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Kanjirowa Family</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Guiding our institution with experience, vision, and a commitment to student excellence.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 -mt-10 relative z-20 space-y-16">
        {leadership.map((leader, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-xl border border-zinc-100 overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-0 relative">
              
              {/* Leader Photo/Avatar Area */}
              <div className="md:col-span-4 bg-primary/5 flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-zinc-100 relative overflow-hidden">
                 <div className="absolute inset-0 bg-primary/5 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700 z-0 ease-in-out"/>
                 <div className="w-40 h-40 rounded-full bg-white shadow-lg flex items-center justify-center text-primary/20 mb-6 relative z-10 overflow-hidden border-4 border-white group-hover:border-primary/10 transition-colors">
                    <User className="w-20 h-20" />
                 </div>
                 <div className="text-center relative z-10">
                    <h2 className="text-2xl font-bold text-primary font-heading">{leader.name}</h2>
                    <p className="text-secondary font-bold text-sm tracking-widest uppercase mt-1">{leader.role}</p>
                 </div>
              </div>

              {/* Message Content Area */}
              <div className="md:col-span-8 p-10 lg:p-12 relative">
                 <Quote className="absolute top-8 left-8 w-24 h-24 text-zinc-50 z-0 opacity-50 transform rotate-180 group-hover:text-primary/5 transition-colors" />
                 <div className="relative z-10 space-y-5 text-zinc-600 text-[17px] leading-relaxed italic">
                    {leader.message}
                 </div>
              </div>

            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
