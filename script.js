// ==========================================
// SANTEC - SERVICIO TÉCNICO EN CATAMARCA
// Lógica de navegación y Cotizador a WhatsApp
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Móvil Accesible con Dark Overlay y Scroll-Lock (Tarea 8)
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const overlay = document.getElementById('nav-overlay');

    function closeMobileMenu() {
        if (navLinks && toggle && overlay) {
            navLinks.classList.remove('active');
            overlay.classList.remove('active');
            document.body.classList.remove('no-scroll');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
    }

    function openMobileMenu() {
        if (navLinks && toggle && overlay) {
            navLinks.classList.add('active');
            overlay.classList.add('active');
            document.body.classList.add('no-scroll');
            toggle.setAttribute('aria-expanded', 'true');
            toggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        }
    }

    if (toggle && navLinks && overlay) {
        toggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('active');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Cerrar al tocar el overlay oscuro detrás del menú
        overlay.addEventListener('click', closeMobileMenu);

        // Cerrar al tocar cualquier enlace de sección
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Cerrar al presionar la tecla Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }




    // 2. Cotizador Interactivo de Reparaciones a WhatsApp
    const cotizadorForm = document.getElementById('cotizador-form');
    if (cotizadorForm) {
        cotizadorForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const marca = document.getElementById('cotizador-marca').value;
            const modeloInput = document.getElementById('cotizador-modelo').value.trim();
            const falla = document.getElementById('cotizador-falla').value;

            const modelo = modeloInput !== '' ? modeloInput : 'No especificado';

            // Armar mensaje personalizado para WhatsApp
            const mensaje = `Hola Santec! Quisiera consultar un presupuesto para mi celular:\n` +
                            `• Marca: ${marca}\n` +
                            `• Modelo: ${modelo}\n` +
                            `• Falla / Servicio: ${falla}\n\n` +
                            `¿Me podrían dar costo estimado y disponibilidad de repuesto? Muchas gracias!`;

            // Enlace de WhatsApp seguro con encodeURIComponent para evitar vulnerabilidades XSS
            const phone = '5493834803604';
            const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;

            // Abrir en una pestaña nueva con seguridad noopener,noreferrer
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }
});
