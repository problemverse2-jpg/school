import { site } from "@/config/site";
import { FadeIn } from "@/components/shared/FadeIn";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Target, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 z-0"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About {site.shortName}</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
              Rooted in the local community of Pal, Jodhpur, we are a school committed to nurturing every child's potential.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-3xl font-bold mb-6">Our Story & Heritage</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Orchids Central School of Excellence (OCSE) in Pal brings together decades of educational heritage. Backed by the robust academic framework of K12 Techno Services, we blend modern pedagogical methods with traditional values.
                </p>
                <p>
                  Established to serve the growing community in the Pal corridor, our campus is designed to be more than just a school. It is a second home where children feel safe, understood, and inspired to explore their curiosities.
                </p>
                <p>
                  We believe that education is a partnership between the school and the family. Our approach ensures that parents are active participants in their child's educational journey.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="rounded-3xl overflow-hidden shadow-2xl relative border-8 border-white">
                <img 
                  src="/about-community.jpg" 
                  alt="OCSE Pal Community" 
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="bg-primary/5 p-10 rounded-3xl h-full border border-primary/10">
                <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center mb-6">
                  <Target size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted educational institution in Jodhpur, known for fostering academic excellence, emotional intelligence, and ethical leadership in every student.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-accent/10 p-10 rounded-3xl h-full border border-accent/20">
                <div className="w-16 h-16 rounded-2xl bg-accent text-primary flex items-center justify-center mb-6">
                  <BookOpen size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide a safe, inclusive, and modern learning environment where students are equipped with the skills and confidence to thrive in a rapidly changing world.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
          </FadeIn>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "Integrity", desc: "Doing the right thing, even when no one is watching." },
              { title: "Empathy", desc: "Understanding and respecting the feelings of others." },
              { title: "Excellence", desc: "Striving for our personal best in everything we do." }
            ].map((val, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <Heart size={28} />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{val.title}</h4>
                  <p className="text-muted-foreground">{val.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <FadeIn>
          <h2 className="text-2xl font-bold mb-6">Join the OCSE Pal Family</h2>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground">
            <Link href="/admissions">Enquire for Admission</Link>
          </Button>
        </FadeIn>
      </section>

    </div>
  );
}
