
using GestionBeneficiarios.Api.DTOs;
using GestionBeneficiarios.Api.Models;

namespace GestionBeneficiarios.Api.Services.Interfaces;

public interface IBeneficiarioService
{
    Task<IEnumerable<DocumentoIdentidad>> ListarDocumentosActivosAsync();

    Task<IEnumerable<Beneficiario>> ListarAsync();

    Task<Beneficiario?> ObtenerPorIdAsync(int id);

    Task<int> RegistrarAsync(BeneficiarioCreateDto dto);

    Task<int> ActualizarAsync(int id, BeneficiarioUpdateDto dto);

    Task<int> EliminarAsync(int id);
}
