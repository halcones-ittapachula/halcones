/* =========================================================
   HALCONES POR EL MUNDO — Configuración (único archivo a editar)
   ========================================================= */
window.HALCONES_CONFIG = {

  // 1) Pega aquí la URL de tu aplicación web de Apps Script (termina en /exec).
  //    Mientras diga PEGA_AQUI, la página funciona en "modo demostración".
  API_URL: 'https://script.google.com/macros/s/AKfycbyf3uj9lCDhgSkdSCQQD5bGrer8focfnqLX8XGr-VXgrXMnbcniFwn1CAipcxsljmeq/exec',

  // 2) Dirección pública de esta página (para los botones de compartir y la imagen de Facebook).
  //    Ejemplo: 'https://halcones-ittapachula.github.io/halcones/'
  URL_PUBLICA: 'https://halcones-ittapachula.github.io/halcones/',

  TITULO: 'Halcones por el mundo',
  LEMA: '¿Hasta dónde ha volado tu halcón?',
  HASHTAG: '#HalconesPorElMundo',
  INSTITUCION: 'Instituto Tecnológico de Tapachula',

  // Logotipos (copia los archivos a la carpeta img/ con estos nombres)
  LOGO_TECNM: 'img/logo-tecnm.png',
  LOGO_ITT: 'img/logo-ittapachula.png',

  // Opcional: imagen del halcón (Totli) para los pines del mapa, p. ej. 'img/totli.png'.
  // Si se deja vacío, el pin muestra 🦅.
  ICONO_PIN: '',

  // Punto de partida de los "vuelos" en la imagen para Facebook (el Tec)
  ORIGEN: { lat: 14.8885, lng: -92.2950, nombre: 'Tapachula, Chiapas' },

  // Carreras y posgrados por grupo (agrega o quita libremente; "Otra…" siempre aparece al final)
  CARRERAS: [
    { grupo: 'Ingenierías', carreras: [
      'Ingeniería Civil',
      'Ingeniería Eléctrica',
      'Ingeniería Electromecánica',
      'Ingeniería en Ciberseguridad',
      'Ingeniería en Gestión Empresarial',
      'Ingeniería en Inteligencia Artificial',
      'Ingeniería en Sistemas Computacionales',
      'Ingeniería Ferroviaria',
      'Ingeniería Industrial',
      'Ingeniería Química'
    ]},
    { grupo: 'Carreras que ya no se ofertan', carreras: [
      'Ingeniería Industrial con Especialidad en Transformación de Productos Agropecuarios',
      'Ingeniero Horticultor',
      'Ingeniería en Informática',
      'Licenciatura en Informática',
      'Técnico en Construcción'
    ]},
    { grupo: 'Posgrados', carreras: [
      'Especialidad en Economía Social y Solidaria',
      'Maestría en Administración',
      'Maestría en Inteligencia Artificial'
    ]}
  ],

  // Primer año de egreso que aparece en la lista
  AÑO_INICIO: 1980,

  // Contacto del aviso de privacidad
  CORREO_CONTACTO: 'comunicacion@tapachula.tecnm.mx',

  // Cada cuántos segundos la página busca halcones nuevos
  REFRESCO_SEG: 90
};
