namespace GestionBeneficiarios.Api.Models;

public class Beneficiario
{
    public int Id {get; set;}
    public string Nombres {get; set;} = string.Empty;
    public string Apellidos {get; set;} = string.Empty;
    public int DocumentoIdentidadId {get; set;}
    public string TipoDocumento {get; set;} = string.Empty;
    public string Abreviatura {get; set;} = string.Empty;
    public string Pais {get; set;} = string.Empty;
    public string NumeroDocumento {get; set;} = string.Empty;
    public DateTime FechaNacimiento {get; set;}
    public string Sexo {get; set;} = string.Empty;
}