// Datos de contacto y horario de la tienda. Cambia aquí y se actualiza todo el sitio:
// botones de WhatsApp, teléfono, textos de horario, JSON-LD e insignia "Abierto ahora".

export const TELEFONO = '+529541814857';
export const TELEFONO_VISIBLE = '+52 954 181 4857';

// Formato 24 h (lo usan el JSON-LD y la insignia) y el texto que se muestra
export const ABRE = '06:30';
export const CIERRA = '22:00';
export const ABRE_TEXTO = '6:30 a. m.';
export const CIERRA_TEXTO = '10:00 p. m.';

/** Enlace a WhatsApp con mensaje opcional ya escrito. */
export const whatsapp = (texto?: string) =>
  `https://wa.me/${TELEFONO.slice(1)}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
