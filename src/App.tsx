import { useCallback, useEffect, useState, type ReactNode } from "react";
import { MSG, specById } from "@/data";
import { WaIcon, WaLink, prefersReduced } from "@/components/site/common";
import { Inicio, type InicioSlots } from "@/components/site/Inicio";
import { Especialistas, type Filter } from "@/components/site/Especialistas";
import { Contato, FacaParte, Sobre } from "@/components/site/Paginas";

const VIEWS = ["inicio", "especialistas", "sobre", "contato", "faca-parte"] as const;
type View = (typeof VIEWS)[number];
const readHash = (): View => {
  const id = (location.hash || "#inicio").slice(1);
  return (VIEWS as readonly string[]).includes(id) ? (id as View) : "inicio";
};
const focusView = (v: View) => {
  const h = document.querySelector<HTMLElement>('[data-view="' + v + '"] h1');
  if (h) h.focus({ preventScroll: true });
};

export default function App({ inicioSlots, headerButton }: { inicioSlots?: InicioSlots; headerButton?: ReactNode }) {
  const [view, setView] = useState<View>(readHash);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>({ group: "all", spec: null });

  // Navegação por abas (hash)
  useEffect(() => {
    const onHash = () => {
      const v = readHash();
      setView(v);
      setMenuOpen(false);
      window.scrollTo(0, 0);
      // Ao trocar de aba, leva o foco para o título: leitores de tela anunciam a página nova
      requestAnimationFrame(() => focusView(v));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Entradas: só com JavaScript e sem pedido de menos movimento; sem isso tudo já aparece pronto
  useEffect(() => {
    if (prefersReduced() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("motion");
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    );
    document.querySelectorAll(".pillars").forEach((el) => io.observe(el));
    document.querySelectorAll("#teamPreview").forEach((t) =>
      t.querySelectorAll<HTMLElement>(".person").forEach((el, i) => { el.style.setProperty("--d", Math.min(i % 5, 4) * 0.07 + "s"); io.observe(el); }),
    );
    return () => io.disconnect();
  }, []);

  // Atalhos vindos dos pilares da Início
  const onSpec = useCallback((id: string | null) => {
    if (id) setFilter({ group: specById[id].group, spec: id, arrived: id });
    else setFilter({ group: "all", spec: null });
  }, []);

  const navLink = (id: View, label: string) => (
    <a href={"#" + id} aria-current={view === id ? "page" : undefined}>{label}</a>
  );

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></symbol>
      </svg>

      <a className="skip" id="skip" href="#inicio" onClick={(e) => { e.preventDefault(); focusView(view); }}>Pular para o conteúdo</a>

      <header className="top">
        <div className="wrap">
          <a className="logo" href="#inicio" aria-label="MOE Atalaia, página inicial"><img src="img/logo.png" alt="MOE Atalaia, Centro Médico Odontológico Especializado" /></a>
          <nav className={"main" + (menuOpen ? " open" : "")} id="nav" aria-label="Principal">
            {navLink("inicio", "Início")}
            {navLink("especialistas", "Nossos especialistas")}
            {navLink("sobre", "Sobre nós")}
            {navLink("contato", "Contato")}
            {navLink("faca-parte", "Faça parte")}
          </nav>
          {headerButton ?? <WaLink className="btn btn-wa" msg={MSG.agendar}><WaIcon />Agendar consulta</WaLink>}
          <button className="menu-btn" id="menuBtn" aria-expanded={menuOpen ? "true" : "false"} aria-controls="nav" onClick={() => setMenuOpen((o) => !o)}>Menu</button>
        </div>
      </header>

      <main>
        <Inicio hidden={view !== "inicio"} onSpec={onSpec} slots={inicioSlots} />
        <Especialistas hidden={view !== "especialistas"} filter={filter} setFilter={setFilter} />
        <Sobre hidden={view !== "sobre"} />
        <Contato hidden={view !== "contato"} />
        <FacaParte hidden={view !== "faca-parte"} />
      </main>

      <footer className="site">
        <div className="wrap">
          <div className="grid">
            <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
              <a className="logo" href="#inicio" style={{ justifySelf: "start" }}><img src="img/logo.png" alt="MOE Atalaia" /></a>
              <p style={{ opacity: 0.85, maxWidth: "34ch" }}>Centro médico e odontológico especializado. Saúde, beleza e bem-estar na Atalaia, em Aracaju.</p>
            </div>
            <div><h2>Atendimento</h2><ul><li>Seg a sex · 08h às 20h</li><li>Sábado · 08h às 12h</li><li>R. João Carvalho de Aragão, 391<br />Atalaia, Aracaju/SE<br />CEP 49037-620</li></ul></div>
            <div><h2>Contato</h2><ul><li><WaLink msg={MSG.ola}>WhatsApp (79) 99853-5757</WaLink></li><li><a href="tel:+557930858876">Fixo (79) 3085-8876</a></li><li>moeatalaia@gmail.com</li></ul></div>
            <div><h2>Redes</h2><ul>
              <li><a href="https://www.instagram.com/moeatalaia/" target="_blank" rel="noopener">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@moeatalaia" target="_blank" rel="noopener">TikTok</a></li>
              <li><a href="https://www.facebook.com/moeatalaia" target="_blank" rel="noopener">Facebook</a></li>
              <li><a href="https://www.youtube.com/channel/UCzzVVVllURSV9x7to1fF39Q" target="_blank" rel="noopener">YouTube</a></li>
              <li><a href="https://www.google.com/search?q=moe+atalaia+aracaju" target="_blank" rel="noopener">Avaliações no Google</a></li>
            </ul></div>
          </div>
          <div className="legal"><span>© 2026 MOE Atalaia · Centro Médico Odontológico Especializado</span><span>Aracaju · Sergipe</span></div>
        </div>
      </footer>

      <WaLink className="fab" msg={MSG.agendar} aria-label="Falar no WhatsApp" style={{ color: "var(--wa-ink)" }}><WaIcon /></WaLink>
    </>
  );
}
