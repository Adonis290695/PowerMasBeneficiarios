import { useQuery } from '@tanstack/react-query';

import { obtenerDocumentosActivos } from '../api/documentoService';

export const useDocumentos = () => {
  return useQuery({
    queryKey: ['documentos'],
    queryFn: obtenerDocumentosActivos,
  });
};