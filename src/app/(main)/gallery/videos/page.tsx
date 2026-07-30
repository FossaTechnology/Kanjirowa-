"use client";

import { Video, Play } from "lucide-react";

export default function VideosGalleryPage() {
  const videos = [
    { title: "Kanjirowa Annual Sports Meet Highlights", dur: "4:32" },
    { title: "Science & Art Exhibition 2079", dur: "6:15" },
    { title: "Message from the Chairman", dur: "12:05" },
    { title: "Alumni Gathering 2080", dur: "3:45" },
    { title: "Student Performances - Cultural Fest", dur: "8:20" },
    { title: "Robotics Workshop Session", dur: "5:10" }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Video <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Gallery</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            Watch highlights of our most celebrated academic events, ceremonies, and student activities.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 mt-16">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((vid, idx) => (
               <div key={idx} className="group cursor-pointer">
                  {/* Video Block */}
                  <div className="w-full aspect-video bg-zinc-800 rounded-2xl overflow-hidden mb-4 relative shadow-md group-hover:shadow-2xl transition-all duration-500">
                     <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors z-10" />
                     {/* Play Button */}
                     <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white group-hover:bg-secondary group-hover:border-secondary transition-colors duration-300 group-hover:scale-110">
                           <Play className="w-6 h-6 ml-1" />
                        </div>
                     </div>
                     <div className="absolute bottom-4 right-4 z-20 bg-black/70 px-2 py-1 rounded text-white text-xs font-bold font-mono">
                        {vid.dur}
                     </div>
                  </div>
                  
                  {/* Meta */}
                  <h3 className="text-lg font-bold text-primary font-heading group-hover:text-secondary transition-colors mb-1 line-clamp-1">{vid.title}</h3>
                  <div className="flex items-center text-zinc-500 text-sm font-medium gap-2">
                     <Video className="w-4 h-4" /> Official Kanjirowa Media
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
