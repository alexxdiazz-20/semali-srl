import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const proyectos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),
  schema: z.object({
    nombre: z.string(),
    ubicacion: z.string(),
    descripcion: z.string(),
    imagen: z.string(),
  }),
});

const servicios = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/servicios" }),
  schema: z.object({
    nombre: z.string(),
    destacado: z.boolean().default(false),
    resumen: z.string(),
    detalle: z.array(z.string()),
    icono: z.string(),
  }),
});

export const collections = { proyectos, servicios };
