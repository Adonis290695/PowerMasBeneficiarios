
import type { Beneficiario } from '../../interfaces/Beneficiario';
import BeneficiarioFiltros from './BeneficiarioFiltros';
import BeneficiarioAccionesFila from './BeneficiarioAccionesFila';

interface BeneficiarioTablaProps {
  beneficiarios: Beneficiario[];
  beneficiariosFiltrados: Beneficiario[];
  busqueda: string;
  paisSeleccionado: string;
  sexoSeleccionado: string;
  eliminandoId: number | null;
  onBusquedaChange: (valor: string) => void;
  onPaisChange: (valor: string) => void;
  onSexoChange: (valor: string) => void;
  onLimpiarFiltros: () => void;
  onConsultar: (beneficiario: Beneficiario) => void;
  onEditar: (beneficiario: Beneficiario) => void;
  onEliminar: (beneficiario: Beneficiario) => void;
}

export default function BeneficiarioTabla({
  beneficiarios,
  beneficiariosFiltrados,
  busqueda,
  paisSeleccionado,
  sexoSeleccionado,
  eliminandoId,
  onBusquedaChange,
  onPaisChange,
  onSexoChange,
  onLimpiarFiltros,
  onConsultar,
  onEditar,
  onEliminar,
}: BeneficiarioTablaProps) {
  const formatearFecha = (fecha: string) => {
    if (!fecha) return '-';

    const fechaNormalizada = fecha.includes('T')
      ? fecha.split('T')[0]
      : fecha;

    const partes = fechaNormalizada.split('-');

    if (partes.length !== 3) return fecha;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  };

  return (
    <section className="space-y-4">
      <BeneficiarioFiltros
        beneficiarios={beneficiarios}
        busqueda={busqueda}
        paisSeleccionado={paisSeleccionado}
        sexoSeleccionado={sexoSeleccionado}
        onBusquedaChange={onBusquedaChange}
        onPaisChange={onPaisChange}
        onSexoChange={onSexoChange}
        onLimpiar={onLimpiarFiltros}
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">
              Listado de beneficiarios
            </h3>
            <p className="text-xs text-slate-500">
              Registros encontrados: {beneficiariosFiltrados.length}
            </p>
          </div>
        </div>

        {beneficiariosFiltrados.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <div className="mb-3 text-4xl">🔎</div>
            <p className="font-medium text-slate-700">
              No se encontraron beneficiarios
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Verifica los criterios de búsqueda o intenta con otros filtros.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Beneficiario</th>
                  <th className="px-5 py-3 font-semibold">País</th>
                  <th className="px-5 py-3 font-semibold">Tipo documento</th>
                  <th className="px-5 py-3 font-semibold">N.º documento</th>
                  <th className="px-5 py-3 font-semibold">Nacimiento</th>
                  <th className="px-5 py-3 font-semibold">Sexo</th>
                  <th className="px-5 py-3 text-center font-semibold">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {beneficiariosFiltrados.map((beneficiario) => (
                  <tr
                    key={beneficiario.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="font-medium text-slate-800">
                        {beneficiario.nombres} {beneficiario.apellidos}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {beneficiario.pais || '-'}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {beneficiario.abreviatura || beneficiario.tipoDocumento || '-'}
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {beneficiario.numeroDocumento || '-'}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatearFecha(beneficiario.fechaNacimiento)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {beneficiario.sexo === 'M'
                        ? 'Masculino'
                        : beneficiario.sexo === 'F'
                          ? 'Femenino'
                          : beneficiario.sexo || '-'}
                    </td>

                    <td className="px-5 py-4">
                      <BeneficiarioAccionesFila
                        onConsultar={() => onConsultar(beneficiario)}
                        onEditar={() => onEditar(beneficiario)}
                        onEliminar={() => onEliminar(beneficiario)}
                        eliminando={eliminandoId === beneficiario.id}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
