import { academics, site } from "@/config/site";
import { FadeIn } from "@/components/shared/FadeIn";
import { BookOpen, CheckCircle, GraduationCap, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Academics() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Academics at {site.shortName}</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              A comprehensive {academics.board} curriculum designed to inspire curiosity, foster critical thinking, and build a strong foundation for the future.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <img 
                src="/gallery-5.jpg" 
                alt="Students studying" 
                className="rounded-3xl shadow-lg w-full"
                loading="lazy"
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="text-3xl font-bold mb-6">Our Educational Approach</h2>
              <div className="space-y-6 text-muted-foreground text-lg">
                <p>
                  At OCSE Pal, we believe that education extends far beyond rote memorization. Our curriculum aligns with the latest CBSE guidelines while incorporating modern teaching methodologies.
                </p>
                <ul className="space-y-4">
                  {[
                    "Child-centric learning environments",
                    "Integration of technology in everyday learning",
                    "Focus on conceptual clarity over memorization",
                    "Continuous and comprehensive evaluation",
                    "Holistic development including sports and arts"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="text-accent shrink-0 mt-1" size={20} />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Grade Bands */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Academic Progression</h2>
              <p className="text-muted-foreground">Guiding students from their first steps to their final leap.</p>
            </div>
          </FadeIn>

          <div className="space-y-8">
            {academics.gradeBands.map((band, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {i === 0 ? <Heart size={32} /> : i > 2 ? <GraduationCap size={32} /> : <BookOpen size={32} />}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-primary mb-2">{band.name}</h3>
                    <p className="text-lg font-medium text-foreground mb-3">{band.grades}</p>
                    <p className="text-muted-foreground">
                      {i === 0 && "Focuses on play-way methods, motor skills, and foundational literacy in a nurturing environment."}
                      {i === 1 && "Introduces structured learning, encouraging curiosity and basic conceptual understanding across core subjects."}
                      {i === 2 && "Transitions into deeper conceptual learning, project-based activities, and independent thinking."}
                      {i === 3 && "Rigorous preparation for board exams with a focus on analytical skills and comprehensive understanding."}
                      {i === 4 && "Specialized stream-based education preparing students for higher education and future careers."}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Streams */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-6">Senior Secondary Streams</h2>
            <p className="text-muted-foreground mb-10 text-lg">
              For Classes XI and XII, we offer specialized streams tailored to students' career aspirations. 
              <br/><span className="text-sm italic">(Please confirm exact subject combinations with admissions)</span>
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {academics.streams.map((stream, i) => (
                <div key={i} className="bg-primary/5 border border-primary/10 rounded-2xl p-8 hover:bg-primary/10 transition-colors cursor-default">
                  <h4 className="text-xl font-bold text-primary">{stream}</h4>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-accent text-primary-foreground">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Ready to start the journey?</h2>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
            <Link href="/admissions">Apply for Admission</Link>
          </Button>
        </FadeIn>
      </section>

    </div>
  );
}

