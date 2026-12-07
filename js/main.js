/* ==========================================================================
   OLYMPUS - Lógica Interactiva y Elementos Dinámicos (Fase 4)
   ========================================================================== */

const SITIOS_OLYMPUS = {
    acropolis: {
        categoria: "templos",
        coordenadas: "37.9715° N, 23.7257° E",
        mapsUrl: "https://www.google.com/maps?q=37.9715,23.7257",
        es: {
            nombre: "Acrópolis de Atenas",
            region: "Ática, Grecia Central",
            resumen: "El corazón de la antigua Grecia y el templo del Partenón.",
            historia: "La Acrópolis de Atenas es una antigua ciudadela ubicada en una elevación rocosa sobre la ciudad de Atenas. Contiene los restos de edificios de gran importancia arquitectónica e histórica, siendo el Partenón, dedicado a la diosa Atenea, su monumento más célebre."
        },
        en: {
            nombre: "Acropolis of Athens",
            region: "Attica, Central Greece",
            resumen: "The heart of ancient Greece and the temple of the Parthenon.",
            historia: "The Acropolis of Athens is an ancient citadel located on a rocky outcrop above the city of Athens. It contains the remains of several buildings of great architectural and historic significance, the most famous being the Parthenon, dedicated to the goddess Athena."
        }
    },
    delfos: {
        categoria: "naturales",
        coordenadas: "38.4824° N, 22.5010° E",
        mapsUrl: "https://www.google.com/maps?q=38.4824,22.5010",
        es: {
            nombre: "Santuario de Delfos",
            region: "Fócida, Monte Parnaso",
            resumen: "Hogar del famoso oráculo dedicado al dios Apolo.",
            historia: "Situado en las laderas del monte Parnaso, Delfos fue considerado por los antiguos griegos como el centro del mundo (el Ónfalos). Allí acudían reyes y peregrinos para consultar a la Pitia, sacerdotisa del oráculo de Apolo."
        },
        en: {
            nombre: "Sanctuary of Delphi",
            region: "Phocis, Mount Parnassus",
            resumen: "Home of the famous oracle dedicated to the god Apollo.",
            historia: "Located on the slopes of Mount Parnassus, Delphi was considered by the ancient Greeks to be the center of the world (the Omphalos). Kings and pilgrims traveled here to consult the Pythia, priestess of the Oracle of Apollo."
        }
    },
    olimpia: {
        categoria: "naturales",
        coordenadas: "37.6384° N, 21.6300° E",
        mapsUrl: "https://www.google.com/maps?q=37.6384,21.6300",
        es: {
            nombre: "Sitio de Olimpia",
            region: "Élide, Peloponeso",
            resumen: "Santuario donde se celebraban los Juegos Olímpicos de la antigüedad.",
            historia: "Olimpia fue un importante santuario panhelénico dedicado a Zeus en el valle del río Alfeo. Desde el año 776 a. C., cada cuatro años se celebraban allí los Juegos Olímpicos antiguos, declarando una tregua sagrada en toda Grecia."
        },
        en: {
            nombre: "Archaeological Site of Olympia",
            region: "Elis, Peloponnese",
            resumen: "Sanctuary where the ancient Olympic Games were held.",
            historia: "Olympia was a major Panhellenic sanctuary dedicated to Zeus in the Alpheios river valley. Starting in 776 BC, the ancient Olympic Games were held here every four years under a sacred truce across Greece."
        }
    },
    knossos: {
        categoria: "ruinas",
        coordenadas: "35.2980° N, 25.1631° E",
        mapsUrl: "https://www.google.com/maps?q=35.2980,25.1631",
        es: {
            nombre: "Palacio de Knossos",
            region: "Heraclión, Isla de Creta",
            resumen: "El centro de la civilización minoica y el mito del Minotauro.",
            historia: "El Palacio de Knossos fue el principal centro ceremonial y político de la civilización minoica en la Edad del Bronce. Su compleja arquitectura de múltiples patios y pasillos dio origen al célebre mito del laberinto del rey Minos y el Minotauro."
        },
        en: {
            nombre: "Palace of Knossos",
            region: "Heraklion, Island of Crete",
            resumen: "The center of the Minoan civilization and the myth of the Minotaur.",
            historia: "The Palace of Knossos was the main ceremonial and political center of the Bronze Age Minoan civilization. Its complex layout of courtyards and corridors inspired the famous myth of King Minos's labyrinth and the Minotaur."
        }
    }
};

