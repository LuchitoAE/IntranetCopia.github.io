/* =====================================================================
   Copia local del diseño "Reportes Académicos – Boleta de notas"
   ===================================================================== */

/* ---------------------------------------------------------------------
   DATOS: edita aquí lo que se muestra en la página.
   - notas: una lista por periodo. Un periodo sin lista muestra
     "No hay datos para el periodo seleccionado." (igual que el original).
   - detalle (opcional en cada asignatura): tarjetas por unidad, por ejemplo
       detalle: [
         { titulo: 'UNIDAD 1',
           filas: [ { tipo: 'Evidencia de conocimiento', nota: '14' } ],
           promedio: '14' }
       ]
     Sin "detalle" se muestra "No hay detalle disponible.".
   --------------------------------------------------------------------- */
const DATOS = {
    alumno: {
        nombres: 'LUIS WALTER AQUINO ESPINOZA',
        codigo: 'P00914K',
        carrera: 'INGENIERÍA DE SISTEMAS Y COMPUTACIÓN',
        modalidad: 'MRG: PRESENCIAL'
    },
    periodos: [
        '2022-2', '2023-1', '2023-2', '2024-1', '2024-2', '2025-1', '2025-2', '2026-1', '2026-2'
    ],
    periodoInicial: '2026-2',
    // Datos tomados de intr.docx. Plan, Sección y Asistencia no venían en el
    // archivo: esas columnas se ocultan solas cuando están vacías.
    notas: {
        '2022-2': [
            { asignatura: 'ACTIVIDAD - AJEDREZ', codigo: '571311', nivel: '01', credito: '1', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'METODOLOGÍA DEL ESTUDIO UNIVERSITARIO', codigo: '571118', nivel: '01', credito: '2', acumulado: '19', estado: 'Concluido' },
            { asignatura: 'REDACCIÓN Y ELOCUCIÓN', codigo: '57111A', nivel: '01', credito: '3', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'HERRAMIENTAS DIGITALES PARA EL APRENDIZAJE', codigo: '571216', nivel: '01', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'MATEMÁTICA SUPERIOR', codigo: '571217', nivel: '01', credito: '3', acumulado: '12', estado: 'Concluido' },
            { asignatura: 'BIOLOGÍA', codigo: '572115', nivel: '01', credito: '4', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'QUÍMICA GENERAL', codigo: '572119', nivel: '01', credito: '4', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER I: PRIMEROS AUXILIOS Y DESASTRES NATURALES', codigo: '57411B', nivel: '01', credito: '1', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'TALLER II: BIOSEGURIDAD EN ENFERMERÍA', codigo: '57411C', nivel: '01', credito: '1', acumulado: '17', estado: 'Concluido' }
        ],
        '2023-1': [
            { asignatura: 'ACTIVIDAD - DANZA REGIONAL', codigo: '571321', nivel: '02', credito: '1', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'INVESTIGACIÓN FORMATIVA', codigo: '571126', nivel: '02', credito: '3', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'RELACIONES INTERPERSONALES E INTERCULTURALIDAD', codigo: '571129', nivel: '02', credito: '3', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'MEDIO AMBIENTE Y DESARROLLO SOSTENIBLE', codigo: '571227', nivel: '02', credito: '3', acumulado: '18', estado: 'Concluido' },
            { asignatura: 'ANATOMÍA Y FISIOLOGÍA HUMANA I', codigo: '572123', nivel: '02', credito: '3', acumulado: '11', estado: 'Concluido' },
            { asignatura: 'FUNDAMENTO DEL CUIDADO ENFERMERO I', codigo: '572124', nivel: '02', credito: '4', acumulado: '12', estado: 'Concluido' },
            { asignatura: 'HISTORIA Y EPISTEMOLOGÍA DE LA ENFERMERÍA', codigo: '572125', nivel: '02', credito: '2', acumulado: '13', estado: 'Concluido' },
            { asignatura: 'METODOLOGÍA DEL CUIDADO ENFERMERO', codigo: '572128', nivel: '02', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER III: TÉCNICAS DE ADMISIÓN Y TRIAJE', codigo: '57412A', nivel: '02', credito: '1', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER IV: TÉCNICAS DE MOVILIZACIÓN Y TRASLADO DE PACIENTE', codigo: '57412B', nivel: '02', credito: '1', acumulado: '17', estado: 'Concluido' }
        ],
        '2023-2': [
            { asignatura: 'ANTROPOLOGÍA', codigo: '571132', nivel: '03', credito: '1', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'FILOSOFÍA', codigo: '571134', nivel: '03', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'BIOQUÍMICA', codigo: '572133', nivel: '03', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'FUNDAMENTO DEL CUIDADO ENFERMERO II', codigo: '572135', nivel: '03', credito: '3', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'NUTRICIÓN Y DIETOTERAPIA', codigo: '572136', nivel: '03', credito: '3', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'SOCIOLOGÍA', codigo: '572137', nivel: '03', credito: '4', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'ANATOMÍA Y FISIOLOGÍA HUMANA II', codigo: '574138', nivel: '03', credito: '2', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER V: TÉCNICAS DE ADMISIÓN Y TRIAJE II', codigo: '57217A', nivel: '03', credito: '1', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'TALLER VI: TÉCNICAS DE MOVILIZACIÓN Y TRASLADO DE PACIENTE II', codigo: '57217B', nivel: '03', credito: '1', acumulado: '16', estado: 'Concluido' }
        ],
        '2024-1': [
            { asignatura: 'TECNOLOGÍA DEL CUIDADO ENFERMERO (ELECTIVO)', codigo: '572149', nivel: '04', credito: '3', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'EPIDEMIOLOGÍA', codigo: '572143', nivel: '04', credito: '2', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'FARMACOLOGÍA Y TERAPÉUTICA', codigo: '572144', nivel: '04', credito: '4', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'RESPONSABILIDAD SOCIAL UNIVERSITARIA', codigo: '573142', nivel: '04', credito: '2', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'INGLES I', codigo: '574147', nivel: '04', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'ANATOMÍA Y FISIOLOGÍA HUMANA III', codigo: '572145', nivel: '04', credito: '4', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'TALLER VII: TÉCNICAS DE INSTALACIÓN DE SONDAS Y CATÉTERES', codigo: '57213A', nivel: '04', credito: '1', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER VIII: LACTANCIA MATERNA Y PREPARACIÓN DE FÓRMULAS LÁCTEAS', codigo: '57213B', nivel: '04', credito: '1', acumulado: '15', estado: 'Concluido' }
        ],
        '2024-2': [
            { asignatura: 'ENFERMERÍA EN SALUD FAMILIAR Y COMUNITARIA I', codigo: '572332', nivel: '05', credito: '4', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'MICROBIOLOGÍA Y PARASITOLOGÍA', codigo: '572334', nivel: '05', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'PSICOLOGÍA EVOLUTIVA', codigo: '572345', nivel: '05', credito: '2', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'INGLÉS II', codigo: '573303', nivel: '05', credito: '2', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'CUIDADO DE ENFERMERÍA A LA PERSONA EN EL PROCESO QUIRÚRGICO I', codigo: '571420', nivel: '05', credito: '4', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'CRECIMIENTO Y DESARROLLO HUMANO I', codigo: '572365', nivel: '05', credito: '3', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'TALLER IX: ESTRATEGIAS SANITARIAS PRIORIZADAS EN EL MODELO DEL CUIDADO INTEGRAL POR CURSO DE VIDA', codigo: '57213A', nivel: '05', credito: '1', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER X: PREPARACIÓN DE MATERIAL Y TÉCNICAS EDUCATIVAS EN SALUD', codigo: '57213B', nivel: '05', credito: '1', acumulado: '16', estado: 'Concluido' }
        ],
        '2025-1': [
            { asignatura: 'ENFERMERÍA EN SALUD OCUPACIONAL (ELECTIVO)', codigo: '572162', nivel: '06', credito: '3', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'LIDERAZGO EN ENFERMERÍA (ELECTIVO)', codigo: '572163', nivel: '06', credito: '3', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'CUIDADO DE ENFERMERÍA CON ENFOQUE REPRODUCTIVO I', codigo: '572164', nivel: '06', credito: '3', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'ENFERMERÍA EN LA ATENCIÓN DEL NIÑO Y ADOLESCENTE I', codigo: '573172', nivel: '06', credito: '3', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'CUIDADO DE ENFERMERÍA A LA PERSONA EN EL PROCESO QUIRÚRGICO II', codigo: '574173', nivel: '06', credito: '4', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'CRECIMIENTO Y DESARROLLO HUMANO II', codigo: '572155', nivel: '06', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER XI: ADMINISTRACIÓN Y GESTIÓN EN LOS SERVICIOS DE SALUD Y ENFERMERÍA', codigo: '57270A', nivel: '06', credito: '1', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER XII: POLÍTICAS Y ENFOQUES CLÍNICOS PRIORIZADOS PARA LA ATENCIÓN GINECOLÓGICAS EN LA MUJER', codigo: '57273B', nivel: '06', credito: '1', acumulado: '14', estado: 'Concluido' }
        ],
        '2025-2': [
            { asignatura: 'ÉTICA Y DEONTOLOGÍA EN ENFERMERÍA', codigo: '572320', nivel: '07', credito: '4', acumulado: '13', estado: 'Concluido' },
            { asignatura: 'METODOLOGÍA DE LA INVESTIGACIÓN', codigo: '572321', nivel: '07', credito: '4', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'ENFERMERÍA EN LA ATENCIÓN DEL NIÑO Y ADOLESCENTE II', codigo: '572344', nivel: '07', credito: '4', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'CUIDADO DE ENFERMERÍA DEL ADULTO Y ADULTO MAYOR I', codigo: '574178', nivel: '07', credito: '3', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'CUIDADO DE ENFERMERÍA CON ENFOQUE REPRODUCTIVO II', codigo: '572175', nivel: '07', credito: '3', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'TALLER XIII: INTERVENCIONES SANITARIAS ENFOCADAS SEGÚN EL CICLO VITAL DENTRO DEL MARCO DE ATENCIÓN INTEGRAL', codigo: '57219A', nivel: '07', credito: '1', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'TALLER XIV: INMUNIZACIONES', codigo: '57219B', nivel: '07', credito: '1', acumulado: '18', estado: 'Concluido' }
        ],
        '2026-1': [
            { asignatura: 'PATOLOGÍA Y SEMIOLOGÍA', codigo: '572181', nivel: '08', credito: '4', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'ENFERMERÍA EN SALUD MENTAL', codigo: '574182', nivel: '08', credito: '4', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'ESTADÍSTICA', codigo: '571176', nivel: '08', credito: '4', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'CUIDADO DE ENFERMERÍA DEL ADULTO Y ADULTO MAYOR II', codigo: '571285', nivel: '08', credito: '4', acumulado: '17', estado: 'Concluido' },
            { asignatura: 'TALLER XV: ATENCIÓN TEMPRANA DEL NIÑO MENOR DE 5 AÑOS', codigo: '57318G', nivel: '08', credito: '1', acumulado: '16', estado: 'Concluido' },
            { asignatura: 'TALLER XVI: ATENCIÓN DE ENFERMERÍA DEL NIÑO MAYOR DE 5 AÑOS', codigo: '57218G', nivel: '08', credito: '1', acumulado: '17', estado: 'Concluido' }
        ],
        '2026-2': [
            { asignatura: 'MEDICINA LEGAL', codigo: '573231', nivel: '09', credito: '2', acumulado: '15', estado: 'Concluido' },
            { asignatura: 'ENFERMERÍA EN EMERGENCIAS', codigo: '573290', nivel: '09', credito: '2', acumulado: '14', estado: 'Concluido' },
            { asignatura: 'EXTERNADO', codigo: '573291', nivel: '09', credito: '16', acumulado: '17', estado: 'Concluido' }
        ],
    }
};

const TEXTO_INFERIOR = '(*) Nota acumulada: corresponde al avance parcial de la asignatura. ' +
    'La calificación final se visualizará una vez registradas las cuatro unidades y el examen integral.';

/* ---------------------------------------------------------------------
   Utilidades
   --------------------------------------------------------------------- */
function crear(etiqueta, opciones = {}, hijos = []) {
    const el = document.createElement(etiqueta);
    if (opciones.clase) el.className = opciones.clase;
    if (opciones.texto !== undefined) el.textContent = opciones.texto;
    if (opciones.estilo) el.style.cssText = opciones.estilo;
    if (opciones.atributos) {
        Object.entries(opciones.atributos).forEach(([k, v]) => el.setAttribute(k, v));
    }
    hijos.forEach(h => el.appendChild(h));
    return el;
}

function numero(valor) {
    const n = parseFloat(valor);
    return isNaN(n) ? null : n;
}

function claseNota(valor) {
    const n = numero(valor);
    if (n === null) return '';
    return n <= 10 ? 'rojo' : 'azul';
}

function clonarPlantilla(id) {
    return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

/* ---------------------------------------------------------------------
   Datos del alumno
   --------------------------------------------------------------------- */
function pintarAlumno() {
    document.querySelectorAll('[data-campo]').forEach(el => {
        const valor = DATOS.alumno[el.dataset.campo];
        if (valor !== undefined) el.textContent = valor;
    });
}

/* ---------------------------------------------------------------------
   Foto de perfil: clic sobre la foto -> elegir imagen -> localStorage
   --------------------------------------------------------------------- */
const CLAVE_FOTO = 'intranetCopia.fotoPerfil';
const LADO_MAXIMO = 480; // px: se reduce la foto para que quepa en localStorage

const FOTO_POR_DEFECTO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
    '<rect width="120" height="120" fill="#e9edf2"/>' +
    '<circle cx="60" cy="47" r="22" fill="#a9b4c2"/>' +
    '<path d="M18 112c4-24 22-37 42-37s38 13 42 37z" fill="#a9b4c2"/>' +
    '</svg>'
);

function leerFoto() {
    try {
        return localStorage.getItem(CLAVE_FOTO);
    } catch (e) {
        return null;
    }
}

function mostrarFoto(src) {
    document.querySelectorAll('.img-perfil').forEach(img => {
        img.src = src || FOTO_POR_DEFECTO;
    });
}

function reducirImagen(archivo) {
    return new Promise((resolver, rechazar) => {
        const url = URL.createObjectURL(archivo);
        const img = new Image();
        img.onload = () => {
            const escala = Math.min(1, LADO_MAXIMO / Math.max(img.width, img.height));
            const lienzo = document.createElement('canvas');
            lienzo.width = Math.round(img.width * escala);
            lienzo.height = Math.round(img.height * escala);
            const ctx = lienzo.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, lienzo.width, lienzo.height);
            ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height);
            URL.revokeObjectURL(url);
            resolver(lienzo.toDataURL('image/jpeg', 0.85));
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            rechazar(new Error('No se pudo leer la imagen.'));
        };
        img.src = url;
    });
}

function iniciarFoto() {
    const input = document.getElementById('input-foto');

    mostrarFoto(leerFoto());

    document.querySelectorAll('.foto-perfil').forEach(boton => {
        boton.addEventListener('click', () => input.click());
    });

    input.addEventListener('change', async () => {
        const archivo = input.files && input.files[0];
        input.value = '';
        if (!archivo) return;

        if (!archivo.type.startsWith('image/')) {
            mostrarAviso('Archivo no válido', 'Elige una imagen (JPG, PNG, WEBP…).');
            return;
        }

        try {
            const datos = await reducirImagen(archivo);
            localStorage.setItem(CLAVE_FOTO, datos);
            mostrarFoto(datos);
        } catch (e) {
            const sinEspacio = e && (e.name === 'QuotaExceededError' || e.code === 22);
            mostrarAviso(
                'No se pudo guardar la foto',
                sinEspacio
                    ? 'La imagen es demasiado grande para el almacenamiento del navegador. Prueba con otra.'
                    : (e.message || 'Ocurrió un error al procesar la imagen.')
            );
        }
    });
}

/* ---------------------------------------------------------------------
   Barra lateral
   --------------------------------------------------------------------- */
function iniciarBarraLateral() {
    const toggle = document.getElementById('nav-toggle');
    const navbar = document.getElementById('navbar');
    const cuerpo = document.getElementById('body-pd');

    const ajustarSegunPantalla = () => {
        const esMovil = window.innerWidth <= 768;
        navbar.classList.toggle('expander', !esMovil);
        cuerpo.classList.toggle('body-pd', !esMovil);
    };

    const alternar = () => {
        navbar.classList.toggle('expander');
        cuerpo.classList.toggle('body-pd');
    };

    ajustarSegunPantalla();
    window.addEventListener('resize', ajustarSegunPantalla);
    toggle.addEventListener('click', alternar);
    toggle.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            alternar();
        }
    });

    document.querySelectorAll('.nav__link').forEach(enlace => {
        enlace.addEventListener('click', () => {
            const submenu = enlace.nextElementSibling;
            const flecha = enlace.querySelector('.collapse__link');
            const abierto = submenu.classList.toggle('showCollapse');
            if (flecha) flecha.classList.toggle('rotate', abierto);
        });
    });
}

