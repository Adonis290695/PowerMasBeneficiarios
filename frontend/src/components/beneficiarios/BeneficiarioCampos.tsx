
import type {
  BeneficiarioRequest,
} from '../../interfaces/Beneficiario';

import type {
  DocumentoIdentidad,
} from '../../interfaces/DocumentoIdentidad';

import {
  normalizarPais,
} from '../../utils/pais';

interface BeneficiarioCamposProps {
  formulario: BeneficiarioRequest;
  documentos: DocumentoIdentidad[];
  paises: string[];
  paisSeleccionado: string;
  documentoSeleccionado?: DocumentoIdentidad;
  onActualizarCampo: (
    campo: keyof BeneficiarioRequest,
    valor: string | number,
  ) => void;
  onSeleccionarPais: (pais: string) => void;
  onSeleccionarDocumento: (id: number) => void;
  fechaActual: string;
  deshabilitado: boolean;
}

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100';

const labelClass = 'text-sm font-medium text-slate-700';

export default function BeneficiarioCampos({
  formulario,
  documentos,
  paises,
  paisSeleccionado,
  documentoSeleccionado,
  onActualizarCampo,
  onSeleccionarPais,
  onSeleccionarDocumento,
  fechaActual,
  deshabilitado,
}: BeneficiarioCamposProps) {
  const documentosDelPais = documentos.filter(
    (documento) =>
      documentoSeleccionado &&
      normalizarPais(documento.pais) ===
        normalizarPais(documentoSeleccionado.pais),
  );

  return (
    <div className="space-y-5">
      {/* Nombres y apellidos */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Nombres *
          <input
            className={inputClass}
            type="text"
            maxLength={100}
            value={formulario.nombres}
            disabled={deshabilitado}
            onChange={(event) =>
              onActualizarCampo('nombres', event.target.value)
            }
          />
        </label>

        <label className={labelClass}>
          Apellidos *
          <input
            className={inputClass}
            type="text"
            maxLength={100}
            value={formulario.apellidos}
            disabled={deshabilitado}
            onChange={(event) =>
              onActualizarCampo('apellidos', event.target.value)
            }
          />
        </label>
      </div>

      {/* País y tipo de documento */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          País *

          <select
            className={inputClass}
            value={paisSeleccionado}
            disabled={deshabilitado}
            onChange={(event) =>
              onSeleccionarPais(event.target.value)
            }
          >
            <option value="">Selecciona un país</option>

            {paises.map((pais) => (
              <option key={normalizarPais(pais)} value={pais}>
                {pais}
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Tipo de documento *

          <select
            className={inputClass}
            value={formulario.documentoIdentidadId || ''}
            disabled={!paisSeleccionado || deshabilitado}
            onChange={(event) =>
              onSeleccionarDocumento(Number(event.target.value))
            }
          >
            <option value="">Selecciona un documento</option>

            {documentosDelPais.map((documento) => (
              <option key={documento.id} value={documento.id}>
                {documento.abreviatura} - {documento.nombre}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Número de documento */}
      <label className={labelClass}>
        Número de documento *

        <input
          className={inputClass}
          type="text"
          value={formulario.numeroDocumento}
          maxLength={documentoSeleccionado?.longitud ?? 20}
          inputMode={
            documentoSeleccionado?.soloNumeros
              ? 'numeric'
              : 'text'
          }
          disabled={!documentoSeleccionado || deshabilitado}
          onChange={(event) =>
            onActualizarCampo(
              'numeroDocumento',
              event.target.value,
            )
          }
          placeholder={
            documentoSeleccionado
              ? `Ingresa ${documentoSeleccionado.longitud} caracteres`
              : 'Primero selecciona un documento'
          }
        />

        {documentoSeleccionado && (
          <span className="mt-1 block text-xs font-normal text-slate-500">
            {documentoSeleccionado.abreviatura}: exactamente{' '}
            {documentoSeleccionado.longitud} caracteres.
            {documentoSeleccionado.soloNumeros
              ? ' Solo se permiten números.'
              : ''}
          </span>
        )}
      </label>

      {/* Fecha y sexo */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Fecha de nacimiento *

          <input
            className={inputClass}
            type="date"
            max={fechaActual}
            value={formulario.fechaNacimiento}
            disabled={deshabilitado}
            onChange={(event) =>
              onActualizarCampo(
                'fechaNacimiento',
                event.target.value,
              )
            }
          />
        </label>

        <label className={labelClass}>
          Sexo *

          <select
            className={inputClass}
            value={formulario.sexo}
            disabled={deshabilitado}
            onChange={(event) =>
              onActualizarCampo('sexo', event.target.value)
            }
          >
            <option value="">Selecciona una opción</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </label>
      </div>
    </div>
  );
}
