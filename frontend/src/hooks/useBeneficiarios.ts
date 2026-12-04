
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  obtenerBeneficiarios,
  obtenerBeneficiarioPorId,
  registrarBeneficiario,
  actualizarBeneficiario,
  eliminarBeneficiario,
} from '../api/beneficiarioService';

import type { BeneficiarioRequest } from '../interfaces/Beneficiario';

const QUERY_KEY = ['beneficiarios'];

export const useBeneficiarios = () => {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: obtenerBeneficiarios,
  });
};

// Consultar beneficiario por ID
export const useObtenerBeneficiarioPorId = (id: number) => {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => obtenerBeneficiarioPorId(id),
    enabled: id > 0,
  });
};

// Registrar
export const useRegistrarBeneficiario = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (datos: BeneficiarioRequest) =>
      registrarBeneficiario(datos),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
};

// Actualizar
export const useActualizarBeneficiario = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      datos,
    }: {
      id: number;
      datos: BeneficiarioRequest;
    }) => actualizarBeneficiario(id, datos),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
};

// Eliminar
export const useEliminarBeneficiario = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => eliminarBeneficiario(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
};
