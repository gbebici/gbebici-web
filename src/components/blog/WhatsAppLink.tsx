"use client";
// Link para o WhatsApp de shows que também registra o clique no Google Tag Manager.
import type { ReactNode } from "react";
import { whatsappUrl, trackWhatsAppClick } from "@/lib/site";

const WhatsAppLink = ({ className, children }: { className?: string; children: ReactNode }) => (
  <a
    href={whatsappUrl()}
    onClick={() => trackWhatsAppClick()}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
  >
    {children}
  </a>
);

export default WhatsAppLink;
