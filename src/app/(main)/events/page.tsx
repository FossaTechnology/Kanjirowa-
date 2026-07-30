"use client";

import { Calendar as CalendarIcon, Clock, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const upcomingEvents = [
  {
    id: 1,
    title: "Annual Sports Meet 2026",
    date: "August 15, 2026",
    time: "08:00 AM - 04:00 PM",
    location: "Dasharath Rangasala Stadium",
    category: "Sports",
    excerpt: "Join us for the biggest sporting event of the year where students showcase their athletic talents across track and field events.",
    image: "/hero-1.png", // reusing existing placeholder
  },
  {
    id: 2,
    title: "Science & Innovation Fair",
    date: "September 05, 2026",
    time: "10:00 AM - 03:00 PM",
    location: "Kanjirowa Main Hall",
    category: "Academics",
    excerpt: "Students from all grades will present their scientific models and innovative projects to experts and parents.",
    image: "/hero-2.png",
  },
  {
    id: 3,
    title: "Parent-Teacher Meeting (Term 1)",
    date: "September 20, 2026",
    time: "09:00 AM - 01:00 PM",
    location: "Respective Classrooms",
    category: "Administrative",
    excerpt: "First term progress review and interaction between parents and class teachers for primary and secondary levels.",
    image: "/one.jpg",
  },
  {
    id: 4,
    title: "Cultural Extravaganza",
    date: "October 12, 2026",
    time: "11:00 AM - 05:00 PM",
    location: "School Auditorium",
    category: "Arts & Culture",
    excerpt: "A celebration of diverse cultures featuring traditional dances, music, and theatrical performances by our students.",
    image: "/three.jpg",
  }
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      {/* Header Banner */}
      <div className="bg-[#0d1b2a] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Academic Calendar & Events</h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Stay updated with all upcoming activities, examinations, and events at Kanjirowa National Secondary School.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Events List */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold text-[#0d47a1] border-b-2 border-[#1565c0] pb-2 inline-block font-heading mb-4">
              Upcoming Events
            </h2>
            
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-zinc-100 flex flex-col md:flex-row group hover:shadow-lg transition-shadow">
                <div className="md:w-1/3 relative h-48 md:h-auto">
                  <div className="absolute top-4 left-4 z-10 bg-[#d32f2f] text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-md">
                    {event.category}
                  </div>
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-[#0d47a1] transition-colors">{event.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-zinc-500 gap-2">
                      <CalendarIcon className="w-4 h-4 text-[#1e88e5]" />
                      <span className="font-medium text-[#1565c0]">{event.date}</span>
                    </div>
                    <div className="flex items-center text-sm text-zinc-500 gap-2">
                      <Clock className="w-4 h-4 text-zinc-400" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-sm text-zinc-500 gap-2">
                      <MapPin className="w-4 h-4 text-zinc-400" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-4">
                    {event.excerpt}
                  </p>
                  <div className="mt-auto">
                    <Link href="#" className="inline-flex items-center text-sm font-bold text-[#d32f2f] hover:text-[#b71c1c] transition-colors">
                      Read Details <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-center pt-8">
              <Button variant="outline" className="border-[#0d47a1] text-[#0d47a1] hover:bg-[#0d47a1] hover:text-white transition-colors">
                Load More Events
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Quick Calendar */}
            <div className="bg-white rounded-xl shadow-md border border-zinc-100 p-6">
              <h3 className="text-lg font-bold text-[#0d47a1] mb-6 font-heading border-b border-zinc-100 pb-3">At A Glance</h3>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start border-l-2 border-[#1565c0] pl-4">
                  <div className="w-12 text-center shrink-0">
                    <span className="block text-xs font-bold text-[#d32f2f] uppercase">Aug</span>
                    <span className="block text-xl font-bold text-zinc-900">15</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm">Annual Sports Meet</h4>
                    <p className="text-xs text-zinc-500">Dasharath Rangasala</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start border-l-2 border-[#1565c0] pl-4">
                  <div className="w-12 text-center shrink-0">
                    <span className="block text-xs font-bold text-[#d32f2f] uppercase">Sep</span>
                    <span className="block text-xl font-bold text-zinc-900">05</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm">Science & Innovation Fair</h4>
                    <p className="text-xs text-zinc-500">Kanjirowa Main Hall</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start border-l-2 border-[#1565c0] pl-4">
                  <div className="w-12 text-center shrink-0">
                    <span className="block text-xs font-bold text-[#d32f2f] uppercase">Sep</span>
                    <span className="block text-xl font-bold text-zinc-900">20</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm">Parent-Teacher Meeting</h4>
                    <p className="text-xs text-zinc-500">Term 1 Review</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start border-l-2 border-zinc-200 pl-4">
                  <div className="w-12 text-center shrink-0">
                    <span className="block text-xs font-bold text-zinc-400 uppercase">Oct</span>
                    <span className="block text-xl font-bold text-zinc-300">12</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-400 text-sm">Cultural Extravaganza</h4>
                    <p className="text-xs text-zinc-400">School Auditorium</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Academic Calendar Download */}
            <div className="bg-[#0d1b2a] rounded-xl shadow-lg p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
              <div className="relative z-10 text-white">
                <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-[#1e88e5]" />
                <h3 className="text-xl font-bold font-heading mb-2">2026-2027 Calendar</h3>
                <p className="text-sm text-white/70 mb-6">
                  Download the full academic calendar for the current school year, including all holidays and exam schedules.
                </p>
                <Button className="w-full bg-[#d32f2f] hover:bg-[#b71c1c] text-white">
                  Download PDF
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
