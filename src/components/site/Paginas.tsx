import { useState, type FormEvent } from "react";
import { MSG, ROOMS, waUrl } from "@/data";
import { NowBadge, WaIcon, WaLink } from "./common";

export function Sobre({ hidden }: { hidden: boolean }) {
  return (
    <div className="view" data-view="sobre" hidden={hidden}>
      <section className="page-head">
        <div className="wrap">
          <h1 tabIndex={-1}>Uma clínica de bairro com estrutura de centro médico</h1>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 36 }}>
        <div className="wrap split">
          <div className="prose">
            <p className="lead" style={{ color: "var(--fg)" }}>A MOE Atalaia nasceu para que os moradores da Zona Sul de Aracaju cuidassem da saúde sem enfrentar trânsito, fila e deslocamento.</p>
            <p className="muted">Reunimos especialidades médicas e odontológicas, além de fisioterapia, nutrição, psicologia e estética, em um prédio moderno, com fácil acesso e estacionamento. Tudo foi pensado para o seu conforto: rampa e vaga preferencial, salas climatizadas, espaço para as crianças e um jardim interno para quem espera.</p>
            <p className="muted">Aqui, os profissionais se conhecem e trocam informações. Assim fica mais fácil cuidar de você por inteiro, em cada fase da vida.</p>
            <div className="btns" style={{ marginTop: 8 }}><WaLink className="btn btn-wa" msg={MSG.agendar}><WaIcon />Agendar pelo WhatsApp</WaLink></div>
          </div>
          <div className="gallery" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
            <figure className="wide tall"><img src="img/sala-65.jpg" alt="Recepção da clínica, com balcão, cadeiras de espera e escada" /><figcaption>Recepção</figcaption></figure>
            <figure><img src="img/espaco2.jpg" alt="Ambiente interno da clínica" /></figure>
            <figure><img src="img/sala-29.jpg" alt="Consultório com mesa e poltronas" /><figcaption>Consultório</figcaption></figure>
          </div>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cols3">
            <div className="card c-saude"><span className="k" style={{ color: "var(--c)" }}>Missão</span><h2 className="h3">Cuidar bem de todas as gerações</h2><p className="muted">Oferecer serviços modernos de saúde, beleza e bem-estar, com qualidade, em um ambiente seguro, agradável e acolhedor.</p></div>
            <div className="card c-beleza"><span className="k" style={{ color: "var(--c)" }}>Visão</span><h2 className="h3">Ser referência na Zona Sul de Aracaju</h2><p className="muted">Ser lembrada como o centro de saúde, beleza e bem-estar de confiança da região, com uma equipe especializada, atualizada e dedicada.</p></div>
            <div className="card c-bem"><span className="k" style={{ color: "var(--c)" }}>Valores</span><h2 className="h3">O que nos guia</h2><div className="values" style={{ marginTop: 4 }}><span>Amor ao próximo</span><span>Respeito</span><span>Prazer em servir</span><span>Honestidade</span><span>Dedicação</span></div></div>
          </div>
        </div>
      </section>
      <section className="block story">
        <div className="wrap">
          <img src="img/equipe/erika.jpg" alt="Érika Cavalcante, sócia-fundadora da MOE Atalaia" />
          <div>
            <span className="eyebrow">Nossa história</span>
            <blockquote style={{ marginTop: 14 }}>“Vimos a Atalaia virar o bairro que mais cresce em Aracaju. Faltava um lugar onde a família inteira pudesse se cuidar sem sair daqui. A MOE é esse lugar.”
              <cite><b>Érika Cavalcante</b> · Sócia-fundadora</cite>
            </blockquote>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "clamp(56px,8vw,96px)" }}>
        <div className="wrap">
          <div className="cta">
            <div><h2>Venha conhecer a MOE de perto</h2><p>Marque sua consulta pelo WhatsApp. A recepção encontra o profissional e o horário que cabem na sua rotina.</p></div>
            <WaLink className="btn btn-wa" msg={MSG.agendar}><WaIcon />Agendar pelo WhatsApp</WaLink>
          </div>
        </div>
      </section>
    </div>
  );
}

