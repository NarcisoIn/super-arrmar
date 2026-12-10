// Fuera de content.config.ts para poder probarla con `node --test` (ese archivo importa astro:content).
// Oaxaca usa -06:00 todo el año desde 2022 (México quitó el horario de verano).

/** "2026-11-20" → último segundo de ese día en Oaxaca, no las 00:00 UTC. */
export const finDelDiaEnOaxaca = (fecha: string) => new Date(`${fecha}T23:59:59-06:00`);
