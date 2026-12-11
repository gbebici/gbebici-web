"use client";
// Telas depois do formulário de contato da produção: mensagem enviada ou limite de envios.
// Em inglês: /thank-you e /rate-limit. Em português: /obrigado e /limite.
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, TriangleAlert } from "lucide-react";
import { pathFor, type Locale } from "@/lib/i18n";

const T = {
  en: {
    sent: { title: "Message Sent!", text: "Thanks for reaching out, Gabriel will get back to you soon to talk about your music project." },
    limit: { title: "Rate Limit Reached!", text: "You've reached the rate limit. Would you like to continue on WhatsApp?" },
    wa: "Continue on WhatsApp", back: "Back to Home",
    msg: "Hi Gabriel, I'd like to talk about my music project!",
  },
  pt: {
    sent: { title: "Mensagem enviada!", text: "Obrigado pelo contato. Gabriel vai te responder em breve para conversar sobre seu projeto musical." },
    limit: { title: "Limite de envios atingido", text: "Você chegou ao limite de mensagens pelo formulário. Quer continuar pelo WhatsApp?" },
    wa: "Continuar no WhatsApp", back: "Voltar",
    msg: "Olá Gabriel, quero conversar sobre meu projeto musical!",
  },
};

export default function FormResultView({ locale, kind }: { locale: Locale; kind: "sent" | "limit" }) {
  const t = T[locale];
  const Icon = kind === "sent" ? CheckCircle : TriangleAlert;
  const btn = "inline-block w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity";
  return (
    <div lang={locale === "en" ? "en" : "pt-BR"} className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center space-y-6 p-8 bg-secondary/30 rounded-2xl border border-border"
      >
        <div className="flex justify-center">
          <Icon className="w-16 h-16 text-primary" />
        </div>
        <h1 className="text-3xl font-bold font-display">{t[kind].title}</h1>
        <p className="text-muted-foreground">{t[kind].text}</p>
        {kind === "limit" && (
          <Link href={`https://wa.me/5527995096289?text=${encodeURIComponent(t.msg)}`} className={btn}>
            {t.wa}
          </Link>
        )}
        <Link href={pathFor("producao", locale)} className={btn}>
          {t.back}
        </Link>
      </motion.div>
    </div>
  );
}
