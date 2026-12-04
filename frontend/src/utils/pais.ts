
import type { DocumentoIdentidad } from '../interfaces/DocumentoIdentidad';

export const normalizarPais = (pais: string): string => {
  return pais
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');
};

export const mostrarPais = (pais: string): string => {
  const normalizado = normalizarPais(pais);

  const nombres: Record<string, string> = {
    peru: 'Perú',
    colombia: 'Colombia',
  };

  if (nombres[normalizado]) {
    return nombres[normalizado];
  }

  return pais
    .trim()
    .toLocaleLowerCase('es')
    .replace(/(^|\s)\p{L}/gu, (letra) => letra.toLocaleUpperCase('es'));
};

export const obtenerPaisesUnicos = (
  documentos: DocumentoIdentidad[],
): string[] => {
  const paises = new Map<string, string>();

  documentos.forEach((documento) => {
    const clave = normalizarPais(documento.pais);

    if (!paises.has(clave)) {
      paises.set(clave, mostrarPais(documento.pais));
    }
  });

  return Array.from(paises.values()).sort((a, b) =>
    a.localeCompare(b, 'es'),
  );
};
