"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Award,
  Globe,
  ArrowRight,
  GraduationCap,
  Trophy,
  Users,
  Heart,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Target,
  Lightbulb,
  Shield,
  Bell,
  Newspaper,
  Calendar as CalendarIcon,
  ExternalLink,
  Play
} from "lucide-react";

/* ─── Hero Slides ─── */
const heroSlides = [
  {
    image: "/one.jpg",
    subtitle: "The Best School in the Heart of Kathmandu",
    title: "Kanjirowa National Secondary School",
    cta: { label: "Take A Tour", href: "/about/facilities" },
  },
  {
    image: "/two.jpg",
    subtitle: "Kanjirowa has more than",
    title: "20+ Years of Academic Excellence",
    cta: { label: "Explore Academics", href: "/academics/primary-1-3" },
  },
  {
    image: "/three.jpg",
    subtitle: "Empowering the Next Generation of",
    title: "Global Leaders",
    cta: { label: "Apply Now", href: "/admissions/apply" },
  },
];

/* ─── Feature icons strip data ─── */
const featureStrip = [
  { icon: GraduationCap, title: "Academic Excellence", desc: "Quality Education" },
  { icon: Trophy, title: "Achievements", desc: "Award Winning" },
  { icon: Users, title: "Student Life", desc: "Vibrant Community" },
  { icon: Heart, title: "Holistic Growth", desc: "All-round Development" },
];

/* ─── Services grid data ─── */
const services = [
  {
    icon: BookOpen,
    title: "Education Programs",
    desc: "From Primary (1-3) to Senior High (+2), our curriculum is designed to build strong foundations and specialized expertise.",
    href: "/academics/primary-1-3",
  },
  {
    icon: Globe,
    title: "Global Exposure",
    desc: "International exchange programs, Model UN, and global partnerships prepare students for an interconnected world.",
    href: "/about/mission",
  },
  {
    icon: Award,
    title: "Academic Excellence",
    desc: "Consistently outstanding results in SEE and NEB examinations with dedicated faculty and modern teaching methods.",
    href: "/achievements",
  },
  {
    icon: Users,
    title: "Student Life",
    desc: "Rich extracurricular programs in sports, arts, music, and leadership create well-rounded students prepared for life.",
    href: "/about/facilities",
  },
];

