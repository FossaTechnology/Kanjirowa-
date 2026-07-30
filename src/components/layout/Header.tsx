"use client";

import * as React from "react";
import Link from "next/link";
// Using standard img for logo — Next.js Image was dropping src during SSR
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Menu, MessageCircle, Phone, Mail, Download, Users, Award, Briefcase, Camera, Video, MessageSquare } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export function Header() {
  return (
    <>
      {/* Top Contact Bar */}
      <div className="hidden lg:block w-full bg-primary text-white/80 text-sm">
        <div className="container max-w-350 mx-auto px-8 flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            <a href="mailto:kanjisl@mail.com.np" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="h-3.5 w-3.5" /> kanjisl@mail.com.np
            </a>
            <a href="tel:+977015100433" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5" /> 01-5100433, 01-5100479
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/events" className="hover:text-white transition-colors">Calendar</Link>
            <Link href="/downloads" className="hover:text-white transition-colors">Portal</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-350 mx-auto">
        {/* Logo Section */}
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/" className="flex items-center space-x-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/kanirow-nationl-school.png" 
              alt="Kanjirowa National Secondary School Logo" 
              className="h-10 md:h-12 w-auto object-contain" 
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-1 justify-center shrink-0">
          <NavigationMenu>
            <NavigationMenuList>
              
              {/* HOME */}
              <NavigationMenuItem>
                <Link href="/" className={cn(navigationMenuTriggerStyle(), "bg-transparent font-medium")}>
                  Home
                </Link>
              </NavigationMenuItem>

              {/* ABOUT */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">About</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-100 gap-3 p-4 md:w-150 md:grid-cols-2">
                    <ListItem href="/about" title="Introduction">Welcome to Kanjirowa National School.</ListItem>
                    <ListItem href="/about/principal" title="Principal's Message">Message from the head of our institution.</ListItem>
                    <ListItem href="/about/leadership" title="Leadership Team">Meet the people shaping our vision.</ListItem>
                    <ListItem href="/about/mission" title="Mission & Vision">Our core values & future aspirations.</ListItem>
                    <ListItem href="/about/timeline" title="Time Line">Our journey through the years.</ListItem>
                    <ListItem href="/about/facilities" title="Facilities">State-of-the-art infrastructure.</ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* ACADEMICS */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Academics</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-100 gap-3 p-4 md:w-150 md:grid-cols-2">
                    <ListItem href="/academics/primary-1-3" title="Primary (1-3)">Foundation learning stages.</ListItem>
                    <ListItem href="/academics/primary-4-5" title="Primary (4-5)">Developmental education.</ListItem>
                    <ListItem href="/academics/lower-secondary" title="Lower Secondary (6-7)">Bridging to advanced studies.</ListItem>
                    <ListItem href="/academics/secondary" title="Secondary (8-10)">Pre-board preparation.</ListItem>
                    <ListItem href="/academics/senior-high" title="Senior High (+2)">Specialized higher secondary streams.</ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* ADMISSIONS */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Admissions</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-100 gap-3 p-4 md:w-125">
                    <ListItem href="/admissions/apply" title="Admission Process">Online form applications.</ListItem>
                    <ListItem href="/admissions/queries" title="Queries">Connect directly to admission counselors.</ListItem>
                    <ListItem href="/admissions/virtual-tour" title="Virtual Tour">Explore the campus safely from home.</ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* GALLERY */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Gallery</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-75 gap-3 p-4">
                    <ListItem href="/gallery/photos" title="Photos">
                      <div className="flex items-center gap-2"><Camera className="h-4 w-4"/> Pictures of our events.</div>
                    </ListItem>
                    <ListItem href="/gallery/videos" title="Videos">
                      <div className="flex items-center gap-2"><Video className="h-4 w-4"/> Video showcases.</div>
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              {/* MORE - Grouping overflow routes */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">More</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-100 gap-3 p-4 md:w-150 md:grid-cols-2">
                    <ListItem href="/news" title="News">Latest school updates.</ListItem>
                    <ListItem href="/events" title="Events">Upcoming calendars.</ListItem>
                    <ListItem href="/achievements" title="Achievements"><div className="flex items-center gap-2"><Award className="h-4 w-4" /> Student & School feats.</div></ListItem>
                    <ListItem href="/faculty" title="Faculty"><div className="flex items-center gap-2"><Users className="h-4 w-4" /> Our esteemed teachers.</div></ListItem>
                    <ListItem href="/downloads" title="Downloads"><div className="flex items-center gap-2"><Download className="h-4 w-4" /> Forms and notices.</div></ListItem>
                    <ListItem href="/careers" title="Careers"><div className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> Join our team.</div></ListItem>
                    <ListItem href="/contact" title="Contact"><div className="flex items-center gap-2"><Phone className="h-4 w-4" /> Reach out to us.</div></ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Actions & Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-2">
            {/* Social & WhatsApp Integrated directly into quick actions toolbar */}
            <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" className="text-secondary hover:text-secondary/80 transition-colors p-2" title="WhatsApp Chat Bot">
              <MessageCircle className="h-5 w-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-primary/80 hover:text-primary transition-colors p-2 hidden xl:block" title="Facebook">
              <FaFacebook className="h-5 w-5" />
            </a>
            <Button variant="default" className="font-semibold shadow-md rounded-full px-5" render={<Link href="/admissions/apply" />}>
              Apply Now
            </Button>
          </div>
          
          {/* MOBILE TOGGLE & SHEET */}
          <Sheet>
            <SheetTrigger className="lg:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-75 sm:w-100 overflow-y-auto pt-6 pb-20">
              <SheetHeader className="mb-4">
                <SheetTitle className="text-start ml-2">App Navigation</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-5 px-2">
                
                <div className="space-y-3">
                  <Link href="/" className="font-semibold text-lg text-primary block hover:text-primary/80 transition-colors">Home</Link>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-primary">About</h4>
                  <div className="flex flex-col gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                    <Link href="/about" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Introduction</Link>
                    <Link href="/about/principal" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Principal's Message</Link>
                    <Link href="/about/leadership" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Leadership Team</Link>
                    <Link href="/about/mission" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Mission & Vision</Link>
                    <Link href="/about/timeline" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Time Line</Link>
                    <Link href="/about/facilities" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Facilities</Link>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-primary">Academics</h4>
                  <div className="flex flex-col gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                    <Link href="/academics/primary-1-3" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Primary (1-3)</Link>
                    <Link href="/academics/primary-4-5" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Primary (4-5)</Link>
                    <Link href="/academics/lower-secondary" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Lower Secondary (6-7)</Link>
                    <Link href="/academics/secondary" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Secondary (8-10)</Link>
                    <Link href="/academics/senior-high" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Senior High (+2)</Link>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-primary">Admissions</h4>
                  <div className="flex flex-col gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                    <Link href="/admissions/apply" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Admission Process (Online)</Link>
                    <Link href="/admissions/queries" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Queries</Link>
                    <Link href="/admissions/virtual-tour" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Virtual Tour</Link>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-primary">Explore</h4>
                  <div className="flex flex-col gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                    <Link href="/news" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">News</Link>
                    <Link href="/events" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Events</Link>
                    <Link href="/gallery" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Gallery (Photos/Videos)</Link>
                    <Link href="/achievements" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Achievements</Link>
                    <Link href="/faculty" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Faculty</Link>
                    <Link href="/downloads" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Downloads</Link>
                    <Link href="/careers" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Careers</Link>
                    <Link href="/contact" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Contact</Link>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-4">
                  <Button className="w-full rounded-full h-12 text-base font-semibold" render={<Link href="/admissions/apply" />}>Apply Now</Button>
                  <Button variant="outline" className="w-full rounded-full h-12 gap-2 text-base border-secondary/30 text-secondary hover:text-secondary/80 hover:border-secondary hover:bg-secondary/10 dark:hover:bg-secondary/20" render={<a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" />}>
                     <MessageCircle className="h-5 w-5" /> WhatsApp Chat
                  </Button>
                  {/* Additional Mobile Social Links */}
                  <div className="flex items-center justify-center gap-4 mt-2 mb-8">
                     <a href="#" className="p-2 bg-muted rounded-full text-foreground/70 hover:text-foreground"><FaFacebook className="h-5 w-5" /></a>
                     <a href="#" className="p-2 bg-muted rounded-full text-foreground/70 hover:text-foreground"><FaInstagram className="h-5 w-5" /></a>
                     <a href="#" className="p-2 bg-muted rounded-full text-foreground/70 hover:text-foreground"><FaTwitter className="h-5 w-5" /></a>
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    </>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string }
>(({ className, title, children, href }, ref) => {
  return (
    <li>
      <NavigationMenuLink
        render={<Link href={href || "#"} />}
        className={cn(
          "block group select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-primary focus:bg-primary",
          className
        )}
      >
        <div className="text-sm font-medium leading-none text-primary group-hover:text-white group-focus:text-white transition-colors">{title}</div>
        <div className="line-clamp-2 text-sm leading-snug text-primary/70 mt-1 group-hover:text-white/80 group-focus:text-white/80 transition-colors">
          {children}
        </div>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
