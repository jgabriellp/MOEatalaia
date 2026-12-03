import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { byKey, PREVIEW } from "@/data";
import { BookLink, Dots, prefersReduced } from "./common";

/*
 * Carrossel da equipe na Início, com base no carousel-cards do KokonutUI:
 * trilho horizontal com cards 4:5 encaixados, arrastar com o mouse, setas e teclado.
 * Diferenças pedidas: os cards trazem só foto, nome, especialidade e "Agendar";
 * a seção já abre com 4 cards inteiros (1 no celular) e uma pontinha do próximo na borda,
 * para convidar a pessoa a deslizar. Cards sempre retos: sem inclinação nem pilha.
 */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function TeamRail() {
  const people = PREVIEW.map((k) => byKey[k]);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const step = () => {
    const s = scrollerRef.current, first = s?.querySelector<HTMLElement>(".rail-card");
    if (!s || !first) return 1;
    const gap = parseFloat(getComputedStyle(first.parentElement!).columnGap) || 0;
    return first.offsetWidth + gap;
  };
  const goTo = useCallback((i: number) => {
    const s = scrollerRef.current; if (!s) return;
    const n = clamp(i, 0, people.length - 1);
    s.scrollTo({ left: n * step(), behavior: prefersReduced() ? "auto" : "smooth" });
  }, [people.length]);

  // Índice ativo (contador "01 / 10")
  useEffect(() => {
    const s = scrollerRef.current; if (!s) return;
    const onScroll = () => {
      const atEnd = s.scrollLeft >= s.scrollWidth - s.clientWidth - 2;
      const i = atEnd ? people.length - 1 : clamp(Math.round(s.scrollLeft / step()), 0, people.length - 1);
      if (i !== activeRef.current) { activeRef.current = i; setActive(i); }
    };
    s.addEventListener("scroll", onScroll, { passive: true });
    return () => s.removeEventListener("scroll", onScroll);
  }, [people.length]);

  // Arrastar com o mouse (no toque, a rolagem nativa já resolve)
  useEffect(() => {
    const s = scrollerRef.current; if (!s) return;
    let startX = 0, startLeft = 0, moved = false, down = false, id = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = s.scrollLeft; id = e.pointerId;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; s.dataset.dragging = "true"; s.setPointerCapture(id); }
      if (moved) s.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (moved) {
        delete s.dataset.dragging;
        goTo(Math.round(s.scrollLeft / step()));
      }
    };
    // Depois de arrastar, o clique não abre o link do card
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    s.addEventListener("pointerdown", onDown);
    s.addEventListener("pointermove", onMove);
    s.addEventListener("pointerup", onUp);
    s.addEventListener("pointercancel", onUp);
    s.addEventListener("click", onClick, true);
    return () => {
      s.removeEventListener("pointerdown", onDown);
      s.removeEventListener("pointermove", onMove);
      s.removeEventListener("pointerup", onUp);
      s.removeEventListener("pointercancel", onUp);
      s.removeEventListener("click", onClick, true);
    };
  }, [goTo]);

  // Largura da barra de rolagem vertical (100vw a inclui): o trilho vai de borda a borda sem vazar para o lado
  useEffect(() => {
    const set = () => document.documentElement.style.setProperty("--sbw", window.innerWidth - document.documentElement.clientWidth + "px");
    set();
    window.addEventListener("resize", set);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(set) : null;
    ro?.observe(document.body);
    return () => { window.removeEventListener("resize", set); ro?.disconnect(); };
  }, []);

  // Entrada: quando o carrossel aparece, os cards sobem de leve em sequência curta, uma vez só
  // (o mesmo gesto da prévia da equipe na versão anterior). Sem JavaScript ou com menos movimento, já aparecem prontos.
  useEffect(() => {
    const root = rootRef.current; if (!root || prefersReduced() || typeof IntersectionObserver === "undefined") return;
    root.classList.add("will-reveal");
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { root.classList.add("is-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.2 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(active + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(active - 1); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0); }
    else if (e.key === "End") { e.preventDefault(); goTo(people.length - 1); }
  };
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="team-rail" ref={rootRef}>
      <div className="rail-bar">
        <span className="rail-count" aria-hidden="true">{pad(active + 1)} / {pad(people.length)}</span>
        <button type="button" className="rail-arrow" aria-label="Profissional anterior" onClick={() => goTo(active - 1)} disabled={active === 0}><ChevronLeft aria-hidden="true" /></button>
        <button type="button" className="rail-arrow" aria-label="Próximo profissional" onClick={() => goTo(active + 1)} disabled={active === people.length - 1}><ChevronRight aria-hidden="true" /></button>
      </div>
      <div className="rail-scroller" ref={scrollerRef} tabIndex={0} role="region" aria-roledescription="carrossel" aria-label="Profissionais da MOE" onKeyDown={onKey}>
        <ul className="rail-track">
          {people.map((p, i) => (
            <li className="rail-card" key={p.key} style={{ "--i": i } as React.CSSProperties}>
              <div className="rail-expand">
                <div className="rail-tilt">
                  <div className="person">
                    <div className="rail-photo"><img className="ph" loading="lazy" draggable={false} src={"img/equipe/" + p.key + ".jpg"} alt={p.name + ", " + p.role} /></div>
                    <div className="rail-info">
                      <Dots p={p} />
                      <b>{p.name}</b>
                      <span>{p.role}</span>
                      <BookLink p={p} />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
