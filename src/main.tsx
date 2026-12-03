import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/site.css";
import "./styles/kokonut.css";
import App from "./App";
import { MSG, waUrl } from "./data";
import { WaIcon } from "./components/site/common";
import SlideTextButton from "./components/kokonutui/slide-text-button";
import { Mark, MarkerText } from "./components/kokonutui/marker-text";
import TopoBackground from "./components/kokonutui/topo-background";

// Botões de agendamento mais importantes: texto que desliza ao passar o mouse (mesmo texto)
const slide = (text: string) => (
  <SlideTextButton variant="site" className="btn btn-wa" href={waUrl(MSG.agendar)} target="_blank" rel="noopener" text={text} icon={<WaIcon />} animateIn={false} />
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App
      headerButton={slide("Agendar consulta")}
      inicioSlots={{
        heroButton: slide("Agendar pelo WhatsApp"),
        ctaButton: slide("Agendar pelo WhatsApp"),
        pillarsTitle: (
          <MarkerText as="span" gap={0}>
            Três frentes de cuidado, <Mark type="highlight" color="rgba(92,192,202,.42)">uma só equipe</Mark>
          </MarkerText>
        ),
        wrapCalm: (children) => (
          <TopoBackground className="topo-calm" labels={false} speed={0.5} interactive>
            {children}
          </TopoBackground>
        ),
      }}
    />
  </StrictMode>,
);
