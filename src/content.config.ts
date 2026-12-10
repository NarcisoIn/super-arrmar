import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { finDelDiaEnOaxaca } from './fechas';

const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/productos' }),
  // image(): Astro optimiza la foto (AVIF/WebP, srcset, dimensiones). Ruta relativa al .md: ../../assets/productos/...
  schema: ({ image }) => z.object({
    title: z.string(),
    categoria: z.string(),
    presentacion: z.string().optional(),
    imagen: image().optional(),
    etiqueta: z.string().optional(),
    marca: z.string().optional(),
    // Se marca desde el CMS cuando se acaba; la tarjeta lo muestra en gris y cambia el mensaje de WhatsApp
    agotado: z.boolean().optional(),
  }),
});

const promociones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/promociones' }),
  schema: z.object({
    title: z.string(),
    descripcion: z.string(),
    // Decap guarda fecha_fin como texto ISO; aquí se convierte a Date.
    // Una fecha escrita a mano sin hora (2026-11-20) vale hasta el final de ese día en Oaxaca, no hasta las 00:00 UTC
    fecha_fin: z
      .union([
        z.string().regex(/^\d{4}-\d{2}-\d{2}$/).transform(finDelDiaEnOaxaca),
        z.coerce.date(),
      ])
      .optional(),
    imagen: z.string().optional(),
    beneficios: z.array(z.string()).optional(),
  }),
});

const categorias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/categorias' }),
  schema: z.object({
    title: z.string(),
    icono: z.string(),
    descripcion: z.string().optional(),
    productos: z.string().optional(),
  }),
});

const galeria = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/galeria' }),
  // Ruta relativa al .md (../../assets/galeria/...); el CMS sube las fotos a src/assets/galeria
  schema: ({ image }) => z.object({
    title: z.string(),
    descripcion: z.string(),
    imagen: image(),
    // Qué se ve en la foto, para lectores de pantalla. Vacío = decorativa (el título ya la describe)
    alt: z.string().optional(),
    clases: z.string().optional(),
  }),
});

export const collections = {
  productos,
  promociones,
  categorias,
  galeria,
};
