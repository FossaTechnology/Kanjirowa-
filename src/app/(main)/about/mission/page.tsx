"use client";

import { Target, HeartHandshake, Sparkles, BookOpen } from "lucide-react";

export default function OurCommitmentPage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      
      {/* Hero Header */}
      <div className="bg-primary pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('/hero-1.png')] bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-linear-to-b from-primary via-primary/95 to-primary/90" />
        
        <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
             <HeartHandshake className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Commitment</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Dedicated to creating confident global citizens loaded with knowledge, values, and ambitious goals.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 -mt-12 relative z-20">
         {/* Main Content Block */}
         <div className="bg-white rounded-2xl shadow-2xl border border-zinc-100 p-10 lg:p-16 mb-16">
            <div className="prose prose-lg prose-zinc max-w-none text-zinc-600 leading-loose">
               <p className="text-2xl text-primary font-medium leading-relaxed mb-10">
                  It gives us immense pleasure to note that Kanjirowa, the former Kathmandu Don Bosco School, has been strongly re-established in its own, new premises at Balkumari, Koteshwar.
               </p>
               
               <p>
                  The last few years of transition were both challenging and exciting. They were challenging in the sense that it was a Herculean task to shift the infrastructure from New Baneshwar to where we are today, and to get the students and parents used to the new neighborhood. But at the same time, it has also been an exciting few years because it gave us a lot of new windows to implement new ideas, activities, plans, and programs that we had in mind but were not able to execute due to previous constraints.
               </p>

               <div className="my-12 p-8 bg-zinc-50 border-l-4 border-secondary rounded-r-xl shadow-sm">
                  <h3 className="text-2xl font-bold text-primary font-heading mt-0 mb-4">A Holistic Approach</h3>
                  <p className="m-0 text-zinc-600">
                    Kanjirowa has well-trained teachers who have a strong academic backgrounds in their respective fields. We have always believed in developing the personality of the students in a holistic manner. Our focus is to train the students to be global citizens to cope with the world they live in today, whose features are fast-changing.
                  </p>
               </div>
               
               <p>
                  We not only empower them with necessary knowledge and training, we also put our efforts in making them confident citizens who have certain goals in life, and who have internalized a value system to contribute to the society. <strong>We groom them to truly learn to be skilled, confident, knowledgeable, disciplined and more importantly good human beings.</strong>
               </p>
               
               <p>
                  We would also take this opportunity to thank our parents and well-wishers for their unfaltering trust in us in our efforts to expand ourselves and re-invent our more ambitious plans of the last few years. We welcome our new students for their delightful academic journey at Kanjirowa!
               </p>
            </div>
         </div>

         {/* Core Values / Commitments Mini-Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-50 p-8 rounded-xl border border-zinc-100 text-center group hover:bg-white hover:shadow-xl transition-all duration-300">
               <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-primary font-heading mb-3">Holistic Growth</h3>
               <p className="text-zinc-500 text-sm">Developing student personality alongside rigorous academic excellence.</p>
            </div>
            
            <div className="bg-zinc-50 p-8 rounded-xl border border-zinc-100 text-center group hover:bg-white hover:shadow-xl transition-all duration-300">
               <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-primary font-heading mb-3">Global Readiness</h3>
               <p className="text-zinc-500 text-sm">Training students to cope, compete, and excel in a rapidly changing world.</p>
            </div>
            
            <div className="bg-zinc-50 p-8 rounded-xl border border-zinc-100 text-center group hover:bg-white hover:shadow-xl transition-all duration-300">
               <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-primary font-heading mb-3">Value Systems</h3>
               <p className="text-zinc-500 text-sm">Internalizing moral foundations to contribute positively to modern society.</p>
            </div>
         </div>
         
      </div>
    </div>
  );
}
