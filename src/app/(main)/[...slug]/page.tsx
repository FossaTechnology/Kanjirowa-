"use client";

import { use } from "react";
import { ArrowLeft, Construction } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolvedParams = use(params);
  
  // Create a readable title from the requested path
  const pathParts = resolvedParams.slug;
  const pageTitle = pathParts[pathParts.length - 1]
    .split("-")
    .reduce((acc, curr, i, arr) => {
      const capitalized = curr.charAt(0).toUpperCase() + curr.slice(1);
      if (i === 0) return capitalized;
      
      // Keep dash between two numbers (e.g. 1-3 instead of 1 3)
      if (!isNaN(Number(curr)) && !isNaN(Number(arr[i-1]))) {
        return acc + "-" + curr;
      }
      return acc + " " + capitalized;
    }, "");

  const category = pathParts.length > 1 
    ? pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1) 
    : "Kanjirowa National School";

  return (
    <div className="min-h-screen bg-white flex flex-col pt-16">
      
      {/* Header Banner */}
      <div className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10">
          <p className="text-primary/80 font-semibold text-sm uppercase tracking-wider mb-2">{category}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">{pageTitle}</h1>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 py-20 text-center grow">
         <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <Construction className="w-12 h-12" />
         </div>
         <h2 className="text-3xl font-bold text-primary mb-4 font-heading">Page Under Construction</h2>
         <p className="text-zinc-500 text-lg max-w-2xl mx-auto mb-12">
           The <strong>{pageTitle}</strong> page is currently being developed. 
           We are working hard to populate this section with the detailed information you are looking for. Please check back soon!
         </p>
         
         <div className="flex justify-center flex-wrap gap-4">
            <Button size="lg" className="h-12 px-8 bg-secondary hover:bg-secondary text-white" render={<Link href="/" />}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Homepage
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-primary text-primary hover:bg-primary/10" render={<Link href="/contact" />}>
              Contact Us for info
            </Button>
         </div>
      </div>
    </div>
  );
}
