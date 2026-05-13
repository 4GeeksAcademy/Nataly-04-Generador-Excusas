
import "./style.css";


const who = ['El perro', 'Mi abuela', 'El cartero', 'Mi loro'];
const action = ['se comió', 'orinó en', 'aplastó', 'rompió'];
const what = ['mi tarea', 'mi teléfono', 'el coche'];
const when = [
  'antes de clase',
  'mientras dormía',
  'mientras hacía ejercicio',
  'durante el almuerzo',
  'mientras rezaba'
];

const r = a => a[Math.floor(Math.random() * a.length)];
window.onload = () => {

  console.log(`${r(who)} ${r(action)} ${r(what)} ${r(when)}.`);
 document.querySelector('#excuse').textContent=`${r(who)} ${r(action)} ${r(what)} ${r(when)}.`
};
