# Behaviors — giga.ai (referência para clone Glyco)

## Interaction sweep (resumo)

### Scroll
- Header: transparente no topo → fundo `white/90` + `backdrop-blur` após ~48px scroll.
- Seções: reveal on viewport (fade-up) — implementado via Framer Motion `whileInView`.
- Agent Canvas / Smart Insights: **não** mudam de passo ao scroll; mudam **ao clique** na sidebar.

### Click
- Nav Product / Company: dropdowns (não implementados no MVP; botões visuais).
- Agent Canvas: 5 passos — Create agent, Define policies, Design logic, Test & launch, Monitor & improve.
- Smart Insights: 3 passos — Choose objective, Generate insights, Validate at scale.
- CTAs: Talk to us / See a demo → links de conversão.
- Play video: card no hero com botão play.

### Hover
- Pills e cards: leve mudança de background/sombra.
- Links footer: underline implícito via `hover:text-black`.

### Responsive (giga.ai)
- Desktop 1440px: layout completo, sidebar + painel nas seções interativas.
- Mobile 390px: empilhar; sidebar horizontal ou accordion (MVP Glyco mantém sidebar vertical em lg+).

## Smooth scroll
- Site original pode usar Lenis; clone usa `html { scroll-behavior: smooth }` + opcional Lenis depois.

## Implementação Glyco
- Ver `docs/research/GLYCO_ANIMATIONS.md`
- Componentes: `SiteHeader`, `Reveal`, `AgentCanvasSection`, `InsightsSection`
