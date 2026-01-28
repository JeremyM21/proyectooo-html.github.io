// Contenidos y datos del sitio en UTF-8 limpio
const catalogoTemas = {
  niveles: [
    {
      id: "basico",
      nombre: "Nivel Básico",
      descripcion: "Primeros pasos con HTML: estructura mínima y elementos esenciales.",
      temas: [
        {
          id: "basico_estructura",
          titulo: "Estructura básica",
          objetivo: "Reconocer la estructura mínima de un documento HTML.",
          teoriaBreve: [
            "Todo archivo HTML inicia con el doctype que indica la versión del estándar.",
            "Las etiquetas <html>, <head> y <body> envuelven el contenido.",
            "En <head> van metadatos; en <body> el contenido visible."
          ],
          ejemploCodigo: `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <title>Mi primera página</title>
  </head>
  <body>
    <h1>Hola, mundo</h1>
    <p>Este es mi primer documento HTML.</p>
  </body>
</html>`,
          ejercicio: {
            instrucciones: "Crea la estructura mínima con título y párrafo.",
            requisitos: [
              { tipo: "incluye", valor: "<!doctype html", texto: "Incluye el doctype al inicio (<!doctype html>)." },
              { tipo: "tag", valor: "html", texto: "Usa la etiqueta <html>." },
              { tipo: "tag", valor: "head", texto: "Agrega la sección <head>." },
              { tipo: "tag", valor: "body", texto: "Coloca el contenido visible en <body>." }
            ]
          },
          retroalimentacion: {
            correcto: "¡Bien! Reconoces la estructura base.",
            incorrecto: "Revisa que tengas doctype y las secciones <head> y <body>."
          }
        },
        {
          id: "basico_texto",
          titulo: "Encabezados y párrafos",
          objetivo: "Crear títulos y textos jerárquicos.",
          teoriaBreve: [
            "Los encabezados h1-h6 ordenan la jerarquía.",
            "Un párrafo se representa con <p>.",
            "Usa un solo h1 por página."
          ],
          ejemploCodigo: `<h1>Título principal</h1>
<h2>Subtítulo</h2>
<p>Este es un párrafo.</p>
<p>Otro párrafo con un <br> salto de línea.</p>`,
          ejercicio: {
            instrucciones: "Escribe un h1, un h2 y dos párrafos.",
            requisitos: [
              { tipo: "tag", valor: "h1", texto: "Incluye un encabezado <h1>." },
              { tipo: "tag", valor: "h2", texto: "Incluye al menos un subtítulo <h2>." },
              { tipo: "tag", valor: "p", texto: "Usa párrafos <p> para el texto." }
            ]
          },
          retroalimentacion: {
            correcto: "Jerarquizaste el texto correctamente.",
            incorrecto: "Asegura tener h1, h2 y párrafos."
          }
        },
        {
          id: "basico_listas",
          titulo: "Listas",
          objetivo: "Crear listas ordenadas y desordenadas.",
          teoriaBreve: [
            "Listas desordenadas usan <ul>; ordenadas usan <ol>.",
            "Cada elemento va en <li>.",
            "Puedes anidar listas."
          ],
          ejemploCodigo: `<ul>
  <li>Frutas</li>
  <li>Verduras</li>
</ul>
<ol>
  <li>Preparar ingredientes</li>
  <li>Cocinar</li>
  <li>Servir</li>
</ol>`,
          ejercicio: {
            instrucciones: "Crea una lista desordenada y otra ordenada con 3 elementos cada una.",
            requisitos: [
              { tipo: "tag", valor: "ul", texto: "Incluye una lista desordenada <ul>." },
              { tipo: "tag", valor: "ol", texto: "Incluye una lista ordenada <ol>." },
              { tipo: "tag", valor: "li", texto: "Usa elementos <li> dentro de las listas." }
            ]
          },
          retroalimentacion: {
            correcto: "¡Listo! Usaste listas correctamente.",
            incorrecto: "Verifica <ul>/<ol> y elementos <li>."
          }
        },
        {
          id: "basico_enlaces_imagenes",
          titulo: "Enlaces e imágenes",
          objetivo: "Insertar enlaces e imágenes accesibles.",
          teoriaBreve: [
            "Los enlaces usan <a href=\"url\">Texto</a>.",
            "Las imágenes usan <img src=\"ruta\" alt=\"texto\">.",
            "El alt describe la imagen para accesibilidad."
          ],
          ejemploCodigo: `<a href="https://www.example.com">Visita un sitio</a>
 <img src="foto.png" alt="Paisaje con montañas">`,
          ejercicio: {
            instrucciones: "Agrega un enlace y una imagen con alt.",
            requisitos: [
              { tipo: "tag", valor: "a", texto: "Incluye un enlace <a>." },
              { tipo: "atributo", tag: "a", attr: "href", texto: "El enlace debe tener href." },
              { tipo: "tag", valor: "img", texto: "Incluye al menos una imagen <img>." },
              { tipo: "atributo", tag: "img", attr: "alt", texto: "La imagen debe tener atributo alt." }
            ]
          },
          retroalimentacion: {
            correcto: "Buen trabajo agregando enlaces e imágenes accesibles.",
            incorrecto: "Revisa que el enlace tenga href y la imagen alt."
          }
        },
        {
          id: "basico_tablas",
          titulo: "Tablas simples",
          objetivo: "Construir tablas con filas y encabezados.",
          teoriaBreve: [
            "Una tabla se compone de <table>, filas <tr> y celdas.",
            "Usa <th> para encabezados y <td> para datos.",
            "Puedes añadir <caption> como título."
          ],
          ejemploCodigo: `<table>
  <caption>Horario</caption>
  <tr>
    <th>Día</th>
    <th>Materia</th>
  </tr>
  <tr>
    <td>Lunes</td>
    <td>HTML</td>
  </tr>
</table>`,
          ejercicio: {
            instrucciones: "Crea una tabla con encabezados y dos filas de datos.",
            requisitos: [
              { tipo: "tag", valor: "table", texto: "Incluye una tabla <table>." },
              { tipo: "tag", valor: "tr", texto: "Agrega filas <tr> en la tabla." },
              { tipo: "tag", valor: "th", texto: "Incluye encabezados <th>." },
              { tipo: "tag", valor: "td", texto: "Incluye celdas de datos <td>." }
            ]
          },
          retroalimentacion: {
            correcto: "Tabla creada correctamente.",
            incorrecto: "Asegura tener filas y celdas con <th>/<td>."
          }
        }
      ]
    },
    {
      id: "intermedio",
      nombre: "Nivel Intermedio",
      descripcion: "Elementos semánticos, formularios y multimedia.",
      temas: [
        {
          id: "intermedio_semantica",
          titulo: "Semántica",
          objetivo: "Aplicar etiquetas semánticas en la estructura.",
          teoriaBreve: [
            "Usa <header>, <nav>, <main>, <section>, <footer>.",
            "La semántica mejora accesibilidad y SEO.",
            "Cada sección debe tener un propósito claro."
          ],
          ejemploCodigo: `<header>
  <h1>Blog escolar</h1>
</header>
<nav>
  <a href="#noticias">Noticias</a>
  <a href="#eventos">Eventos</a>
</nav>
<main>
  <section id="noticias">
    <h2>Noticias</h2>
    <p>Últimas novedades del colegio.</p>
  </section>
</main>
<footer>Contacto: info@colegio.ec</footer>`,
          ejercicio: {
            instrucciones: "Crea estructura con header, nav, main, section y footer.",
            requisitos: [
              { tipo: "tag", valor: "header", texto: "Incluye una cabecera <header>." },
              { tipo: "tag", valor: "nav", texto: "Agrega una navegación <nav>." },
              { tipo: "tag", valor: "main", texto: "Coloca el contenido principal en <main>." },
              { tipo: "tag", valor: "section", texto: "Usa al menos una sección <section>." },
              { tipo: "tag", valor: "footer", texto: "Añade un pie de página <footer>." }
            ]
          },
          retroalimentacion: {
            correcto: "Excelente uso de etiquetas semánticas.",
            incorrecto: "Asegura incluir las etiquetas básicas."
          }
        },
        {
          id: "intermedio_formularios",
          titulo: "Formularios básicos",
          objetivo: "Crear formularios accesibles con campos y botones.",
          teoriaBreve: [
            "Agrupa campos dentro de <form> y usa <label>.",
            "Conecta label con input vía for/id.",
            "El botón puede ser submit o button según acción."
          ],
          ejemploCodigo: `<form>
  <label for="nombre">Nombre:</label>
  <input id="nombre" name="nombre" type="text" required>
  <label for="correo">Correo:</label>
  <input id="correo" name="correo" type="email" required>
  <button type="submit">Enviar</button>
</form>`,
          ejercicio: {
            instrucciones: "Crea un formulario con texto, correo y botón.",
            requisitos: [
              { tipo: "tag", valor: "form", texto: "Incluye un formulario <form>." },
              { tipo: "tag", valor: "label", texto: "Cada campo debe tener un <label>." },
              { tipo: "tag", valor: "input", texto: "Agrega campos <input>." },
              { tipo: "atributo", tag: "input", attr: "name", texto: "Los inputs deben tener atributo name." },
              { tipo: "tag", valor: "button", texto: "Incluye un botón." }
            ]
          },
          retroalimentacion: {
            correcto: "Formulario con etiquetas y nombres correctos.",
            incorrecto: "Verifica que cada input tenga label y name."
          }
        },
        {
          id: "intermedio_multimedia",
          titulo: "Multimedia",
          objetivo: "Insertar audio y video con controles.",
          teoriaBreve: [
            "Las etiquetas <audio> y <video> permiten reproducir medios.",
            "El atributo controls muestra controles.",
            "Incluye texto alternativo dentro de las etiquetas."
          ],
          ejemploCodigo: `<audio controls>
  <source src="musica.mp3" type="audio/mpeg">
  Tu navegador no soporta audio.
</audio>
<video controls width="320">
  <source src="video.mp4" type="video/mp4">
  Tu navegador no soporta video.
</video>`,
          ejercicio: {
            instrucciones: "Inserta un audio y un video con controles visibles.",
            requisitos: [
              { tipo: "tag", valor: "audio", texto: "Incluye <audio>." },
              { tipo: "atributo", tag: "audio", attr: "controls", texto: "El audio debe tener controls." },
              { tipo: "tag", valor: "video", texto: "Incluye <video>." },
              { tipo: "atributo", tag: "video", attr: "controls", texto: "El video debe tener controls." }
            ]
          },
          retroalimentacion: {
            correcto: "Añadiste multimedia con controles correctamente.",
            incorrecto: "Revisa que audio y video tengan controls."
          }
        },
        {
          id: "intermedio_buenas_practicas",
          titulo: "Buenas prácticas",
          objetivo: "Aplicar comentarios, indentación y atributos de accesibilidad.",
          teoriaBreve: [
            "Indenta el código para facilitar lectura.",
            "Incluye comentarios breves con <!-- -->.",
            "Añade alt y for/label para accesibilidad."
          ],
          ejemploCodigo: `<!-- Sección principal -->
<main>
  <h2>Mi artículo</h2>
  <p>Contenido organizado y legible.</p>
</main>`,
          ejercicio: {
            instrucciones: "Escribe una sección con comentario e imagen con alt o label con for.",
            requisitos: [
              { tipo: "incluye", valor: "<!--", texto: "Agrega al menos un comentario." },
              { tipo: "atributo", tag: "img", attr: "alt", texto: "Si usas imágenes, incluye alt.", opcionalSiNoHayTag: true },
              { tipo: "atributo", tag: "label", attr: "for", texto: "Si usas label, conéctalo con for.", opcionalSiNoHayTag: true }
            ]
          },
          retroalimentacion: {
            correcto: "Tu código aplica buenas prácticas básicas.",
            incorrecto: "Incluye comentarios y atributos alt/for donde corresponda."
          }
        }
      ]
    },
    {
      id: "avanzado",
      nombre: "Nivel Avanzado",
      descripcion: "Formularios completos, tablas con secciones y mini proyecto.",
      temas: [
        {
          id: "avanzado_formularios_select",
          titulo: "Formularios con select y textarea",
          objetivo: "Crear formularios más completos con campos obligatorios.",
          teoriaBreve: [
            "Select y option crean listas desplegables.",
            "Textarea sirve para texto largo.",
            "required marca campos obligatorios."
          ],
          ejemploCodigo: `<form>
  <label for="carrera">Carrera</label>
  <select id="carrera" name="carrera" required>
    <option value="">Elige una opción</option>
    <option value="tic">TIC</option>
    <option value="bi">BI</option>
  </select>
  <label for="comentarios">Comentarios</label>
  <textarea id="comentarios" name="comentarios" required></textarea>
  <button type="submit">Guardar</button>
</form>`,
          ejercicio: {
            instrucciones: "Crea un formulario con un select y un textarea obligatorios.",
            requisitos: [
              { tipo: "tag", valor: "select", texto: "Incluye un select." },
              { tipo: "tag", valor: "option", texto: "Agrega opciones dentro del select." },
              { tipo: "tag", valor: "textarea", texto: "Incluye un textarea." },
              { tipo: "atributo", tag: "select", attr: "required", texto: "Marca el select como obligatorio." },
              { tipo: "atributo", tag: "textarea", attr: "required", texto: "El textarea debe ser obligatorio." }
            ]
          },
          retroalimentacion: {
            correcto: "Formulario avanzado listo.",
            incorrecto: "Verifica que select y textarea sean obligatorios."
          }
        },
        {
          id: "avanzado_tablas_completas",
          titulo: "Tablas completas",
          objetivo: "Usar secciones de tabla y títulos con caption.",
          teoriaBreve: [
            "Divide la tabla en <thead> y <tbody>.",
            "Caption describe la tabla.",
            "Usa <th> en encabezados."
          ],
          ejemploCodigo: `<table>
  <caption>Notas del trimestre</caption>
  <thead>
    <tr>
      <th>Estudiante</th>
      <th>Promedio</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ana</td>
      <td>9.5</td>
    </tr>
  </tbody>
</table>`,
          ejercicio: {
            instrucciones: "Crea una tabla con caption, thead y tbody con dos filas.",
            requisitos: [
              { tipo: "tag", valor: "caption", texto: "Incluye caption." },
              { tipo: "tag", valor: "thead", texto: "Define cabecera con thead." },
              { tipo: "tag", valor: "tbody", texto: "Coloca datos en tbody." },
              { tipo: "tag", valor: "th", texto: "Usa <th> en cabecera." }
            ]
          },
          retroalimentacion: {
            correcto: "Tabla completa con caption y secciones.",
            incorrecto: "Incluye caption y divide en thead/tbody."
          }
        },
        {
          id: "avanzado_mini_proyecto",
          titulo: "Mini proyecto: Página personal",
          objetivo: "Combinar estructura, multimedia y enlaces.",
          teoriaBreve: [
            "Integra encabezados, listas, imágenes y enlaces.",
            "Define secciones claras y un contacto.",
            "Cuida la accesibilidad con alt y texto descriptivo."
          ],
          ejemploCodigo: `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <title>Mi página personal</title>
  </head>
  <body>
    <header>
      <h1>Mi portafolio</h1>
    </header>
    <main>
      <section>
        <h2>Sobre mí</h2>
        <p>Estudiante de TIC apasionado por la web.</p>
      </section>
      <section>
        <h2>Proyectos</h2>
        <ul>
          <li>Blog estudiantil</li>
          <li>Galería de fotos</li>
        </ul>
        <img src="foto.jpg" alt="Retrato personal">
      </section>
    </main>
    <footer>
      <a href="mailto:yo@correo.com">Contáctame</a>
    </footer>
  </body>
</html>`,
          ejercicio: {
            instrucciones: "Arma una página personal con secciones 'Sobre mí' y 'Proyectos', lista e imagen.",
            requisitos: [
              { tipo: "tag", valor: "header", texto: "Agrega una cabecera con título." },
              { tipo: "tag", valor: "section", texto: "Crea al menos dos secciones." },
              { tipo: "tag", valor: "ul", texto: "Incluye lista de proyectos." },
              { tipo: "tag", valor: "img", texto: "Añade una imagen." },
              { tipo: "atributo", tag: "img", attr: "alt", texto: "La imagen debe tener alt." }
            ]
          },
          retroalimentacion: {
            correcto: "Integraste varios elementos en tu página.",
            incorrecto: "Incluye secciones, lista e imagen con alt."
          }
        }
      ]
    }
  ]
};