/* ---------------------------------------------------------------------
   Cabecera: menú del perfil, menú móvil y WiFi
   --------------------------------------------------------------------- */
function iniciarCabecera() {
    const capa1 = document.getElementById('capa1');
    const icono = document.getElementById('sub-menu-icono');

    icono.addEventListener('click', e => {
        e.preventDefault();
        capa1.classList.toggle('visible');
    });

    document.addEventListener('click', e => {
        if (!capa1.contains(e.target) && !icono.contains(e.target)) {
            capa1.classList.remove('visible');
        }
    });

    const listaMenu = document.querySelector('.logo-menu ul');
    document.getElementById('menu-mobile').addEventListener('click', () => {
        listaMenu.classList.toggle('abierto');
    });

    document.getElementById('btn-wifi').addEventListener('click', e => {
        e.preventDefault();
        const cuerpo = document.createDocumentFragment();
        cuerpo.appendChild(clonarPlantilla('icono-wifi'));
        cuerpo.appendChild(crear('p', {}, [
            crear('strong', { texto: 'Usuario: ' }),
            document.createTextNode(DATOS.alumno.codigo)
        ]));
        mostrarAviso('El usuario al WIFI es el siguiente:', cuerpo);
    });

    // Enlaces de ejemplo: no navegan a ninguna parte
    document.querySelectorAll('a[href="#"]').forEach(a => {
        a.addEventListener('click', e => e.preventDefault());
    });
}

