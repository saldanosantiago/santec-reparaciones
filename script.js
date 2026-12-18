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


    // 2. Buscador Dinámico de Marcas y Repuestos Soportados (Tarea 10)
    const sparePartsDatabase = [
        { brand: 'iPhone', model: 'iPhone 15 Pro Max / 15', services: ['Cambio de módulo OLED', 'Batería original', 'Pin de carga Type-C', 'Vidrio de cámara'] },
        { brand: 'iPhone', model: 'iPhone 14 / 14 Plus / Pro', services: ['Cambio de módulo', 'Reemplazo de batería', 'Pin de carga', 'Audio y mic'] },
        { brand: 'iPhone', model: 'iPhone 13 / 13 Pro / 13 Mini', services: ['Módulo de pantalla', 'Batería 100%', 'Pin de carga', 'Reparación Face ID'] },
        { brand: 'iPhone', model: 'iPhone 11 / 12 / X / 8', services: ['Módulos calidad original/alternativa', 'Baterías con garantía', 'Pin de carga en el día'] },
        { brand: 'Samsung', model: 'Samsung Galaxy S23 / S24 Ultra', services: ['Módulo AMOLED original', 'Batería', 'Pin de carga rápido', 'Vidrio trasero'] },
        { brand: 'Samsung', model: 'Samsung Galaxy A54 / A34 / A14', services: ['Cambio de módulo', 'Batería', 'Pin de carga', 'Flex de encendido'] },
        { brand: 'Samsung', model: 'Samsung Galaxy A22 / A32 / A52 / S21', services: ['Módulo táctil y display', 'Batería', 'Pin de carga', 'Parlante'] },
        { brand: 'Motorola', model: 'Moto G22 / G32 / G52 / G72', services: ['Módulo completo', 'Batería', 'Pin de carga', 'Tapa trasera'] },
        { brand: 'Motorola', model: 'Moto G84 / Edge 30 / 40', services: ['Módulo OLED', 'Batería', 'Pin de carga Type-C', 'Cámara'] },
        { brand: 'Xiaomi', model: 'Redmi Note 12 / 13 / Pro', services: ['Módulo de pantalla', 'Batería alta duración', 'Pin de carga', 'Micrófono'] },
        { brand: 'Xiaomi', model: 'Redmi 9 / 10 / 10C / Poco X5', services: ['Cambio de módulo', 'Batería', 'Pin de carga', 'Audio'] },
        { brand: 'Huawei', model: 'Huawei P30 Lite / Nova / Y7 / Y9', services: ['Módulo de pantalla', 'Batería', 'Pin de carga', 'Diagnóstico general'] }
    ];

    const searchInput = document.getElementById('brand-search-input');
    const searchResultsGrid = document.getElementById('search-results');
    const searchEmptyState = document.getElementById('search-empty');
    const brandChips = document.querySelectorAll('.brand-chip');

    let currentSelectedBrand = 'todos';

    function renderSpareParts(query = '', filterBrand = 'todos') {
        if (!searchResultsGrid) return;

        const cleanQuery = query.toLowerCase().trim();

        const filtered = sparePartsDatabase.filter(item => {
            const matchesBrand = filterBrand === 'todos' || item.brand.toLowerCase() === filterBrand.toLowerCase();
            const matchesText = item.model.toLowerCase().includes(cleanQuery) || 
                                item.brand.toLowerCase().includes(cleanQuery) ||
                                item.services.some(s => s.toLowerCase().includes(cleanQuery));
            return matchesBrand && matchesText;
        });

        searchResultsGrid.innerHTML = '';

        if (filtered.length === 0) {
            searchResultsGrid.style.display = 'none';
            if (searchEmptyState) searchEmptyState.style.display = 'block';
            return;
        }

        if (searchEmptyState) searchEmptyState.style.display = 'none';
        searchResultsGrid.style.display = 'grid';

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'spare-card';

            const consultaMsg = `Hola Santec! Vi en el buscador web que tienen servicio para ${item.model} (${item.brand}). Quisiera consultar presupuesto para: ${item.services.join(', ')}.`;
            const waUrl = `https://wa.me/5493834803604?text=${encodeURIComponent(consultaMsg)}`;

            card.innerHTML = `
                <div>
                    <div class="spare-header">
                        <h3 class="spare-title">${item.model}</h3>
                        <span class="spare-brand-tag">${item.brand}</span>
                    </div>
                    <div class="spare-status" style="margin-top: 12px;">
                        <i class="fa-solid fa-circle-check"></i>
                        <span>Repuestos y servicio en stock</span>
                    </div>
                    <ul class="spare-services-list">
                        ${item.services.map(s => `<li><i class="fa-solid fa-check"></i> ${s}</li>`).join('')}
                    </ul>
                </div>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-consult-chip">
                    <i class="fa-brands fa-whatsapp"></i> Cotizar este modelo
                </a>
            `;

            searchResultsGrid.appendChild(card);
        });
    }

    if (searchResultsGrid) {
        renderSpareParts('', 'todos');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                renderSpareParts(e.target.value, currentSelectedBrand);
            });
        }

        brandChips.forEach(chip => {
            chip.addEventListener('click', () => {
                brandChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                currentSelectedBrand = chip.getAttribute('data-brand');
                const query = searchInput ? searchInput.value : '';
                renderSpareParts(query, currentSelectedBrand);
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
