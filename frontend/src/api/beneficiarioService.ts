
import api from './axios';

import type {
  Beneficiario,
  BeneficiarioRequest,
} from '../interfaces/Beneficiario';

export const obtenerBeneficiarios = async (): Promise<Beneficiario[]> => {
  const response = await api.get<Beneficiario[]>('/Beneficiario');
  return response.data;
};

export const obtenerBeneficiarioPorId = async (
  id: number,
): Promise<Beneficiario> => {
  const response = await api.get<Beneficiario>(`/Beneficiario/${id}`);
  return response.data;
};

export const registrarBeneficiario = async (
  datos: BeneficiarioRequest,
): Promise<void> => {
  await api.post('/Beneficiario', datos);
};

export const actualizarBeneficiario = async (
  id: number,
  datos: BeneficiarioRequest,
): Promise<void> => {
  await api.put(`/Beneficiario/${id}`, datos);
};

export const eliminarBeneficiario = async (
  id: number,
): Promise<void> => {
  await api.delete(`/Beneficiario/${id}`);
};
