using System.ComponentModel.DataAnnotations;

namespace GestionBeneficiarios.Api.DTOs;

public class BeneficiarioCreateDto
{
    [Required(ErrorMessage = "Los nombres son obligatorios.")]
    [StringLength(100)]
    public string Nombres {get; set;} = string.Empty;

    [Required(ErrorMessage = "Los apellidos son obligatorios.")]
    [StringLength(100)]
    public string Apellidos {get; set;} = string.Empty;

    [Required]
    [Range(1, int.MaxValue)]
    public int DocumentoIdentidadId {get; set;}

    [Required(ErrorMessage = "El numero de documento es obligatorio.")]
    [StringLength(20)]
    public string NumeroDocumento {get; set; } = string.Empty;

    [Required]
    public DateTime? FechaNacimiento {get; set;}

    [Required(ErrorMessage = "El sexo es obligatorio.")]
    [RegularExpression("^[MF]$", ErrorMessage = "El sexo debe ser M o F.")]
    public string Sexo {get; set;} = string.Empty;
}
