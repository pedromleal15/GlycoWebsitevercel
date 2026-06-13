# UX Copy — Glyco (referência estrutural: giga.ai)

## Contexto

- **Produto:** Glyco — IA clínica para médicos (glicemia, consultas, prontuário).
- **Usuário:** Médico(a) endocrinologista ou clínico geral com foco em metabolismo; pressa, responsabilidade, ceticismo com “hype”.
- **Tom:** Profissional, empático, direto — humano, não robótico (princípios /ux-copy).
- **Idioma:** PT-BR.

## Voz Glyco

| Dimensão | Direção |
|----------|---------|
| Clareza | Termos clínicos quando necessário; sem buzzwords vazias |
| Concisão | CTAs com verbo + resultado |
| Consistência | “Paciente”, “consulta”, “prontuário”, “glicemia” |
| Empatia | Foco no médico e no paciente, não na “IA” |

## Mapa de copy (implementado em `src/content/site.ts`)

Todo texto da landing foi substituído de Giga/enterprise support para Glyco/clínica. Ver arquivo para strings exatas por seção (hero, nav, stats, agent canvas steps, insights, CTA, footer).

## CTAs (padrão ux-copy)

| Elemento | Copy Glyco | Rationale |
|----------|------------|-----------|
| Primário | Falar com o time | Verbo + canal claro |
| Secundário | Ver demonstração | Específico vs “Submit” |
| Entrar | Entrar | Padrão SaaS |

## Localização

- Evitar “deflection rate” → “redução de retrabalho”
- Evitar “AI agents for enterprise support” → “Agentes de IA para endocrinologia e metabolismo”

## Arquivo de conteúdo

Edite apenas `src/content/site.ts` para revisões de copy sem tocar nos componentes.
