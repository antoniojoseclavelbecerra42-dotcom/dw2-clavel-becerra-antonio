const estudiante = {
  nombre: 'Antonio',
  apellidos: 'Jose Clavel Becerra',
  modulo: 'Diseño Web II'
};

const { nombre, apellidos, modulo } = estudiante;

const grupoA = ['HTML', 'CSS'];
const grupoB = ['JavaScript', 'GitHub'];
const tecnologias = [...grupoA, ...grupoB];

const crearSaludo = (nombreCompleto, asignatura) =>
  `Hola, soy ${nombreCompleto} y estoy trabajando en ${asignatura}.`;

const listarTecnologias = (lista) =>
  `Tecnologías: ${lista.join(', ')}.`;

let actividad = 'A01 - Sintaxis moderna de JavaScript';

console.log(crearSaludo(`${nombre} ${apellidos}`, modulo));
console.log(listarTecnologias(tecnologias));
console.log(`Actividad: ${actividad}`);
