// Adaptador de compatibilidad: todo el contenido real ahora vive en
// src/content/*.json y src/content/servicios/*.md, editable desde /admin
// sin tocar código. Este archivo solo reexporta esos datos con nombres
// estables para que el resto de páginas/componentes no tengan que cambiar.
import empresaData from "../content/empresa.json";
import nosotrosData from "../content/nosotros.json";

export const empresa = {
  ...empresaData,
  telefonoHref: `tel:+1${empresaData.telefono.replace(/-/g, "")}`,
  telefonoFijoHref: `tel:+1${empresaData.telefonoFijo.replace(/-/g, "")}`,
};

export const quienesSomos = nosotrosData.quienesSomos;
export const mision = nosotrosData.mision;
export const vision = nosotrosData.vision;
export const valores = nosotrosData.valores;
export const filosofia = nosotrosData.filosofia;
export const clientes = nosotrosData.clientes;
export const proyectosReferencia = nosotrosData.proyectosReferencia;
