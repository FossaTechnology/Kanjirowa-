"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2 } from "lucide-react";

export default function ApplyNowPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[60vh] bg-zinc-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden text-center p-12 border border-zinc-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-zinc-900 mb-4 font-heading">Application Received!</h2>
          <p className="text-zinc-600 mb-8 leading-relaxed">
            Thank you for applying to Kanjirowa National Secondary School. Our admissions team will review your application and contact you within 2-3 business days.
          </p>
          <Button 
            className="bg-[#0d47a1] hover:bg-[#1565c0] text-white w-full h-12"
            onClick={() => setIsSubmitted(false)}
          >
            Submit Another Application
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      {/* Header Banner */}
      <div className="bg-[#0d1b2a] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.3%22%2F%3E%3C%2Fsvg%3E')]" />
        <div className="container max-w-350 mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Apply for Admission</h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Join Kanjirowa National Secondary School for the academic year 2026-2027. Fill out the form below to begin your journey.
          </p>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 -mt-8 relative z-20">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-2xl p-8 md:p-12 border border-zinc-100">
          
          {/* Section 1: Student Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0d47a1] mb-6 pb-2 border-b-2 border-zinc-100 font-heading">
              1. Student Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">First Name <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter first name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Last Name <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter last name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Date of Birth <span className="text-red-500">*</span></label>
                <input required type="date" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all text-zinc-700" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Gender <span className="text-red-500">*</span></label>
                <select required className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all bg-white text-zinc-700">
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Applying for Grade <span className="text-red-500">*</span></label>
                <select required className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all bg-white text-zinc-700">
                  <option value="">Select Grade</option>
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
                  <option value="11">+2 (Grade 11)</option>
                  <option value="12">+2 (Grade 12)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Previous School Attended</label>
                <input type="text" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Name of previous school" />
              </div>
            </div>
          </div>

          {/* Section 2: Parent/Guardian Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0d47a1] mb-6 pb-2 border-b-2 border-zinc-100 font-heading">
              2. Parent/Guardian Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Parent/Guardian Name <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter full name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Relationship to Student <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="e.g. Father, Mother, Guardian" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Primary Phone Number <span className="text-red-500">*</span></label>
                <input required type="tel" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter phone number" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Email Address <span className="text-red-500">*</span></label>
                <input required type="email" className="w-full h-12 px-4 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all" placeholder="Enter email address" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Residential Address <span className="text-red-500">*</span></label>
                <textarea required className="w-full px-4 py-3 rounded-md border border-zinc-300 focus:border-[#0d47a1] focus:ring-1 focus:ring-[#0d47a1] outline-none transition-all h-24 resize-none" placeholder="Enter full residential address"></textarea>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 text-blue-900 border border-blue-100 p-4 rounded-lg mb-8 text-sm leading-relaxed">
            <strong>Note:</strong> Applying does not guarantee admission. Upon receiving this form, the admissions office will contact you with details regarding the entrance examination and interview schedule.
          </div>

          <div className="pt-6 border-t border-zinc-100 text-center">
            <Button type="submit" size="lg" className="h-14 px-12 text-lg font-bold bg-[#d32f2f] hover:bg-[#b71c1c] text-white shadow-lg transition-transform hover:scale-105">
              Submit Application
              <Send className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
