import api from './axios';

import type { DocumentoIdentidad } from '../interfaces/DocumentoIdentidad';

export const obtenerDocumentosActivos = async (): Promise<
  DocumentoIdentidad[]
> => {
  const response = await api.get<DocumentoIdentidad[]>(
    '/Beneficiario/documentos',
  );

  return response.data;
};
