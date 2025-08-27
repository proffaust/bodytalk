// Smooth scrolling para links internos
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar navegação suave
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animação de entrada para seções
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar todas as seções
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Efeito de hover nas imagens
    const images = document.querySelectorAll('.image-container img');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Criar menu de navegação flutuante
    createFloatingNav();
});

function createFloatingNav() {
    const nav = document.createElement('nav');
    nav.className = 'floating-nav';
    nav.innerHTML = `
        <ul>
            <li><a href="#introducao" title="Introdução">Introdução</a></li>
            <li><a href="#metodologia" title="Metodologia">Metodologia</a></li>
            <li><a href="#descobertas" title="Descobertas">Descobertas</a></li>
            <li><a href="#graficos" title="Gráficos">Gráficos</a></li>
            <li><a href="#discussao" title="Discussão">Discussão</a></li>
            <li><a href="#conclusao" title="Conclusão">Conclusão</a></li>
        </ul>
    `;
    
    document.body.appendChild(nav);
}

