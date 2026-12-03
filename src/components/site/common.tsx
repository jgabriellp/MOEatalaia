import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { areasOf, bookMsg, colorOf, waUrl, type Person } from "@/data";

// Ícone do WhatsApp (o símbolo #wa fica no App)
export const WaIcon = () => (
  <svg>
    <use href="#wa" />
  </svg>
);

// Link que abre o WhatsApp da recepção com a mensagem pronta
export function WaLink({ msg, children, ...rest }: { msg: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={waUrl(msg)} target="_blank" rel="noopener" {...rest}>
      {children}
    </a>
  );
}

export function BookLink({ p }: { p: Person }) {
  if (!p.book) return null;
  return (
    <WaLink msg={bookMsg(p)} aria-label={"Agendar com " + p.name + " pelo WhatsApp"}>
      Agendar
    </WaLink>
  );
}

export function Dots({ p }: { p: Person }) {
  return (
    <span className="dots" aria-hidden="true">
      {areasOf(p).map((c) => (
        <i key={c} style={{ "--c": colorOf[c] } as React.CSSProperties} />
      ))}
    </span>
  );
}

// Cartão com foto (grade de Especialistas)
export function PersonCard({ p, hidden }: { p: Person; hidden?: boolean }) {
  return (
    <div className="person" data-key={p.key} hidden={hidden}>
      <img className="ph" loading="lazy" src={"img/equipe/" + p.key + ".jpg"} alt={p.name + ", " + p.role} />
      <Dots p={p} />
      <b>{p.name}</b>
      <span>{p.role}</span>
      <BookLink p={p} />
    </div>
  );
}

// Linha sem foto ("Também atendem na MOE")
export function PersonRow({ p, hidden }: { p: Person; hidden?: boolean }) {
  return (
    <li data-key={p.key} hidden={hidden}>
      <div>
        <b>{p.name}</b>
        <br />
        <span>{p.role}</span>
      </div>
      <BookLink p={p} />
    </li>
  );
}

// ---- Aberto agora: horário de Aracaju (seg a sex 8h–20h, sáb 8h–12h); feriados não entram na conta ----
const HOURS: Record<number, [number, number]> = { 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [8, 12] };
const DAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
function nowAracaju() {
  try {
    const p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Maceio", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
    const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
    return { d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday")), h: +g("hour") + +g("minute") / 60 };
  } catch {
    return null;
  }
}
type Now = { open: boolean; label: string; rest: string } | null;
function openText(): Now {
  const t = nowAracaju();
  if (!t || t.d < 0) return null;
  const today = HOURS[t.d];
  if (today && t.h >= today[0] && t.h < today[1]) return { open: true, label: "Aberto agora", rest: " · até " + today[1] + "h" };
  if (today && t.h < today[0]) return { open: false, label: "Fechado agora", rest: " · abre hoje às " + today[0] + "h" };
  for (let k = 1; k <= 7; k++) {
    const d = (t.d + k) % 7;
    if (HOURS[d]) return { open: false, label: "Fechado agora", rest: " · abre " + (k === 1 ? "amanhã" : DAYS[d]) + " às " + HOURS[d][0] + "h" };
  }
  return null;
}
function useNow() {
  const [now, setNow] = useState<Now>(() => openText());
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) setNow(openText()); }, 60000);
    return () => clearInterval(id);
  }, []);
  return now;
}
// Ponto "Aberto/Fechado agora" (span no selo do herói, p no card de horário)
export function NowBadge({ as = "span", className = "now" }: { as?: "span" | "p"; className?: string }) {
  const now = useNow();
  const Tag = as;
  return (
    <Tag className={className + (now?.open ? " is-open" : "")} data-now="" hidden={!now}>
      <i aria-hidden="true"></i>
      <span>
        {now && (
          <>
            <b>{now.label}</b>
            {now.rest}
          </>
        )}
      </span>
    </Tag>
  );
}

export const prefersReduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
