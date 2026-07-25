import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { site, contact } from "@/config/site";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Admissions", href: "/admissions" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when location changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-2"
          : "bg-white/95 backdrop-blur-md py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 z-50">
          <img
            src="/ocse-logo.png"
            alt={`${site.shortName} Logo`}
            className={`transition-all duration-300 ${
              isScrolled ? "h-10 md:h-12" : "h-12 md:h-16"
            }`}
            onError={(e) => {
              // Fallback if logo is missing
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <div className="flex flex-col">
            <span className="font-heading font-bold text-primary text-lg md:text-xl leading-tight">
              {site.name}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">
              {site.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                location === link.href ? "text-primary font-semibold" : "text-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="bg-accent hover:bg-accent/90 text-primary-foreground font-semibold">
            <Link href="/admissions">Enquire Now</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out lg:hidden pt-24 px-6 flex flex-col gap-6 ${
          mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-2xl font-heading font-semibold ${
                location === link.href ? "text-primary" : "text-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pb-12 flex flex-col gap-4">
          <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary-foreground text-lg h-14">
            <Link href="/admissions">Enquire Now</Link>
          </Button>
          <a
            href={contact.callUrl}
            className="flex items-center justify-center gap-2 py-4 text-primary font-medium border border-primary/20 rounded-md"
          >
            Call us: {contact.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
