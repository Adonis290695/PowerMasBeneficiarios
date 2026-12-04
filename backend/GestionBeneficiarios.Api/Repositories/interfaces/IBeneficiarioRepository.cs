using GestionBeneficiarios.Api.Models;
using GestionBeneficiarios.Api.DTOs;

namespace GestionBeneficiarios.Api.Repositories.interfaces;

public interface IBeneficiarioRepository
{
    //Documento de identidad
    Task<IEnumerable<DocumentoIdentidad>> ListarDocumentosActivosAsync();

    //Beneficiarios
    Task<IEnumerable<Beneficiario>> ListarAsync();
    Task<Beneficiario?> ObtenerPorIdAsync(int id);
    Task <int> RegistrarAsync(BeneficiarioCreateDto dto);
    Task<int> ActualizarAsync(int id, BeneficiarioUpdateDto dto);
    Task<int> EliminarAsync(int id);

}