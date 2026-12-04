// Conteúdo da landing: mesma fonte de dados do script da versão em HTML único.

export const WA_NUMBER = "5579998535757";
export const waUrl = (t: string) => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t);

// Mensagens de WhatsApp (as mesmas do HTML original)
export const MSG = {
  agendar:
    "Olá! Vim pelo site da MOE Atalaia e quero agendar uma consulta.\n\nServiço que procuro: (escreva aqui)\n\nPodem me indicar o profissional certo para o meu caso e me dizer quando é a primeira consulta disponível?",
  triagem:
    "Olá! Vim pelo site da MOE Atalaia e não sei com qual profissional marcar.\n\nO que estou sentindo ou precisando: (escreva aqui)\n\nPodem me indicar o profissional certo para o meu caso e me dizer quando é a primeira consulta disponível?",
  ola: "Olá! Vim pelo site da MOE Atalaia.",
  salas: "Olá! Sou profissional de saúde e quero saber sobre o aluguel de salas na MOE Atalaia.",
  visita: "Olá! Quero agendar uma visita para conhecer as salas da MOE Atalaia.",
};

export type GroupId = "medicos" | "dentistas" | "terapias" | "estetica";
export type Area = "saude" | "beleza" | "bem";

// ---- Lista única de especialidades: usada nos pilares da Início e no filtro de Especialistas ----
export const GROUPS: Record<GroupId, string> = { medicos: "Médicos", dentistas: "Dentistas", terapias: "Terapias", estetica: "Estética" };

export type Spec = { id: string; name: string; group: GroupId; areas: Area[] };
export const SPECS: Spec[] = (
  [
    ["clinico", "Clínico geral", "medicos", ["saude"]],
    ["psiquiatria", "Psiquiatria e saúde mental", "medicos", ["saude", "bem"]],
    ["dentista", "Dentista clínico", "dentistas", ["saude"]],
    ["implantes", "Implantes dentários", "dentistas", ["saude"]],
    ["ortodontia", "Ortodontia (aparelho)", "dentistas", ["saude", "beleza"]],
    ["periodontia", "Periodontia (gengiva)", "dentistas", ["saude"]],
    ["protese", "Prótese e reabilitação oral", "dentistas", ["saude", "beleza"]],
    ["odontopediatria", "Odontopediatria", "dentistas", ["saude"]],
    ["fisioterapia", "Fisioterapia", "terapias", ["saude"]],
    ["fisio-pelvica", "Fisioterapia pélvica", "terapias", ["saude"]],
    ["nutricao", "Nutrição e nutrição esportiva", "terapias", ["saude"]],
    ["psicologia", "Psicologia", "terapias", ["bem"]],
    ["acupuntura", "Acupuntura", "terapias", ["bem"]],
    ["terapia-oriental", "Terapia oriental", "terapias", ["bem"]],
    ["taichi", "Tai Chi Chuan", "terapias", ["bem"]],
    ["estetica", "Estética facial e corporal", "estetica", ["beleza"]],
    ["harmonizacao", "Harmonização facial", "estetica", ["beleza"]],
  ] as [string, string, GroupId, Area[]][]
).map(([id, name, group, areas]) => ({ id, name, group, areas }));
export const specById: Record<string, Spec> = Object.fromEntries(SPECS.map((s) => [s.id, s]));

