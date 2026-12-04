
import { useMemo, useState } from 'react';
import axios from 'axios';

import BeneficiarioForm from '../components/BeneficiarioForm';
import BeneficiarioDetalle from '../components/BeneficiarioDetalle';

import BeneficiarioResumen from '../components/beneficiarios/BeneficiarioResumen';
import BeneficiarioTabla from '../components/beneficiarios/BeneficiarioTabla';

import {
  useBeneficiarios,
  useEliminarBeneficiario,
} from '../hooks/useBeneficiarios';

import { useDocumentos } from '../hooks/useDocumentos';

import type { Beneficiario } from '../interfaces/Beneficiario';

import { obtenerPaisesUnicos } from '../utils/pais';

export default function BeneficiariosPage() {
  // Estados de formularios y consultas
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [beneficiarioEditar, setBeneficiarioEditar] =
    useState<Beneficiario | undefined>(undefined);

  const [beneficiarioConsultar, setBeneficiarioConsultar] =
    useState<number | null>(null);

  // Estado de eliminación
  const [errorEliminar, setErrorEliminar] = useState('');
  const [eliminandoId, setEliminandoId] = useState<number | null>(null);

  // Estados de filtros
  const [busqueda, setBusqueda] = useState('');
  const [paisSeleccionado, setPaisSeleccionado] = useState('');
  const [sexoSeleccionado, setSexoSeleccionado] = useState('');

  // Consulta de beneficiarios
  const {
    data: beneficiarios,
    isLoading: cargandoBeneficiarios,
    isFetching: actualizandoBeneficiarios,
    isError: errorBeneficiarios,
    error: detalleError,
    refetch: recargarBeneficiarios,
  } = useBeneficiarios();

  // Consulta de documentos de identidad
  const {
    data: documentos,
    isLoading: cargandoDocumentos,
    isError: errorDocumentos,
    refetch: recargarDocumentos,
  } = useDocumentos();

  // Mutación para eliminar
  const eliminar = useEliminarBeneficiario();

  const listaBeneficiarios = beneficiarios ?? [];

  // Estados generales
  const cargando = cargandoBeneficiarios || cargandoDocumentos;

  const errorConexion = errorBeneficiarios || errorDocumentos;

  // Estadísticas
  const paisesRegistrados = new Set(
    listaBeneficiarios
      .map((beneficiario) =>
        beneficiario.pais?.trim().toLocaleLowerCase('es'),
      )
      .filter(Boolean),
  ).size;

  const paisesHabilitados = obtenerPaisesUnicos(documentos ?? []).length;

  // Filtrado de beneficiarios
  const beneficiariosFiltrados = useMemo(() => {
    const textoBusqueda = busqueda.trim().toLocaleLowerCase('es');

    return listaBeneficiarios.filter((beneficiario) => {
      const nombreCompleto =
        `${beneficiario.nombres} ${beneficiario.apellidos}`.toLocaleLowerCase('es');

      const numeroDocumento =
        beneficiario.numeroDocumento?.toLocaleLowerCase('es') ?? '';

      const coincideBusqueda =
        !textoBusqueda ||
        nombreCompleto.includes(textoBusqueda) ||
        numeroDocumento.includes(textoBusqueda);

      const coincidePais =
        !paisSeleccionado ||
        beneficiario.pais?.trim() === paisSeleccionado;

      const coincideSexo =
        !sexoSeleccionado ||
        beneficiario.sexo === sexoSeleccionado;

      return coincideBusqueda && coincidePais && coincideSexo;
    });
  }, [
    listaBeneficiarios,
    busqueda,
    paisSeleccionado,
    sexoSeleccionado,
  ]);

  // Abrir formulario de registro
  const abrirRegistro = () => {
    setBeneficiarioEditar(undefined);
    setMostrarFormulario(true);
  };

  // Abrir formulario de edición
  const abrirEdicion = (beneficiario: Beneficiario) => {
    setBeneficiarioEditar(beneficiario);
    setMostrarFormulario(true);
  };

  // Cerrar formulario
  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setBeneficiarioEditar(undefined);
  };

  // Limpiar filtros
  const limpiarFiltros = () => {
    setBusqueda('');
    setPaisSeleccionado('');
    setSexoSeleccionado('');
  };

  // Actualizar listado
  const actualizarListado = async () => {
    setErrorEliminar('');
    await recargarBeneficiarios();
  };

  // Eliminar beneficiario
  const manejarEliminar = async (beneficiario: Beneficiario) => {
    const confirmar = window.confirm(
      `¿Estás seguro de eliminar a ${beneficiario.nombres} ${beneficiario.apellidos}? Esta acción no se puede deshacer.`,
    );

    if (!confirmar) return;

    setErrorEliminar('');
    setEliminandoId(beneficiario.id);

    try {
      await eliminar.mutateAsync(beneficiario.id);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorEliminar(
          error.response?.data?.detail ||
            'No se pudo eliminar el beneficiario.',
        );
      } else {
        setErrorEliminar(
          'Ocurrió un error inesperado al eliminar.',
        );
      }
    } finally {
      setEliminandoId(null);
    }
  };

  // Pantalla de carga
  if (cargando) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

          <p className="font-medium text-slate-600">
            Cargando información...
          </p>
        </div>
      </main>
    );
  }

  // Pantalla de error de conexión
  if (errorConexion) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-red-700">
            No se pudo conectar con el servidor
          </h2>

          <p className="mt-3 text-sm text-slate-600">
            Verifica que el backend esté ejecutándose y que la configuración
            de CORS sea correcta.
          </p>

          {errorBeneficiarios && (
            <p className="mt-2 text-xs text-red-500">
              {detalleError instanceof Error
                ? detalleError.message
                : 'Error al consultar beneficiarios'}
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              recargarBeneficiarios();
              recargarDocumentos();
            }}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ENCABEZADO */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Gestión de Beneficiarios
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Sistema de monitoreo y seguimiento de programas sociales
            </p>
          </div>

          <span className="w-fit rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Panel de gestión
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        {/* ESTADÍSTICAS */}
        <BeneficiarioResumen
          totalBeneficiarios={listaBeneficiarios.length}
          paisesRegistrados={paisesRegistrados}
          paisesHabilitados={paisesHabilitados}
        />

        {/* SECCIÓN DE BENEFICIARIOS */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* ENCABEZADO DE LA TABLA */}
          <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Beneficiarios registrados
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Administración de beneficiarios del programa social.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={abrirRegistro}
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                + Nuevo beneficiario
              </button>

              <button
                type="button"
                onClick={actualizarListado}
                disabled={actualizandoBeneficiarios}
                className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={actualizandoBeneficiarios ? 'animate-spin' : ''}
                >
                  <path d="M20 7v5h-5" />
                  <path d="M4 17v-5h5" />
                  <path d="M5.64 9A8 8 0 0 1 19 7l1 5" />
                  <path d="M4 12l1 5a8 8 0 0 0 13.36-2" />
                </svg>

                {actualizandoBeneficiarios
                  ? 'Actualizando...'
                  : 'Actualizar listado'}
              </button>
            </div>
          </div>

          {/* MENSAJE DE ERROR AL ELIMINAR */}
          {errorEliminar && (
            <div className="mx-5 mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorEliminar}
            </div>
          )}

          {/* TABLA Y FILTROS */}
          <div className="p-5">
            <BeneficiarioTabla
              beneficiarios={listaBeneficiarios}
              beneficiariosFiltrados={beneficiariosFiltrados}
              busqueda={busqueda}
              paisSeleccionado={paisSeleccionado}
              sexoSeleccionado={sexoSeleccionado}
              eliminandoId={eliminandoId}
              onBusquedaChange={setBusqueda}
              onPaisChange={setPaisSeleccionado}
              onSexoChange={setSexoSeleccionado}
              onLimpiarFiltros={limpiarFiltros}
              onConsultar={(beneficiario) =>
                setBeneficiarioConsultar(beneficiario.id)
              }
              onEditar={abrirEdicion}
              onEliminar={manejarEliminar}
            />
          </div>
        </section>
      </main>

      {/* FORMULARIO DE REGISTRO Y EDICIÓN */}
      {mostrarFormulario && (
        <BeneficiarioForm
          key={beneficiarioEditar?.id ?? 'nuevo'}
          documentos={documentos ?? []}
          beneficiario={beneficiarioEditar}
          onClose={cerrarFormulario}
        />
      )}

      {/* CONSULTA INDIVIDUAL */}
      {beneficiarioConsultar !== null && (
        <BeneficiarioDetalle
          id={beneficiarioConsultar}
          onClose={() => setBeneficiarioConsultar(null)}
        />
      )}
    </div>
  );
}


