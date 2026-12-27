import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function FloatingWhatsApp() {
  const message = "Hello DEV ELEVATORS, I would like to know more about your lift installation, renovation or maintenance services.";
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DEV ELEVATORS on WhatsApp"
      className="floating-whatsapp group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      <span className="hidden bg-primary-blue-dark px-4 py-2.5 text-xs font-bold tracking-wide text-white opacity-0 shadow-lg transition duration-300 group-hover:opacity-100 md:block">
        CHAT WITH US
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
        <MessageCircle size={27} className="relative z-10" />
      </span>
    </a>
  );
}