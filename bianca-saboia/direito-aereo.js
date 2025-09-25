// JavaScript específico para a página de Direito Aéreo

document.addEventListener('DOMContentLoaded', function() {
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Fechar outros itens
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle do item atual
            item.classList.toggle('active');
        });
    });
    
    // Animação de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.problema-item, .diferencial-aereo, .passo');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Efeito parallax específico para hero aéreo
    const heroImage = document.querySelector('.hero-aereo .hero-image');
    if (heroImage) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.3;
            heroImage.style.transform = `scale(${1.1 + scrolled * 0.0001}) translateY(${scrolled * parallaxSpeed}px)`;
        });
    }
    
    // Efeito de hover melhorado para cards
    const cards = document.querySelectorAll('.problema-item, .diferencial-aereo, .passo');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Contador animado para estatísticas (se necessário)
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            element.textContent = Math.floor(start);
            
            if (start < target) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // Efeito de digitação para títulos (opcional)
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Adicionar efeito de ripple nos botões específicos
    function addRippleEffect(button) {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
    
    // Aplicar efeito ripple em botões específicos da página
    document.querySelectorAll('.cta-forte, .btn-secondary').forEach(addRippleEffect);
    
    // Efeito de scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Adicionar classe ativa ao link de navegação
    function updateActiveNavLink() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === 'direito-aereo.html') {
                link.classList.add('active');
            }
        });
    }
    
    updateActiveNavLink();
    
    // Efeito de loading específico para a página
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Animar elementos iniciais
        const heroContent = document.querySelector('.hero-aereo .hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'all 1s ease';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }
    });
    
    // Efeito de parallax removido para evitar espaços em branco
    // O efeito parallax estava causando problemas de espaçamento entre seções
    
    // Efeito de hover para FAQ
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('mouseenter', function() {
            this.style.background = '#f0f0f0';
        });
        
        question.addEventListener('mouseleave', function() {
            if (!this.parentElement.classList.contains('active')) {
                this.style.background = 'white';
            }
        });
    });
    
    // Efeito de hover suave nos CTAs (sem bounce)
    const ctas = document.querySelectorAll('.cta-forte, .cta-primary');
    ctas.forEach(cta => {
        cta.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        cta.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    console.log('Página de Direito Aéreo carregada com sucesso!');
});
