
import { useObtenerBeneficiarioPorId } from '../hooks/useBeneficiarios';
import { mostrarPais } from '../utils/pais';

interface BeneficiarioDetalleProps {
  id: number;
  onClose: () => void;
}

export default function BeneficiarioDetalle({
  id,
  onClose,
}: BeneficiarioDetalleProps) {

  const {
    data: beneficiario,
    isLoading,
    isError,
    error,
  } = useObtenerBeneficiarioPorId(id);

  const campoClass = 'text-sm text-slate-500';
  const valorClass = 'mt-1 font-semibold text-slate-900';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">

      <section
        role="dialog"
        aria-modal="true"
        className="my-6 w-full max-w-xl rounded-2xl bg-white shadow-2xl"
      >

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Información del beneficiario
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Detalle del registro seleccionado.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-xl text-slate-400 hover:bg-slate-100"
          >
            ×
          </button>
        </div>

        <div className="p-6">

          {isLoading && (
            <p className="py-8 text-center text-slate-500">
              Consultando información...
            </p>
          )}

          {isError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error instanceof Error
                ? error.message
                : 'No se pudo consultar el beneficiario.'}
            </div>
          )}

          {beneficiario && (
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <p className={campoClass}>Código</p>
                <p className={valorClass}>
                  #{beneficiario.id}
                </p>
              </div>

              <div>
                <p className={campoClass}>Nombres</p>
                <p className={valorClass}>
                  {beneficiario.nombres}
                </p>
              </div>

              <div>
                <p className={campoClass}>Apellidos</p>
                <p className={valorClass}>
                  {beneficiario.apellidos}
                </p>
              </div>

              <div>
                <p className={campoClass}>País</p>
                <p className={valorClass}>
                  {mostrarPais(beneficiario.pais)}
                </p>
              </div>

              <div>
                <p className={campoClass}>Tipo de documento</p>
                <p className={valorClass}>
                  {beneficiario.tipoDocumento}
                  {' '}
                  ({beneficiario.abreviatura})
                </p>
              </div>

              <div>
                <p className={campoClass}>Número de documento</p>
                <p className={valorClass}>
                  {beneficiario.numeroDocumento}
                </p>
              </div>

              <div>
                <p className={campoClass}>Fecha de nacimiento</p>
                <p className={valorClass}>
                  {beneficiario.fechaNacimiento?.substring(0, 10)}
                </p>
              </div>

              <div>
                <p className={campoClass}>Sexo</p>
                <p className={valorClass}>
                  {beneficiario.sexo === 'M'
                    ? 'Masculino'
                    : 'Femenino'}
                </p>
              </div>

            </div>
          )}

          <div className="mt-8 flex justify-end border-t border-slate-200 pt-5">
            <button
              onClick={onClose}
              className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900"
            >
              Cerrar
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}