const TEXTOS_UI = {
    es: {
        navInicio: "Inicio",
        navRutas: "Rutas y Regiones",
        navDetalle: "Detalle del Sitio",
        heroTitulo: "Explorando la Grecia Antigua",
        heroSubtitulo: "Descubre la conexión entre la mitología y los sitios arqueológicos reales.",
        buscadorPlaceholder: "Buscar templos, ruinas o mitos...",
        regionesTitulo: "Conoce las Regiones",
        categoriasTitulo: "Explora por Categorías",
        filtros: ["Todos", "Templos", "Naturales", "Ruinas"],
        verDetalles: "Ver detalles",
        escucharAudio: "Escuchar Audioguía",
        detenerAudio: "Detener Audioguía",
        historiaTitulo: "Historia y Mitología",
        ubicacionTitulo: "Ubicación Geográfica",
        verMapa: "Abrir ubicación en Google Maps",
        sinResultados: "No se encontraron sitios arqueológicos con ese término.",
        footer: "© 2026 Olympus - Todos los derechos reservados."
    },
    en: {
        navInicio: "Home",
        navRutas: "Routes & Regions",
        navDetalle: "Site Detail",
        heroTitulo: "Exploring Ancient Greece",
        heroSubtitulo: "Discover the connection between mythology and real archaeological sites.",
        buscadorPlaceholder: "Search temples, ruins, or myths...",
        regionesTitulo: "Discover the Regions",
        categoriasTitulo: "Explore by Categories",
        filtros: ["All", "Temples", "Natural", "Ruins"],
        verDetalles: "View details",
        escucharAudio: "Listen to Audioguide",
        detenerAudio: "Stop Audioguide",
        historiaTitulo: "History & Mythology",
        ubicacionTitulo: "Geographic Location",
        verMapa: "Open location in Google Maps",
        sinResultados: "No archaeological sites matched your search.",
        footer: "© 2026 Olympus - All rights reserved."
    }
};

let idiomaActual = localStorage.getItem("olympus_lang") || "es";
let estaReproduciendo = false;

document.addEventListener("DOMContentLoaded", () => {
    inicializarSelectorIdioma();
    inicializarBuscador();
    inicializarFiltrosRutas();
    inicializarDetalleSitio();
    aplicarIdioma(idiomaActual);
});

/* --------------------------------------------------------------------------
   1. Selector de Idioma Dinámico (ES / EN)
   -------------------------------------------------------------------------- */
function inicializarSelectorIdioma() {
    const botonesIdioma = document.querySelectorAll(".lang-btn");
    botonesIdioma.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            detenerAudioguia();
            const nuevoIdioma = btn.textContent.trim().toLowerCase() === "en" ? "en" : "es";
            idiomaActual = nuevoIdioma;
            localStorage.setItem("olympus_lang", idiomaActual);
            aplicarIdioma(idiomaActual);
        });
    });
}

function aplicarIdioma(lang) {
    const t = TEXTOS_UI[lang];
    document.documentElement.lang = lang;

    // Actualizar estado activo de botones ES | EN
    document.querySelectorAll(".lang-btn").forEach((btn) => {
        const esBotonActual = btn.textContent.trim().toLowerCase() === lang;
        btn.classList.toggle("active", esBotonActual);
        if (esBotonActual) {
            btn.setAttribute("aria-current", "true");
        } else {
            btn.removeAttribute("aria-current");
        }
    });

    // Navegación
    const enlacesNav = document.querySelectorAll(".nav-bar a");
    if (enlacesNav.length >= 3) {
        enlacesNav[0].textContent = t.navInicio;
        enlacesNav[1].textContent = t.navRutas;
        enlacesNav[2].textContent = t.navDetalle;
    }

    // Página Inicio (index.html)
    const tituloHero = document.getElementById("titulo-hero");
    if (tituloHero) {
        tituloHero.textContent = t.heroTitulo;
        const subHero = tituloHero.nextElementSibling;
        if (subHero) subHero.textContent = t.heroSubtitulo;
    }

    const inputBuscador = document.getElementById("buscador-sitios");
    if (inputBuscador) {
        inputBuscador.placeholder = t.buscadorPlaceholder;
        if (inputBuscador.value.trim() !== "") {
            ejecutarBusqueda(inputBuscador.value);
        }
    }

    const tituloRegiones = document.getElementById("titulo-regiones");
    if (tituloRegiones) tituloRegiones.textContent = t.regionesTitulo;

    // Página Rutas (rutas.html)
    const tituloCategorias = document.getElementById("titulo-categorias");
    if (tituloCategorias) tituloCategorias.textContent = t.categoriasTitulo;

    const botonesFiltro = document.querySelectorAll(".btn-filter");
    botonesFiltro.forEach((btn, idx) => {
        if (t.filtros[idx]) btn.textContent = t.filtros[idx];
    });

    const tarjetas = document.querySelectorAll(".grid-cards .card");
    const clavesSitios = ["acropolis", "delfos", "olimpia", "knossos"];
    tarjetas.forEach((card, idx) => {
        const clave = card.dataset.sitio || clavesSitios[idx];
        const datos = SITIOS_OLYMPUS[clave];
        if (datos) {
            const h3 = card.querySelector("h3");
            const p = card.querySelector("p");
            const enlace = card.querySelector(".btn-card");
            if (h3) h3.textContent = datos[lang].nombre;
            if (p) p.textContent = datos[lang].resumen;
            if (enlace) enlace.textContent = t.verDetalles;
        }
    });

    // Página Detalle (detalle.html)
    if (document.querySelector(".site-detail")) {
        renderizarDetalleSitio();
    }

    // Footer
    const footerP = document.querySelector(".footer p");
    if (footerP) footerP.textContent = t.footer;
}

