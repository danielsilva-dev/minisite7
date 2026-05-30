import { createFileRoute } from "@tanstack/react-router";
import { Zap, ShieldCheck, Bell, MessageCircle, Tag, Percent, Sparkles } from "lucide-react";
import logo from "/logo-mira.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grupo VIP de Achadinhos - Home Ofertas" },
      { name: "description", content: "Entre no grupo VIP de achadinhos e receba as melhores ofertas, descontos e promoções em tempo real." },
      { property: "og:title", content: "Grupo VIP de Achadinhos" },
      { property: "og:description", content: "Ofertas em tempo real, links 100% seguros e aviso antecipado." },
    ],
  }),
  component: Index,
});

const benefits = [
  { icon: Tag, label: "MELHORES PREÇOS" },
  { icon: Percent, label: "DESCONTOS" },
  { icon: Sparkles, label: "PROMOÇÕES" },
  { icon: Tag, label: "FRETE GRÁTIS" },
  { icon: Percent, label: "CUPONS EXCLUSIVOS" },
  { icon: Sparkles, label: "OFERTAS RELÂMPAGO" },
];

const features = [
  { icon: Zap, title: "Ofertas em Tempo Real", desc: "Acesso aos links das melhores ofertas dos marketplaces!" },
  { icon: ShieldCheck, title: "Links 100% Seguros", desc: "Lojas oficiais e verificadas." },
  { icon: Bell, title: "Aviso Antecipado", desc: "Receba ofertas e cupons antes de todo mundo." },
];

function Index() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-card rounded-3xl shadow-2xl p-6 sm:p-8 px-[52px] py-[52px]">
        {/* Logo */}
        <div className="flex flex-col items-center -mt-16">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-card shadow-lg p-2 flex items-center justify-center">
              <img src={logo} alt="Home Ofertas" width={112} height={112} className="w-full h-full object-contain" />
            </div>
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-card px-2.5 py-0.5 rounded-full shadow text-[10px] font-semibold text-foreground">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              ONLINE
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mt-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-tight">
            GRUPO VIP DE
            <br />
            <span className="text-primary text-[#f7ead9]">ACHADINHOS</span>
          </h1>
        </div>

        {/* Marquee */}
        <div className="relative mt-5 overflow-hidden rounded-full border border-border bg-secondary/60 py-2">
          <div className="flex w-max animate-marquee gap-8 px-4">
            {[...benefits, ...benefits].map((b, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground whitespace-nowrap">
                <b.icon className="w-3.5 h-3.5 text-primary" />
                {b.label}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a
          href="https://chat.whatsapp.com/HA1ozjt9eW99Cf8UZV1YML?mode=gi_t"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-center gap-2.5 w-full rounded-full py-4 font-bold text-primary-foreground text-base animate-pulse-cta"
          style={{ background: "linear-gradient(135deg, var(--primary-glow), var(--primary))" }}
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          ENTRAR NO GRUPO
        </a>

        {/* Features */}
        <ul className="mt-5 space-y-2.5">
          {features.map((f) => (
            <li key={f.title} className="flex items-center gap-3 bg-secondary/50 border border-border rounded-2xl px-4 py-3">
              <div className="w-9 h-9 shrink-0 rounded-full bg-accent flex items-center justify-center">
                <f.icon className="w-4.5 h-4.5 text-accent-foreground" />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