// ---- Equipe ----
export type Person = {
  name: string;
  role: string;
  key: string; // arquivo da foto em img/equipe/<key>.jpg
  specs: string[];
  book: boolean; // agenda direto pelo paciente
  group?: GroupId; // tipo extra de atendimento
};
export const TEAM: Person[] = (
  [
    ["Dra. Érika Cavalcante", "Dentista: ortodontia, implantes e prótese", "erika", ["ortodontia", "implantes", "protese"], true],
    ["Dr. Yan Menezes", "Dentista clínico geral", "yan", ["dentista"], true],
    ["Dra. Letícia Ferreira", "Dentista: harmonização orofacial", "leticia", ["harmonizacao"], true, "dentistas"],
    ["Dra. Olendina Gama", "Dentista: periodontia e tratamento de estrias", "olendina", ["dentista", "periodontia", "estetica"], true],
    ["Dr. Onasis", "Implantodontista", "onasis", ["implantes"], true],
    ["Dra. Rúbia Fernanda", "Médica: clínica geral e saúde mental", "rubia", ["clinico", "psiquiatria"], true],
    ["Dr. Hernandes", "Fisioterapeuta", "hernandes", ["fisioterapia"], true],
    ["Laís", "Fisioterapeuta", "lais", ["fisioterapia"], true],
    ["Júlia Maia", "Nutricionista", "julia", ["nutricao"], true],
    ["Aline Prado", "Esteticista e terapeuta oriental", "aline", ["estetica", "terapia-oriental"], true],
    ["Paula Costa", "Estética facial e corporal", "paula", ["estetica"], true],
    ["Ana Paula Cardoso", "Esteticista", "anapaulacardoso", ["estetica"], true],
    ["Kelly Farias", "Biomédica: estética corporal", "kelly", ["estetica"], true],
    ["Cristina Marques", "Psicóloga infantojuvenil e de gestantes", "cristina", ["psicologia"], true],
    ["Denilda", "Psicóloga", "denilda", ["psicologia"], true],
    ["Mônica", "Psicóloga", "monica", ["psicologia"], true],
    ["Cíntia", "Psicóloga", "cintia", ["psicologia"], true],
    ["Bárbara", "Psicóloga", "barbara", ["psicologia"], true],
    ["Thaislane Fraga", "Odontopediatra", "thaislane", ["odontopediatria"], true],
    ["Lucieyde", "Acupunturista", "lucieyde", ["acupuntura"], true],
    ["Wilson Moromizato", "Sensei de Tai Chi Chuan", "wilson", ["taichi"], true],
    ["Cássia Muniz", "Psicóloga", "cassia", ["psicologia"], true],
    // Atua nos procedimentos da clínica; não é agendado direto pelo paciente
    ["Dr. Arthur", "Anestesista", "arthur", [], false, "medicos"],
  ] as [string, string, string, string[], boolean, GroupId?][]
).map(([name, role, key, specs, book, group]) => ({ name, role, key, specs, book, group }));

// Só quem mandou foto nova aparece com foto (Início e grade de Especialistas).
// Os demais ficam na lista "Também atendem na MOE": nome, descrição e Agendar, sem foto.
export const COM_FOTO: Record<string, true> = {
  erika: true, yan: true, leticia: true, olendina: true, rubia: true,
  aline: true, kelly: true, cristina: true, wilson: true, lucieyde: true,
};
// Ordem da prévia na Início
export const PREVIEW = ["erika", "rubia", "yan", "aline", "cristina", "olendina", "kelly", "leticia", "lucieyde", "wilson"];

export const byKey: Record<string, Person> = Object.fromEntries(TEAM.map((p) => [p.key, p]));
export const colorOf: Record<Area, string> = { saude: "var(--teal)", beleza: "var(--sky)", bem: "var(--indigo)" };
export function areasOf(p: Person): Area[] {
  const a: Area[] = [];
  p.specs.forEach((id) => specById[id].areas.forEach((x) => { if (a.indexOf(x) < 0) a.push(x); }));
  return a.length ? a : ["saude"];
}
export function groupsOf(p: Person): GroupId[] {
  const g: GroupId[] = p.group ? [p.group] : [];
  p.specs.forEach((id) => { const x = specById[id].group; if (g.indexOf(x) < 0) g.push(x); });
  return g;
}
export const peopleFor = (specId: string) => TEAM.filter((p) => p.specs.indexOf(specId) > -1);

// Profissionais sem "Dr." no nome: Wilson é homem
const MALE: Record<string, true> = { wilson: true };
function withName(p: Person) {
  const art = /^Dr\. /.test(p.name) || MALE[p.key] ? "o" : "a";
  return art + " " + p.name;
}
export function bookMsg(p: Person) {
  return "Olá! Vim pelo site da MOE Atalaia e gostaria de marcar uma consulta com " + withName(p) + " (" + p.role.toLowerCase() + ").\n\nQuais são os próximos horários disponíveis?";
}

// ---- Fotos das salas (Faça parte): 10 ambientes diferentes, com legenda ----
export const ROOMS: [number, string][] = [
  [66, "Recepção e sala de espera"],
  [67, "Consultório odontológico equipado"],
  [14, "Consultório com mesa e maca"],
  [24, "Sala com maca e mesa"],
  [29, "Consultório com mesa e poltrona"],
  [44, "Sala com maca e pia"],
  [80, "Consultório com mesa e poltronas"],
  [81, "Sala com poltrona e pia"],
  [82, "Sala com sofá"],
  [83, "Sala com maca e bancada"],
];
