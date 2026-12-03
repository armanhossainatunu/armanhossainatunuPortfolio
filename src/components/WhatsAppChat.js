
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppChat = () => {
  const phoneNumber = "8801820086865";

  const message = encodeURIComponent(
    "Hello Arman! I visited your portfolio website and would like to discuss a project with you."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      title="Chat with me on WhatsApp"
      className="fixed bottom-24 right-6 z-50 group flex items-center gap-3"
    >
      {/* Tooltip */}
      <span className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2">
        Chat with me
      </span>

      {/* WhatsApp Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A]">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
        <FaWhatsapp className="relative text-3xl" />
      </span>
    </a>
  );
};

export default WhatsAppChat;
