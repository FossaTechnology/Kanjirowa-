import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="w-full bg-primary text-white/70">
      {/* Main Footer */}
      <div className="container max-w-350 mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Column 1: School Info */}
          <div>
            <div className="mb-6 inline-block bg-white p-2.5 rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kanirow-nationl-school.png" alt="Kanjirowa National Secondary School Logo" className="h-10 object-contain" />
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-white shrink-0" />
                <span>Koteshwor, Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-white shrink-0" />
                <a href="tel:+977015100433" className="hover:text-white transition-colors">01-5100433, 01-5100479</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-white shrink-0" />
                <a href="mailto:kanjisl@mail.com.np" className="hover:text-white transition-colors">kanjisl@mail.com.np</a>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <a href="https://www.facebook.com/KanjirowaNationalSchool/" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaFacebook className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaInstagram className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaTwitter className="h-4 w-4" />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Our Campus */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 pb-2 border-b-2 border-primary inline-block">
              Our Campus
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/about/leadership" className="hover:text-white transition-colors">Leadership Team</Link></li>
              <li><Link href="/about/facilities" className="hover:text-white transition-colors">Facilities</Link></li>
              <li><Link href="/about/mission" className="hover:text-white transition-colors">Mission & Vision</Link></li>
              <li><Link href="/about/timeline" className="hover:text-white transition-colors">Our History</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Column 3: Student Life */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 pb-2 border-b-2 border-primary inline-block">
              Student Life
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/admissions/apply" className="hover:text-white transition-colors">Apply for Admission</Link></li>
              <li><Link href="/admissions/queries" className="hover:text-white transition-colors">Admission Queries</Link></li>
              <li><Link href="/gallery/photos" className="hover:text-white transition-colors">Photo Gallery</Link></li>
              <li><Link href="/gallery/videos" className="hover:text-white transition-colors">Video Gallery</Link></li>
              <li><Link href="/events" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/downloads" className="hover:text-white transition-colors">Downloads</Link></li>
            </ul>
          </div>

          {/* Column 4: Academics */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 pb-2 border-b-2 border-primary inline-block">
              Academics
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/academics/primary-1-3" className="hover:text-white transition-colors">Primary (1-3)</Link></li>
              <li><Link href="/academics/primary-4-5" className="hover:text-white transition-colors">Primary (4-5)</Link></li>
              <li><Link href="/academics/lower-secondary-6-7" className="hover:text-white transition-colors">Lower Secondary (6-7)</Link></li>
              <li><Link href="/academics/secondary-8-10" className="hover:text-white transition-colors">Secondary (8-10)</Link></li>
              <li><Link href="/academics/senior-high" className="hover:text-white transition-colors">Senior High (+2)</Link></li>
              <li><Link href="/faculty" className="hover:text-white transition-colors">Faculty</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container max-w-350 mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
          <p>© {new Date().getFullYear()} Kanjirowa National Secondary School. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link href="/about" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="/about" className="hover:text-white/70 transition-colors">Terms of Use</Link>
            <Link href="/contact" className="hover:text-white/70 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
