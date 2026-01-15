// Navegación activa en scroll
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.lab-section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Función para actualizar la navegación activa
    function updateActiveNav() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    // Event listener para scroll
    window.addEventListener('scroll', updateActiveNav);

    // Smooth scroll para los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animación de entrada para las tarjetas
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

    // Observar todas las tarjetas de actividades
    document.querySelectorAll('.activity-card').forEach(card => {
        observer.observe(card);
    });

    // Efecto parallax suave en el header
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');

        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
            header.style.opacity = 1 - (scrolled / 500);
        }
    });

    // Función para resaltar la sección actual
    sections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
        });

        section.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
        });
    });

    // Botón de volver arriba (se crea dinámicamente)
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '↑';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;

    document.body.appendChild(backToTopButton);

    // Mostrar/ocultar botón de volver arriba
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });

    // Funcionalidad del botón volver arriba
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Efecto hover para el botón
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
        this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
    });

    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });

    // Contador de tiempo de lectura (opcional)
    function estimateReadingTime() {
        const text = document.querySelector('.main-content').innerText;
        const wordsPerMinute = 200;
        const words = text.trim().split(/\s+/).length;
        const time = Math.ceil(words / wordsPerMinute);
        return time;
    }

    // Agregar indicador de tiempo de lectura en cada sección
    sections.forEach(section => {
        const readingTime = document.createElement('div');
        readingTime.className = 'reading-time';
        readingTime.style.cssText = `
            color: #64748b;
            font-size: 0.9rem;
            margin-top: 10px;
            font-style: italic;
        `;

        const sectionText = section.innerText;
        const words = sectionText.trim().split(/\s+/).length;
        const time = Math.ceil(words / 200);

        readingTime.innerHTML = `⏱ Tiempo estimado de lectura: ${time} min`;

        const labHeader = section.querySelector('.lab-header');
        if (labHeader) {
            labHeader.appendChild(readingTime);
        }
    });

    // Controles de video HTML5
    const videos = document.querySelectorAll('video');

    videos.forEach(video => {
        // Ocultar placeholder cuando el video se carga
        video.addEventListener('loadedmetadata', function() {
            const placeholder = this.parentElement.querySelector('.video-placeholder');
            if (placeholder) {
                placeholder.style.display = 'none';
            }
        });

        // Mostrar placeholder si hay error
        video.addEventListener('error', function() {
            const placeholder = this.parentElement.querySelector('.video-placeholder');
            if (placeholder) {
                placeholder.style.display = 'block';
                placeholder.querySelector('p').textContent = '❌ Error al cargar el video. Verifica el enlace.';
            }
        });
    });

    // Log inicial
    console.log('✅ Página cargada correctamente');
    console.log('📊 Total de laboratorios: ' + sections.length);
    console.log('⏱ Tiempo estimado total: ' + estimateReadingTime() + ' minutos');
    console.log('🎥 Reproductor HTML5 habilitado');
    console.log('📹 Videos detectados: ' + videos.length);
});
