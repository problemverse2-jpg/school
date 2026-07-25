import { contact } from "@/config/site";
import { Phone, MessageCircle } from "lucide-react";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 lg:hidden">
      <a
        href={contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
        aria-label="Chat on WhatsApp"
        data-testid="button-whatsapp-mobile"
      >
        <MessageCircle size={28} />
      </a>
      <a
        href={contact.callUrl}
        className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
        aria-label="Call Us"
        data-testid="button-call-mobile"
      >
        <Phone size={26} fill="currentColor" />
      </a>
    </div>
  );
}
