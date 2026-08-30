import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const phoneNumber = "919920662059";

  const message =
    "Hello DEV ELEVATOR, I would like to know more about your elevator solutions.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DEV ELEVATOR on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      {/* Label */}
      <span className="hidden translate-x-3 bg-primary-blue-dark px-4 py-2.5 text-xs font-bold tracking-wide text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        CHAT WITH US
      </span>

      {/* WhatsApp Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 group-hover:scale-110 group-hover:shadow-2xl">
        {/* Pulse */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />

        <MessageCircle
          size={27}
          strokeWidth={2}
          className="relative z-10"
        />
      </span>
    </a>
  );
}