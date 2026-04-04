// Mobile menu toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
    });
}

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Fechar menu mobile se estiver aberto
            if (navLinks && navLinks.classList.contains('mobile-open')) {
                navLinks.classList.remove('mobile-open');
            }
        }
    });
});

// Intersection Observer para animações fade-up
const fadeElements = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

fadeElements.forEach(el => observer.observe(el));

// Filtro do portfólio
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active de todos
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                // Pequena animação de fade
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 10);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Garantir que todos os itens do portfólio apareçam inicialmente
portfolioItems.forEach(item => item.style.display = 'block');

// Contador animado para as estatísticas
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    
    statValues.forEach(el => {
        const text = el.innerText;
        const isNumber = !isNaN(parseFloat(text));
        
        if (isNumber) {
            const target = parseFloat(text);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    el.innerText = Math.floor(target);
                    clearInterval(timer);
                } else {
                    el.innerText = Math.floor(current);
                }
            }, 20);
        }
    });
}

// Observar quando a seção hero stats estiver visível para animar
const heroStatsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateStats();
        heroStatsObserver.disconnect();
    }
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroStatsObserver.observe(heroStats);

// Tracking de conversão para WhatsApp
const allWppLinks = document.querySelectorAll('a[href*="wa.me"]');
allWppLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Evento de conversão - pode ser integrado com Google Analytics
        console.log('CTA WhatsApp clicado:', link.href);
        
        // Opcional: enviar evento para GA4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'conversion', {
                'send_to': 'AW-CONVERSION_ID',
                'event_callback': function() {}
            });
        }
    });
});

// Atualizar ano automaticamente no footer
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2026', currentYear);
}

// Header transparente no scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(10, 12, 16, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'rgba(10, 12, 16, 0.98)';
    }
});

// Pré-carregamento suave
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});