// Copiar: mostra "Copiado" com o visto desenhado; se a área de transferência falhar, seleciona o texto
function CopyBtn({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  function selectVal(b: HTMLButtonElement) {
    const v = b.closest(".channel")!.querySelector(".val")!; const r = document.createRange(); r.selectNodeContents(v);
    const s = window.getSelection()!; s.removeAllRanges(); s.addRange(r);
  }
  return (
    <button
      className={"mini" + (done ? " done" : "")}
      data-copy={text}
      aria-live="polite"
      onClick={(e) => {
        const b = e.currentTarget;
        const ok = () => { setDone(true); setTimeout(() => setDone(false), 1600); };
        try { navigator.clipboard.writeText(text).then(ok, () => selectVal(b)); } catch { selectVal(b); }
      }}
    >
      {done ? (<><svg className="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Copiado</>) : "Copiar"}
    </button>
  );
}

export function Contato({ hidden }: { hidden: boolean }) {
  const [name, setName] = useState(""), [type, setType] = useState("Quero agendar uma consulta"), [msg, setMsg] = useState("");
  const [err, setErr] = useState(""), [inv, setInv] = useState<{ n?: boolean; m?: boolean }>({}), [out, setOut] = useState<string | null>(null);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = name.trim(), m = msg.trim();
    setInv({ n: !n, m: !m });
    if (!n || !m) {
      setErr(!n && !m ? "Preencha seu nome e a mensagem para continuar." : !n ? "Preencha seu nome para a recepção saber com quem está falando." : "Escreva a mensagem: o que você precisa e quando prefere.");
      setOut(null);
      document.getElementById(n ? "fbMsg" : "fbName")?.focus();
      return;
    }
    setErr("");
    setOut("Olá! Meu nome é " + n + ". Assunto: " + type + ".\n\n" + m);
  }
  return (
    <div className="view" data-view="contato" hidden={hidden}>
      <section className="page-head">
        <div className="wrap">
          <h1 tabIndex={-1}>Fale com a gente</h1>
          <p className="lead">O WhatsApp é o caminho mais rápido. Nossa recepção responde em horário comercial e ajuda você a escolher o profissional e o melhor horário.</p>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 36 }}>
        <div className="wrap split">
          <div style={{ display: "grid", gap: 28 }}>
            <div className="channels">
              <div className="channel"><span className="lbl">WhatsApp</span><span className="val">(79) 99853-5757</span><span className="acts"><WaLink className="mini" msg={MSG.ola} style={{ color: "var(--wa)" }}>Abrir conversa</WaLink></span></div>
              <div className="channel"><span className="lbl">Telefone fixo</span><span className="val">(79) 3085-8876</span><span className="acts"><a className="mini" href="tel:+557930858876">Ligar</a><CopyBtn text="(79) 3085-8876" /></span></div>
              <div className="channel"><span className="lbl">E-mail</span><span className="val val-text">moeatalaia@gmail.com</span><span className="acts"><CopyBtn text="moeatalaia@gmail.com" /></span></div>
              <div className="channel"><span className="lbl">Endereço</span><span className="val val-text">R. João Carvalho de Aragão, 391 · Atalaia, Aracaju/SE · CEP 49037-620</span><span className="acts"><a className="mini" href="https://www.google.com/maps/search/?api=1&query=R.+Jo%C3%A3o+Carvalho+de+Arag%C3%A3o%2C+391%2C+Atalaia%2C+Aracaju+-+SE%2C+49037-620" target="_blank" rel="noopener">Ver no mapa</a></span></div>
            </div>
            <div className="card">
              <h2 className="h3">Horário de atendimento</h2>
              <NowBadge as="p" className="now hours-now" />
              <div className="hours">
                <div><span>Segunda a sexta</span><b>08h às 20h</b></div>
                <div><span>Sábado</span><b>08h às 12h</b></div>
                <div style={{ border: 0 }}><span>Domingo e feriados</span><b className="muted">Fechado</b></div>
              </div>
            </div>
          </div>
          <form className="fb" id="fb" noValidate onSubmit={submit}>
            <div><h2 className="h3">Peça seu horário</h2><p className="muted" style={{ marginTop: 6 }}>Diga o que você precisa e quando prefere. A recepção responde pelo WhatsApp com os horários livres. Também vale para dúvidas, elogios e sugestões.</p></div>
            <label htmlFor="fbName">Seu nome<input id="fbName" name="nome" autoComplete="name" required aria-describedby="fbErr" aria-invalid={inv.n === undefined ? undefined : inv.n ? "true" : "false"} value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label htmlFor="fbType">Assunto<select id="fbType" name="assunto" value={type} onChange={(e) => setType(e.target.value)}><option>Quero agendar uma consulta</option><option>Tenho uma dúvida</option><option>Elogio</option><option>Sugestão ou reclamação</option></select></label>
            <label htmlFor="fbMsg">Mensagem<textarea id="fbMsg" name="mensagem" required aria-describedby="fbErr" aria-invalid={inv.m === undefined ? undefined : inv.m ? "true" : "false"} placeholder="Ex.: quero marcar com um dentista, de preferência à tarde" value={msg} onChange={(e) => setMsg(e.target.value)}></textarea></label>
            <p className="form-err" id="fbErr" role="alert" hidden={!err}>{err}</p>
            <button className="btn btn-wa" type="submit" style={{ justifySelf: "start" }}><WaIcon />Preparar mensagem</button>
            <div className="fb-out" id="fbOut" hidden={!out}>
              <span>Sua mensagem está pronta. Confira e toque abaixo para enviar pelo WhatsApp da recepção.</span>
              <div className="fb-preview"><small>Como a recepção vai receber</small><p className="bubble" id="fbPreview">{out}</p></div>
              <a className="btn btn-wa" id="fbLink" href={out ? waUrl(out) : "#"} target="_blank" rel="noopener" style={{ justifySelf: "start" }}><WaIcon />Enviar pelo WhatsApp</a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export function FacaParte({ hidden }: { hidden: boolean }) {
  return (
    <div className="view" data-view="faca-parte" hidden={hidden}>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Faça parte · Para profissionais de saúde</span>
          <h1 tabIndex={-1}>Seu consultório pronto na Atalaia, sem dor de cabeça</h1>
          <p className="lead">Alugue uma sala na MOE e atenda seus pacientes em uma estrutura completa, no bairro que mais cresce em Aracaju. Você cuida dos pacientes. A gente cuida do resto.</p>
          <div className="btns"><WaLink className="btn btn-wa" msg={MSG.salas}><WaIcon />Quero conhecer as salas</WaLink></div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 44 }}>
        <div className="wrap">
          <div className="head"><h2>Escolha o formato que cabe na sua agenda</h2></div>
          <div className="cols3">
            <div className="card"><span className="k">Para quem tem agenda cheia</span><h3>Sala exclusiva</h3><p className="muted">Um consultório só seu, com a sua identidade, disponível em todos os horários.</p></div>
            <div className="card"><span className="k">Para quem atende em dias fixos</span><h3>Turno fixo</h3><p className="muted">Reserve manhãs ou tardes certas da semana e pague apenas por elas. O turno da tarde se estende até a noite.</p></div>
            <div className="card"><span className="k">Para quem está começando</span><h3>Por hora</h3><p className="muted">Use a sala só quando tiver paciente marcado. Ideal para testar a região.</p></div>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="card" style={{ padding: 30 }}>
            <h3>O que está incluído</h3>
            <ul className="checks" style={{ marginTop: 8 }}>
              <li>Salas climatizadas e mobiliadas</li>
              <li>Recepção para acolher seus pacientes</li>
              <li>Internet a cabo e Wi-Fi liberado</li>
              <li>Divulgação nas redes sociais da MOE</li>
              <li>Agenda digital compartilhada*</li>
              <li>Presença no site*</li>
              <li>Agendamento on-line para seus pacientes</li>
              <li>Liberdade para definir os valores dos seus serviços</li>
            </ul>
            <p className="muted" style={{ marginTop: 14, fontSize: "var(--fs-small)" }}>* Somente para quem tem turno fixo.</p>
          </div>
          <div className="card" style={{ padding: 30 }}>
            <h3>Contas que deixam de ser suas</h3>
            <ul className="checks" style={{ marginTop: 8 }}>
              <li>Salário de recepcionista</li>
              <li>Água e energia</li>
              <li>IPTU</li>
              <li>Telefone e internet</li>
              <li>Coleta de lixo hospitalar</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head"><h2>Bons motivos para atender aqui</h2></div>
          <div className="cols3">
            <div className="card"><h3>Localização estratégica</h3><p className="muted">Na Atalaia, região com maior crescimento habitacional e de investimentos de Aracaju. Perto de quem mora, longe do trânsito do centro.</p></div>
            <div className="card"><h3>Você não é só mais um</h3><p className="muted">Uma equipe enxuta e multidisciplinar, que indica pacientes entre si. O seu crescimento também é o nosso.</p></div>
            <div className="card"><h3>Custo que faz sentido</h3><p className="muted">Estrutura de clínica grande pelo preço de uma sala, com salas de diferentes tamanhos para cada tipo de atendimento.</p></div>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head"><h2>Veja onde você vai atender</h2><p className="lead">Alguns dos ambientes disponíveis. Na visita, mostramos as salas livres no momento.</p></div>
          <div className="rooms" id="rooms">
            {ROOMS.map(([n, label]) => (
              <figure key={n}><img loading="lazy" src={"img/sala-" + n + ".jpg"} alt={label} /><figcaption>{label}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta">
            <div><h2>Venha tomar um café e conhecer as salas</h2><p>Agende uma visita sem compromisso. Mostramos os consultórios disponíveis e montamos a proposta para o seu formato de atendimento.</p></div>
            <WaLink className="btn btn-wa" msg={MSG.visita}><WaIcon />Agendar visita</WaLink>
          </div>
        </div>
      </section>
    </div>
  );
}
