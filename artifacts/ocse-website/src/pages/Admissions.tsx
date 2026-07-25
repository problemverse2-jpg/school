import { site, faqs } from "@/config/site";
import { FadeIn } from "@/components/shared/FadeIn";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ClipboardEdit, MessagesSquare, CheckCircle, FileText } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Admissions() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      
      {/* Header */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Admissions</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              We welcome families who share our vision for holistic education. Discover our simple, transparent admission process.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 bg-accent text-center">
        <div className="container mx-auto px-4">
          <FadeIn>
            <p className="text-xl font-medium text-primary-foreground">
              {site.feesStartingFrom}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Left Col: Process & Info */}
            <div className="lg:col-span-7 space-y-16">
              
              <FadeIn>
                <div>
                  <h2 className="text-3xl font-bold mb-8 text-primary">Admission Process</h2>
                  <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-6 before:w-[2px] before:bg-border">
                    {[
                      { icon: ClipboardEdit, title: "1. Submit Enquiry", desc: "Fill out the form on this page or visit the school campus to express your interest." },
                      { icon: MessagesSquare, title: "2. Counseling Session", desc: "Our admissions counselor will contact you to discuss your child's needs and schedule a campus tour." },
                      { icon: FileText, title: "3. Application & Assessment", desc: "Submit the formal application form. Depending on the grade, a brief interaction or assessment may be scheduled." },
                      { icon: CheckCircle, title: "4. Enrollment", desc: "Upon confirmation, complete the fee payment and document submission to secure the seat." }
                    ].map((step, i) => (
                      <div key={i} className="relative pl-16">
                        <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-white border-2 border-primary flex items-center justify-center text-primary">
                          <step.icon size={20} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn>
                <div className="bg-white p-8 rounded-2xl shadow-sm border">
                  <h2 className="text-2xl font-bold mb-6 text-primary">Frequently Asked Questions</h2>
                  <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, i) => (
                      <AccordionItem key={i} value={`faq-${i}`}>
                        <AccordionTrigger className="text-left font-semibold text-[15px] hover:text-primary">{faq.q}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </FadeIn>
              
            </div>

            {/* Right Col: Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <FadeIn delay={0.2}>
                  <EnquiryForm source="Admissions Page" />
                </FadeIn>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
