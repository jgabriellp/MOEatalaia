# MOE Atalaia — landing (Vite + React + TypeScript)

Migrada em 2026-12-02 a partir do HTML único (backup em `Desktop/IA/MOE Atalaia - backup 2026-12-02`).

- `npm run dev` abre o site local; `npm run build` gera `dist/` (estático, funciona em qualquer pasta).
- Visual: `src/styles/site.css` é o CSS original, sem alteração. Ajustes dos componentes KokonutUI ficam em `src/styles/kokonut.css`.
- Conteúdo (equipe, especialidades, mensagens de WhatsApp): `src/data.ts`. Quem tem foto: `COM_FOTO`; ordem do carrossel da Início: `PREVIEW`.
- KokonutUI (instalados pelo shadcn CLI, registro `@kokonutui` em `components.json`): slide-text-button (adaptado sem Next.js), marker-text, topo-background, carousel-cards (base do `TeamRail`).
