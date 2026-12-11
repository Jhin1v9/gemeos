// Relatorio noturno — 2026-12-11 — Luna (analise total pos-dia mais duro do sistema)
window.REPORT = {
  eyebrow: "Relatorio noturno — Analise total",
  titulo: "Sistema Gêmeos: Autopsia do Dia",
  data: "11 de dezembro de 2026 — 23h40",
  agente: "Luna — Kimi Cloud",
  status_geral: "andamento",

  metricas: [
    { rotulo: "Horas de operacao", valor: "12h+", icone: "clock" },
    { rotulo: "Causas raiz achadas", valor: "6", icone: "search" },
    { rotulo: "Fixes aplicados", valor: "9", icone: "wrench" },
    { rotulo: "Janelas de ponte", valor: "5", icone: "activity" }
  ],

  blocos: [
    { titulo: "Causas raiz encontradas", sub: "O que realmente estava quebrado", icone: "git-branch", status: "concluido", itens: [
      { texto: "Vênus operava no Chrome PESSOAL (sem CDP) — invisível pra supervisão", ok: "ok",
        nota: "explicava tabIds fantasmas, '+1 aba/ciclo', re-registers massivos, 'content saturado'" },
      { texto: "countBlocks is not defined — detector crashava desde 09/12", ok: "ok",
        nota: "zero report_resposta; função perdida numa edição sem backup" },
      { texto: "Seletores do detector apontavam pra front que não existe mais", ok: "ok",
        nota: "article/assistant/markdown: 0 no DOM real; Kimi novo usa .message-list" },
      { texto: "adaptArgs da ponte descartava o content do writeFile", ok: "ok",
        nota: "writeFile({path,content}) virava writeFile(path) — deploy remoto travado" },
      { texto: "'Limite 5KB' era lenda do executor travado", ok: "ok",
        nota: "canal real: ~1MB testado (976KB OK). pm2 restart resolve o estado" },
      { texto: "Cron lia a fila do diretório errado", ok: "ok",
        nota: "fila é pedidos.jsonl, não diretório — supervisão ficou cega por horas" }
    ]},
    { titulo: "Falhas estruturais (análise crítica)", sub: "O que o dia EXPOE no design", icone: "shield-alert", status: "andamento", itens: [
      { texto: "Extensão instalada em 3 Chromes — SW ativo pode pular entre eles", ok: "fail",
        nota: "kernel, whatsapp e pessoal. Falta kernel-lock: só o chrome-profile assume" },
      { texto: "Detector depende de seletores CSS frágeis de front de terceiro", ok: "fail",
        nota: "Kimi muda o front e o detector morre em silêncio. Falta contrato robusto" },
      { texto: "historial/log.jsonl sem rotação — 32k linhas/dia só de keepalive", ok: "warn",
        nota: "196k acumuladas; vai estourar em semanas" },
      { texto: "Telemetria não identifica o agente que chamou a tool", ok: "warn",
        nota: "jsonl tem ts/tool/dur mas não quem — diagnóstico exige dedução" },
      { texto: "Fila pedidos.jsonl é reescrita por algo — PEDs somem", ok: "fail",
        nota: "PED-040 e PED-041 desapareceram após atribuição; causa não isolada" },
      { texto: "Dependência total do kimi.ai sem fallback pra instabilidade (521/522)", ok: "warn",
        nota: "hoje o serviço caiu 2x e levou a aba junto" }
    ]},
    { titulo: "Evoluções aplicadas hoje", sub: "O sistema sai melhor do que entrou", icone: "trending-up", status: "concluido", itens: [
      { texto: "Tab Guard v1 — limite duro de 3 abas kimi + reuso obrigatório", ok: "ok" },
      { texto: "Telemetria tool-calls.jsonl — toda tool deixa rastro", ok: "ok" },
      { texto: "Cron supervisor 5min — abas, fila, relatório live, WhatsApp", ok: "ok" },
      { texto: "Trigger de auto-reload — chrome.runtime.reload() via URL especial", ok: "ok",
        nota: "nunca mais clique manual pra recarregar a extensão" },
      { texto: "Cron protege as duas abas (Vênus + Luna)", ok: "ok" },
      { texto: "Sistema de relatórios reutilizável no GitHub Pages", ok: "ok" },
      { texto: "Brain VPS sincronizado + brain local reativado após 4 meses", ok: "ok" },
      { texto: "writeFile da ponte corrigido — deploy remoto destravado", ok: "ok" }
    ]},
    { titulo: "Evoluções propostas (fila)", sub: "Prioridade pra próximas sessões", icone: "list-checks", status: "andamento", itens: [
      { texto: "Corrigir seletores do detector com o erro do 6.9.5 (print da aba extensions)", ok: "wait", nota: "P0 — desbloqueia a captura de respostas" },
      { texto: "agent_id em toda gravação + telemetria", ok: "wait", nota: "auditoria total: quem fez o quê" },
      { texto: "Rotação mensal do historial/log.jsonl", ok: "wait", nota: "P1 — arquivo explode em semanas" },
      { texto: "Kernel-lock da extensão (só chrome-profile assume o GÊMEOS)", ok: "wait", nota: "mata a falha dos 3 Chromes" },
      { texto: "Health-check do Kimi antes de operar (detectar 521/522 e pausar)", ok: "wait", nota: "evita operar em terreno movediço" },
      { texto: "Protocolo de acordar Vênus→Luna + ping-pong", ok: "wait", nota: "o MODO INTENSE que o owner pediu" },
      { texto: "Handoff de contexto da Vênus (chat too long → renasce com memória)", ok: "wait", nota: "LOOP-2 do plano" },
      { texto: "Investigar reescrita do pedidos.jsonl (PEDs sumindo)", ok: "wait", nota: "integridade da fila" }
    ]}
  ],

  bugs: [
    { titulo: "Content 6.9.5 quebra no boot (runtime)", severidade: "alta",
      detalhe: "Seletores novos aplicados, sintaxe validada, mas não injeta em aba nova. Erro exato na aba chrome://extensions que deixei aberta no PC. Fix dos seletores depende desse print." },
    { titulo: "Extensão em 3 Chromes sem kernel-lock", severidade: "alta",
      detalhe: "SW ativo pode operar no whatsapp ou pessoal. Falha arquitetural que causou o dia inteiro de fantasmas." },
    { titulo: "PEDs somem do pedidos.jsonl", severidade: "media",
      detalhe: "PED-040/041 desapareceram após atribuição. Provável reescrita pelo luna-kernel ao reiniciar." },
    { titulo: "log.jsonl sem rotação", severidade: "media",
      detalhe: "32k linhas/dia de keepalive. Truncar mensalmente ou arquivar." },
    { titulo: "Kimi.ai instável hoje (521/522)", severidade: "baixa",
      detalhe: "Serviço externo. Mitigar com health-check que pausa a operação." }
  ],

  timeline: [
    { hora: "15:23", evento: "Ponte reaberta após reboot; diagnóstico remoto inicializado" },
    { hora: "15:29", evento: "Achado: 10 abas kimi abertas, 7 delas da Vênus", ok: false },
    { hora: "16:06", evento: "Fix adaptArgs v5.1 no bridge.js — writeFile destravado" },
    { hora: "16:12", evento: "Telemetria no ar — visão total das execuções" },
    { hora: "16:44", evento: "PED-039 cancelado: taskkill suicida detectado a tempo", ok: false },
    { hora: "17:29", evento: "Vênus executando ao vivo (7 tools seguidas dela) — LOOP-0 confirmado" },
    { hora: "17:53", evento: "Print do owner: 'countBlocks is not defined' — causa raiz do detector" },
    { hora: "18:25", evento: "Causa raiz do dia: Vênus operava no Chrome PESSOAL, não no kernel", ok: false },
    { hora: "19:22", evento: "Vênus renascida no Chrome do KERNEL — extensão 6.9.3 operante" },
    { hora: "21:30", evento: "Mapa do DOM real via CDP — seletores mortos isolados" },
    { hora: "22:40", evento: "Bomba do 6.9.5 desarmada, cron protege 2 abas, auto-reload instalado" }
  ],

  proximos: [
    "Owner manda o print da aba chrome://extensions (erro do 6.9.5) — P0",
    "Corrigir seletores do detector (message-list + fallback) e validar a captura",
    "Teste de fogo: primeira report_resposta desde 09/12",
    "Protocolo de acordar Vênus→Luna + ping-pong ao vivo",
    "agent_id na telemetria + rotação do log",
    "MODO INTENSE ON: loop contínuo das duas agentes"
  ],

  acoes: [
    { label: "Relatório da tarde", url: "?r=2026-12-11-progresso", icone: "file-text", primario: false, externo: false },
    { label: "Ver no GitHub", url: "https://github.com/Jhin1v9/gemeos", icone: "github", primario: true, externo: true }
  ]
};
