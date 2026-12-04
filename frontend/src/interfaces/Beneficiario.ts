export interface Beneficiario {
  id: number;
  nombres: string;
  apellidos: string;
  documentoIdentidadId: number;
  tipoDocumento: string;
  abreviatura: string;
  pais: string;
  numeroDocumento: string;
  fechaNacimiento: string;
  sexo: string;
}

export interface BeneficiarioRequest {
  nombres: string;
  apellidos: string;
  documentoIdentidadId: number;
  numeroDocumento: string;
  fechaNacimiento: string;
  sexo: string;
}