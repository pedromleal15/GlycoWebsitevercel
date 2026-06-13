# Animações Glyco (referência: giga.ai)

Este documento descreve **como o site giga.ai usa movimento** e **como a Glyco deve replicar o mesmo “feel”** no clone em `glyco-website/`, com copy clínica em português.

## Princípio geral

O giga.ai não depende de animações chamativas; o site parece **calmo e premium** porque:

1. **Scroll suave** — sensação de fluidez (muitos sites enterprise usam Lenis ou `scroll-behavior: smooth`).
2. **Entrada em viewport** — blocos sobem levemente (`translateY` ~24–32px) e ganham opacidade.
3. **Header adaptativo** — no topo transparente sobre o hero; após ~48px de scroll, fundo claro + blur + borda.
4. **Seções interativas por clique** — Agent Canvas e Smart Insights usam **sidebar + painel** com **crossfade/slide** ao trocar o passo (não scroll-driven).
5. **Hover micro-interações** — cards com sombra/borda; botões com transição ~200ms; ícone de play com leve scale no hover.
6. **Voz / áudio** — visualização de barras (CSS ou canvas) com animação contínua ou pulse.

## Mapa por seção (Glyco)

| Seção | Tipo de animação | Implementação no código |
|--------|------------------|-------------------------|
| Header | Scroll-triggered | `useScrollHeader` + classes `transition-all duration-300` |
| Hero | Stagger reveal | `Reveal` com `delay` incremental (framer-motion `whileInView`) |
| Stats | Reveal + tipografia grande | `Reveal` na entrada; números estáticos (opcional: count-up) |
| Cards complexidade | Reveal + hover | `glyco-card` + `hover:shadow` |
| Agent Canvas | **Click-driven** | `useState` + `AnimatePresence` (opacity/y) |
| Insights | **Click-driven** | Igual Agent Canvas, tema escuro |
| Empathy / Improve | Reveal simples | `Reveal` |
| Voice | Loop visual | Barras com `animate-pulse` + alturas senoidais |
| CTA / Footer | Reveal | `Reveal` |

## Parâmetros recomendados (design tokens de motion)

```css
/* Duração */
--motion-fast: 200ms;
--motion-base: 350ms;
--motion-slow: 550ms;

/* Easing (igual giga / motion design moderno) */
--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);

/* Reveal */
opacity: 0 → 1
transform: translateY(28px) → translateY(0)
viewport: once, margin -80px
```

## O que NÃO fazer na Glyco

- Trocar tabs por scroll-spy se o original é **click-to-switch** (giga Agent Canvas / Insights).
- Animações longas (>700ms) ou bounce exagerado — quebra o tom clínico.
- Autoplay de vídeo sem controle do usuário no hero (respeitar `prefers-reduced-motion`).

## `prefers-reduced-motion`

Em `globals.css` ou no componente `Reveal`, desabilitar transform/opacidade animada quando:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Próximos refinamentos (paridade com giga.ai)

1. Instalar `@studio-freight/lenis` ou `lenis` para scroll suave idêntico.
2. Extrair vídeo/imagens do hero via browser MCP + `scripts/download-assets.mjs`.
3. Pixel-perfect: rodar `getComputedStyle()` no site original e ajustar spacing/font-size.
4. Modal de vídeo no clique do card “Assistir (1:30)”.

## Stack usada

- **framer-motion** — `whileInView`, `AnimatePresence` para tabs
- **CSS transitions** — header, pills, cards
- **Tailwind** — `transition-all`, `hover`, `backdrop-blur`
