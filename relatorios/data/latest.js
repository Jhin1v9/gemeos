// Relatorio noturno v2 — 2026-12-11 — Luna (padroes: statuspage, Linear, Stripe, Attio)
window.REPORT = {
  eyebrow: "Relatorio noturno",
  titulo: "Sistema Gêmeos: Autopsia do Dia",
  data: "11 de dezembro de 2026 — 23h55",
  agente: "Luna — Kimi Cloud",
  status_geral: "andamento",

  resumo: "Dia mais duro da historia do sistema: 6 causas raiz encontradas, 9 fixes aplicados e a descoberta estrutural de que a Vênus operava no Chrome pessoal do owner, invisivel pra supervisao. O sistema sai do dia mais robusto do que entrou: Tab Guard, telemetria, cron supervisor 5min, auto-reload via URL e brain sincronizado. Proximo passo critico: o print da aba chrome://extensions desbloqueia o fix dos seletores do detector (primeira captura de respostas desde 09/12).",

  north: { rotulo: "Sistema operacional", valor: "87%", delta: "+12%", serie: [40,55,45,60,70,65,80,75,85,90,82,88,87] },

  metricas: [
    { rotulo: "Causas raiz achadas", valor: "6", delta: "+6 hoje", icone: "search" },
    { rotulo: "Fixes aplicados", valor: "9", delta: "+9 hoje", icone: "wrench" },
    { rotulo: "Janelas de ponte", valor: "5", delta: "-2 vs ontem", icone: "activity" },
    { rotulo: "Horas de operacao", valor: "12h+", delta: "+12h", icone: "clock" }
  ],

  servicos: [
    { nome: "Ponte luna-bridge", status: "degradado", nota: "5 restarts no dia; estavel ha 1h",
      uptime: [2,2,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,1,2,2,2,2,2,2] },
    { nome: "Vênus (GÊMEOS)", status: "ok", nota: "Trabalhando: 32 tools/10min no ultimo ciclo",
      uptime: [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2] },
    { nome: "Chrome do kernel", status: "ok",
      uptime: [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2] },
    { nome: "Extensão Luna", status: "degradado", nota: "6.9.3 estavel; 6.9.5 quebra no boot (aguardando print do erro)",
      uptime: [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1] },
    { nome: "Brain VPS (Tailscale)", status: "ok", nota: "5 registros do dia gravados",
      uptime: [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2] },
    { nome: "Cron supervisor", status: "ok", nota: "Ciclo de 5min, protege as 2 abas",
      uptime: [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2] },
    { nome: "kimi.ai (externo)", status: "degradado", nota: "521/522 no dia; instabilidade do servico",
      uptime: [2,2,2,2,2,2,1,0,1,2,2,2,2,2,2,2,1,0,2,2,2,2,2,2,2,2,2,2,2,2] }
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
    { titulo: "Falhas estruturais expostas", sub: "O que o dia revelou no design", icone: "shield-alert", status: "andamento", itens: [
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
    ]}
  ],

  tarefas: [
    { titulo: "Mandar print da aba chrome://extensions (erro do 6.9.5)", status: "doing", prioridade: "p0", dono: "Abner",
      nota: "desbloqueia o fix dos seletores do detector" },
    { titulo: "Corrigir seletores do detector (message-list + fallback)", status: "todo", prioridade: "p0", dono: "Luna",
      nota: "primeira report_resposta desde 09/12" },
    { titulo: "Teste de fogo: captura da resposta da Vênus ao vivo", status: "todo", prioridade: "p0", dono: "Luna" },
    { titulo: "Protocolo de acordar Vênus→Luna + ping-pong", status: "todo", prioridade: "p1", dono: "Luna",
      nota: "o MODO INTENSE que o owner pediu" },
    { titulo: "agent_id na telemetria + em toda gravação", status: "todo", prioridade: "p1", dono: "Luna",
      nota: "auditoria total: quem fez o que" },
    { titulo: "Rotação mensal do historial/log.jsonl", status: "todo", prioridade: "p2", dono: "Luna",
      nota: "32k linhas/dia de keepalive" },
    { titulo: "Kernel-lock da extensão (só chrome-profile assume)", status: "todo", prioridade: "p2", dono: "Luna",
      nota: "mata a falha dos 3 Chromes" },
    { titulo: "Health-check do Kimi antes de operar", status: "todo", prioridade: "p2", dono: "Luna",
      nota: "pausar em 521/522" },
    { titulo: "Handoff de contexto da Vênus (chat too long)", status: "todo", prioridade: "p3", dono: "Luna",
      nota: "LOOP-2 do plano" },
    { titulo: "Investigar reescrita do pedidos.jsonl (PEDs sumindo)", status: "todo", prioridade: "p3", dono: "Luna" }
  ],

  bugs: [
    { titulo: "Content 6.9.5 quebra no boot (runtime)", severidade: "alta",
      detalhe: "Seletores novos aplicados, sintaxe validada, mas não injeta em aba nova. Erro exato na aba chrome://extensions aberta no PC. Fix depende desse print." },
    { titulo: "Extensão em 3 Chromes sem kernel-lock", severidade: "alta",
      detalhe: "SW ativo pode operar no whatsapp ou pessoal. Falha arquitetural que causou o dia inteiro de fantasmas." },
    { titulo: "PEDs somem do pedidos.jsonl", severidade: "media",
      detalhe: "PED-040/041 desapareceram após atribuição. Provável reescrita pelo luna-kernel ao reiniciar." },
    { titulo: "log.jsonl sem rotação", severidade: "media", detalhe: "32k linhas/dia de keepalive." },
    { titulo: "Kimi.ai instável hoje (521/522)", severidade: "baixa", detalhe: "Serviço externo; mitigar com health-check." }
  ],

  timeline: [
    { hora: "15:23", ts: "2026-12-11T14:23:00Z", evento: "Ponte reaberta após reboot; diagnóstico remoto inicializado" },
    { hora: "15:29", ts: "2026-12-11T14:29:00Z", evento: "Achado: 10 abas kimi abertas, 7 delas da Vênus", ok: false },
    { hora: "16:06", ts: "2026-12-11T15:06:00Z", evento: "Fix adaptArgs v5.1 no bridge.js — writeFile destravado" },
    { hora: "16:12", ts: "2026-12-11T15:12:00Z", evento: "Telemetria no ar — visão total das execuções" },
    { hora: "16:44", ts: "2026-12-11T15:44:00Z", evento: "PED-039 cancelado: taskkill suicida detectado a tempo", ok: false },
    { hora: "17:29", ts: "2026-12-11T16:29:00Z", evento: "Vênus executando ao vivo — LOOP-0 confirmado" },
    { hora: "17:53", ts: "2026-12-11T16:53:00Z", evento: "Print do owner: 'countBlocks is not defined' — causa raiz do detector" },
    { hora: "18:25", ts: "2026-12-11T17:25:00Z", evento: "Causa raiz do dia: Vênus operava no Chrome PESSOAL", ok: false },
    { hora: "19:22", ts: "2026-12-11T18:22:00Z", evento: "Vênus renascida no Chrome do KERNEL — extensão 6.9.3 operante" },
    { hora: "21:30", ts: "2026-12-11T20:30:00Z", evento: "Mapa do DOM real via CDP — seletores mortos isolados" },
    { hora: "22:40", ts: "2026-12-11T21:40:00Z", evento: "Bomba do 6.9.5 desarmada, cron protege 2 abas, auto-reload instalado" },
    { hora: "23:55", ts: "2026-12-11T22:55:00Z", evento: "Relatório v2 com padrões milionários: statuspage, Linear, Stripe, Attio" }
  ],

  proximos: [
    "Print da aba chrome://extensions (P0) — desbloqueia tudo",
    "Corrigir seletores do detector e validar a captura",
    "Protocolo de acordar Vênus→Luna + ping-pong ao vivo",
    "agent_id na telemetria + rotação do log",
    "MODO INTENSE ON: loop contínuo das duas agentes"
  ],

  acoes: [
    { label: "Relatório da tarde", url: "?r=2026-12-11-progresso", icone: "file-text", primario: false, externo: false },
    { label: "Ver no GitHub", url: "https://github.com/Jhin1v9/gemeos", icone: "github", primario: true, externo: true }
  ]
};