/* --------------------------------------------------------------------------
   2. Buscador en Tiempo Real (index.html)
   -------------------------------------------------------------------------- */
function inicializarBuscador() {
    const inputBuscador = document.getElementById("buscador-sitios");
    if (!inputBuscador) return;

    let contenedorResultados = document.getElementById("resultados-busqueda");
    if (!contenedorResultados) {
        contenedorResultados = document.createElement("div");
        contenedorResultados.id = "resultados-busqueda";
        contenedorResultados.setAttribute("aria-live", "polite");
        contenedorResultados.style.marginTop = "1rem";
        contenedorResultados.style.textAlign = "left";
        inputBuscador.parentElement.appendChild(contenedorResultados);
    }

    inputBuscador.addEventListener("input", (e) => {
        ejecutarBusqueda(e.target.value);
    });
}

function ejecutarBusqueda(termino) {
    const contenedor = document.getElementById("resultados-busqueda");
    if (!contenedor) return;

    const consulta = termino.trim().toLowerCase();
    if (consulta === "") {
        contenedor.innerHTML = "";
        return;
    }

    const t = TEXTOS_UI[idiomaActual];
    const coincidencias = Object.entries(SITIOS_OLYMPUS).filter(([, sitio]) => {
        const info = sitio[idiomaActual];
        return (
            info.nombre.toLowerCase().includes(consulta) ||
            info.region.toLowerCase().includes(consulta) ||
            info.resumen.toLowerCase().includes(consulta) ||
            info.historia.toLowerCase().includes(consulta)
        );
    });

    if (coincidencias.length === 0) {
        contenedor.innerHTML = `<p style="padding: 0.75rem; background: #fff; border: 1px solid #ccc; border-radius: 6px;">${t.sinResultados}</p>`;
        return;
    }

    contenedor.innerHTML = coincidencias
        .map(([clave, sitio]) => {
            const info = sitio[idiomaActual];
            return `
                <article class="card" style="margin-bottom: 0.75rem;">
                    <h3>${info.nombre} <small style="color: #0D5EAF; font-size: 0.85rem;">(${info.region})</small></h3>
                    <p>${info.resumen}</p>
                    <a href="detalle.html?sitio=${clave}" class="btn-card">${t.verDetalles}</a>
                </article>
            `;
        })
        .join("");
}

/* --------------------------------------------------------------------------
   3. Filtro Interactivo por Categorías (rutas.html)
   -------------------------------------------------------------------------- */
function inicializarFiltrosRutas() {
    const botonesFiltro = document.querySelectorAll(".btn-filter");
    const tarjetas = document.querySelectorAll(".grid-cards .card");
    if (botonesFiltro.length === 0 || tarjetas.length === 0) return;

    // Crear indicador accesible de resultados filtrados
    let estadoFiltro = document.getElementById("estado-filtro");
    if (!estadoFiltro) {
        estadoFiltro = document.createElement("p");
        estadoFiltro.id = "estado-filtro";
        estadoFiltro.setAttribute("aria-live", "polite");
        estadoFiltro.style.marginBottom = "1rem";
        estadoFiltro.style.fontWeight = "bold";
        const grid = document.querySelector(".grid-cards");
        grid.parentElement.insertBefore(estadoFiltro, grid);
    }

    const categoriasOrden = ["todos", "templos", "naturales", "ruinas"];
    const clavesSitios = ["acropolis", "delfos", "olimpia", "knossos"];

    // Asegurar enlace directo con parámetro a detalle.html
    tarjetas.forEach((card, idx) => {
        const clave = card.dataset.sitio || clavesSitios[idx];
        const enlace = card.querySelector(".btn-card");
        if (enlace && clave) {
            enlace.href = `detalle.html?sitio=${clave}`;
        }
    });

    botonesFiltro.forEach((boton, index) => {
        boton.addEventListener("click", () => {
            const categoriaSeleccionada = boton.dataset.filter || categoriasOrden[index] || "todos";

            botonesFiltro.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            boton.classList.add("active");
            boton.setAttribute("aria-pressed", "true");

            let visibles = 0;
            tarjetas.forEach((card, idx) => {
                const clave = card.dataset.sitio || clavesSitios[idx];
                const categoriaCard = card.dataset.category || (SITIOS_OLYMPUS[clave] ? SITIOS_OLYMPUS[clave].categoria : "todos");

                if (categoriaSeleccionada === "todos" || categoriaCard === categoriaSeleccionada) {
                    card.style.display = "flex";
                    visibles++;
                } else {
                    card.style.display = "none";
                }
            });

            estadoFiltro.textContent = idiomaActual === "es"
                ? `Mostrando ${visibles} sitio(s) arqueológico(s)`
                : `Showing ${visibles} archaeological site(s)`;
        });
    });
}

