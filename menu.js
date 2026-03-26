// ==========================================
// ARCHIVO: menu.js
// Minthy S.A.S — Menú principal
// ==========================================

function loadMenu() {
    const menuHTML = `
    <header id="main-header">
        <a href="index.html" class="logo">
            <img src="logo.png" alt="Minthy S.A.S" />
        </a>
        
        <nav id="main-nav">
            <a href="index.html">Inicio</a>
            <a href="nosotros.html">Nosotros</a>
            
            <!-- Dropdown PRODUCTOS -->
            <div class="nav-dropdown">
                <a href="productos.html" class="nav-link">
                    Productos
                    <svg class="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </a>
                <div class="dropdown-menu">
                    <a href="productos.html#minthy-med">Minthy Med — Telemedicina</a>
                    <a href="productos.html#minthy-gym">Minthy Gym — Fitness & Bienestar</a>
                    <a href="productos.html#minthy-discotecas">Minthy Discotecas</a>
                    <a href="productos.html#minthy-restaurantes">Minthy Restaurantes</a>
                </div>
            </div>
            
            <!-- Dropdown SERVICIOS -->
            <div class="nav-dropdown">
                <a href="servicios.html" class="nav-link">
                    Servicios
                    <svg class="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </a>
                <div class="dropdown-menu">
                    <a href="servicios.html#desarrollo-software">Desarrollo de Software</a>
                    <a href="servicios.html#hardware-iot">Integración Hardware & IoT Médico</a>
                    <a href="servicios.html#ia-automatizacion">IA & Automatización</a>
                    <a href="servicios.html#consultoria">Consultoría Tecnológica</a>
                </div>
            </div>
            
            <a href="proyectos.html">Proyectos</a>
            <a href="blog.html">Blog</a>
            <a href="contacto.html">Contacto</a>
        </nav>

        <button class="hamburger" id="hamburger" aria-label="Menú">
            <span></span>
            <span></span>
            <span></span>
        </button>
    </header>
    `;

    document.body.insertAdjacentHTML('afterbegin', menuHTML);
    initializeMenu();
}

function initializeMenu() {
    // Marcar página activa
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a:not(.dropdown-menu a)');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href === currentPage || href === `./${currentPage}` || href.split('#')[0] === currentPage)) {
            link.classList.add('active');
        }
    });

    // Hamburger mobile
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('main-nav');
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            nav.classList.toggle('mobile-open');
            document.body.style.overflow = nav.classList.contains('mobile-open') ? 'hidden' : '';
        });
    }

    // Cerrar menú al hacer clic en link mobile
    document.querySelectorAll('#main-nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('mobile-open')) {
                hamburger.classList.remove('open');
                nav.classList.remove('mobile-open');
                document.body.style.overflow = '';
            }
        });
    });

    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', (e) => {
        const dropdowns = document.querySelectorAll('.nav-dropdown');
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('dropdown-open');
            }
        });
    });

    console.log('Menú Minthy cargado correctamente');
}

document.addEventListener('DOMContentLoaded', loadMenu);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadMenu, initializeMenu };
}
