// Insignia "Abierto ahora / Cerrado ahora", compartida por Footer y Ubicacion.
// Marcado esperado:
//   <span data-estado-tienda data-abierto="clases" data-cerrado="clases" class="invisible ...">
//     <span data-estado-dot data-abierto="clases" data-cerrado="clases"></span>
//     <span data-estado-texto></span>
//   </span>
// Empieza invisible (reserva su espacio): sin JS el HTML no puede saber si a esta hora está abierto.

// Extensión .ts explícita: así `node --test` puede importar este archivo sin bundler
import { ABRE, CIERRA } from '../config.ts';

const aMinutos = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const ABRE_MIN = aMinutos(ABRE);
const CIERRA_MIN = aMinutos(CIERRA);

/** Minutos desde medianoche en la hora de Oaxaca (misma zona que Ciudad de México). */
export function minutosEnOaxaca(fecha = new Date()): number {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Mexico_City',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(fecha);
  const valor = (tipo: string) => Number(partes.find((p) => p.type === tipo)?.value ?? 0);
  return valor('hour') * 60 + valor('minute');
}

export const estaAbierto = (minutos: number) => minutos >= ABRE_MIN && minutos < CIERRA_MIN;

function cambiarClases(el: HTMLElement, abierto: boolean) {
  const quitar = (abierto ? el.dataset.cerrado : el.dataset.abierto)?.split(' ') ?? [];
  const poner = (abierto ? el.dataset.abierto : el.dataset.cerrado)?.split(' ') ?? [];
  el.classList.remove(...quitar.filter(Boolean));
  el.classList.add(...poner.filter(Boolean));
}

function actualizar() {
  const abierto = estaAbierto(minutosEnOaxaca());
  document.querySelectorAll<HTMLElement>('[data-estado-tienda]').forEach((insignia) => {
    cambiarClases(insignia, abierto);
    const dot = insignia.querySelector<HTMLElement>('[data-estado-dot]');
    if (dot) cambiarClases(dot, abierto);
    const texto = insignia.querySelector('[data-estado-texto]');
    if (texto) texto.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora';
    insignia.classList.remove('invisible');
  });
}

if (typeof document !== 'undefined') {
  actualizar();
  // Por si la pestaña sigue abierta a la hora de abrir o cerrar
  setInterval(actualizar, 60_000);
}
