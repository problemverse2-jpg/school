import { facilities, site } from "@/config/site";
import { FadeIn } from "@/components/shared/FadeIn";
import * as Icons from "lucide-react";

export default function Facilities() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Campus Facilities</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              A modern, safe, and engaging environment designed to support every aspect of student life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Notice */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="container mx-auto px-4 py-4 text-center">
          <p className="text-amber-800 text-sm font-medium">
            PLACEHOLDER — The facilities listed below are indicative. Please confirm the exact facilities available at the Pal campus before launch.
          </p>
        </div>
      </div>

      {/* Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, i) => {
              // Dynamically get the icon from lucide-react, fallback to CheckCircle if not found
              const IconComponent = (Icons as any)[fac.icon] || Icons.CheckCircle;
              
              return (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="bg-white p-8 rounded-2xl border shadow-sm hover:shadow-md hover:border-primary/20 transition-all group flex flex-col h-full">
                    <div className="w-14 h-14 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      <IconComponent size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{fac.label}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                      Part of our commitment to providing comprehensive infrastructure for {site.shortName} students.
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
