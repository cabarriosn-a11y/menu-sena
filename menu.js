// === ARCHIVO: menu.js ===
// Este script inyecta el menú en tu blog automáticamente

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Aquí está el diseño (CSS) con la cura para el slider
    const estilos = `
        <style>
            .tabs-outer, .tabs-cap, .header-outer, .header-inner, .section, .widget, header, #header, .main-outer, .container { overflow: visible !important; }
            :root { --verde-principal: #39A900; --verde-oscuro: #2a7a00; --blanco: #ffffff; --texto-oscuro: #333333; --fondo-dropdown: #ffffff; --hover-dropdown: #f2f2f2; }
            .menu-institucional { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: var(--verde-principal); width: 100%; display: flex; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); position: relative !important; z-index: 999999 !important; border-radius: 4px; }
            .nav-bar { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }
            .nav-item { position: relative; }
            .nav-link { color: var(--blanco); text-decoration: none; padding: 16px 20px; display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 14px; transition: background-color 0.3s ease; text-transform: uppercase; letter-spacing: 0.5px; }
            .nav-item:hover .nav-link { background-color: var(--verde-oscuro); }
            .dropdown { position: absolute; top: 100%; left: 0; background-color: var(--fondo-dropdown); min-width: 280px; list-style: none; padding: 10px 0; margin: 0; box-shadow: 0 10px 20px rgba(0,0,0,0.15); border-top: 3px solid var(--verde-oscuro); border-radius: 0 0 6px 6px; opacity: 0; visibility: hidden; transform: translateY(10px); transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); z-index: 99999999 !important; }
            .nav-item:hover .dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
            .drop-link { color: var(--texto-oscuro); text-decoration: none; padding: 10px 20px; display: block; font-size: 13px; font-weight: 500; border-bottom: 1px solid #eee; transition: all 0.2s ease; }
            .drop-link:hover { background-color: var(--hover-dropdown); color: var(--verde-principal); padding-left: 28px; }
            .dropdown li:last-child .drop-link { border-bottom: none; }
            .flecha { font-size: 10px; transition: transform 0.3s; }
            .nav-item:hover .flecha { transform: rotate(180deg); }
        </style>
    `;

    // 2. Aquí está la estructura de enlaces (HTML)
    const htmlMenu = `
        <nav class="menu-institucional">
            <ul class="nav-bar">
                <li class="nav-item"><a href="https://comunidadsenaguajira.blogspot.com/" class="nav-link">🏠 Inicio</a></li>
                
                <li class="nav-item">
                    <a href="#" class="nav-link">🏛️ Institucional <span class="flecha">▼</span></a>
                    <ul class="dropdown">
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/nosotros.html" class="drop-link">Nosotros</a></li>
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/escuela-nacional-de-instrcutores.html" class="drop-link">ENI (Escuela Nacional Instructores)</a></li>
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/eventos-ciea.html" class="drop-link">Eventos</a></li>
                    </ul>
                </li>

                <li class="nav-item">
                    <a href="#" class="nav-link">📚 Formación <span class="flecha">▼</span></a>
                    <ul class="dropdown">
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/programas-presencial.html" class="drop-link">Titulada Presencial</a></li>
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/programas-virtuales.html" class="drop-link">Titulada Virtual</a></li>
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/horarios.html" class="drop-link">Consulta de Horarios</a></li>
                    </ul>
                </li>

                <li class="nav-item">
                    <a href="#" class="nav-link">👤 Aprendices <span class="flecha">▼</span></a>
                    <ul class="dropdown">
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/bienestar-aprendiz.html" class="drop-link">Bienestar del Aprendiz</a></li>
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/resultado-de-aprendizaje.html" class="drop-link">Resultados de Aprendizaje</a></li>
                        <li><a href="https://comunidadsenaguajira.blogspot.com/p/egresados.html" class="drop-link">Egresados</a></li>
                    </ul>
                </li>
            </ul>
        </nav>
    `;

    // 3. Buscamos el div en tu blog y le inyectamos todo el código
    const contenedor = document.getElementById("menu-coordinacion-sena");
    if (contenedor) {
        contenedor.innerHTML = estilos + htmlMenu;
    } else {
        console.log("Error: No se encontró el div del menú en Blogger.");
    }
});