/* --------------------------------------------------------------------------
   4. Detalle Dinámico, Audioguía con Voz y Ubicación (detalle.html)
   -------------------------------------------------------------------------- */
function obtenerSitioActual() {
    const params = new URLSearchParams(window.location.search);
    const sitioParam = params.get("sitio");
    return SITIOS_OLYMPUS[sitioParam] ? sitioParam : "acropolis";
}

function inicializarDetalleSitio() {
    const btnAudio = document.querySelector(".audioguide-box .btn-action");
    if (!btnAudio) return;

    btnAudio.addEventListener("click", () => {
        if (estaReproduciendo) {
            detenerAudioguia();
        } else {
            reproducirAudioguia();
        }
    });
}

function renderizarDetalleSitio() {
    const clave = obtenerSitioActual();
    const sitio = SITIOS_OLYMPUS[clave];
    const info = sitio[idiomaActual];
    const t = TEXTOS_UI[idiomaActual];

    const tituloSitio = document.querySelector(".site-detail h2");
    const tituloHistoria = document.getElementById("titulo-historia");
    const parrafoHistoria = document.querySelector(".history-text p");
    const tituloUbicacion = document.getElementById("titulo-ubicacion");
    const mapBox = document.querySelector(".map-placeholder");
    const btnAudio = document.querySelector(".audioguide-box .btn-action");

    if (tituloSitio) tituloSitio.textContent = info.nombre;
    if (tituloHistoria) tituloHistoria.textContent = t.historiaTitulo;
    if (parrafoHistoria) parrafoHistoria.textContent = info.historia;
    if (tituloUbicacion) tituloUbicacion.textContent = t.ubicacionTitulo;

    if (btnAudio && !estaReproduciendo) {
        btnAudio.textContent = t.escucharAudio;
        btnAudio.setAttribute("aria-pressed", "false");
    }

    if (mapBox) {
        mapBox.style.flexDirection = "column";
        mapBox.style.gap = "0.6rem";
        mapBox.style.backgroundColor = "#eef4fa";
        mapBox.innerHTML = `
            <p><strong>${info.nombre}</strong> — ${info.region}</p>
            <p style="font-size: 0.95rem;">Coordenadas: ${sitio.coordenadas}</p>
            <a href="${sitio.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-card">${t.verMapa}</a>
        `;
    }
}

function reproducirAudioguia() {
    const clave = obtenerSitioActual();
    const info = SITIOS_OLYMPUS[clave][idiomaActual];
    const t = TEXTOS_UI[idiomaActual];
    const btnAudio = document.querySelector(".audioguide-box .btn-action");

    if (!("speechSynthesis" in window)) {
        alert(info.historia);
        return;
    }

    window.speechSynthesis.cancel();
    const locucion = new SpeechSynthesisUtterance(`${info.nombre}. ${info.historia}`);
    locucion.lang = idiomaActual === "es" ? "es-ES" : "en-US";
    locucion.rate = 1;

    locucion.onstart = () => {
        estaReproduciendo = true;
        if (btnAudio) {
            btnAudio.textContent = t.detenerAudio;
            btnAudio.setAttribute("aria-pressed", "true");
        }
    };

    locucion.onend = () => {
        estaReproduciendo = false;
        if (btnAudio) {
            btnAudio.textContent = t.escucharAudio;
            btnAudio.setAttribute("aria-pressed", "false");
        }
    };

    window.speechSynthesis.speak(locucion);
}

function detenerAudioguia() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
    estaReproduciendo = false;
    const btnAudio = document.querySelector(".audioguide-box .btn-action");
    if (btnAudio) {
        btnAudio.textContent = TEXTOS_UI[idiomaActual].escucharAudio;
        btnAudio.setAttribute("aria-pressed", "false");
    }
}