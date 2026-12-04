using System.Data;
using Dapper;
using GestionBeneficiarios.Api.Data;
using GestionBeneficiarios.Api.DTOs;
using GestionBeneficiarios.Api.Models;
using GestionBeneficiarios.Api.Repositories.interfaces;

namespace GestionBeneficiarios.Api.Repositories;

public class BeneficiarioRepository : IBeneficiarioRepository
{
    private readonly SqlConnectionFactory _connectionFactory;

    public BeneficiarioRepository(SqlConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    //1.listar documentos activos
    public async Task<IEnumerable<DocumentoIdentidad>> ListarDocumentosActivosAsync()
    {
        using var connection = _connectionFactory.CreateConnection();

        return await connection.QueryAsync<DocumentoIdentidad>(
            "dbo.sp_Documento_ListarActivos",
            commandType: CommandType.StoredProcedure
        );
    }

    //2.Listar beneficiarios
    public async Task<IEnumerable<Beneficiario>> ListarAsync()
    {
        using var connection = _connectionFactory.CreateConnection();

        return await connection.QueryAsync<Beneficiario>(
            "dbo.sp_Beneficiario_Listar",
            commandType: CommandType.StoredProcedure
        ); 
    }

    //3.Obtener beneficiario por ID
    public async Task<Beneficiario?> ObtenerPorIdAsync(int id)
    {
        using var connection = _connectionFactory.CreateConnection();

        return await connection.QuerySingleOrDefaultAsync<Beneficiario>(
            "dbo.sp_Beneficiario_ObtenerPorId",
            new { Id = id},
            commandType: CommandType.StoredProcedure
        );
    }

    //4.Registrar beneficiario
    public async Task<int> RegistrarAsync(BeneficiarioCreateDto dto)
    {
        using var connection = _connectionFactory.CreateConnection();

        return await connection.QuerySingleAsync<int>(
            "dbo.sp_Beneficiario_Registrar",

            new
            {
                dto.Nombres,
                dto.Apellidos,
                dto.DocumentoIdentidadId,
                dto.NumeroDocumento,
                dto.FechaNacimiento,
                dto.Sexo
            },

            commandType: CommandType.StoredProcedure
        );
    }

    //5.Actualizar beneficiario
    public async Task<int> ActualizarAsync(int id, BeneficiarioUpdateDto dto)
    {
        using var connection = _connectionFactory.CreateConnection();

        return await connection.QuerySingleAsync<int>(
            "dbo.sp_Beneficiario_Actualizar",
            new
            {
                    Id = id,
                    dto.Nombres,
                    dto.Apellidos,
                    dto.DocumentoIdentidadId,
                    dto.NumeroDocumento,
                    dto.FechaNacimiento,
                    dto.Sexo
            },
            commandType: CommandType.StoredProcedure
        );
    }

    //6.Eliminar beneficiario
    public async Task<int> EliminarAsync(int id)
    {
        using var connection = _connectionFactory.CreateConnection();

        return await connection.QuerySingleAsync<int>(
            "dbo.sp_Beneficiario_Eliminar",
            new{ Id = id},
            commandType: CommandType.StoredProcedure
        );
    }
}