// Preguntas del quiz (5 por nivel)
const QUIZ_QUESTIONS = {
  basico: [
    {
      id: "b1",
      question: "¿Para qué sirve el doctype?",
      options: [
        "Indicar la codificación del documento",
        "Definir la versión/estándar de HTML que usará el navegador",
        "Mostrar un título en la pestaña",
        "Crear un formulario"
      ],
      correctIndex: 1,
      explanation: "El <!doctype html> indica al navegador que el documento es HTML estándar."
    },
    {
      id: "b2",
      question: "¿Cuál etiqueta se usa para un párrafo?",
      options: ["<h1>", "<p>", "<div>", "<span>"],
      correctIndex: 1,
      explanation: "La etiqueta <p> representa un párrafo."
    },
    {
      id: "b3",
      question: "¿Qué atributo debe tener siempre una imagen para accesibilidad básica?",
      options: ["title", "href", "alt", "id"],
      correctIndex: 2,
      explanation: "El atributo alt describe la imagen y ayuda a accesibilidad."
    },
    {
      id: "b4",
      question: "¿Qué etiqueta crea un enlace?",
      options: ["<img>", "<link>", "<a>", "<button>"],
      correctIndex: 2,
      explanation: "La etiqueta <a> crea enlaces, normalmente con href."
    },
    {
      id: "b5",
      question: "¿Qué etiqueta se usa para una lista NO ordenada?",
      options: ["<ol>", "<ul>", "<li>", "<table>"],
      correctIndex: 1,
      explanation: "<ul> es una lista no ordenada con viñetas."
    }
  ],
  intermedio: [
    {
      id: "i1",
      question: "¿Cuál etiqueta envuelve el contenido principal semántico?",
      options: ["<body>", "<section>", "<main>", "<article>"],
      correctIndex: 2,
      explanation: "<main> agrupa el contenido principal único de la página."
    },
    {
      id: "i2",
      question: "¿Cómo conectas un label con un input?",
      options: ["Con el atributo name", "Con el atributo for/id", "Con aria-label", "Con placeholder"],
      correctIndex: 1,
      explanation: "El atributo for del label debe coincidir con el id del input."
    },
    {
      id: "i3",
      question: "¿Qué atributo muestra los controles de audio?",
      options: ["controls", "autoplay", "loop", "muted"],
      correctIndex: 0,
      explanation: "El atributo controls hace visibles los controles."
    },
    {
      id: "i4",
      question: "¿Por qué usar comentarios?",
      options: ["Para ocultar código", "Para documentar y organizar", "Para acelerar la página", "Para agregar estilos"],
      correctIndex: 1,
      explanation: "Los comentarios sirven para documentar y organizar el código."
    },
    {
      id: "i5",
      question: "¿Qué elemento semántico sirve para navegación?",
      options: ["<nav>", "<aside>", "<footer>", "<figure>"],
      correctIndex: 0,
      explanation: "<nav> agrupa enlaces de navegación."
    }
  ],
  avanzado: [
    {
      id: "a1",
      question: "¿Qué etiqueta agrupa la cabecera de una tabla?",
      options: ["<tbody>", "<header>", "<thead>", "<top>"],
      correctIndex: 2,
      explanation: "<thead> agrupa las filas de encabezado."
    },
    {
      id: "a2",
      question: "¿Qué atributo marca un campo como obligatorio?",
      options: ["placeholder", "name", "required", "type"],
      correctIndex: 2,
      explanation: "El atributo required evita enviar el formulario vacío."
    },
    {
      id: "a3",
      question: "¿Qué elemento describe el título de una tabla?",
      options: ["<caption>", "<title>", "<legend>", "<summary>"],
      correctIndex: 0,
      explanation: "<caption> proporciona un título visible y accesible."
    },
    {
      id: "a4",
      question: "¿Qué tipo de campo usarías para texto largo en formularios?",
      options: ["<input type=\"text\">", "<textarea>", "<input type=\"password\">", "<select>"],
      correctIndex: 1,
      explanation: "<textarea> es adecuado para texto largo."
    },
    {
      id: "a5",
      question: "¿Cuál atributo en select obliga a elegir una opción?",
      options: ["multiple", "value", "required", "id"],
      correctIndex: 2,
      explanation: "required en el select impide enviar sin elegir."
    }
  ]
};