/* ---------------------------------------------------------------------
   Aviso (ventana modal sencilla)
   --------------------------------------------------------------------- */
function mostrarAviso(titulo, contenido) {
    const fondo = document.getElementById('aviso');
    document.getElementById('aviso-titulo').textContent = titulo;
    const cuerpo = document.getElementById('aviso-cuerpo');
    cuerpo.replaceChildren();
    if (typeof contenido === 'string') {
        cuerpo.appendChild(crear('p', { texto: contenido }));
    } else if (contenido) {
        cuerpo.appendChild(contenido);
    }
    fondo.classList.add('visible');
    document.getElementById('aviso-cerrar').focus();
}

function iniciarAviso() {
    const fondo = document.getElementById('aviso');
    const cerrar = () => fondo.classList.remove('visible');
    document.getElementById('aviso-cerrar').addEventListener('click', cerrar);
    fondo.addEventListener('click', e => {
        if (e.target === fondo) cerrar();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') cerrar();
    });
}

/* ---------------------------------------------------------------------
   Periodos y tabla de notas
   --------------------------------------------------------------------- */
function pintarPeriodos() {
    const contenedor = document.getElementById('botones-container');
    contenedor.replaceChildren();

    DATOS.periodos.forEach(periodo => {
        const boton = crear('button', { clase: 'custom-button', texto: periodo, atributos: { type: 'button' } });
        boton.classList.toggle('activo', periodo === DATOS.periodoInicial);
        boton.addEventListener('click', () => {
            contenedor.querySelectorAll('.custom-button').forEach(b => b.classList.remove('activo'));
            boton.classList.add('activo');
            pintarNotas(periodo);
        });
        contenedor.appendChild(boton);
    });
}

