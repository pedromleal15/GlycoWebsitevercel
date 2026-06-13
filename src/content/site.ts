/**
 * Glyco marketing copy — estrutura espelhada em giga.ai, texto via /ux-copy.
 * Produto: IA clínica para médicos (glicemia, consultas, prontuário).
 */

export const site = {
  brand: {
    name: "Glyco",
    tagline: "IA clínica com empatia",
  },
  nav: {
    product: "Produto",
    company: "Empresa",
    signIn: "Entrar",
    demo: "Ver demonstração",
    productLinks: [
      { label: "Agente clínico", href: "#agent-canvas" },
      { label: "Insights", href: "#insights" },
      { label: "Voz e empatia", href: "#voice" },
    ],
    companyLinks: [
      { label: "Sobre", href: "#" },
      { label: "Carreiras", href: "#" },
      { label: "Contato", href: "#cta" },
    ],
  },
  announcement: {
    badge: "Novo",
    text: "Glyco Voice 2.0 — conversas clínicas com contexto do prontuário",
    href: "#cta",
  },
  hero: {
    title: "IA que conversa com empatia. Organiza milhões de dados clínicos.",
    subtitle: "Agentes de IA para endocrinologia e metabolismo",
    primaryCta: "Falar com o time",
    secondaryCta: "Ver demonstração",
    videoCard: {
      title: "Você não pode desfazer uma interpretação errada. Até agora.",
      watchLabel: "Assistir (1:30)",
    },
    supporting:
      "Resolva casos complexos de glicemia com IA — em produção em duas semanas.",
  },
  stats: [
    { label: "Redução de retrabalho", value: "90", suffix: "%" },
    { label: "Idiomas no atendimento", value: "90", suffix: "+" },
  ],
  complexity: {
    title: "Feito para a complexidade clínica",
    cards: [
      {
        title: "Resolva casos difíceis",
        description:
          "A Glyco entende contexto clínico, histórico de glicemia e preferências do paciente — e responde com precisão.",
      },
      {
        title: "Conduza conversas difíceis",
        description:
          "De adesão ao tratamento a exames fora do alvo, a IA mantém empatia e clareza em cada interação.",
      },
      {
        title: "Entregue resolução completa",
        description:
          "Documentação, resumo para o médico e próximos passos — sem que o paciente precise repetir a história.",
      },
    ],
  },
  agentCanvas: {
    title: "Canvas do agente",
    subtitle: "O sistema operacional para agentes clínicos de IA",
    steps: [
      {
        id: "create",
        label: "Criar o agente",
        title: "Crie o agente",
        description:
          "Defina o perfil do agente: especialidade, protocolos da clínica e limites de atuação.",
      },
      {
        id: "policies",
        label: "Definir políticas",
        title: "Defina políticas",
        description:
          "Traduza guidelines em regras auditáveis: quando escalar, quando pedir exame, quando alertar o médico.",
      },
      {
        id: "logic",
        label: "Desenhar a lógica",
        title: "Desenhe a lógica",
        description:
          "Fluxos visuais para triagem, educação do paciente e follow-up — sem código.",
      },
      {
        id: "test",
        label: "Testar e publicar",
        title: "Teste e publique",
        description:
          "Simule conversas reais, valide com o time clínico e lance com controle de versão.",
      },
      {
        id: "monitor",
        label: "Monitorar e evoluir",
        title: "Monitore e evolua",
        description:
          "Dashboards de qualidade, temas recorrentes e gaps de documentação para melhorar continuamente.",
      },
    ],
  },
  improve: {
    title: "Evolui enquanto você atende",
    description:
      "Cada consulta alimenta o modelo de forma segura. A Glyco aprende padrões da sua prática — não expõe dados entre clínicas.",
  },
  insights: {
    title: "Insights inteligentes",
    subtitle: "Da dúvida clínica à ação em escala",
    steps: [
      {
        label: "Escolha um objetivo",
        title: "Escolha um objetivo",
        description: "Ex.: reduzir HbA1c fora do alvo ou aumentar adesão à medicação.",
      },
      {
        label: "Gere insights",
        title: "Gere insights",
        description:
          "A IA cruza prontuários, mensagens e métricas para hipóteses acionáveis.",
      },
      {
        label: "Valide em escala",
        title: "Valide em escala",
        description:
          "Teste mensagens e fluxos com coortes de pacientes antes de generalizar.",
      },
    ],
  },
  empathy: {
    title: "Converse com empatia",
    description:
      "O paciente sente que está falando com alguém que lembra do contexto — não com um robô genérico.",
  },
  voice: {
    title: "Experiência por voz",
    description:
      "Atendimento por voz com o mesmo rigor clínico e o mesmo tom humano do chat.",
  },
  testimonial: {
    quote:
      "Com a Glyco, escalamos o acompanhamento de glicemia sem perder o toque humano que nossos pacientes esperam.",
    author: "Equipe clínica",
    role: "Rede de endocrinologia",
  },
  cta: {
    title: "Pronto para ver o agente Glyco em ação?",
    primary: "Falar com o time",
    secondary: "Ver demonstração",
  },
  compliance: ["LGPD", "ISO 27001", "SOC 2"],
  footer: {
    product: [
      { label: "Agente clínico", href: "#" },
      { label: "Insights", href: "#insights" },
      { label: "Integrações", href: "#" },
    ],
    company: [
      { label: "Sobre", href: "#" },
      { label: "Carreiras", href: "#" },
      { label: "Blog", href: "#" },
    ],
    resources: [
      { label: "Documentação", href: "#" },
      { label: "Status", href: "#" },
      { label: "Suporte", href: "#" },
    ],
    legal: "© 2026 Glyco Health, Inc.",
  },
};
