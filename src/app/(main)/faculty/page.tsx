"use client";

import { UserCircle2, Search, Filter, BookOpen } from "lucide-react";
import { useState } from "react";

export default function FacultyPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  
  const departments = ["All", "Science", "Management", "Languages", "Mathematics", "Arts & Co-curricular"];

  const facultyPlaceholder = Array.from({ length: 12 }).map((_, i) => ({
    name: `Faculty Member ${i + 1}`,
    role: "Senior Teacher",
    dept: departments[Math.floor(Math.random() * (departments.length - 1)) + 1],
    email: `teacher${i+1}@kanjisl.edu.np`
  }));

  const filteredFaculty = facultyPlaceholder.filter(f => {
     const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase());
     const matchesDept = filterDept === "All" || f.dept === filterDept;
     return matchesSearch && matchesDept;
  });

  return (
    <div className="min-h-screen bg-white pb-32">
      
      {/* Header */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white font-bold text-sm tracking-wider uppercase mb-8 border border-white/20 backdrop-blur-sm">
             <BookOpen className="w-4 h-4" /> Our Educators
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6 font-heading tracking-tight">
            The <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Heart</span> of Kanjirowa
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Our qualified, passionate, and innovative teachers are committed to building your child's academic and moral foundation.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 -mt-8 relative z-20">
         {/* Filter / Search Toolbar */}
         <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-6 mb-16 flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative w-full lg:w-96">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
               <input 
                  type="text" 
                  placeholder="Search faculty by name..."
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-zinc-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-[15px]" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
            <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 hide-scroll">
               {departments.map((dept) => (
                  <button 
                     key={dept}
                     onClick={() => setFilterDept(dept)}
                     className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 border ${filterDept === dept ? 'bg-primary text-white border-primary shadow-md' : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-primary hover:text-primary'}`}
                  >
                     {dept}
                  </button>
               ))}
            </div>
         </div>

         {/* Faculty Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredFaculty.map((fac, i) => (
               <div key={i} className="bg-zinc-50 border border-zinc-100 rounded-2xl p-6 text-center hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-24 h-24 mx-auto bg-white rounded-full border border-zinc-200 shadow-sm flex items-center justify-center overflow-hidden mb-4 relative group-hover:border-primary/30 transition-colors">
                     <UserCircle2 className="w-16 h-16 text-zinc-300 group-hover:text-primary/20 transition-colors" />
                  </div>
                  <h3 className="font-bold text-lg text-primary font-heading mb-1">{fac.name}</h3>
                  <p className="text-sm font-medium text-secondary mb-3">{fac.role}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6 bg-zinc-200/50 inline-block px-3 py-1 rounded-full">
                     {fac.dept}
                  </p>
                  <a href={`mailto:${fac.email}`} className="block w-full py-2.5 rounded-lg border border-primary/20 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-colors">
                     Contact
                  </a>
               </div>
            ))}
         </div>

         {filteredFaculty.length === 0 && (
            <div className="text-center py-20">
               <p className="text-zinc-500 text-lg">No faculty members found matching your search.</p>
            </div>
         )}
      </div>

    </div>
  );
}
