"use client";

import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      
      {/* Header Banner */}
      <div className="bg-[#0d1b2a] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Contact Us</h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Have questions about admissions, fees, or our programs? Get in touch with us using the information below.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-xl shadow-md p-8 border border-zinc-100">
              <h2 className="text-2xl font-bold text-[#0d47a1] font-heading mb-6 border-b border-zinc-100 pb-4">Our Details</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#e3f2fd] text-[#0d47a1] rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-1">Location</h3>
                    <p className="text-zinc-500 text-sm">Koteshwor, Kathmandu,<br/>Bagmati Province, Nepal</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#e3f2fd] text-[#0d47a1] rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-1">Phone Number</h3>
                    <p className="text-zinc-500 text-sm">01-5100433<br/>01-5100479</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#e3f2fd] text-[#0d47a1] rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-1">Email Address</h3>
                    <p className="text-zinc-500 text-sm">kanjisl@mail.com.np<br/>info@kanjirowa.edu.np</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#e3f2fd] text-[#0d47a1] rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-1">Opening Hours</h3>
                    <p className="text-zinc-500 text-sm">Sunday - Friday<br/>08:00 AM - 04:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-8 md:p-12 border border-zinc-100">
              <h2 className="text-3xl font-bold text-[#0d47a1] font-heading mb-2">Send us a Message</h2>
              <p className="text-zinc-500 mb-8">We usually respond within 24 hours.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-700">Your Name <span className="text-red-500">*</span></label>
                    <input type="text" className="w-full h-12 px-4 rounded-md bg-zinc-50 border border-zinc-200 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-700">Email Address <span className="text-red-500">*</span></label>
                    <input type="email" className="w-full h-12 px-4 rounded-md bg-zinc-50 border border-zinc-200 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter your email" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-700">Phone Number</label>
                    <input type="tel" className="w-full h-12 px-4 rounded-md bg-zinc-50 border border-zinc-200 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter your phone number" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-700">Subject <span className="text-red-500">*</span></label>
                    <input type="text" className="w-full h-12 px-4 rounded-md bg-zinc-50 border border-zinc-200 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="What is this regarding?" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-700">Message <span className="text-red-500">*</span></label>
                  <textarea className="w-full px-4 py-3 rounded-md bg-zinc-50 border border-zinc-200 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all h-32 resize-none" placeholder="Write your message here..."></textarea>
                </div>

                <Button type="submit" size="lg" className="h-12 px-8 bg-[#d32f2f] hover:bg-[#b71c1c] text-white font-bold tracking-wide">
                  Send Message <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Google Map Integration */}
      <div className="w-full h-125 mt-20 relative grayscale hover:grayscale-0 transition-all duration-700 shadow-[inset_0px_10px_15px_-3px_rgba(0,0,0,0.1)]">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.242940251147!2d85.34444391506148!3d27.678873782782725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19f854611593%3A0xe54c1f6b1e84770e!2sKanjirowa%20National%20Secondary%20School!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp" 
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Kanjirowa Location Map"
        ></iframe>
      </div>
    </div>
  );
}
