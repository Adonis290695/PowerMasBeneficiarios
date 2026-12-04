
import type { Beneficiario } from '../../interfaces/Beneficiario';

interface BeneficiarioFiltrosProps {
  beneficiarios: Beneficiario[];
  busqueda: string;
  paisSeleccionado: string;
  sexoSeleccionado: string;
  onBusquedaChange: (valor: string) => void;
  onPaisChange: (valor: string) => void;
  onSexoChange: (valor: string) => void;
  onLimpiar: () => void;
}

export default function BeneficiarioFiltros({
  beneficiarios,
  busqueda,
  paisSeleccionado,
  sexoSeleccionado,
  onBusquedaChange,
  onPaisChange,
  onSexoChange,
  onLimpiar,
}: BeneficiarioFiltrosProps) {
  const paises = Array.from(
    new Set(
      beneficiarios
        .map((beneficiario) => beneficiario.pais?.trim())
        .filter((pais): pais is string => Boolean(pais)),
    ),
  ).sort((a, b) => a.localeCompare(b, 'es'));

  const hayFiltrosActivos =
    busqueda.trim() !== '' ||
    paisSeleccionado !== '' ||
    sexoSeleccionado !== '';

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-slate-800">
          Buscar y filtrar beneficiarios
        </h3>

        <p className="text-xs text-slate-500">
          Utiliza los campos para encontrar registros específicos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="xl:col-span-2">
          <label
            htmlFor="buscar-beneficiario"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Buscar beneficiario
          </label>

          <input
            id="buscar-beneficiario"
            type="text"
            value={busqueda}
            onChange={(event) => onBusquedaChange(event.target.value)}
            placeholder="Nombre, apellido o documento..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="filtrar-pais"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            País
          </label>

          <select
            id="filtrar-pais"
            value={paisSeleccionado}
            onChange={(event) => onPaisChange(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Todos los países</option>

            {paises.map((pais) => (
              <option key={pais} value={pais}>
                {pais}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filtrar-sexo"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Sexo
          </label>

          <select
            id="filtrar-sexo"
            value={sexoSeleccionado}
            onChange={(event) => onSexoChange(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Todos</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onLimpiar}
          disabled={!hayFiltrosActivos}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  );
}
