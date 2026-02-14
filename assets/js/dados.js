const noticias = [
    // --- CARROSSEL (6 NOTÍCIAS) - FOCO EM IMPACTO E CARNAVAL ---
    { 
        id: 201,
        titulo: "CARNAVAL 2026: BR-116 tem 10km de lentidão em Campina Grande do Sul",
        resumo: "(Fonte: Arteris Planalto Sul / PRF)",
        categoria: "segurança",
        imagem: "https://imgs.search.brave.com/X73zZgEM5wI8_p7aYzOxRO79uprHMjZD9Q3XFh5mB80/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20va0JhTEEv/TUFHaVQxa0JhTEEv/MS90bC9jYW52YS10/aGUtYmVzdC1jYXJu/YXZhbC1pbi10aGUt/d29ybGQtTUFHaVQx/a0JhTEEuanBn",
        data: "14/02/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 202,
        titulo: "BBB 26: Madrugada de Carnaval tem expulsão por agressão e choca internautas",
        resumo: "(Fonte: G1 Entretenimento / TV Globo)",
        categoria: "entretenimento",
        imagem: "https://images.pexels.com/photos/2510428/pexels-photo-2510428.jpeg?auto=compress&cs=tinysrgb&w=1200",
        data: "14/02/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 203,
        titulo: "ALERTA LARANJA: Simepar prevê temporais com granizo na RMC neste sábado",
        resumo: "(Fonte: Simepar)",
        categoria: "segurança",
        imagem: "https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg?auto=compress&cs=tinysrgb&w=1200",
        data: "14/02/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 204,
        titulo: "PARANAENSE: Athletico e Coritiba fazem clássico decisivo amanhã no Couto",
        resumo: "(Fonte: Globo Esporte PR)",
        categoria: "esportes",
        imagem: "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=1200",
        data: "14/02/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 205,
        titulo: "FESTA DO CAQUI: Ana Castela confirmada como show de abertura em Campina",
        resumo: "(Fonte: Prefeitura de Campina Grande do Sul)",
        categoria: "local",
        imagem: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200",
        data: "13/02/2026",
        destaque: false,
        noCarrossel: true
    },
    { 
        id: 206,
        titulo: "SAÚDE: Campina inicia vacinação contra nova variante de gripe na segunda",
        resumo: "(Fonte: Secretaria Municipal de Saúde)",
        categoria: "saúde",
        imagem: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=1200",
        data: "13/02/2026",
        destaque: false,
        noCarrossel: true
    },

    // --- DESTAQUES (3 NOTÍCIAS) - AS MAIS LIDAS ---
    { 
        id: 310,
        titulo: "TRÂNSITO CRÍTICO: Rodovias que ligam Curitiba ao Litoral param no feriado",
        resumo: "A descida para as praias paranaenses registra fluxo de 2.500 carros por hora. O tempo de viagem triplicou na manhã deste sábado. (Fonte: Arteris Litoral Sul)",
        categoria: "segurança",
        imagem: "https://images.pexels.com/photos/3311574/pexels-photo-3311574.jpeg?auto=compress&cs=tinysrgb&w=800",
        data: "14/02/2026",
        destaque: true,
        noCarrossel: false
    },
    { 
        id: 311,
        titulo: "BBB 26: Prova do Anjo é de resistência e dura mais de 8 horas",
        resumo: "Os participantes enfrentam calor e jatos de água gelada na disputa que garante a imunidade e o Castigo do Monstro de Carnaval. (Fonte: Metrópoles)",
        categoria: "entretenimento",
        imagem: "https://imgs.search.brave.com/_xDOfqj8CITIUPOVHvitLnJv3wdI906jZbQZC2opE0Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90cmFj/a2xpc3QuY29tLmJy/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9tZWRp/YS8yMDI2LzAyL1do/YXRzQXBwLUltYWdl/LTIwMjYtMDItMDct/YXQtMTcuMTQuMjIt/ZTE3NzA0OTU3Mzg3/MTEuanBlZw",
        data: "14/02/2026",
        destaque: true,
        noCarrossel: false
    },
    { 
        id: 312,
        titulo: "OPERAÇÃO VERÃO: Polícia Militar apreende drogas e armas em Quatro Barras",
        resumo: "Ação coordenada visava desarticular grupo que planejava festas clandestinas na região da represa durante o Carnaval. (Fonte: PMPR)",
        categoria: "segurança",
        imagem: "https://images.pexels.com/photos/9240011/pexels-photo-9240011.jpeg?auto=compress&cs=tinysrgb&w=800",
        data: "13/02/2026",
        destaque: true,
        noCarrossel: false
    },

    // --- RECENTES / ÚLTIMAS NOTÍCIAS (6 NOTÍCIAS) ---
    { 
        id: 420,
        titulo: "CONCURSO: Campina Grande do Sul abre 50 vagas para nível médio",
        resumo: "Edital publicado nesta sexta-feira traz oportunidades para áreas administrativas com salários de até R$ 4.200,00. (Fonte: Portal da Transparência)",
        categoria: "local",
        imagem: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
        data: "13/02/2026",
        destaque: false
    },
    { 
        id: 421,
        titulo: "BBB 26: Terceiro eliminado da edição revela mágoa com grupo Camarote",
        resumo: "Em entrevista ao Bate-Papo BBB, o ex-participante criticou a soberba de alguns famosos dentro da casa. (Fonte: CNN Brasil)",
        categoria: "entretenimento",
        imagem: "https://imgs.search.brave.com/Bs6Yb2rpkQuxwrKefcKdJC2cX7iuNYoTPNhhYWVvInc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wMi50/cnJzZi5jb20vaW1h/Z2UvZmdldC9jZi83/NzQvMC9pbWFnZXMu/dGVycmEuY29tLzIw/MjYvMDIvMDIvMTMy/OTAyMjk2OS1iYmIt/MjYtYW5hLXBhdWxh/LWJyaWdpZG8tZS1s/ZWFuZHJvLWVzdGFv/LW5vLXRlcmNlaXJv/LXBhcmVkYW8ucG5n",
        data: "12/02/2026",
        destaque: false
    },
    { 
        id: 422,
        titulo: "EDUCAÇÃO: Volta às aulas na RMC terá reforço no transporte escolar",
        resumo: "Prefeituras da região metropolitana anunciam novos ônibus e rotas otimizadas para o início do ano letivo pós-carnaval. (Fonte: AEN Paraná)",
        categoria: "local",
        imagem: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800",
        data: "12/02/2026",
        destaque: false
    },
    { 
        id: 423,
        titulo: "MERCADO DA BOLA: Coritiba fecha com atacante vindo do futebol japonês",
        resumo: "O jogador de 26 anos chega com status de titular para reforçar o elenco no segundo turno do estadual. (Fonte: Bem Paraná)",
        categoria: "esportes",
        imagem: "https://images.pexels.com/photos/209637/pexels-photo-209637.jpeg?auto=compress&cs=tinysrgb&w=800",
        data: "11/02/2026",
        destaque: false
    },
    { 
        id: 424,
        titulo: "TECNOLOGIA: Posto de saúde do Jd. Paulista implementa prontuário digital",
        resumo: "Iniciativa visa agilizar as consultas e garantir que o histórico do paciente esteja disponível em toda a rede. (Fonte: RIC Mais)",
        categoria: "local",
        imagem: "https://images.pexels.com/photos/123335/pexels-photo-123335.jpeg?auto=compress&cs=tinysrgb&w=800",
        data: "11/02/2026",
        destaque: false
    },
    { 
        id: 425,
        titulo: "ECONOMIA: Vendas de Carnaval superam expectativas no comércio de Curitiba",
        resumo: "Setor de vestuário e adereços registrou alta de 15% em relação ao ano passado, segundo a ACP. (Fonte: Gazeta do Povo)",
        categoria: "local",
        imagem: "https://imgs.search.brave.com/OklBXgU9Pu2NkRDJTBzo16VKONr6GvY6DUZRbY8xid8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jbmRs/Lm9yZy5ici92YXJl/am9zYS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyNS8wMS9UdXJp/c21vLWUtQ29tZXJj/aW8tTG9jYWwtbm8t/Q2FybmF2YWwtQmVu/ZWZpY2lvcy1wYXJh/LW8tVmFyZWpvLVJl/Z2lvbmFsLTExMDB4/NTUwLmpwZw",
        data: "10/02/2026",
        destaque: false
    },
];