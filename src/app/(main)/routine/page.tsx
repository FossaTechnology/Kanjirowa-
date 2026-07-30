"use client";

import { Clock, Calendar, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RoutinePage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header Banner */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white mx-auto mb-6 backdrop-blur-sm border border-white/20">
             <Clock className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
            Class <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Routines</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light">
            Access your customized daily academic schedules and period allocations.
          </p>
        </div>
      </div>

      <div className="container max-w-3xl mx-auto px-6 -mt-10 relative z-20">
         
         {/* Form Card */}
         <div className="bg-white rounded-2xl shadow-2xl border border-zinc-100 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-primary font-heading mb-2 text-center">Look Up Your Routine</h2>
            <p className="text-zinc-500 text-center mb-8 text-sm">Select your current grade and administrative section to generate the routine.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               
               <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Class / Grade <span className="text-red-500">*</span></label>
                  <select defaultValue="" className="w-full h-12 px-4 rounded-xl border border-zinc-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-zinc-50 text-zinc-700">
                     <option value="" disabled>Please Select Class</option>
                     <option value="1">Grade 1</option>
                     <option value="2">Grade 2</option>
                     <option value="3">Grade 3</option>
                     <option value="4">Grade 4</option>
                     <option value="5">Grade 5</option>
                     <option value="6">Grade 6</option>
                     <option value="7">Grade 7</option>
                     <option value="8">Grade 8</option>
                     <option value="9">Grade 9</option>
                     <option value="10">Grade 10</option>
                     <option value="11">Grade 11 (+2)</option>
                     <option value="12">Grade 12 (+2)</option>
                  </select>
               </div>

               <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Section <span className="text-red-500">*</span></label>
                  <select defaultValue="" className="w-full h-12 px-4 rounded-xl border border-zinc-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-zinc-50 text-zinc-700">
                     <option value="" disabled>Please Select Section</option>
                     <option value="A">Section A</option>
                     <option value="B">Section B</option>
                     <option value="C">Section C</option>
                     <option value="D">Section D</option>
                  </select>
               </div>

               <Button type="button" size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-14 mt-4 shadow-lg shadow-secondary/20">
                  <CheckSquare className="w-5 h-5 mr-2" /> View Routine
               </Button>
               
            </form>
         </div>

         {/* Meta Information */}
         <div className="mt-8 text-center text-zinc-500 text-sm flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4 text-primary" /> Note: Routines are subject to change during mid-terms and special events.
         </div>

      </div>
    </div>
  );
}
