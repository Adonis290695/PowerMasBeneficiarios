
import { useState, type FormEvent } from 'react';

import {
  useRegistrarBeneficiario,
  useActualizarBeneficiario,
} from '../hooks/useBeneficiarios';

import type {
  Beneficiario,
  BeneficiarioRequest,
} from '../interfaces/Beneficiario';

import type {
  DocumentoIdentidad,
} from '../interfaces/DocumentoIdentidad';

import {
  normalizarPais,
  obtenerPaisesUnicos,
  mostrarPais,
} from '../utils/pais';

import {
  obtenerMensajeError,
} from '../utils/obtenerMensajeError';

import BeneficiarioCampos from './beneficiarios/BeneficiarioCampos';
import BeneficiarioAcciones from './beneficiarios/BeneficiarioAcciones';

interface BeneficiarioFormProps {
  documentos: DocumentoIdentidad[];
  onClose: () => void;
  beneficiario?: Beneficiario;
}

const obtenerFechaActual = () => {
  const fecha = new Date();

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');

  return `${anio}-${mes}-${dia}`;
};

export default function BeneficiarioForm({
  documentos,
  onClose,
  beneficiario,
}: BeneficiarioFormProps) {
  const registrar = useRegistrarBeneficiario();
  const actualizar = useActualizarBeneficiario();

  const modoEdicion = Boolean(beneficiario);
  const procesando = registrar.isPending || actualizar.isPending;

  const [formulario, setFormulario] = useState<BeneficiarioRequest>({
    nombres: beneficiario?.nombres ?? '',
    apellidos: beneficiario?.apellidos ?? '',
    documentoIdentidadId: beneficiario?.documentoIdentidadId ?? 0,
    numeroDocumento: beneficiario?.numeroDocumento ?? '',
    fechaNacimiento: beneficiario?.fechaNacimiento?.substring(0, 10) ?? '',
    sexo: beneficiario?.sexo ?? '',
  });

  const [error, setError] = useState('');

  const documentoSeleccionado = documentos.find(
    (documento) =>
      documento.id === formulario.documentoIdentidadId,
  );

  const paises = obtenerPaisesUnicos(documentos);

  const paisSeleccionado = documentoSeleccionado
    ? mostrarPais(documentoSeleccionado.pais)
    : '';

  const actualizarCampo = (
    campo: keyof BeneficiarioRequest,
    valor: string | number,
  ) => {
    setFormulario((actual) => ({
      ...actual,
      [campo]: valor,
    }));

    setError('');
  };

  const seleccionarPais = (pais: string) => {
    const primerDocumento = documentos.find(
      (documento) =>
        normalizarPais(documento.pais) === normalizarPais(pais),
    );

    setFormulario((actual) => ({
      ...actual,
      documentoIdentidadId: primerDocumento?.id ?? 0,
      numeroDocumento: '',
    }));

    setError('');
  };

  const seleccionarDocumento = (id: number) => {
    setFormulario((actual) => ({
      ...actual,
      documentoIdentidadId: id,
      numeroDocumento: '',
    }));

    setError('');
  };

  const validarFormulario = (): boolean => {
    if (
      !formulario.nombres.trim() ||
      !formulario.apellidos.trim() ||
      !formulario.numeroDocumento.trim() ||
      !formulario.fechaNacimiento ||
      !formulario.sexo ||
      formulario.documentoIdentidadId <= 0
    ) {
      setError('Todos los campos son obligatorios.');
      return false;
    }

    if (formulario.nombres.trim().length > 100) {
      setError('Los nombres no pueden superar los 100 caracteres.');
      return false;
    }

    if (formulario.apellidos.trim().length > 100) {
      setError('Los apellidos no pueden superar los 100 caracteres.');
      return false;
    }

    if (!documentoSeleccionado) {
      setError('Selecciona un tipo de documento válido.');
      return false;
    }

    if (
      formulario.numeroDocumento.trim().length !==
      documentoSeleccionado.longitud
    ) {
      setError(
        `El documento debe tener exactamente ${documentoSeleccionado.longitud} caracteres.`,
      );
      return false;
    }

    if (
      documentoSeleccionado.soloNumeros &&
      !/^\d+$/.test(formulario.numeroDocumento.trim())
    ) {
      setError('Este documento solamente permite números.');
      return false;
    }

    if (formulario.fechaNacimiento > obtenerFechaActual()) {
      setError('La fecha de nacimiento no puede ser futura.');
      return false;
    }

    return true;
  };

  const manejarEnvio = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError('');

    if (!validarFormulario()) return;

    const datos: BeneficiarioRequest = {
      ...formulario,
      nombres: formulario.nombres.trim(),
      apellidos: formulario.apellidos.trim(),
      numeroDocumento: formulario.numeroDocumento.trim(),
    };

    try {
      if (modoEdicion && beneficiario) {
        await actualizar.mutateAsync({
          id: beneficiario.id,
          datos,
        });
      } else {
        await registrar.mutateAsync(datos);
      }

      onClose();
    } catch (error) {
      setError(
        obtenerMensajeError(
          error,
          `No se pudo ${
            modoEdicion ? 'actualizar' : 'registrar'
          } el beneficiario.`,
        ),
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !procesando) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-formulario"
        className="my-6 w-full max-w-2xl rounded-2xl bg-white shadow-2xl"
      >
        {/* Encabezado */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2
              id="titulo-formulario"
              className="text-xl font-bold text-slate-900"
            >
              {modoEdicion
                ? 'Editar beneficiario'
                : 'Registrar beneficiario'}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {modoEdicion
                ? 'Modifica la información del beneficiario.'
                : 'Completa los datos del nuevo beneficiario.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={procesando}
            aria-label="Cerrar formulario"
            className="rounded-lg px-3 py-2 text-xl text-slate-400 hover:bg-slate-100 disabled:opacity-60"
          >
            ×
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={manejarEnvio} className="space-y-5 p-6">
          <BeneficiarioCampos
            formulario={formulario}
            documentos={documentos}
            paises={paises}
            paisSeleccionado={paisSeleccionado}
            documentoSeleccionado={documentoSeleccionado}
            onActualizarCampo={actualizarCampo}
            onSeleccionarPais={seleccionarPais}
            onSeleccionarDocumento={seleccionarDocumento}
            fechaActual={obtenerFechaActual()}
            deshabilitado={procesando}
          />

          {/* Mensajes de error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Botones */}
          <BeneficiarioAcciones
            procesando={procesando}
            modoEdicion={modoEdicion}
            documentosDisponibles={documentos.length > 0}
            onClose={onClose}
          />
        </form>
      </section>
    </div>
  );
}
