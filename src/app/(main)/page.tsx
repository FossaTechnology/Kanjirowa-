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
            <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/50 to-transparent" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 h-full container max-w-350 mx-auto px-6 flex items-center">
          <div className="max-w-2xl">
            <p className="text-white/80 text-lg md:text-xl mb-3 tracking-wide">
              {heroSlides[currentSlide].subtitle}
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tighter mb-8 font-heading drop-shadow-2xl">
              {heroSlides[currentSlide].title}
            </h1>
            <Button
              size="lg"
              className="h-14 px-8 text-base font-bold bg-white text-primary hover:bg-primary hover:text-white border-none rounded-lg shadow-xl hover:shadow-primary/30 transition-all duration-300 transform group"
              render={<Link href={heroSlides[currentSlide].cta.href} />}
            >
              <span className="flex items-center gap-2">
                {heroSlides[currentSlide].cta.label}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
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
              <div key={i} className="flex items-center gap-4 p-6 lg:p-8 group hover:bg-white transition-colors first:rounded-l-lg last:rounded-r-lg">
                <div className="h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <f.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base lg:text-lg tracking-tight text-primary">{f.title}</h3>
                  <p className="text-sm lg:text-base text-primary/70">{f.desc}</p>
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
            <div className="lg:col-span-3 relative min-h-87.5 lg:min-h-112.5 bg-muted">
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
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight font-heading">
                  Apply for Admission
                </h2>
                <p className="text-secondary font-semibold mb-4 text-lg">
                  2026-2027 applications are now open
                </p>
                <p className="text-white/80 mb-8 text-base leading-relaxed">
                  We don't just give students an education and experiences that set them up for success in a career. We help them succeed in life — to discover a field they're passionate about and dare to lead it.
                </p>
                <Button
                  size="lg"
                  className="h-14 px-10 text-base font-bold bg-secondary hover:bg-secondary text-white border-0 rounded-sm shadow-lg transition-transform hover:scale-105"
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
      <section className="relative w-full py-24 bg-primary overflow-hidden">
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
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 font-heading">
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
                className="inline-flex items-center gap-2 text-white font-bold text-lg hover:text-secondary transition-colors group"
              >
                Read More <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 5: SERVICES GRID ═══════════ */}
      <section className="relative w-full py-24 bg-zinc-50 overflow-hidden">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2230%22%20height%3D%2230%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M30%200H0v30H0z%22%20fill%3D%22none%22%20stroke%3D%22%23e2e8f0%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fsvg%3E')] opacity-70" />
        
        <div className="container max-w-350 mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight mb-4 font-heading">
              A Foundation for <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-orange-500">Excellence</span>
            </h2>
            <p className="text-zinc-500 text-lg">
              Discover the pillars of our educational approach designed to empower every student.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <div
                key={i}
                className="group relative bg-white p-8 lg:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 overflow-hidden border border-zinc-100/50"
              >
                {/* Decorative top border */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 z-10" />
                
                {/* Large Background Icon */}
                <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.06] transform group-hover:scale-110 transition-all duration-500 z-0 pointer-events-none">
                   <s.icon className="w-40 h-40 text-primary" />
                </div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="h-16 w-16 rounded-2xl bg-zinc-50 text-primary flex items-center justify-center mb-8 border border-zinc-100 group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:shadow-lg group-hover:shadow-primary/30 group-hover:-translate-y-1">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-primary mb-4 font-heading group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-zinc-500 text-base leading-relaxed mb-8 flex-1">
                    {s.desc}
                  </p>
                  <Link
                    href={s.href}
                    className="inline-flex items-center text-[15px] font-bold text-primary group-hover:text-secondary transition-colors mt-auto"
                  >
                    Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 6: WHY CHOOSE KANJIROWA ═══════════ */}
      <section className="relative w-full py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/hero-2.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container max-w-350 mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 font-heading">
              Why Choose <span className="text-primary/80">Kanjirowa?</span>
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
                <div className="h-14 w-14 rounded-xl bg-white/10 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 6.5: COLLABORATIVE PARTNERS ═══════════ */}
      <section className="w-full py-16 bg-white overflow-hidden">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight font-heading mb-3">
              Our Collaborative Partners
            </h2>
            <div className="w-24 h-1 bg-secondary"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center opacity-90">
            <img src="/collabration/one.png" alt="Collaborative Partner 1" className="h-16 md:h-24 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src="/collabration/two.png" alt="Collaborative Partner 2" className="h-16 md:h-24 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src="/collabration/three.jpg" alt="Collaborative Partner 3" className="h-20 md:h-28 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src="/collabration/four.png" alt="Collaborative Partner 4" className="h-16 md:h-24 w-auto object-contain hover:scale-105 transition-transform duration-300" />
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 7: VIDEO TOUR ═══════════ */}
      <section className="relative w-full py-32 bg-primary border-t-4 border-primary">
        <div className="absolute inset-0 z-0">
          <img src="/two.jpg" alt="Campus Tour" className="w-full h-full object-cover object-center opacity-40 grayscale" />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/40 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 container max-w-4xl mx-auto px-6 text-center text-white flex flex-col items-center justify-center h-full">
           <a href="#video-tour" className="w-20 h-20 rounded-full border-2 border-white/80 hover:border-white hover:scale-110 flex items-center justify-center transition-all duration-300 group shadow-[0_0_30px_var(--primary)] mb-8">
              <Play className="w-8 h-8 text-white fill-transparent group-hover:fill-white transition-colors ml-1" />
           </a>
           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6 tracking-tight text-white drop-shadow-lg">
             Video Tour in <span className="text-secondary">Kanjirowa</span>
           </h2>
           <p className="text-white/80 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed drop-shadow-md">
             Take a tour in Kanjirowa and you will find the most enriching learning environment in the state. The video will take you to every vibrant place in this school.
           </p>
        </div>
      </section>

      {/* ═══════════ SECTION 8: STATS BAR ═══════════ */}
      <section className="w-full py-16 bg-primary">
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
      <section className="w-full py-24 bg-white border-t border-zinc-100">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-zinc-200 pb-6">
            <div>
              <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">Happenings</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary font-heading">
                News, Notices & <span className="text-primary/80">Events</span>
              </h2>
            </div>
            <Link href="/news" className="hidden md:inline-flex items-center text-primary font-bold text-sm hover:text-primary group">
              View All Campus Updates <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Notifications Column */}
            <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
               <div className="flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Bell className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-primary font-heading">Notices</h3>
               </div>
               
               <div className="space-y-6 grow">
                  <Link href="/notifications" className="block group">
                     <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-secondary/10 text-secondary mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span> Urgent
                     </span>
                     <p className="text-primary font-medium group-hover:text-primary/80 transition-colors leading-relaxed line-clamp-3">
                        Walk in interview for teaching positions. Kanjirowa National School needs qualified and experienced teachers for various departments.
                     </p>
                  </Link>
                  <div className="w-full h-px bg-muted"></div>
                  <Link href="/notifications" className="block group">
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-muted text-zinc-600 mb-3">
                        General
                     </span>
                     <p className="text-primary font-medium group-hover:text-primary/80 transition-colors leading-relaxed line-clamp-3">
                        FIRST MIDTERM / ASSESSMENT RESULTS AND PTM. Dear Parents, please be informed about the upcoming parent-teacher meeting.
                     </p>
                  </Link>
                  <div className="w-full h-px bg-muted"></div>
                  <Link href="/notifications" className="block group">
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-muted text-zinc-600 mb-3">
                        Administrative
                     </span>
                     <p className="text-primary font-medium group-hover:text-primary/80 transition-colors leading-relaxed line-clamp-3">
                        School Open on 14 & 15 Jestha 2083. Regular classes will resume as per the standard schedule.
                     </p>
                  </Link>
               </div>
               <Link href="/notifications" className="inline-flex items-center mt-8 text-sm font-bold text-primary hover:text-primary">
                  All Notices <ExternalLink className="ml-1.5 w-4 h-4" />
               </Link>
            </div>

            {/* News Column */}
            <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
               <div className="flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Newspaper className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-primary font-heading">Latest News</h3>
               </div>
               
               <div className="space-y-6 grow">
                  <Link href="/news" className="group flex flex-col sm:flex-row gap-5 items-start">
                     <div className="w-full sm:w-28 h-24 rounded-lg bg-muted overflow-hidden shrink-0 relative">
                        <img src="/hero-1.png" alt="News" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-bold tracking-wider text-primary/80 uppercase mb-1.5">Academics</p>
                        <p className="text-primary font-bold group-hover:text-primary transition-colors leading-snug line-clamp-2">
                           Admission Inquiries 2083 (Grade 1 to 10) Now Open
                        </p>
                        <p className="text-[11px] font-semibold text-zinc-400 mt-2 uppercase tracking-wider">May 20, 2026</p>
                     </div>
                  </Link>
                  <div className="w-full h-px bg-muted"></div>
                  <Link href="/news" className="group flex flex-col sm:flex-row gap-5 items-start">
                     <div className="w-full sm:w-28 h-24 rounded-lg bg-muted overflow-hidden shrink-0 relative">
                        <img src="/hero-2.png" alt="News" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-bold tracking-wider text-primary/80 uppercase mb-1.5">Plus 2</p>
                        <p className="text-primary font-bold group-hover:text-primary transition-colors leading-snug line-clamp-2">
                           Admission Inquiries FOR PLUS 2 2083
                        </p>
                        <p className="text-[11px] font-semibold text-zinc-400 mt-2 uppercase tracking-wider">May 15, 2026</p>
                     </div>
                  </Link>
               </div>
               <Link href="/news" className="inline-flex items-center mt-8 text-sm font-bold text-primary hover:text-primary">
                  More News <ExternalLink className="ml-1.5 w-4 h-4" />
               </Link>
            </div>

            {/* Featured Events Column (Highlighted) */}
            {/* Featured Events Column (Highlighted) */}
            <div className="bg-primary rounded-2xl p-8 lg:p-9 shadow-2xl flex flex-col h-full relative overflow-hidden group">
               {/* Decorative background grid */}
               <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2230%22%20height%3D%2230%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M30%200H0v30H0z%22%20fill%3D%22none%22%20stroke%3D%22%231e293b%22%20stroke-width%3D%220.5%22%20stroke-opacity%3D%220.7%22%2F%3E%3C%2Fsvg%3E')] opacity-70" />
               
               <div className="relative z-10 flex items-center gap-4 mb-9">
                 <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 text-white flex items-center justify-center shrink-0">
                    <CalendarIcon className="w-5 h-5 text-zinc-300" />
                 </div>
                 <h3 className="text-2xl font-bold text-white tracking-tight">Upcoming Events</h3>
               </div>
               
               <div className="relative z-10 space-y-4 grow">
                  <Link href="/events" className="flex gap-4 items-center bg-white/3 p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                     <div className="bg-white rounded-lg px-4 py-3 min-w-18 text-center shrink-0">
                        <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#d32f2f] mb-0.5">Jul</span>
                        <span className="block text-2xl font-extrabold text-primary leading-none">31</span>
                     </div>
                     <div className="flex-1">
                        <p className="text-white font-bold text-base leading-snug mb-1.5">First Term Examination Ends</p>
                        <p className="text-[13px] text-zinc-400 flex items-center gap-2 font-medium">
                          <CalendarIcon className="w-3.5 h-3.5 text-zinc-500" /> Friday - All classes
                        </p>
                     </div>
                  </Link>
                  
                  <Link href="/events" className="flex gap-4 items-center bg-white/3 p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                     <div className="bg-white rounded-lg px-4 py-3 min-w-18 text-center shrink-0">
                        <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#d32f2f] mb-0.5">Aug</span>
                        <span className="block text-2xl font-extrabold text-primary leading-none">15</span>
                     </div>
                     <div className="flex-1">
                        <p className="text-white font-bold text-base leading-snug mb-1.5">Annual Sports Meet 2026</p>
                        <p className="text-[13px] text-zinc-400 flex items-center gap-2 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" /> Dasharath Rangasala
                        </p>
                     </div>
                  </Link>
               </div>
               
               <Link href="/events" className="relative z-10 inline-flex items-center mt-10 text-[15px] font-bold text-primary/80 hover:text-primary/80 transition-colors">
                  View Full Calendar <ExternalLink className="ml-1.5 w-4 h-4" />
               </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 9: CTA / SUPPORT STRIP ═══════════ */}
      <section className="w-full py-16 bg-white">
        <div className="container max-w-350 mx-auto px-6 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-4 font-heading">
            Ready to Begin Your Journey at Kanjirowa?
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto mb-8">
            Take the first step towards a world-class education. Admissions are now open for the 2026-2027 academic year.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-14 px-10 text-base font-bold bg-secondary hover:bg-secondary text-white border-0 rounded-sm shadow-lg"
              render={<Link href="/admissions/apply" />}
            >
              Apply for Admission <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-base font-semibold border-primary text-primary hover:bg-primary/10 rounded-sm"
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
