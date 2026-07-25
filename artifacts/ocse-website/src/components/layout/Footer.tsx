import { Link } from "wouter";
import { site, contact } from "@/config/site";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg w-fit">
              <img 
                src="/ocse-logo.png" 
                alt="Logo" 
                className="h-10 brightness-0 invert" 
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} 
              />
              <span className="font-heading font-bold text-xl">{site.shortName}</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              {site.tagline}
            </p>
            {/* PLACEHOLDER — populate with client's real social media URLs */}
            <div className="flex gap-4 mt-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-sm font-bold">FB</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-sm font-bold">IG</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-sm font-bold">YT</div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-primary-foreground/80">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/academics" className="hover:text-accent transition-colors">Academics</Link></li>
              <li><Link href="/admissions" className="hover:text-accent transition-colors">Admissions</Link></li>
              <li><Link href="/faculty" className="hover:text-accent transition-colors">Faculty</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              Resources
            </h4>
            <ul className="flex flex-col gap-3 text-primary-foreground/80">
              <li><Link href="/facilities" className="hover:text-accent transition-colors">Facilities</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              Contact
            </h4>
            <ul className="flex flex-col gap-4 text-primary-foreground/80">
              <li className="flex gap-3">
                <MapPin className="shrink-0 text-accent" size={20} />
                <span className="text-sm">{contact.address}</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="shrink-0 text-accent" size={20} />
                <a href={contact.callUrl} className="text-sm hover:text-accent transition-colors">{contact.phone}</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="shrink-0 text-accent" size={20} />
                <a href={`mailto:${contact.email}`} className="text-sm hover:text-accent transition-colors">{contact.email}</a>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© {currentYear} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-accent">Privacy Policy</span>
            <span className="cursor-pointer hover:text-accent">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
