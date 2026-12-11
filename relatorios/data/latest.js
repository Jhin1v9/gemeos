// Relatório de progresso — 2026-12-11 — gerado pela Luna (Kimi Cloud)
window.REPORT = {
  eyebrow: "Relatório de progresso",
  titulo: "Sistema Gêmeos & Ponte",
  data: "11 de dezembro de 2026",
  agente: "Luna — Kimi Cloud",
  status_geral: "andamento",

  metricas: [
    { rotulo: "Validações E2E", valor: "6/6",   icone: "check-check" },
    { rotulo: "Canal da ponte", valor: "1 MB",  icone: "activity" },
    { rotulo: "Tools ativas",   valor: "207",   icone: "wrench" },
    { rotulo: "Patch no SW",    valor: "15,5K", icone: "git-branch" }
  ],

  blocos: [
    { titulo: "Fase 1 — Ponte", sub: "Desbloqueio do canal remoto", icone: "radio-tower", status: "concluido", itens: [
      { texto: "writeFile corrigido (adaptArgs v5.1 com MULTI_ARG_ORDER)", ok: "ok" },
      { texto: "Roundtrip validado byte a byte, canal objeto e array", ok: "ok" },
      { texto: "Lenda dos 5 KB derrubada: canal aguenta ~1 MB de request", ok: "ok", nota: "9 KB a 976 KB aprovados ao vivo" },
      { texto: "Timeouts já existiam em todas as camadas", ok: "ok", nota: "bridge 90s · executor kernel · /exec 120s" },
      { texto: "Causa dos bloqueios era estado travado, não regra", ok: "warn", nota: "pm2 restart --update-env resolveu" }
    ]},
    { titulo: "Tab Guard v1", sub: "Limite duro de 3 abas Kimi", icone: "layout-panel-top", status: "concluido", itens: [
      { texto: "Reuso obrigatório da Vênus no gemeosAtivar", ok: "ok", nota: "só cria aba nova se a registrada estiver morta" },
      { texto: "Hard block onCreated/onUpdated + reaper de 45s", ok: "ok" },
      { texto: "Aba ativa e oficiais protegidas do fechamento", ok: "ok" },
      { texto: "Diagnóstico: 10 abas abertas, 7 delas da Vênus", ok: "warn", nota: "uma aba nova por ciclo de reativação" }
    ]},
    { titulo: "Telemetria", sub: "Visão total das execuções", icone: "line-chart", status: "concluido", itens: [
      { texto: "logs/tool-calls.jsonl gravando toda chamada", ok: "ok", nota: "ts · tool · args_kb · dur_ms · ok" },
      { texto: "Diagnóstico remoto do PED-039 pela telemetria", ok: "ok", nota: "17 min parada detectada sem perguntar a ninguém" }
    ]},
    { titulo: "Controle Gêmeos", sub: "Operação da Vênus-001", icone: "bot", status: "andamento", itens: [
      { texto: "PED-039 cancelado a tempo", ok: "warn", nota: "taskkill mataria o Chrome da própria Vênus" },
      { texto: "PED-040 na fila: fechamento cirúrgico via CDP", ok: "wait", nota: "aguardando execução da Vênus" },
      { texto: "Ficha da Vênus gravada no brain com prompt V2", ok: "ok" },
      { texto: "Registro divergente: kernel vs extensão", ok: "fail", nota: "tabId 883790786 vs 883792805 — unificar" }
    ]}
  ],

  bugs: [
    { titulo: "brainSearch fora do ar", severidade: "alta",
      detalhe: "Tool da ponte falha com fetch failed. Brain em disco íntegro — investigar serviço de brain do kernel." },
    { titulo: "Token placeholder em produção", severidade: "media",
      detalhe: "BRIDGE_TOKEN=TROCA-ESTE-TOKEN passa no check que só conta caracteres. Fase 2.1 do plano cobre." },
    { titulo: "Brain da Luna desatualizado", severidade: "media",
      detalhe: ".brain/status.md parado desde 2026-08-09. Status de 2026-12-11 pronto para gravar." }
  ],

  timeline: [
    { hora: "15:23", evento: "Ponte reaberta após reboot, túnel com URL nova" },
    { hora: "15:29", evento: "Diagnóstico remoto: 10 abas kimi, 7 da Vênus", ok: false },
    { hora: "16:06", evento: "Fix adaptArgs v5.1 aplicado no bridge.js com backup" },
    { hora: "16:12", evento: "Telemetria no ar — primeiras linhas no jsonl" },
    { hora: "16:15", evento: "PED-039 cancelado: comando era suicida", ok: false },
    { hora: "16:31", evento: "Tab Guard de 15,5 KB gravado via writeFile no SW" },
    { hora: "16:40", evento: "Ficha da Vênus + prompt V2 consolidados no brain" }
  ],

  proximos: [
    "Gravar status 2026-12-11 no brain da Luna (.brain/status.md) e no bugs.md",
    "Prompt V3 da Vênus: parser tolerante, assinatura em toda gravação, zero tools-chat frágil",
    "Unificar registro de tabId entre kernel e extensão",
    "Fase 2 do plano da ponte: token real hex32 e health fechado",
    "MODO INTENSE ON: trigger inicial, heartbeat cruzado, handoff de contexto"
  ],

  acoes: [
    { label: "Ver código",  url: "https://github.com/Jhin1v9/gemeos", icone: "github", primario: true, externo: true },
    { label: "Sistema",     url: "https://jhin1v9.github.io/gemeos/", icone: "layout-dashboard", externo: true }
  ]
};