/* ─── Why Choose Us reasons ─── */
const whyChoose = [
  {
    icon: Target,
    title: "Self Development",
    desc: "Our learning environment encourages students to discover their passions and develop unique talents. We believe in nurturing independent thinkers who are ready to face real-world challenges.",
  },
  {
    icon: Shield,
    title: "Discipline & Values",
    desc: "We instill discipline, respect, and strong moral values in every student. Our structured environment promotes responsibility, punctuality, and a commitment to excellence.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Creativity",
    desc: "Our modern labs, art studios, and innovation centers empower students to think creatively. From STEM projects to creative writing, we foster a culture of curiosity and invention.",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="flex flex-col min-h-screen">

      {/* ═══════════ SECTION 1: HERO SLIDER ═══════════ */}
      <section className="relative w-full h-150 md:h-175 lg:h-[85vh] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: currentSlide === index ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 h-full container max-w-350 mx-auto px-6 flex items-center">
          <div className="max-w-2xl">
            <p className="text-white/80 text-lg md:text-xl mb-3 tracking-wide">
              {heroSlides[currentSlide].subtitle}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-8 font-heading">
              <span className="bg-black/30 backdrop-blur-sm px-4 py-2 inline-block">
                {heroSlides[currentSlide].title}
              </span>
            </h1>
            <Button
              size="lg"
              className="h-14 px-8 text-base font-semibold bg-white text-[#0d47a1] hover:bg-zinc-50 border-0 border-l-[6px] border-l-[#d32f2f] rounded-none shadow-xl hover:shadow-[0_0_30px_rgba(211,47,47,0.3)] transition-all duration-300 transform"
              render={<Link href={heroSlides[currentSlide].cta.href} />}
            >
              {heroSlides[currentSlide].cta.label}
            </Button>
          </div>
        </div>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-3 transition-colors cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-3 transition-colors cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                currentSlide === i ? "bg-white" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ═══════════ SECTION 2: FEATURE ICONS STRIP ═══════════ */}
      <section className="relative w-full -mt-12 z-20 px-4">
        <div className="container max-w-350 mx-auto">
          <div className="bg-white rounded-lg shadow-xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-zinc-100">
            {featureStrip.map((f, i) => (
              <div key={i} className="flex items-center gap-4 p-6 lg:p-8 group hover:bg-zinc-50 transition-colors first:rounded-l-lg last:rounded-r-lg">
                <div className="h-14 w-14 rounded-full bg-[#e3f2fd] text-[#0d47a1] flex items-center justify-center shrink-0 group-hover:bg-[#0d47a1] group-hover:text-white transition-colors">
                  <f.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm lg:text-base text-zinc-900">{f.title}</h3>
                  <p className="text-xs lg:text-sm text-zinc-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 3: APPLY FOR ADMISSION ═══════════ */}
      <section className="w-full py-20 bg-white">
        <div className="container max-w-350 mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 overflow-hidden rounded-xl shadow-2xl">
            {/* Left Image Panel */}
            <div className="lg:col-span-3 relative min-h-87.5 lg:min-h-112.5 bg-zinc-100">
              <img
                src="/addmission-open.png"
                alt="Admission counselor at Kanjirowa"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            {/* Right Info Panel */}
            <div className="lg:col-span-2 relative bg-[#0d3b66] text-white p-8 lg:p-12 flex flex-col justify-center">
              {/* Decorative bg pattern */}
              <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
              <div className="relative z-10">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-heading">
                  Apply for Admission
                </h2>
                <p className="text-[#d32f2f] font-semibold mb-4 text-lg">
                  2026-2027 applications are now open
                </p>
                <p className="text-white/80 mb-8 text-base leading-relaxed">
                  We don't just give students an education and experiences that set them up for success in a career. We help them succeed in life — to discover a field they're passionate about and dare to lead it.
                </p>
                <Button
                  size="lg"
                  className="h-14 px-10 text-base font-bold bg-[#d32f2f] hover:bg-[#b71c1c] text-white border-0 rounded-sm shadow-lg transition-transform hover:scale-105"
                  render={<Link href="/admissions/apply" />}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 4: ABOUT OUR SCHOOL ═══════════ */}
      <section className="relative w-full py-24 bg-[#0d1b2a] overflow-hidden">
        {/* Decorative bg */}
        <div className="absolute inset-0 opacity-5">
          <img src="/hero-1.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container max-w-350 mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/fevicon.png" alt="Kanjirowa crest" className="h-10 w-10 object-contain" />
                <span className="text-white/70 font-medium tracking-wide text-lg">Kanjirowa National Secondary School</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1e88e5] mb-6 font-heading">
                About Our School
              </h2>
            </div>
            <div>
              <p className="text-white/80 text-lg leading-relaxed mb-4">
                Kanjirowa National Secondary School (KNSS) is an independent co-educational institution providing education in a resourceful, friendly and caring environment.
              </p>
              <p className="text-white/60 text-base leading-relaxed mb-8">
                Established in 1998 in Kathmandu, Kanjirowa is run by a team of professionals with wide national and international exposures in education. Located in Koteshwar, it is widely recognized for its institutional growth, dynamic curriculum, innovative methodologies, learner-friendly environment and enriched co-curricular activities.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-white font-bold text-lg hover:text-[#1e88e5] transition-colors group"
              >
                Read More <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 5: SERVICES GRID ═══════════ */}
      <section className="w-full py-24 bg-zinc-50">
        <div className="container max-w-350 mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <div
                key={i}
                className="group bg-white p-8 rounded-xl border border-zinc-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-16 w-16 rounded-xl bg-[#e3f2fd] text-[#0d47a1] flex items-center justify-center mb-6 group-hover:bg-[#0d47a1] group-hover:text-white transition-colors">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>
                <Link
                  href={s.href}
                  className="inline-flex items-center text-sm font-semibold text-[#1565c0] hover:text-[#0d47a1] group-hover:underline transition-colors"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 6: WHY CHOOSE KANJIROWA ═══════════ */}
      <section className="relative w-full py-24 bg-[#0d1b2a] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/hero-2.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container max-w-350 mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-heading">
              Why Choose <span className="text-[#1e88e5]">Kanjirowa?</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Our commitment to excellence extends beyond academics. We build character, nurture talent, and prepare students for a rapidly changing world.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChoose.map((item, i) => (
              <div
                key={i}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-xl bg-[#1565c0]/20 text-[#64b5f6] flex items-center justify-center mb-6 group-hover:bg-[#1565c0] group-hover:text-white transition-colors">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 7: VIDEO TOUR ═══════════ */}
      <section className="relative w-full py-32 bg-zinc-900 border-t-4 border-[#1e88e5]">
        <div className="absolute inset-0 z-0">
          <img src="/two.jpg" alt="Campus Tour" className="w-full h-full object-cover object-center opacity-40 grayscale" />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/40 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 container max-w-4xl mx-auto px-6 text-center text-white flex flex-col items-center justify-center h-full">
           <a href="#video-tour" className="w-20 h-20 rounded-full border-2 border-white/80 hover:border-white hover:scale-110 flex items-center justify-center transition-all duration-300 group shadow-[0_0_30px_rgba(30,136,229,0.3)] mb-8">
              <Play className="w-8 h-8 text-white fill-transparent group-hover:fill-white transition-colors ml-1" />
           </a>
           <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tight text-white drop-shadow-lg">
             Video Tour in <span className="text-[#64b5f6]">Kanjirowa</span>
           </h2>
           <p className="text-white/80 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed drop-shadow-md">
             Take a tour in Kanjirowa and you will find the most enriching learning environment in the state. The video will take you to every vibrant place in this school.
           </p>
        </div>
      </section>

      {/* ═══════════ SECTION 8: STATS BAR ═══════════ */}
      <section className="w-full py-16 bg-[#1565c0]">
        <div className="container max-w-350 mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "20+", label: "Years of Excellence" },
              { number: "1500+", label: "Students Enrolled" },
              { number: "100+", label: "Expert Faculty" },
              { number: "95%", label: "Exam Success Rate" },
            ].map((stat, i) => (
              <div key={i} className="text-white">
                <div className="text-4xl lg:text-5xl font-bold mb-2 font-heading">{stat.number}</div>
                <div className="text-white/70 text-sm lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 8: NEWS, NOTIFICATIONS & EVENTS ═══════════ */}
      <section className="w-full py-24 bg-zinc-50 border-t border-zinc-100">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-zinc-200 pb-6">
            <div>
              <p className="text-[#d32f2f] font-bold tracking-widest uppercase text-sm mb-2">Happenings</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0d1b2a] font-heading">
                News, Notices & <span className="text-[#1e88e5]">Events</span>
              </h2>
            </div>
            <Link href="/news" className="hidden md:inline-flex items-center text-[#1565c0] font-bold text-sm hover:text-[#0d47a1] group">
              View All Campus Updates <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Notifications Column */}
            <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
               <div className="flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 rounded-full bg-red-50 text-[#d32f2f] flex items-center justify-center shrink-0">
                    <Bell className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-[#0d1b2a] font-heading">Notices</h3>
               </div>
               
               <div className="space-y-6 grow">
                  <Link href="/notifications" className="block group">
                     <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-red-50 text-[#d32f2f] mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d32f2f] animate-pulse"></span> Urgent
                     </span>
                     <p className="text-zinc-800 font-medium group-hover:text-[#1e88e5] transition-colors leading-relaxed line-clamp-3">
                        Walk in interview for teaching positions. Kanjirowa National School needs qualified and experienced teachers for various departments.
                     </p>
                  </Link>
                  <div className="w-full h-px bg-zinc-100"></div>
                  <Link href="/notifications" className="block group">
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-zinc-100 text-zinc-600 mb-3">
                        General
                     </span>
                     <p className="text-zinc-800 font-medium group-hover:text-[#1e88e5] transition-colors leading-relaxed line-clamp-3">
                        FIRST MIDTERM / ASSESSMENT RESULTS AND PTM. Dear Parents, please be informed about the upcoming parent-teacher meeting.
                     </p>
                  </Link>
                  <div className="w-full h-px bg-zinc-100"></div>
                  <Link href="/notifications" className="block group">
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-zinc-100 text-zinc-600 mb-3">
                        Administrative
                     </span>
                     <p className="text-zinc-800 font-medium group-hover:text-[#1e88e5] transition-colors leading-relaxed line-clamp-3">
                        School Open on 14 & 15 Jestha 2083. Regular classes will resume as per the standard schedule.
                     </p>
                  </Link>
               </div>
               <Link href="/notifications" className="inline-flex items-center mt-8 text-sm font-bold text-[#1565c0] hover:text-[#0d47a1]">
                  All Notices <ExternalLink className="ml-1.5 w-4 h-4" />
               </Link>
            </div>

            {/* News Column */}
            <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
               <div className="flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 rounded-full bg-blue-50 text-[#1565c0] flex items-center justify-center shrink-0">
                    <Newspaper className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-[#0d1b2a] font-heading">Latest News</h3>
               </div>
               
               <div className="space-y-6 grow">
                  <Link href="/news" className="group flex flex-col sm:flex-row gap-5 items-start">
                     <div className="w-full sm:w-28 h-24 rounded-lg bg-zinc-100 overflow-hidden shrink-0 relative">
                        <img src="/hero-1.png" alt="News" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-bold tracking-wider text-[#1e88e5] uppercase mb-1.5">Academics</p>
                        <p className="text-zinc-900 font-bold group-hover:text-[#1565c0] transition-colors leading-snug line-clamp-2">
                           Admission Inquiries 2083 (Grade 1 to 10) Now Open
                        </p>
                        <p className="text-[11px] font-semibold text-zinc-400 mt-2 uppercase tracking-wider">May 20, 2026</p>
                     </div>
                  </Link>
                  <div className="w-full h-px bg-zinc-100"></div>
                  <Link href="/news" className="group flex flex-col sm:flex-row gap-5 items-start">
                     <div className="w-full sm:w-28 h-24 rounded-lg bg-zinc-100 overflow-hidden shrink-0 relative">
                        <img src="/hero-2.png" alt="News" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-bold tracking-wider text-[#1e88e5] uppercase mb-1.5">Plus 2</p>
                        <p className="text-zinc-900 font-bold group-hover:text-[#1565c0] transition-colors leading-snug line-clamp-2">
                           Admission Inquiries FOR PLUS 2 2083
                        </p>
                        <p className="text-[11px] font-semibold text-zinc-400 mt-2 uppercase tracking-wider">May 15, 2026</p>
                     </div>
                  </Link>
               </div>
               <Link href="/news" className="inline-flex items-center mt-8 text-sm font-bold text-[#1565c0] hover:text-[#0d47a1]">
                  More News <ExternalLink className="ml-1.5 w-4 h-4" />
               </Link>
            </div>

            {/* Featured Events Column (Highlighted) */}
            <div className="bg-[#0d1b2a] rounded-2xl p-8 shadow-xl border border-[#1565c0]/30 flex flex-col h-full relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
               {/* Decorative background pattern */}
               <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')] opacity-10 group-hover:opacity-20 transition-opacity" />
               
               <div className="relative z-10 flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0 backdrop-blur-sm">
                    <CalendarIcon className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-white font-heading">Upcoming Events</h3>
               </div>
               
               <div className="relative z-10 space-y-5 grow">
                  <Link href="/events" className="flex gap-4 items-center group/card bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all">
                     <div className="bg-white rounded-lg px-4 py-2.5 text-center shrink-0 shadow-lg group-hover/card:scale-105 transition-transform">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#d32f2f] mb-0.5">Jul</span>
                        <span className="block text-2xl font-bold text-[#0d1b2a] leading-none">31</span>
                     </div>
                     <div className="flex-1">
                        <p className="text-white font-semibold text-sm leading-snug mb-1.5 group-hover/card:text-[#64b5f6] transition-colors">First Term Examination Ends</p>
                        <p className="text-xs text-white/50 flex items-center gap-1.5">
                          <CalendarIcon className="w-3 h-3" /> Friday - All classes
                        </p>
                     </div>
                  </Link>
                  
                  <Link href="/events" className="flex gap-4 items-center group/card bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all">
                     <div className="bg-white rounded-lg px-4 py-2.5 text-center shrink-0 shadow-lg group-hover/card:scale-105 transition-transform">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#d32f2f] mb-0.5">Aug</span>
                        <span className="block text-2xl font-bold text-[#0d1b2a] leading-none">15</span>
                     </div>
                     <div className="flex-1">
                        <p className="text-white font-semibold text-sm leading-snug mb-1.5 group-hover/card:text-[#64b5f6] transition-colors">Annual Sports Meet 2026</p>
                        <p className="text-xs text-white/50 flex items-center gap-1.5">
                          <MapPin className="w-3 h-3" /> Dasharath Rangasala
                        </p>
                     </div>
                  </Link>
               </div>
               <Link href="/events" className="relative z-10 inline-flex items-center mt-8 text-sm font-bold text-[#64b5f6] hover:text-white transition-colors">
                  View Full Calendar <ExternalLink className="ml-1.5 w-4 h-4" />
               </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 9: CTA / SUPPORT STRIP ═══════════ */}
      <section className="w-full py-16 bg-white">
        <div className="container max-w-350 mx-auto px-6 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-zinc-900 mb-4 font-heading">
            Ready to Begin Your Journey at Kanjirowa?
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto mb-8">
            Take the first step towards a world-class education. Admissions are now open for the 2026-2027 academic year.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-14 px-10 text-base font-bold bg-[#d32f2f] hover:bg-[#b71c1c] text-white border-0 rounded-sm shadow-lg"
              render={<Link href="/admissions/apply" />}
            >
              Apply for Admission <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-base font-semibold border-[#0d47a1] text-[#0d47a1] hover:bg-[#e3f2fd] rounded-sm"
              render={<Link href="/contact" />}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
