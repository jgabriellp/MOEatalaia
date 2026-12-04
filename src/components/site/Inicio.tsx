import { useEffect, useRef } from "react";
import { MSG, PREVIEW, SPECS, byKey, peopleFor, type Area } from "@/data";
import { NowBadge, PersonCard, WaIcon, WaLink, prefersReduced } from "./common";

// Leitura da fachada: pontos na foto original (1000 × 666 px) e para onde vai cada etiqueta
const PTS = [
  { x: 442, y: 266, dx: -150, dy: -70, side: "left", t: "391", s: "R. João Carvalho de Aragão" },
  { x: 530, y: 372, dx: -10, dy: -150, side: "up", t: "Recepção no térreo" },
  { x: 686, y: 418, dx: 90, dy: -60, side: "right", t: "Rampa de acesso" },
];

function useFacade(photoRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const photo = photoRef.current, img = photo && photo.querySelector("img");
    if (!photo || !img) return;
    const reduce = prefersReduced();
    const box = document.createElement("div"); box.className = "facade"; box.setAttribute("aria-hidden", "true");
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); box.appendChild(svg);
    const key = document.createElement("ol"); key.className = "facade-key"; key.setAttribute("aria-label", "Pontos da fachada");
    const els = PTS.map((p, i) => {
      const t = 0.55 + i * 0.32 + "s";
      const ln = document.createElementNS(NS, "line"); ln.setAttribute("pathLength", "1"); ln.style.setProperty("--t", t); svg.appendChild(ln);
      const pt = document.createElement("span"); pt.className = "pt"; pt.style.setProperty("--t", t); pt.innerHTML = "<b>" + (i + 1) + "</b>"; box.appendChild(pt);
      const lb = document.createElement("span"); lb.className = "lb " + p.side; lb.style.setProperty("--t", t);
      lb.innerHTML = p.t + (p.s ? "<small>" + p.s + "</small>" : ""); box.appendChild(lb);
      key.insertAdjacentHTML("beforeend", "<li><b>" + (i + 1) + "</b>" + p.t + "</li>");
      return { p, ln, pt, lb };
    });
    photo.appendChild(box);
    photo.appendChild(key);
    function layout() {
      const W = img!.clientWidth, H = img!.clientHeight; if (!W || !H) return;
      box.style.width = W + "px"; box.style.height = H + "px";
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      const k = Math.max(W / 1000, H / 666), ox = (W - 1000 * k) / 2, oy = (H - 666 * k) / 2;
      const f = Math.min(1, W / 520); // aproxima as etiquetas da foto em telas menores
      els.forEach((e) => {
        const x = ox + e.p.x * k, y = oy + e.p.y * k, ex = x + e.p.dx * f, ey = y + e.p.dy * f;
        e.ln.setAttribute("x1", String(x)); e.ln.setAttribute("y1", String(y)); e.ln.setAttribute("x2", String(ex)); e.ln.setAttribute("y2", String(ey));
        e.pt.style.left = x + "px"; e.pt.style.top = y + "px";
        // A etiqueta fica do lado indicado e nunca sai da foto
        const w = e.lb.offsetWidth, h = e.lb.offsetHeight;
        let L: number, T: number;
        if (e.p.side === "up") { L = ex - w / 2; T = ey - h - 6; }
        else if (e.p.side === "right") { L = ex + 8; T = ey - h / 2; }
        else { L = ex - w - 8; T = ey - h / 2; }
        L = Math.max(10, Math.min(W - w - 10, L)); T = Math.max(10, Math.min(H - h - 10, T));
        e.lb.style.left = L + "px"; e.lb.style.top = T + "px";
      });
    }
    if (img.complete) layout(); else img.addEventListener("load", layout);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(layout); ro.observe(img); } else window.addEventListener("resize", layout);
    // Desenha uma vez, quando a foto entra na tela (no celular ela fica abaixo do texto); depois fica assentado
    let io: IntersectionObserver | null = null;
    if (!reduce) {
      const play = () => {
        box.classList.add("play");
        els[els.length - 1].lb.addEventListener("animationend", () => box.classList.remove("play"), { once: true });
      };
      if (typeof IntersectionObserver === "undefined") play();
      else {
        box.classList.add("wait");
        io = new IntersectionObserver(([en]) => {
          if (en.isIntersecting) { io!.disconnect(); box.classList.remove("wait"); play(); }
        }, { threshold: 0.45 });
        io.observe(photo);
      }
    }
    return () => { io?.disconnect(); ro?.disconnect(); window.removeEventListener("resize", layout); img.removeEventListener("load", layout); box.remove(); key.remove(); };
  }, [photoRef]);
}

function PillarList({ area, onSpec }: { area: Area; onSpec: (id: string | null) => void }) {
  const list = SPECS.filter((s) => s.areas.indexOf(area) > -1);
  // primeiro as que têm profissional
  list.sort((a, b) => (peopleFor(b.id).length ? 1 : 0) - (peopleFor(a.id).length ? 1 : 0));
  const extra = list.length - 6;
  return (
    <ul data-area={area}>
      {list.slice(0, 6).map((s) => (
        <li key={s.id}>
          <a href="#especialistas" data-spec={s.id} onClick={() => onSpec(s.id)}>{s.name}</a>
        </li>
      ))}
      {extra > 0 && (
        <li className="more">
          <a href="#especialistas" onClick={() => onSpec(null)}>+{extra}{extra === 1 ? " especialidade" : " especialidades"}</a>
        </li>
      )}
    </ul>
  );
}

