"use client";

import { Image as ImageIcon, Camera } from "lucide-react";
import Image from "next/image";

export default function GalleryPage() {
  const albums = [
    { title: "Kanjirowa's Got Talent", count: 24, cat: "Events" },
    { title: "Alumni 2080 Reunion", count: 56, cat: "Community" },
    { title: "Inter-school Basketball Tournament", count: 32, cat: "Sports" },
    { title: "Grandparent's Day", count: 18, cat: "Community" },
    { title: "Model UN with US Ambassador", count: 42, cat: "Academics" },
    { title: "Annual Sports Meet", count: 89, cat: "Sports" },
    { title: "Art Exhibition 2075", count: 64, cat: "Arts" },
    { title: "Visit of Swiss Ambassador", count: 15, cat: "Partnerships" },
    { title: "Tihar Deusi-Bhailo", count: 28, cat: "Culture" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header Banner */}
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading tracking-tight">
            Photo <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-400">Gallery</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light">
            A visual retrospective of student life, academic achievements, sports events, and cultural exhibitions at Kanjirowa.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 mt-16">
         
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album, idx) => (
               <div key={idx} className="group cursor-pointer">
                  {/* Image Holder */}
                  <div className="w-full aspect-4/3 bg-zinc-200 rounded-2xl overflow-hidden mb-4 relative shadow-sm group-hover:shadow-xl transition-all duration-500">
                     <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                     {/* Placeholder icon representing an image block */}
                     <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                        <Camera className="w-12 h-12 opacity-50" />
                     </div>
                     {/* Accent Overlay on Hover */}
                     <div className="absolute bottom-0 inset-x-0 h-1/2 bg-linear-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-end p-6">
                        <span className="text-white font-bold text-sm bg-secondary px-3 py-1 rounded-full">{album.cat}</span>
                     </div>
                  </div>
                  
                  {/* Meta */}
                  <h3 className="text-lg font-bold text-primary font-heading group-hover:text-secondary transition-colors mb-1">{album.title}</h3>
                  <div className="flex items-center text-zinc-500 text-sm font-medium gap-2">
                     <ImageIcon className="w-4 h-4" /> {album.count} Photos
                  </div>
               </div>
            ))}
         </div>
         
         <div className="mt-16 text-center">
            <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
               Load More Albums
            </button>
         </div>

      </div>
    </div>
  );
}
