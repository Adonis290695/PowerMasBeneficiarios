
interface BeneficiarioResumenProps {
  totalBeneficiarios: number;
  paisesRegistrados: number;
  paisesHabilitados: number;
}

const tarjetas = [
  {
    titulo: 'Total de beneficiarios',
    descripcion: 'Personas registradas en el sistema',
    color: 'blue',
    icono: '👥',
    obtenerValor: (props: BeneficiarioResumenProps) =>
      props.totalBeneficiarios,
  },
  {
    titulo: 'Países registrados',
    descripcion: 'Países presentes en los registros',
    color: 'emerald',
    icono: '🌎',
    obtenerValor: (props: BeneficiarioResumenProps) =>
      props.paisesRegistrados,
  },
  {
    titulo: 'Países habilitados',
    descripcion: 'Países disponibles para registrar',
    color: 'violet',
    icono: '🗺️',
    obtenerValor: (props: BeneficiarioResumenProps) =>
      props.paisesHabilitados,
  },
];

export default function BeneficiarioResumen({
  totalBeneficiarios,
  paisesRegistrados,
  paisesHabilitados,
}: BeneficiarioResumenProps) {
  const datos: BeneficiarioResumenProps = {
    totalBeneficiarios,
    paisesRegistrados,
    paisesHabilitados,
  };

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {tarjetas.map((tarjeta) => (
        <article
          key={tarjeta.titulo}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                {tarjeta.titulo}
              </p>

              <p className="mt-2 text-3xl font-bold text-slate-800">
                {tarjeta.obtenerValor(datos)}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {tarjeta.descripcion}
              </p>
            </div>

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${
                tarjeta.color === 'blue'
                  ? 'bg-blue-50'
                  : tarjeta.color === 'emerald'
                    ? 'bg-emerald-50'
                    : 'bg-violet-50'
              }`}
            >
              {tarjeta.icono}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
