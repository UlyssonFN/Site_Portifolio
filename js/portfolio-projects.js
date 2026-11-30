const portfolioProjects = [
  {
    title: "BI de Análise de Frete",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Painel de custos de frete por transportadora, rota, peso e período para identificar desvios.",
    tools: ["Power BI","DAX","Power Query"],
    highlights: ["Redução de custo de frete","Comparativo de transportadoras","Alertas de desvio"],
    image: "AnaliseFrete.png"
  },
  {
    title: "BI de Controle de Validade",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Monitoramento de vencimento com alertas por faixa de prazo, classificação de risco e previsão de perdas.",
    tools: ["Power BI","Power Query","Excel VBA"],
    highlights: ["Prevenção proativa de perdas","Priorização FEFO","Redução de descarte"],
    image: "assets/portfolio/controle-validade.png"
  },
  {
    title: "Otimização de Endereçamentos Porta-Palete",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Reestruturação do endereçamento do armazém com mais de 130 posições criadas e economia superior a R$ 29 mil.",
    tools: ["Excel","Power BI","Eng. de Armazenagem"],
    highlights: ["R$ 29.000 de economia","130+ posições criadas","Produtividade aumentada"],
    image: "assets/portfolio/enderecamento-porta-palete.jpg"
  },
  {
    title: "BI de Faturamento",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Análise de faturamento por período, categoria, cliente e região, com comparação de metas.",
    tools: ["Power BI","DAX","SQL"],
    highlights: ["Receita em tempo real","Comparativo meta x realizado","Análise de tendências"],
    image: "assets/portfolio/faturamento.png"
  },
  {
    title: "BI de Expedição e Transportadoras",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Expedição, SLA de transportadoras, prazo de entrega e ocorrências por rota.",
    tools: ["Power BI","Power Query","Excel"],
    highlights: ["Controle de SLA","Avaliação de transportadoras","Redução de reentregas"],
    image: "assets/portfolio/expedicao-transportadoras.png"
  },
  {
    title: "Sistema Python — Consulta de Férias",
    category: "Automação",
    kind: "Aplicativo desktop",
    description: "Aplicativo desktop em Python para consultar férias por matrícula.",
    tools: ["Python","SQLite","Tkinter"],
    highlights: ["Elimina consultas manuais","Self-service para colaboradores","Redução de demanda ao RH"],
    image: "assets/portfolio/consulta-ferias.png"
  },
  {
    title: "BI de Chamados SAC",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Painel de atendimento ao cliente com volume de chamados, TMA e satisfação por categoria.",
    tools: ["Power BI","DAX","Excel"],
    highlights: ["Monitoramento em tempo real do SAC","Redução do tempo médio de atendimento","Identificação das causas raiz"],
    image: "assets/portfolio/chamados-sac.png"
  },
  {
    title: "Controle de Logística Reversa",
    category: "Logística",
    kind: "Painel de dados",
    description: "Devoluções, coletas e reprocessamento com rastreabilidade por motivo e origem.",
    tools: ["Power BI","Excel VBA","Power Query"],
    highlights: ["Rastreabilidade total","Redução de prejuízo","Relatórios automáticos"],
    image: "assets/portfolio/logistica-reversa.png"
  },
  {
    title: "Indicador de Inventário por Módulo",
    category: "Logística",
    kind: "Painel de dados",
    description: "Acompanhamento da acuracidade, das divergências e do histórico de contagens por módulo.",
    tools: ["Power BI","Excel VBA","Power Query"],
    highlights: ["Acuracidade acima de 98%","Redução de tempo de inventário","Divergências identificadas"],
    image: "assets/portfolio/inventario-modular.png"
  },
  {
    title: "Indicador de Devoluções",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Devoluções por motivo, cliente, produto e impacto financeiro.",
    tools: ["Power BI","DAX","Excel"],
    highlights: ["Mapeamento de causas","Redução da taxa de devolução","Ações corretivas"],
    image: "assets/portfolio/devolucoes.png"
  },
  {
    title: "Indicador de Doações e Incinerações",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Destinação de produtos impróprios com rastreabilidade por lote e motivo.",
    tools: ["Power BI","Power Query","Excel"],
    highlights: ["Compliance","Redução de perdas não registradas","Auditoria automática"],
    image: "assets/portfolio/doacoes-incineracoes.png"
  },
  {
    title: "Indicador de Não Atendido",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Ruptura e não atendimento de pedidos por causa, produto, cliente e impacto na receita.",
    tools: ["Power BI","DAX","SQL"],
    highlights: ["Redução de ruptura","Priorização de reposição","Melhoria do nível de serviço"],
    image: "assets/portfolio/nao-atendido.png"
  },
  {
    title: "BI de Análise de Pedidos",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Análise do ciclo de pedidos: volume, status, tempo de processamento e distribuição por canal.",
    tools: ["Power BI","DAX","Power Query"],
    highlights: ["Visibilidade do funil de pedidos","Redução de gargalos","Decisões ágeis por canal"],
    image: "assets/portfolio/analise-pedidos.png"
  },
  {
    title: "BI de Giro de Produtos",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Inteligência de estoque: giro, curva ABC, cobertura e itens parados.",
    tools: ["Power BI","Power Query","DAX"],
    highlights: ["Redução de capital imobilizado","Otimização do mix","Identificação de baixo giro"],
    image: "assets/portfolio/giro-produtos.png"
  },
  {
    title: "BI de Crescimento e Prospecção",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Pipeline comercial, funil de prospecção, conversão e metas por vendedor.",
    tools: ["Power BI","DAX","SQL"],
    highlights: ["Visibilidade do pipeline","Metas individuais","Oportunidades de expansão"],
    image: "assets/portfolio/crescimento-prospeccao.png"
  },
  {
    title: "Indicador de Turnover",
    category: "Power BI",
    kind: "Painel de dados",
    description: "Rotatividade por área, cargo e motivo de desligamento com tendência histórica.",
    tools: ["Power BI","Excel","DAX"],
    highlights: ["Visibilidade do turnover por área","Padrões de desligamento","Subsídio para retenção"],
    image: "assets/portfolio/turnover.png"
  },
  {
    title: "Balanceamento de Itens Volumosos",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Distribuição de itens volumosos no armazém para equalizar picking e reduzir deslocamento operacional.",
    tools: ["Excel","Power Query","Análise de Layout"],
    highlights: ["Redução de deslocamento","Aumento de produtividade","Fluxo balanceado"],
    image: "assets/portfolio/balanceamento-volumosos.jpg"
  },
  {
    title: "Apresentação de Consultoria de Dados",
    category: "Power BI",
    kind: "Estudo e documentação",
    description: "Apresentação da metodologia de consultoria e dos projetos de análise de dados da DataStock.",
    tools: ["Power BI","Python","Excel"],
    highlights: ["Proposta estruturada","Metodologia clara","Cases reais"],
    image: "assets/portfolio/consultoria-dados.jpg"
  },
  {
    title: "Conversão de Reporte Excel para Power BI",
    category: "Power BI",
    kind: "Estudo e documentação",
    description: "Migração de relatório de sugestão de faturamento do Excel para Power BI com atualização automática.",
    tools: ["Power BI","Excel","Power Query"],
    highlights: ["Eliminação de processo manual","Atualização automática","Dashboards interativos"],
    image: "assets/portfolio/excel-power-bi.jpg"
  },
  {
    title: "Controle de Estoque — Projeto Internacional",
    category: "Automação",
    kind: "Estudo e documentação",
    description: "Sistema de controle de estoque para cliente via Upwork com entradas, saídas e alertas automáticos.",
    tools: ["Python","SQLite","Excel"],
    highlights: ["Controle total","Alertas automáticos","Relatórios gerenciais"],
    image: "assets/portfolio/controle-estoque.jpg"
  },
  {
    title: "Treinamento de Tempos e Movimentos",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Capacitação em análise de tempo e movimentos para identificar desperdícios e ganhar eficiência.",
    tools: ["Excel","Cronoanálise","Lean"],
    highlights: ["Redução de desperdícios","Padronização","Ganho de eficiência"]
  },
  {
    title: "Treinamento: Priorização e Liderança Ativa",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Capacitação de gestores em priorização de causas e práticas de liderança.",
    tools: ["Gestão","Ferramentas de Qualidade"],
    highlights: ["Liderança efetiva","Priorização por dados","Engajamento"],
    image: "assets/portfolio/priorizacao-lideranca.jpg"
  },
  {
    title: "Treinamento: Cálculo de Produtividade",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Capacitação para cálculo, acompanhamento e melhoria de produtividade operacional.",
    tools: ["Excel","Indicadores Operacionais"],
    highlights: ["Métricas de produtividade","Benchmarking","Metas por dados"]
  },
  {
    title: "Controle Inteligente de Vencimento e Prevenção de Perdas",
    category: "Power BI",
    kind: "Estudo e documentação",
    description: "Projeto completo de controle de validade com alertas, priorização FEFO e dashboard de perdas.",
    tools: ["Power BI","Power Query","Excel VBA"],
    highlights: ["Prevenção de perdas","Rastreabilidade","Compliance"],
    image: "assets/portfolio/vencimento-prevencao-perdas.jpg"
  },
  {
    title: "Acompanhamento de Novos Gestores",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Programa de onboarding para novos gestores com indicadores de desenvolvimento e metas de integração.",
    tools: ["Excel","Power BI","Framework de Gestão"],
    highlights: ["Onboarding estruturado","Indicadores de evolução","Curva reduzida"],
    image: "assets/portfolio/novos-gestores.jpg"
  },
  {
    title: "Melhoria do Indicador de Perdas",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Redução de perdas operacionais com mapeamento de causas e indicador de acompanhamento em Power BI.",
    tools: ["Power BI","Excel","5W2H"],
    highlights: ["Redução de perdas","Indicador em tempo real","Plano de ação"],
    image: "assets/portfolio/indicador-perdas.jpg"
  },
  {
    title: "Projeto de Bônus — Logística",
    category: "Logística",
    kind: "Estudo e documentação",
    description: "Programa de bônus por performance com KPIs e dashboard de acompanhamento para equipe de logística.",
    tools: ["Excel","Power BI","DAX"],
    highlights: ["Engajamento da equipe","Metas por função","Dashboard de performance"],
    image: "assets/portfolio/bonus-logistica.jpg"
  }
];

