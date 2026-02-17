/**
 * MOTOR INTEGRADO OTIMIZADO - CAMPINA MIL GRAU 2026
 */

document.addEventListener('DOMContentLoaded', () => {
    const swiperWrapper = document.querySelector('.hero-slider .swiper-wrapper');
    const featCont = document.getElementById('featuredContainer');
    const newsCont = document.getElementById('noticiasContainer');
    const buttons = document.querySelectorAll('.cat-pill');
    const btnMenu = document.getElementById('btn-menu');
    const menu = document.getElementById('menu');

    // [1. FUNÇÃO: GERAR CARD HTML]
    function createCard(n) {
        return `
            <article class="news-card">
                <div class="card-img-container">
                    <span class="card-category">${n.categoria}</span>
                    <a href="noticia.html?id=${n.id}">
                        <img src="${n.imagem}" alt="${n.titulo}" loading="lazy">
                    </a>
                </div>
                <div class="news-content">
                    <a href="noticia.html?id=${n.id}" style="text-decoration:none;">
                        <h3 class="news-title">${n.titulo}</h3>
                    </a>
                    <p class="news-resumo">${n.resumo}</p>
                    <div class="news-footer">
                        <span><i class="far fa-calendar-alt"></i> ${n.data}</span>
                        <a href="noticia.html?id=${n.id}" class="read-more-link">Ler Mais →</a>
                    </div>
                </div>
            </article>`;
    }

    // [2. FUNÇÃO: RENDERIZAR PORTAL]
    function renderPortal(filter = 'todos') {
        if (typeof noticias === 'undefined') return;
        if (featCont) featCont.innerHTML = '';
        if (newsCont) newsCont.innerHTML = '';

        if (filter === 'todos' && swiperWrapper) {
            const carrosselData = noticias.filter(n => n.noCarrossel);
            swiperWrapper.innerHTML = carrosselData.map(n => `
                <div class="swiper-slide hero" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('${n.imagem}');">
                    <div class="container hero-content">
                        <p class="hero-tagline">${n.categoria.toUpperCase()}</p>
                        <h1>${n.titulo}</h1>
                        <p class="hero-subtitle">${n.resumo.substring(0, 160)}...</p>
                        <div class="hero-btns">
                            <a href="noticia.html?id=${n.id}" class="btn btn-red">LER REPORTAGEM COMPLETA</a>
                        </div>
                    </div>
                </div>
            `).join('');

            new Swiper('.hero-slider', {
                loop: true,
                effect: 'fade',
                autoplay: { delay: 6000, disableOnInteraction: false },
                pagination: { el: '.swiper-pagination', clickable: true },
                navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
            });
        }

        noticias.forEach(n => {
            if (filter !== 'todos' && n.categoria.toLowerCase() !== filter.toLowerCase()) return;
            if (filter === 'todos' && n.noCarrossel) return;
            const html = createCard(n);
            if (n.destaque && filter === 'todos') {
                if (featCont) featCont.innerHTML += html;
            } else {
                if (newsCont) newsCont.innerHTML += html;
            }
        });
    }

    // [3. FUNÇÃO: PARCEIROS]
    function initPartners() {
        const sliderEl = document.querySelector('.partners-slider');
        if (!sliderEl) return;
        new Swiper('.partners-slider', {
            loop: true, speed: 5500, slidesPerView: 'auto', spaceBetween: 70,
            autoplay: { delay: 0, disableOnInteraction: false }
        });
    }

    // [4. FUNÇÃO: CENTRAL DE DADOS (CLIMA, HISTÓRICO E MERCADO)]
    async function updateUtilities() {
    try {
        // CLIMA: Atual + 7 dias com Ícones
        const wRes = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-25.30&longitude=-49.05&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto');
        const wData = await wRes.json();
        
        document.getElementById('temp').innerText = Math.round(wData.current_weather.temperature);
        
        const historyCont = document.getElementById('weather-history');
        if(historyCont) {
            let weatherHTML = '';
            for(let i=0; i<7; i++) {
                const date = new Date(wData.daily.time[i]).toLocaleDateString('pt-BR', {weekday: 'short'});
                // Ícone simples baseado no código do tempo
                const icon = wData.daily.weathercode[i] < 3 ? '☀️' : '☁️'; 
                weatherHTML += `
                    <li>
                        <span>${icon} ${date.toUpperCase()}</span> 
                        <b>${Math.round(wData.daily.temperature_2m_max[i])}° <small style="opacity:0.6">/ ${Math.round(wData.daily.temperature_2m_min[i])}°</small></b>
                    </li>`;
            }
            historyCont.innerHTML = weatherHTML;
        }

        // FINANCEIRO: Agora com Libra, Solana e Ethereum preenchidos
        const fRes = await fetch('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL,ARS-BRL,BTC-BRL,ETH-BRL,SOL-BRL');
        const fData = await fRes.json();
        
        const preencher = (id, valor, casas = 2) => {
            const el = document.getElementById(id);
            if(el) el.innerText = `R$ ${parseFloat(valor).toFixed(casas).replace('.',',')}`;
        };

        preencher('dolar-val', fData.USDBRL.bid);
        preencher('euro-val', fData.EURBRL.bid);
        preencher('libra-val', fData.GBPBRL.bid);
        preencher('peso-val', fData.ARSBRL.bid, 3); // Peso com 3 casas
        preencher('eth-val', fData.ETHBRL.bid);
        preencher('sol-val', fData.SOLBRL.bid);
        
        // Bitcoin em 'k'
        const btcEl = document.getElementById('btc-val');
        if(btcEl) btcEl.innerText = `R$ ${Math.round(fData.BTCBRL.bid/1000)}k`;

    } catch (e) { console.error("Erro ao encher caixas:", e); }
}


function initTicker() {
    const tickerCont = document.getElementById('ticker-content');
    if (!tickerCont || typeof noticias === 'undefined') return;

    // Pegamos as 5 notícias mais recentes
    const ultimasNoticias = noticias.slice(0, 5);
    
    // Criamos o texto: Titulo da notícia + um separador visual
    const tickerHTML = ultimasNoticias.map(n => `
        <span>
            <strong style="color: var(--primary)">• URGENTE:</strong> ${n.titulo}
        </span>
    `).join('');

    // Injetamos no HTML (repetimos duas vezes para o loop não ter buraco branco)
    tickerCont.innerHTML = tickerHTML + tickerHTML;
}

// DENTRO DO SEU DOMContentLoaded, chame a função:
// initTicker();

 // [5. MENU MOBILE]
    if (btnMenu) {
        btnMenu.addEventListener('click', () => {
            menu.classList.toggle('active');
            const icon = btnMenu.querySelector('i');
            icon.className = menu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
        });
    }

    // [6. EVENTOS DE FILTRO]
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPortal(btn.dataset.category);
        });
    });

    // [7. BOTÃO WHATSAPP DINÂMICO]
    function initWhatsapp() {
        const waBtn = document.createElement('a');
        waBtn.href = "https://wa.me/5541987648976?text=Olá! Tenho um flagrante para o Campina Mil Grau."; // Substitua pelo seu número
        waBtn.className = "whatsapp-float";
        waBtn.target = "_blank";
        waBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
        document.body.appendChild(waBtn);
    }

    // --- EXECUÇÃO FINAL ---
    renderPortal();
    initPartners();
    updateUtilities();
    initTicker();
    initWhatsapp();
});
// Simula pessoas lendo agora entre 15 e 48
const lendoAgora = Math.floor(Math.random() * (48 - 15 + 1)) + 15;
const viewHtml = `
    <div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(196, 30, 58, 0.1); color: #ff4d6d; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 800; margin-bottom: 20px;">
        <span class="status-live"></span> ${lendoAgora} PESSOAS LENDO ESTA NOTÍCIA AGORA
    </div>
`;
// Injetar antes do título
window.onscroll = function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};