"use client";

import { Download as DownloadIcon, FileText, Calendar, BookOpen } from "lucide-react";

export default function DownloadsPage() {
  const downloads = [
    { title: "Academic Calendar 2026-2027", category: "Calendar", icon: Calendar, size: "2.4 MB" },
    { title: "Admission Form (School)", category: "Forms", icon: FileText, size: "1.1 MB" },
    { title: "Admission Form (Plus 2)", category: "Forms", icon: FileText, size: "1.2 MB" },
    { title: "School Prospectus", category: "Brochure", icon: BookOpen, size: "5.8 MB" },
    { title: "Fee Structure (2026-2027)", category: "Administrative", icon: FileText, size: "0.5 MB" },
    { title: "Hostel Rules & Regulations", category: "Administrative", icon: FileText, size: "0.8 MB" }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      {/* Header Banner */}
      <div className="bg-[#0d1b2a] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Downloads & Portal</h1>
          <p className="text-white/70 text-lg">
            Access essential school documents, forms, and prospectus material.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 mt-12">
        <div className="bg-white rounded-xl shadow-md border border-zinc-100 overflow-hidden">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-[#0d47a1] font-heading mb-6 border-b border-zinc-100 pb-4">Available Documents</h2>
            
            <div className="space-y-4">
              {downloads.map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg bg-zinc-50 border border-zinc-100 hover:border-[#1e88e5] transition-colors group">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1e88e5] shadow-sm">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-800 flex items-center gap-2">
                        {item.title}
                      </h3>
                      <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{item.category} &bull; {item.size}</span>
                    </div>
                  </div>
                  <button className="flex items-center justify-center gap-2 bg-[#d32f2f] hover:bg-[#b71c1c] text-white px-4 py-2 rounded-md font-semibold text-sm transition-colors md:w-auto w-full">
                    Download <DownloadIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
