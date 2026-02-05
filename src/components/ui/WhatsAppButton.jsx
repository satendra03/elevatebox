import React from "react";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918688815840?text=Hi"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-1000 flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 group"
    >
      <span className="font-medium text-sm hidden md:inline">Chat with us</span>
      <MessageCircle className="w-5 h-5 fill-current" />
    </a>
  );
}
