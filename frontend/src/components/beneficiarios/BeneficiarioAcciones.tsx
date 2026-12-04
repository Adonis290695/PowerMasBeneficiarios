
interface BeneficiarioAccionesProps {
  procesando: boolean;
  modoEdicion: boolean;
  documentosDisponibles: boolean;
  onClose: () => void;
}

export default function BeneficiarioAcciones({
  procesando,
  modoEdicion,
  documentosDisponibles,
  onClose,
}: BeneficiarioAccionesProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={onClose}
        disabled={procesando}
        className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Cancelar
      </button>

      <button
        type="submit"
        disabled={procesando || !documentosDisponibles}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {procesando
          ? 'Guardando...'
          : modoEdicion
            ? 'Guardar cambios'
            : 'Registrar beneficiario'}
      </button>
    </div>
  );
}
