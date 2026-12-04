
using GestionBeneficiarios.Api.DTOs;
using GestionBeneficiarios.Api.Models;
using GestionBeneficiarios.Api.Repositories.interfaces;
using GestionBeneficiarios.Api.Services.Interfaces;

namespace GestionBeneficiarios.Api.Services;

public class BeneficiarioService : IBeneficiarioService
{
    private readonly IBeneficiarioRepository _repository;

    public BeneficiarioService(IBeneficiarioRepository repository)
    {
        _repository = repository;
    }

    public Task<IEnumerable<DocumentoIdentidad>> ListarDocumentosActivosAsync()
    {
        return _repository.ListarDocumentosActivosAsync();
    }

    public Task<IEnumerable<Beneficiario>> ListarAsync()
    {
        return _repository.ListarAsync();
    }

    public Task<Beneficiario?> ObtenerPorIdAsync(int id)
    {
        return _repository.ObtenerPorIdAsync(id);
    }

    public Task<int> RegistrarAsync(BeneficiarioCreateDto dto)
    {
        return _repository.RegistrarAsync(dto);
    }

    public Task<int> ActualizarAsync(int id, BeneficiarioUpdateDto dto)
    {
        return _repository.ActualizarAsync(id, dto);
    }

    public Task<int> EliminarAsync(int id)
    {
        return _repository.EliminarAsync(id);
    }
}