// Columnas de la tabla. Las que no tienen ningún dato en el periodo se ocultan.
const COLUMNAS = [
    { titulo: 'Asignatura', campo: 'asignatura', siempre: true },
    { titulo: 'Plan', campo: 'plan', ancho: '90px' },
    { titulo: 'Código', campo: 'codigo', ancho: '110px' },
    { titulo: 'Nivel', campo: 'nivel', ancho: '80px' },
    { titulo: 'Sección', campo: 'seccion', ancho: '90px' },
    { titulo: 'Crédito', campo: 'credito', ancho: '90px' },
    { titulo: 'Asistencia', campo: 'asistencia', ancho: '100px' },
    { titulo: '(*)Acumulado', campo: 'acumulado', ancho: '90px', nota: true },
    { titulo: 'Estado', campo: 'estado', ancho: '90px' }
];

function tieneValor(valor) {
    return valor !== undefined && valor !== null && String(valor).trim() !== '';
}

function pintarNotas(periodo) {
    const tabla = document.getElementById('listadoOperaciones');
    const promedio = document.getElementById('promedioPonderado');
    const textoInferior = document.getElementById('textoInferior');
    const filas = DATOS.notas[periodo];

    tabla.replaceChildren();

    if (!filas || !filas.length) {
        tabla.appendChild(crear('thead', {}, [crear('tr', {}, [crear('th', { texto: 'Mensaje' })])]));
        tabla.appendChild(crear('tbody', {}, [crear('tr', {}, [
            crear('td', { texto: 'No hay datos para el periodo seleccionado.' })
        ])]));
        promedio.textContent = '';
        textoInferior.textContent = '';
        return;
    }

    const columnas = COLUMNAS.filter(c => c.siempre || filas.some(f => tieneValor(f[c.campo])));

    const filaTitulos = crear('tr', {}, [crear('th', { texto: '#', estilo: 'width:40px;' })]);
    columnas.forEach(c => {
        filaTitulos.appendChild(crear('th', { texto: c.titulo, estilo: c.ancho ? `width:${c.ancho};` : '' }));
    });
    tabla.appendChild(crear('thead', {}, [filaTitulos]));

    const tbody = crear('tbody');
    let sumaNotas = 0;
    let sumaCreditos = 0;

    filas.forEach(item => {
        const fila = crear('tr', { clase: 'faq-row fila-resumen-nuevo', estilo: 'cursor:pointer;' }, [
            crear('td', {}, [clonarPlantilla('icono-flecha')])
        ]);
        columnas.forEach(c => {
            const valor = tieneValor(item[c.campo]) ? String(item[c.campo]).trim() : '-';
            fila.appendChild(crear('td', { texto: valor, clase: c.nota ? claseNota(valor) : '' }));
        });

        const caja = crear('div', { clase: 'detalle-box', texto: 'Cargando detalle...' });
        const filaDetalle = crear('tr', { clase: 'detalle-row', estilo: 'display:none;' }, [
            crear('td', { atributos: { colspan: String(columnas.length + 1) } }, [caja])
        ]);

        fila.addEventListener('click', () => {
            tbody.querySelectorAll('tr.fila-resumen-nuevo').forEach(f => f.classList.remove('clickeado'));
            fila.classList.add('clickeado');
            const abrir = filaDetalle.style.display === 'none';
            filaDetalle.style.display = abrir ? '' : 'none';
            fila.classList.toggle('abierta', abrir);
            if (abrir && !caja.dataset.cargado) {
                pintarDetalle(caja, item.detalle);
                caja.dataset.cargado = '1';
            }
        });

        tbody.appendChild(fila);
        tbody.appendChild(filaDetalle);

        const nota = numero(item.acumulado);
        const credito = numero(item.credito);
        if (nota !== null && credito !== null) {
            sumaNotas += nota * credito;
            sumaCreditos += credito;
        }
    });

    tabla.appendChild(tbody);

    const valor = sumaCreditos > 0 ? (sumaNotas / sumaCreditos).toFixed(2) : '-';
    promedio.textContent = 'Promedio ponderado: ' + valor;
    textoInferior.textContent = TEXTO_INFERIOR;
}

