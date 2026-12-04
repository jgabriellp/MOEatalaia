import { useLayoutEffect, useRef } from "react";
import { COM_FOTO, GROUPS, MSG, SPECS, TEAM, groupsOf, specById, type GroupId, type Person } from "@/data";
import { PersonCard, PersonRow, WaIcon, WaLink, prefersReduced } from "./common";

export type Filter = { group: "all" | GroupId; spec: string | null; arrived?: string | null };

const plural = (n: number) => n + (n === 1 ? " profissional" : " profissionais");

export function Especialistas({ hidden, filter, setFilter }: { hidden: boolean; filter: Filter; setFilter: (f: Filter) => void }) {
  const { group, spec } = filter;
  const match = (p: Person) => {
    if (spec) return p.specs.indexOf(spec) > -1;
    if (group !== "all") return groupsOf(p).indexOf(group) > -1;
    return true;
  };
  const withPhoto = TEAM.filter((p) => COM_FOTO[p.key]);
  const without = TEAM.filter((p) => !COM_FOTO[p.key]);
  const shown = withPhoto.filter(match).length, shownOthers = without.filter(match).length;
  const total = shown + shownOthers;
  const label = spec ? specById[spec].name : group !== "all" ? GROUPS[group] : null;

  // Cartões que voltam a aparecer entram com um leve ajuste de escala (como na versão original)
  const gridRef = useRef<HTMLDivElement>(null);
  const prevShown = useRef<Set<string> | null>(null);
  useLayoutEffect(() => {
    const els = Array.from(gridRef.current?.querySelectorAll<HTMLElement>(".person") ?? []);
    const now = new Set(els.filter((el) => !el.hidden).map((el) => el.dataset.key!));
    const before = prevShown.current;
    if (before && !prefersReduced()) {
      let revealed = 0;
      els.forEach((el) => {
        if (!el.hidden && !before.has(el.dataset.key!) && el.animate)
          el.animate([{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: Math.min(revealed++, 5) * 40, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
      });
    }
    prevShown.current = now;
  }, [group, spec]);

  const emptyName = spec ? specById[spec].name : "";

  return (
    <div className="view" data-view="especialistas" hidden={hidden}>
      <section className="page-head">
        <div className="wrap">
          <h1 tabIndex={-1}>Encontre o profissional certo para você</h1>
          <p className="lead">São {SPECS.length} especialidades no mesmo endereço. Escolha o tipo de atendimento, toque no que você precisa e veja quem atende. Se não souber por onde começar, a recepção indica.</p>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="filters" id="groupFilters" role="group" aria-label="Filtrar por tipo de atendimento">
            {(["all", "medicos", "dentistas", "terapias", "estetica"] as const).map((g) => (
              <button key={g} type="button" data-g={g} aria-pressed={group === g ? "true" : "false"} onClick={() => setFilter({ group: g, spec: null })}>
                {g === "all" ? "Todos" : GROUPS[g]}
              </button>
            ))}
          </div>
          <div className="spec-chips" id="specChips" role="group" aria-label="Escolher especialidade" hidden={group === "all"}>
            {group !== "all" &&
              SPECS.filter((s) => s.group === group).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-spec={s.id}
                  className={filter.arrived === s.id ? "arrived" : undefined}
                  aria-pressed={spec === s.id ? "true" : "false"}
                  onClick={() => setFilter({ group, spec: spec === s.id ? null : s.id })}
                >
                  {s.name}
                </button>
              ))}
          </div>
          <p className="spec-status" id="specStatus" aria-live="polite">
            {label ? (
              <>
                <span><b>{label}</b>: {plural(total)}</span>
                <button type="button" id="clearFilter" onClick={() => setFilter({ group: "all", spec: null })}>Ver todos</button>
              </>
            ) : (
              <span>{plural(total) + " na equipe. " + (group === "all" ? "Escolha um tipo de atendimento para ver as especialidades." : "")}</span>
            )}
          </p>
          <div className="card empty" id="specEmpty" hidden={!(spec && total === 0)}>
            <p id="specEmptyText">{spec && total === 0 ? "Ainda não temos um profissional de " + emptyName + " listado aqui. Fale com a recepção: ela confirma quem atende e marca o seu horário." : ""}</p>
            <WaLink className="btn btn-wa" id="specEmptyBtn" msg={spec && total === 0 ? "Olá! Vim pelo site da MOE Atalaia e procuro atendimento de " + emptyName + ".\n\nPodem me indicar o profissional certo para o meu caso e me dizer quando é a primeira consulta disponível?" : MSG.agendar}><WaIcon />Agendar pelo WhatsApp</WaLink>
          </div>
          <div className="team" id="teamAll" ref={gridRef}>
            {withPhoto.map((p) => <PersonCard key={p.key} p={p} hidden={!match(p)} />)}
          </div>
          <div className="others" id="others" hidden={shownOthers === 0}>
            <h2 className="h3">Também atendem na MOE</h2>
            <ul id="othersList">
              {without.map((p) => <PersonRow key={p.key} p={p} hidden={!match(p)} />)}
            </ul>
          </div>
          <p className="proof"><a href="https://www.google.com/search?q=moe+atalaia+aracaju" target="_blank" rel="noopener">Veja o que os pacientes dizem no Google</a></p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="cta">
            <div><h2>Não sabe com quem marcar?</h2><p>Conte para a recepção o que você está sentindo ou precisando. A gente indica o profissional certo e o melhor horário.</p></div>
            <WaLink className="btn btn-wa" msg={MSG.triagem}><WaIcon />Agendar pelo WhatsApp</WaLink>
          </div>
        </div>
      </section>
    </div>
  );
}
