const noticias = [
    // --- CARROSSEL (6 NOTÍCIAS) ---
    { 
        id: 201,
        titulo: "TEMPESTADE FORTE: Defesa Civil emite alerta para Curitiba e Região Metropolitana",
        resumo: "(Fonte: Simepar / Defesa Civil do Paraná)",
        categoria: "segurança",
        imagem: "https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1200",
        data: "22/01/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 202,
        titulo: "VÍDEO VIRAL: Tornado é registrado em São José dos Pinhais e assusta moradores",
        resumo: "(Fonte: Defesa Civil / Redes Sociais)",
        categoria: "segurança",
        imagem: "https://images.unsplash.com/photo-1500673922987-e212871fec22?q=80&w=1200",
        data: "22/01/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 203,
        titulo: "OBRAS NA RMC: Contorno Norte tem interdições e trânsito intenso nesta semana",
        resumo: "(Fonte: DER-PR)",
        categoria: "infraestrutura",
        imagem: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200",
        data: "21/01/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 204,
        titulo: "SEGURANÇA REFORÇADA: PM intensifica operações em Curitiba e cidades da RMC",
        resumo: "(Fonte: Polícia Militar do Paraná)",
        categoria: "segurança",
        imagem: "https://www.seguranca.pr.gov.br/sites/default/arquivos_restritos/files/imagem/2023-08/falcao.jpg",
        data: "21/01/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 205,
        titulo: "SAÚDE EM ALERTA: Aumento de casos de viroses preocupa hospitais da Grande Curitiba",
        resumo: "(Fonte: Secretaria de Estado da Saúde)",
        categoria: "saúde",
        imagem: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=1200",
        data: "20/01/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 206,
        titulo: "TURISMO EM ALTA: Pico Paraná registra recorde de visitantes no verão",
        resumo: "(Fonte: IAT / Governo do Paraná)",
        categoria: "local",
        imagem: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200",
        data: "20/01/2026",
        destaque: false,
        noCarrossel: true
    },

// --- DESTAQUES (3 NOTÍCIAS) ---
{ 
    id: 310,
    titulo: "CURITIBA EM ALERTA: Temporal provoca alagamentos e queda de energia em vários bairros",
    resumo: "A forte chuva registrada nas últimas horas causou pontos de alagamento, queda de árvores e interrupções no fornecimento de energia em regiões como CIC, Boqueirão e Sítio Cercado. Equipes da Defesa Civil seguem em monitoramento. (Fonte: Defesa Civil de Curitiba)",
    categoria: "segurança",
    imagem: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800",
    data: "22/01/2026",
    destaque: true,
    noCarrossel: false
},
{ 
    id: 311,
    titulo: "MOBILIDADE URBANA: Prefeitura anuncia novas mudanças no trânsito do Centro de Curitiba",
    resumo: "As alterações incluem novos sentidos de vias, ajustes semafóricos e ampliação de áreas exclusivas para transporte coletivo, visando melhorar a fluidez nos horários de pico. (Fonte: Prefeitura de Curitiba / Setran)",
    categoria: "infraestrutura",
    imagem: "https://images.unsplash.com/photo-1576765607924-3f7b8410a787",
    data: "21/01/2026",
    destaque: true,
    noCarrossel: false
},
{ 
    id: 312,
    titulo: "SAÚDE PÚBLICA: Hospitais de Curitiba registram alta procura por atendimentos de virose",
    resumo: "Unidades de pronto atendimento e hospitais da capital enfrentam aumento significativo de casos de síndrome gripal, principalmente após o período de calor intenso. (Fonte: Secretaria Municipal da Saúde)",
    categoria: "saúde",
    imagem: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
    data: "21/01/2026",
    destaque: true,
    noCarrossel: false
},


// --- RECENTES / ÚLTIMAS NOTÍCIAS ---
{ 
    id: 420,
    titulo: "TRÂNSITO: Acidente na Linha Verde causa lentidão no sentido Bairro–Centro",
    resumo: "A colisão envolvendo dois veículos ocorreu no início da manhã e provocou filas quilométricas. Agentes da Setran atuaram no local para orientar motoristas. (Fonte: Setran Curitiba)",
    categoria: "segurança",
    imagem: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800",
    data: "22/01/2026",
    destaque: false
},
{ 
    id: 421,
    titulo: "CLIMA: Temperaturas sobem e Curitiba pode registrar um dos dias mais quentes do mês",
    resumo: "Segundo o Simepar, a capital pode ultrapassar os 30°C, com sensação térmica ainda maior durante a tarde. A recomendação é reforçar hidratação. (Fonte: Simepar)",
    categoria: "local",
    imagem: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=800",
    data: "22/01/2026",
    destaque: false
},
{ 
    id: 422,
    titulo: "URBANO: Movimento aumenta no Centro de Curitiba com início da volta às aulas",
    resumo: "Com o retorno gradual dos estudantes, o comércio e o transporte público registram maior fluxo nos horários de pico. (Fonte: Associação Comercial do Paraná)",
    categoria: "local",
    imagem: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    data: "21/01/2026",
    destaque: false
},
{ 
    id: 423,
    titulo: "MEIO AMBIENTE: Parques de Curitiba registram alta visitação durante o verão",
    resumo: "Espaços como Barigui, Tingui e São Lourenço seguem como opção de lazer para moradores e turistas nos dias de calor. (Fonte: Secretaria do Meio Ambiente)",
    categoria: "local",
    imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    data: "21/01/2026",
    destaque: false
},
{ 
    id: 424,
    titulo: "SEGURANÇA: Operação policial intensifica abordagens em bairros da capital",
    resumo: "A ação tem como foco a prevenção de crimes e o reforço do policiamento ostensivo em áreas com maior índice de ocorrências. (Fonte: PMPR)",
    categoria: "segurança",
    imagem: "https://images.unsplash.com/photo-1542838132-92c53300491e",
    data: "20/01/2026",
    destaque: false
},
{ 
    id: 425,
    titulo: "COTIDIANO: Feiras livres movimentam bairros de Curitiba nos fins de semana",
    resumo: "Moradores aproveitam as feiras para compra de produtos frescos e artesanais, fortalecendo a economia local. (Fonte: Prefeitura de Curitiba)",
    categoria: "local",
    imagem: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800",
    data: "20/01/2026",
    destaque: false
},

];
