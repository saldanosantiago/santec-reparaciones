// ==========================================
// SANTEC - SERVICIO TÉCNICO EN CATAMARCA
// Lógica de navegación y Cotizador a WhatsApp
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Hamburguesa para versión móvil
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Cerrar el menú al hacer clic en cualquier enlace de navegación
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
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