export type InicioSlots = {
  teamPreview?: React.ReactNode;
  heroButton?: React.ReactNode;
  ctaButton?: React.ReactNode;
  pillarsTitle?: React.ReactNode;
  wrapCalm?: (children: React.ReactNode) => React.ReactNode;
};

export function Inicio({ hidden, onSpec, slots = {} }: { hidden: boolean; onSpec: (id: string | null) => void; slots?: InicioSlots }) {
  const photoRef = useRef<HTMLDivElement>(null);
  useFacade(photoRef);

  const calm = (
    <>
      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head">
            <h2>Um lugar tranquilo para cuidar de você</h2>
            <p className="lead">Salas climatizadas, jardim interno e um cantinho para as crianças enquanto você é atendido.</p>
          </div>
          <div className="gallery">
            <figure className="wide tall"><img src="img/sala-66.jpg" alt="Recepção ampla com cadeiras e balcão de atendimento" /><figcaption>Recepção</figcaption></figure>
            <figure className="tall"><img src="img/sala-infantil.jpg" alt="Sala de espera infantil" /><figcaption>Espaço infantil</figcaption></figure>
            <figure><img src="img/jardim.jpg" alt="Jardim interno com plantas" /><figcaption>Jardim interno</figcaption></figure>
            <figure><img src="img/sala-77.jpg" alt="Consultório odontológico" /><figcaption>Consultório odontológico</figcaption></figure>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta">
            <div><h2>Marque sua consulta em poucos minutos</h2><p>Fale com a nossa recepção pelo WhatsApp. A gente indica o profissional certo e encontra o melhor horário para você.</p></div>
            {slots.ctaButton ?? <WaLink className="btn btn-wa" msg={MSG.agendar}><WaIcon />Agendar pelo WhatsApp</WaLink>}
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="view" data-view="inicio" hidden={hidden}>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <span className="eyebrow">Centro médico e odontológico · Atalaia, Aracaju</span>
            <h1 tabIndex={-1}>Saúde, beleza e bem-estar no mesmo endereço, pertinho de casa.</h1>
            <p className="lead">Médicos, dentistas, psicólogos, fisioterapeutas, nutricionistas e esteticistas reunidos em um só lugar. Você resolve tudo sem atravessar a cidade, com estacionamento na porta e atendimento acolhedor.</p>
            <div className="btns">
              {slots.heroButton ?? <WaLink className="btn btn-wa" msg={MSG.agendar}><WaIcon />Agendar pelo WhatsApp</WaLink>}
              <a className="btn btn-ghost" href="#especialistas">Conhecer os especialistas</a>
            </div>
            <div className="facts">
              <span><strong>{SPECS.length}</strong> especialidades</span>
              <span><strong>Seg a sex</strong> 8h às 20h · <strong>Sáb</strong> 8h às 12h</span>
              <span><strong>Estacionamento</strong> e acessibilidade</span>
            </div>
          </div>
          <div className="hero-photo" ref={photoRef}>
            <img src="img/espaco1.jpg" alt="Fachada da MOE Atalaia, com vagas de estacionamento e rampa de acesso" />
            <div className="hero-tag">
              <div><b>Seja bem-vindo</b><span>Rampa, vaga preferencial e recepção no térreo.</span><NowBadge /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head">
            <h2>{slots.pillarsTitle ?? "Três frentes de cuidado"}</h2>
            <p className="lead">Os três traços do nosso símbolo representam o que fazemos: cuidar da sua saúde, da sua autoestima e do seu equilíbrio. Toque numa especialidade para ver quem atende.</p>
          </div>
          <div className="pillars">
            <article className="pillar c-saude">
              <h3>Saúde</h3>
              <p className="muted">Consultas médicas e odontológicas, reabilitação e acompanhamento para toda a família, das crianças aos idosos.</p>
              <PillarList area="saude" onSpec={onSpec} />
            </article>
            <article className="pillar c-beleza">
              <h3>Beleza</h3>
              <p className="muted">Tratamentos estéticos e um sorriso cuidado por especialistas, com segurança e resultado natural.</p>
              <PillarList area="beleza" onSpec={onSpec} />
            </article>
            <article className="pillar c-bem">
              <h3>Bem-estar</h3>
              <p className="muted">Apoio emocional nas três fases da vida, terapias integrativas e cuidados que ajudam você a viver melhor no dia a dia.</p>
              <PillarList area="bem" onSpec={onSpec} />
            </article>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head">
            <h2>Gente que você vai querer rever</h2>
            <p className="lead">Conheça alguns dos profissionais que atendem na MOE. Escolha o seu e agende direto pelo WhatsApp.</p>
          </div>
          {slots.teamPreview ?? (
            <div className="team team-4" id="teamPreview">
              {PREVIEW.map((k) => <PersonCard key={k} p={byKey[k]} />)}
            </div>
          )}
          <div className="btns" style={{ marginTop: 36, justifyContent: "center", alignItems: "center", gap: "12px 24px" }}><a className="btn btn-ghost" href="#especialistas">Ver toda a equipe</a><a className="proof-link" href="https://www.google.com/search?q=moe+atalaia+aracaju" target="_blank" rel="noopener">Veja o que os pacientes dizem no Google</a></div>
        </div>
      </section>

      {slots.wrapCalm ? slots.wrapCalm(calm) : calm}
    </div>
  );
}
