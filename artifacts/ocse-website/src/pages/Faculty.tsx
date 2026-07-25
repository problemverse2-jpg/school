import { FadeIn } from "@/components/shared/FadeIn";
import { UserCircle2 } from "lucide-react";

export default function Faculty() {
  // Placeholder array for faculty
  const placeholders = Array.from({ length: 8 });

  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground relative">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Faculty</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              Dedicated educators committed to nurturing minds, inspiring hearts, and shaping the leaders of tomorrow.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-white border-b">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-6 text-primary">Teaching Philosophy</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Our teachers are more than just instructors; they are mentors and facilitators of learning. They undergo continuous professional development to stay updated with modern pedagogies. 
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We maintain an optimal student-teacher ratio to ensure personalized attention, allowing our faculty to understand and cater to the unique learning style of every child.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Roster Placeholder */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Meet Our Educators</h2>
              <div className="bg-amber-100 text-amber-800 text-sm font-medium py-2 px-4 rounded-lg inline-block border border-amber-200">
                PLACEHOLDER — populate with actual faculty bios and photos with client permission before launch.
              </div>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {placeholders.map((_, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="bg-white rounded-2xl overflow-hidden border shadow-sm group hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-muted flex items-center justify-center text-muted-foreground/30 relative">
                    <UserCircle2 size={80} strokeWidth={1} />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                  </div>
                  <div className="p-6 text-center">
                    <div className="h-6 w-32 bg-muted rounded-md mx-auto mb-3" />
                    <div className="h-4 w-24 bg-muted/60 rounded-md mx-auto" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
