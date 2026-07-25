import { site, academics, facilities, faqs, contact } from "@/config/site";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { 
  BookOpen, Monitor, ShieldCheck, HeartHandshake, 
  MapPin, Phone, Mail, ArrowRight, CheckCircle2 
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-background">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="max-w-2xl">
                <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
                  {site.name}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                  Where Every Child's Potential Finds Its <span className="text-primary">Foundation</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                  {site.heroSubheading}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="h-14 text-lg bg-accent hover:bg-accent/90 text-primary-foreground">
                    <Link href="/admissions">Enquire for Admission</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-14 text-lg border-primary text-primary hover:bg-primary/5">
                    <a href={site.phoneE164 ? `tel:${site.phoneE164}` : "#"}>Call the School</a>
                  </Button>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                <img 
                  src="/hero-bg.jpg" 
                  alt="Students at OCSE Pal" 
                  className="w-full h-full object-cover"
                  loading="eager"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/800x600/f0f4f8/1e5a8e?text=OCSE+Pal+Campus'; }}
                />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/20 rounded-full blur-3xl z-0" />
                <div className="absolute -top-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl z-0" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. WHY OCSE PAL */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose OCSE Pal?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">A trusted environment designed for holistic development, balancing academics with modern infrastructure.</p>
            </div>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: "CBSE Curriculum", desc: "Rigorous academic framework focused on critical thinking and real-world application." },
              { icon: Monitor, title: "Modern Facilities", desc: "Smart classrooms and comprehensive infrastructure for engaged learning." },
              { icon: ShieldCheck, title: "Safe Campus", desc: "Manned entry, CCTV surveillance, and a secure environment for your peace of mind." },
              { icon: HeartHandshake, title: "Affordable Education", desc: "Premium institutional quality without the corporate price tag." }
            ].map((feature, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-background border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ACADEMICS SNAPSHOT */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Journey of Growth</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                From their very first day in Nursery to their final board exams, we provide a structured, supportive progression through the {site.board} curriculum.
              </p>
              <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[15px] before:w-[2px] before:bg-border">
                {academics.gradeBands.map((band, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center -translate-x-[7px]">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground">{band.name}</h4>
                    <p className="text-primary font-medium mt-1">{band.grades}</p>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="mt-10 border-primary text-primary hover:bg-primary/5">
                <Link href="/academics">Explore Academics <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </FadeIn>
            <FadeIn delay={0.2} className="hidden lg:block">
              <img 
                src="/gallery-3.jpg" 
                alt="Classroom learning" 
                className="rounded-3xl shadow-xl w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. FACILITIES STRIP */}
      <section className="py-20 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Campus Facilities</h2>
              <p className="text-white/80 max-w-2xl mx-auto">Everything your child needs to learn, play, and grow safely.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {facilities.slice(0, 5).map((fac, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors text-center h-full border border-white/5">
                  <span className="text-accent mb-4">
                    <CheckCircle2 size={36} />
                  </span>
                  <span className="font-medium text-white">{fac.label}</span>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="link" className="text-accent hover:text-white">
              <Link href="/facilities">See all facilities <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. ADMISSIONS CTA BAND */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/20 p-8 md:p-12 rounded-3xl border border-white/30 backdrop-blur-sm">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">Admissions Open for 2024-25</h2>
              <p className="text-primary-foreground/90 font-medium">{site.feesStartingFrom}</p>
            </div>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white border-0 shadow-lg whitespace-nowrap">
              <Link href="/admissions">Apply Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 6. REVIEWS PLACEHOLDER */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-12">Hear From Our Parents</h2>
            <div className="p-12 rounded-2xl border-2 border-dashed border-muted-foreground/30 bg-muted/50 max-w-3xl mx-auto">
              <p className="text-muted-foreground italic mb-4 text-lg">
                "PLACEHOLDER — populate only with real, permission-cleared reviews before launch. Never display fabricated reviews."
              </p>
              <div className="flex justify-center text-accent mb-2">
                {"★★★★★"}
              </div>
              <div className="font-semibold text-foreground">- Pending Parent Name</div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Find quick answers to common queries about OCSE Pal.</p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.slice(0, 5).map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-10">
              <Button asChild variant="outline">
                <Link href="/admissions">View all FAQs</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. FINAL CTA + MAP */}
      <section className="py-20 bg-background relative border-t">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeIn>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Come Visit Us</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  We'd love to show you around the campus and answer any questions you have about your child's future at OCSE Pal.
                </p>
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Our Location</h4>
                      <p className="text-muted-foreground">{site.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Call Us</h4>
                      <p className="text-muted-foreground">{site.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-muted-foreground">{contact.email}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden h-64 border shadow-sm relative">
                  {/* eslint-disable-next-line jsx-a11y/iframe-has-title */}
                  <iframe 
                    src={site.mapEmbedUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <EnquiryForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
