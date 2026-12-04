using GestionBeneficiarios.Api.DTOs;
using GestionBeneficiarios.Api.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GestionBeneficiarios.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BeneficiarioController : ControllerBase
{
    private readonly IBeneficiarioService _service;

    public BeneficiarioController(IBeneficiarioService service)
    {
        _service = service;
    }


    //GET: api/beneficiario
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var beneficiarios = await _service.ListarAsync();

        return Ok(beneficiarios);
    }

    //GET: api/beneficiario/5
    [HttpGet("{id:int}")]
    public async Task<IActionResult> ObtenerPorId(int id)
    {
        if(id <= 0)
            return BadRequest("El ID debe ser mayor que cero.");

        var beneficiario = await _service.ObtenerPorIdAsync(id);

        if(beneficiario == null)
            return NotFound("No se encontró el beneficiario.");

        return Ok(beneficiario);        
    }

    //POST: api/beneficiario
    [HttpPost]
    public async Task<IActionResult> Registrar(
        [FromBody] BeneficiarioCreateDto dto)
    {
        var id = await _service.RegistrarAsync(dto);

        if(id <= 0)
            return Conflict("No fue posible registrar el beneficiario.");

        return CreatedAtAction(
            nameof(ObtenerPorId),
            new { id },
            new { id, mensaje = "Beneficiario registrado correctamente."}
        );    
    }

    //PUT: api/beneficiario/5
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(
        int id,
        [FromBody] BeneficiarioUpdateDto dto
    )
    {
        if(id <= 0)
            return BadRequest("El ID debe ser mayor que cero.");

        var resultado = await _service.ActualizarAsync(id, dto);

        if (resultado == 0)
            return NotFound ("No se encontró el beneficiario para actualizar.");

        return Ok(new
        {
           mensaje = "Beneficiario actualizado correctamente." 
        });        
    } 

    //DELETE: api/beneficiario/5
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        if(id <= 0)
            return BadRequest("El ID debe ser mayor que cero.");

        var resultado = await _service.EliminarAsync(id);

        if(resultado == 0)
            return NotFound("No se encontró el beneficiario para eliminar.");

        return Ok(new
        {
            mensaje = "Beneficiario eliminado correctamente."
        });

    }  

    //GET: api/beneficiario/documentos
    [HttpGet("documentos")]
    public async Task<IActionResult> ListarDocumentosActivos()
    {
        var documentos = await _service.ListarDocumentosActivosAsync();

        return Ok(documentos);
    }
    
}
