// Menú móvil
const burger = document.getElementById('burger'), nav = document.getElementById('nav');
burger.addEventListener('click', () => { nav.classList.toggle('open'); burger.classList.toggle('x'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.classList.remove('x'); }));

// Abierto / cerrado ahora y día de hoy en el horario
const H = { 0: [[510, 840]], 1: [], 2: [], 3: [[510, 900], [1020, 1170]], 4: [[510, 900], [1020, 1170]], 5: [[510, 900], [1020, 1170]], 6: [[510, 840], [1020, 1170]] };
const now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
const abierto = H[d].some(([a, b]) => m >= a && m < b);
document.getElementById('estado').textContent = abierto ? 'Abierto ahora · Roces, Gijón' : 'Ahora cerrado · Roces, Gijón';
document.getElementById('estado-dot').classList.add(abierto ? 'abierto' : 'cerrado');
const fila = document.querySelector(`#horario tr[data-d="${d}"]`); if (fila) fila.classList.add('hoy');

// Botones que preseleccionan el tipo de encargo
document.querySelectorAll('[data-tipo]').forEach(b => b.addEventListener('click', () => {
  const r = document.querySelector(`input[name="tipo"][value="${b.dataset.tipo}"]`); if (r) r.checked = true;
}));

// Encargo -> WhatsApp
const form = document.getElementById('form'), err = document.getElementById('err');
form.fecha.min = new Date().toISOString().slice(0, 10);
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(form), tipo = f.get('tipo'), nombre = (f.get('nombre') || '').trim();
  if (!tipo) { err.textContent = 'Elige qué quieres encargar.'; return; }
  if (!nombre) { err.textContent = 'Escribe tu nombre.'; form.nombre.focus(); return; }
  err.textContent = '';
  let fecha = f.get('fecha');
  if (fecha) fecha = new Date(fecha + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const l = [`Hola Limonge, soy ${nombre}. Quería hacer un encargo:`, `• ${tipo}`];
  if (f.get('personas')) l.push(`• Para ${f.get('personas')} personas`);
  if (fecha) l.push(`• Recogida: ${fecha}`);
  if ((f.get('detalles') || '').trim()) l.push(`• ${f.get('detalles').trim()}`);
  window.open('https://wa.me/34646082791?text=' + encodeURIComponent(l.join('\n')), '_blank', 'noopener');
});
