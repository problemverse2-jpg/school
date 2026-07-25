import { FadeIn } from "@/components/shared/FadeIn";

export default function Gallery() {
  const images = [
    { src: "/gallery-1.jpg", alt: "Science Lab", span: "md:col-span-2 md:row-span-2" },
    { src: "/gallery-2.jpg", alt: "Playground", span: "md:col-span-1 md:row-span-1" },
    { src: "/gallery-3.jpg", alt: "Classroom", span: "md:col-span-1 md:row-span-1" },
    { src: "/gallery-4.jpg", alt: "Auditorium", span: "md:col-span-1 md:row-span-2" },
    { src: "/gallery-5.jpg", alt: "Library", span: "md:col-span-1 md:row-span-1" },
    { src: "/gallery-6.jpg", alt: "Basketball Court", span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Gallery</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              Glimpses of daily life, learning, and celebration at OCSE Pal.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
            {images.map((img, i) => (
              <FadeIn 
                key={i} 
                delay={i * 0.1} 
                className={`relative group overflow-hidden rounded-2xl bg-muted ${img.span}`}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => { 
                    (e.target as HTMLImageElement).src = `https://placehold.co/800x600/f0f4f8/1e5a8e?text=${img.alt.replace(' ', '+')}`; 
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6">
                    <h3 className="text-white font-semibold text-lg">{img.alt}</h3>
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