const personalProjects = [
  {
    title: "PyQuest",
    category: "Educação · Streamlit",
    description: "Plataforma gamificada para aprender Python com exercícios, missões e acompanhamento de progresso.",
    href: "https://github.com/UlyssonFN/PyQuest",
    linkLabel: "Ver repositório"
  },
  {
    title: "Sistema de Contas a Pagar",
    category: "Finanças · Python e SQLite",
    description: "Aplicativo desktop para acompanhar vencimentos, registrar pagamentos e receber notificações de contas pendentes.",
    href: "https://github.com/UlyssonFN/Sistema_de_Contas_a_Pagar_com_Notificacao",
    linkLabel: "Ver repositório"
  },
  {
    title: "Sistema de Gestão de Frota",
    category: "Logística · Streamlit e SQLite",
    description: "Sistema de checklists de veículos com aprovação do supervisor e acompanhamento de solicitações de manutenção.",
    href: "https://pt.linkedin.com/posts/ulysson-fontenele-nobre-287a26125_sistema-de-gest%C3%A3o-de-frota-saas-claude-activity-7492782887394754560-Xmy_",
    linkLabel: "Ver publicação no LinkedIn"
  },
  {
    title: "Mini Projetos Indústria 2026",
    category: "Coleção em evolução · Python",
    description: "Pequenas ferramentas para a operação, incluindo cálculo de produtividade e geração de QR Codes.",
    href: "https://github.com/UlyssonFN/Mini_Projetos_Industria_2026",
    linkLabel: "Ver repositório"
  },
  {
    title: "Seu Primeiro Banco de Dados",
    category: "Tutorial · Python e SQLite",
    description: "Exercícios para criar tabelas, consultar registros e conectar um banco SQLite ao Power BI.",
    href: "https://github.com/UlyssonFN/Banco_de_Dados",
    linkLabel: "Ver repositório"
  },
  {
    title: "Aritmética com Python",
    category: "Estudos · Python",
    description: "Coleção de exercícios desenvolvidos durante a pós-graduação em análise de dados.",
    href: "https://github.com/UlyssonFN/Python-Aritm-tica",
    linkLabel: "Ver repositório"
  }
];
