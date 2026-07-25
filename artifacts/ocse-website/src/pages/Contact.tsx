import { contact, site } from "@/config/site";
import { FadeIn } from "@/components/shared/FadeIn";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              Have questions about admissions or school life? We're here to help. Reach out to us or visit the campus.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Info */}
            <div className="space-y-12">
              <FadeIn>
                <h2 className="text-3xl font-bold mb-8 text-primary">Get in Touch</h2>
                
                <div className="grid gap-8">
                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      <MapPin size={26} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Campus Address</h4>
                      <p className="text-muted-foreground text-lg leading-relaxed">{contact.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Phone size={26} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Phone</h4>
                      <p className="text-muted-foreground text-lg mb-1">{contact.phone}</p>
                      <a href={contact.callUrl} className="text-primary font-medium hover:underline">Click to call</a>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Mail size={26} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Email</h4>
                      <p className="text-muted-foreground text-lg mb-1">{contact.email}</p>
                      <a href={`mailto:${contact.email}`} className="text-primary font-medium hover:underline">Send an email</a>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Clock size={26} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Office Hours</h4>
                      <p className="text-muted-foreground text-lg">Monday – Saturday: 8:00 AM – 4:00 PM</p>
                      <p className="text-sm text-muted-foreground/80 italic mt-1">(Please confirm timings before visiting)</p>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="rounded-3xl overflow-hidden h-80 border shadow-md relative">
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
              </FadeIn>
            </div>

            {/* Form */}
            <div>
              <FadeIn delay={0.2}>
                <EnquiryForm source="Contact Page" />
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
