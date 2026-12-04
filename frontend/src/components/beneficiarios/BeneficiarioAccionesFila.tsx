
interface BeneficiarioAccionesFilaProps {
  onConsultar: () => void;
  onEditar: () => void;
  onEliminar: () => void;
  eliminando: boolean;
}

export default function BeneficiarioAccionesFila({
  onConsultar,
  onEditar,
  onEliminar,
  eliminando,
}: BeneficiarioAccionesFilaProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {/* Consultar */}
      <button
        type="button"
        onClick={onConsultar}
        title="Consultar beneficiario"
        aria-label="Consultar beneficiario"
        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>

      {/* Editar */}
      <button
        type="button"
        onClick={onEditar}
        title="Editar beneficiario"
        aria-label="Editar beneficiario"
        className="rounded-lg p-2 text-amber-600 transition hover:bg-amber-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
        </svg>
      </button>

      {/* Eliminar */}
      <button
        type="button"
        onClick={onEliminar}
        disabled={eliminando}
        title="Eliminar beneficiario"
        aria-label="Eliminar beneficiario"
        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {eliminando ? (
          <svg
            className="animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" opacity="0.25" />
            <path d="M12 2a10 10 0 0 1 10 10" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="m19 6-1 14H6L5 6" />
            <path d="M10 11v5" />
            <path d="M14 11v5" />
          </svg>
        )}
      </button>
    </div>
  );
}
