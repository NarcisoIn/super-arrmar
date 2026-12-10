// Ejecutar: npm test (Node quita los tipos de TS por su cuenta, sin dependencias)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estaAbierto, minutosEnOaxaca } from '../src/scripts/estado-tienda.ts';
import { finDelDiaEnOaxaca } from '../src/fechas.ts';
import { whatsapp } from '../src/config.ts';

test('horario: abre 6:30 y cierra 22:00 (22:00 ya cuenta como cerrado)', () => {
  assert.equal(estaAbierto(6 * 60 + 29), false);
  assert.equal(estaAbierto(6 * 60 + 30), true);
  assert.equal(estaAbierto(21 * 60 + 59), true);
  assert.equal(estaAbierto(22 * 60), false);
});

test('hora de Oaxaca: UTC-6 sin horario de verano', () => {
  assert.equal(minutosEnOaxaca(new Date('2026-11-26T12:30:00Z')), 6 * 60 + 30);
  assert.equal(minutosEnOaxaca(new Date('2026-07-01T04:00:00Z')), 22 * 60);
});

test('promoción con fecha sin hora vale hasta el final del día en Oaxaca', () => {
  assert.equal(finDelDiaEnOaxaca('2026-11-20').toISOString(), '2026-11-21T05:59:59.000Z');
});

test('enlace de WhatsApp codifica el mensaje', () => {
  assert.equal(whatsapp(), 'https://wa.me/529541814857');
  assert.equal(whatsapp('Hola & adiós'), 'https://wa.me/529541814857?text=Hola%20%26%20adi%C3%B3s');
});