const glosarioTerminos = [
  { termino: "Accesibilidad web", definicion: "Principios para que todas las personas puedan usar un sitio, incluyendo lector de pantalla y teclado." },
  { termino: "Atributo", definicion: "Información adicional que modifica o describe una etiqueta." },
  { termino: "CSS", definicion: "Hojas de estilo en cascada para dar diseño y presentación." },
  { termino: "DOM", definicion: "Modelo de Objetos del Documento; representación de la página en memoria." },
  { termino: "Etiqueta", definicion: "Elemento HTML que define estructura o contenido, como <p> o <h1>." },
  { termino: "HTML", definicion: "Lenguaje de marcado para estructurar documentos y páginas web." },
  { termino: "JavaScript", definicion: "Lenguaje de programación para agregar interactividad." },
  { termino: "Semántica", definicion: "Uso de etiquetas que describen el significado del contenido." },
  { termino: "URL", definicion: "Dirección que identifica un recurso en la web." },
  { termino: "WCAG", definicion: "Pautas internacionales de accesibilidad para la web." }
];

const recursosRecomendados = {
  documentacion: [
    { titulo: "MDN HTML", url: "https://developer.mozilla.org/es/docs/Web/HTML", descripcion: "Referencia completa y ejemplos claros sobre HTML." },
    { titulo: "WHATWG HTML Standard", url: "https://html.spec.whatwg.org/", descripcion: "Especificación viva del estándar HTML." },
    { titulo: "WCAG 2.2", url: "https://www.w3.org/TR/WCAG22/", descripcion: "Guía oficial de buenas prácticas de accesibilidad." }
  ],
  consejos: [
    "Practica a diario aunque sean 15 minutos.",
    "Lee los mensajes de error del navegador y corrige paso a paso.",
    "Copia ejemplos, ejecútalos y modifica pequeñas partes.",
    "Guarda versiones de tu código para comparar mejoras."
  ]
};

// Exponer datos globales
window.catalogoTemas = catalogoTemas;
window.quizzes = QUIZ_QUESTIONS;
window.QUIZ_QUESTIONS = QUIZ_QUESTIONS;
window.glosarioTerminos = glosarioTerminos;
window.recursosRecomendados = recursosRecomendados;
