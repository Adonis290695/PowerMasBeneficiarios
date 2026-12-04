
import axios from 'axios';

interface RespuestaError {
  title?: string;
  detail?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

export const obtenerMensajeError = (
  error: unknown,
  mensajePredeterminado: string,
): string => {
  if (!axios.isAxiosError<RespuestaError>(error)) {
    return mensajePredeterminado;
  }

  const respuesta = error.response?.data;

  if (respuesta?.errors) {
    const primerError = Object.values(respuesta.errors)
      .flat()
      .find((mensaje) => Boolean(mensaje));

    if (primerError) return primerError;
  }

  if (respuesta?.message) {
    return respuesta.message;
  }

  if (respuesta?.detail) {
    return respuesta.detail;
  }

  if (respuesta?.title) {
    return respuesta.title;
  }

  if (error.request && !error.response) {
    return 'No se pudo conectar con el servidor. Verifica tu conexión.';
  }

  return mensajePredeterminado;
};