function pintarDetalle(caja, detalle) {
    caja.replaceChildren();

    if (!detalle || !detalle.length) {
        caja.appendChild(crear('div', { texto: 'No hay detalle disponible.' }));
        return;
    }

    const grid = crear('div', { clase: 'detalle-grid' });

    detalle.forEach(unidad => {
        const tbody = crear('tbody');
        const filas = unidad.filas || [];

        if (filas.length) {
            filas.forEach(f => {
                tbody.appendChild(crear('tr', {}, [
                    crear('td', { texto: f.tipo }),
                    crear('td', { texto: f.nota, clase: claseNota(f.nota) })
                ]));
            });
        } else {
            tbody.appendChild(crear('tr', {}, [
                crear('td', { texto: 'No hay evidencias registradas.', atributos: { colspan: '2' } })
            ]));
        }

        if (unidad.promedio !== undefined && unidad.promedio !== '') {
            tbody.appendChild(crear('tr', { clase: 'fila-promedio-unidad' }, [
                crear('td', { texto: 'Promedio ' + unidad.titulo }),
                crear('td', { texto: unidad.promedio, clase: claseNota(unidad.promedio) })
            ]));
        }

        const tabla = crear('table', { clase: 'tabla-unidad' }, [
            crear('thead', {}, [crear('tr', {}, [
                crear('th', { texto: 'Tipo' }),
                crear('th', { texto: 'Nota', estilo: 'width:90px;' })
            ])]),
            tbody
        ]);

        grid.appendChild(crear('div', { clase: 'card' }, [
            crear('div', { clase: 'card-header', texto: unidad.titulo }),
            crear('div', { clase: 'card-content' }, [tabla])
        ]));
    });

    caja.appendChild(grid);
}

/* ---------------------------------------------------------------------
   Inicio
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    pintarAlumno();
    iniciarFoto();
    iniciarBarraLateral();
    iniciarCabecera();
    iniciarAviso();
    pintarPeriodos();
    pintarNotas(DATOS.periodoInicial);
});
