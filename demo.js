/* Datos de ejemplo: solo se usan en "modo demostración" (cuando config.js aún no tiene la URL de Apps Script). */
window.HALCONES_DEMO = (function () {
  const C = ['Ingeniería Civil', 'Ingeniería Electromecánica', 'Ingeniería en Gestión Empresarial',
    'Ingeniería en Sistemas Computacionales', 'Ingeniería Industrial', 'Ingeniería Química',
    'Licenciatura en Administración', 'Maestría en Administración'];
  const L = [
    ['Tapachula', 'Chiapas', 'México', 'MX', 14.906, -92.263],
    ['Tapachula', 'Chiapas', 'México', 'MX', 14.906, -92.263],
    ['Tapachula', 'Chiapas', 'México', 'MX', 14.906, -92.263],
    ['Tuxtla Gutiérrez', 'Chiapas', 'México', 'MX', 16.753, -93.116],
    ['Tuxtla Gutiérrez', 'Chiapas', 'México', 'MX', 16.753, -93.116],
    ['San Cristóbal de las Casas', 'Chiapas', 'México', 'MX', 16.737, -92.638],
    ['Ciudad de México', 'Ciudad de México', 'México', 'MX', 19.433, -99.133],
    ['Ciudad de México', 'Ciudad de México', 'México', 'MX', 19.433, -99.133],
    ['Monterrey', 'Nuevo León', 'México', 'MX', 25.686, -100.316],
    ['Guadalajara', 'Jalisco', 'México', 'MX', 20.677, -103.347],
    ['Querétaro', 'Querétaro', 'México', 'MX', 20.588, -100.389],
    ['Mérida', 'Yucatán', 'México', 'MX', 20.967, -89.624],
    ['Cancún', 'Quintana Roo', 'México', 'MX', 21.161, -86.851],
    ['Villahermosa', 'Tabasco', 'México', 'MX', 17.989, -92.948],
    ['Oaxaca de Juárez', 'Oaxaca', 'México', 'MX', 17.061, -96.726],
    ['Tijuana', 'Baja California', 'México', 'MX', 32.515, -117.038],
    ['Ciudad de Guatemala', 'Guatemala', 'Guatemala', 'GT', 14.634, -90.507],
    ['Houston', 'Texas', 'Estados Unidos', 'US', 29.760, -95.370],
    ['Los Ángeles', 'California', 'Estados Unidos', 'US', 34.052, -118.244],
    ['Chicago', 'Illinois', 'Estados Unidos', 'US', 41.878, -87.630],
    ['Toronto', 'Ontario', 'Canadá', 'CA', 43.653, -79.383],
    ['Calgary', 'Alberta', 'Canadá', 'CA', 51.045, -114.057],
    ['Madrid', 'Comunidad de Madrid', 'España', 'ES', 40.417, -3.704],
    ['Barcelona', 'Cataluña', 'España', 'ES', 41.385, 2.173],
    ['Múnich', 'Baviera', 'Alemania', 'DE', 48.135, 11.582],
    ['Bogotá', 'Bogotá', 'Colombia', 'CO', 4.711, -74.072],
    ['Santiago', 'Región Metropolitana', 'Chile', 'CL', -33.449, -70.669],
    ['Buenos Aires', 'Buenos Aires', 'Argentina', 'AR', -34.604, -58.382],
    ['Tokio', 'Tokio', 'Japón', 'JP', 35.676, 139.650],
    ['Sídney', 'Nueva Gales del Sur', 'Australia', 'AU', -33.869, 151.209]
  ];
  const N = ['Ana', 'Luis', 'María', 'Carlos', 'Fernanda', 'Jorge', 'Daniela', 'Ricardo', 'Sofía', 'Miguel',
    'Gabriela', 'José', 'Valeria', 'Alejandro', 'Paola', 'Eduardo', 'Mariana', 'Roberto', 'Karla', 'Héctor'];
  const A = ['López', 'Pérez', 'Gómez', 'Ramírez', 'Cruz', 'Morales', 'Hernández', 'Velázquez', 'Ruiz', 'Castillo'];
  const O = ['Ingeniero de proyectos', 'Desarrollador de software', 'Supervisor de producción', 'Emprendedor',
    'Docente', 'Consultor', 'Analista de calidad', 'Gerente de operaciones', 'Estudiante de doctorado', ''];
  const M = ['¡Orgullosamente halcón! 🦅', 'Todo empezó en el Tec. Gracias, maestros.', 'Saludos a mi generación.',
    '¡Vuela alto, halcón!', 'Lo que aprendí en Tapachula me trajo hasta aquí.', ''];
  const out = [];
  let dia = new Date(2026, 11, 1);
  L.forEach((l, i) => {
    const d = new Date(dia.getTime() + i * 36e5 * 11);
    out.push({
      id: 'demo' + i, fecha: d.toISOString().slice(0, 10),
      nombre: N[i % N.length] + ' ' + A[(i * 3 + Math.floor(i / 10)) % A.length] + ' ' + A[(i * 7 + 1 + Math.floor(i / 20)) % A.length],
      carrera: C[(i * 5) % C.length], generacion: 1990 + ((i * 7) % 35),
      ciudad: l[0], region: l[1], pais: l[2], cc: l[3], lat: l[4], lng: l[5],
      ocupacion: O[i % O.length], mensaje: M[i % M.length], foto: false,
      estatus: i < 26 ? 'aprobado' : 'pendiente', correo: 'ejemplo' + i + '@correo.com', telefono: '962 1' + String(100000 + i * 3713).slice(0, 2) + ' ' + String(1000 + i * 37).slice(-4), mensajeOculto: false
    });
  });
  return out;
})();
