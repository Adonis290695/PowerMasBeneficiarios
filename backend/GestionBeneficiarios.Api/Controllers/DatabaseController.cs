using GestionBeneficiarios.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace GestionBeneficiarios.Api.Controllers;

[ApiController]
[Route("api/database")]
public class DatabaseController : ControllerBase
{
    private readonly SqlConnectionFactory _connectionFactory;

    public DatabaseController(
        SqlConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    [HttpGet("test-connection")]
    public async Task<IActionResult> TestConnection()
    {
        try
        {
            using var connection =
                _connectionFactory.CreateConnection();

            await connection.OpenAsync();

            return Ok(new
            {
                message = "Conexion exitosa con SQL Server.",
                database = connection.Database,
                server = connection.DataSource
            });
        }
        catch (SqlException ex)
        {
            return StatusCode(500, new
            {
                message = "Error al conectar con SQL Server.",
                detail = ex.Message
            });
        }
    }
}
