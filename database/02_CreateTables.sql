USE PowerMasBeneficiarios;
GO

IF OBJECT_ID('dbo.DocumentoIdentidad', 'U') IS NULL
BEGIN
CREATE TABLE dbo.DocumentoIdentidad(
Id INT IDENTITY(1,1) NOT NULL,
Nombre VARCHAR(50) NOT NULL,
Abreviatura VARCHAR(10) NOT NULL,
Pais VARCHAR (50) NOT NULL,
Longitud INT NOT NULL,
SoloNumeros BIT NOT NULL,
Activo BIT NOT NULL,

CONSTRAINT PK_DocumentoIdentidad
PRIMARY KEY (Id),

CONSTRAINT CK_DocumentoIdentidad_Longitud
CHECK (Longitud > 0)			

);
PRINT 'Tabla DocumentoIdentidad creada correctamente.';
END
ELSE
BEGIN
    PRINT 'La tabla DocumentoIdentidad ya existe.';
END
GO

-- =============================================
-- TABLA: Beneficiario
-- =============================================

IF OBJECT_ID('dbo.Beneficiario', 'U') IS NULL
BEGIN
CREATE TABLE dbo.Beneficiario (
Id INT IDENTITY(1,1) NOT NULL,
Nombres VARCHAR (100) NOT NULL,
Apellidos VARCHAR (100) NOT NULL,
DocumentoIdentidadId INT NOT NULL,
NumeroDocumento VARCHAR(20) NOT NULL,
FechaNacimiento DATE NOT NULL,
Sexo CHAR(1) NOT NULL,

CONSTRAINT PK_Beneficiario
PRIMARY KEY (Id),

-- Relacion con DocumentoIdentidad
CONSTRAINT FK_Beneficiario_DocumentoIdentidad
 FOREIGN KEY (DocumentoIdentidadId)
 REFERENCES dbo.DocumentoIdentidad(Id),

 -- Evitar documentos duplicados
 CONSTRAINT UQ_Beneficiario_Documento
	UNIQUE (DocumentoIdentidadId, NumeroDocumento),
	
-- Solo permitir M o F
CONSTRAINT CK_Beneficiario_Sexo
	CHECK(Sexo IN ('M', 'F'))
);
PRINT 'Tabla Beneficiario creada correctamente.';
END
ELSE
BEGIN
    PRINT 'La tabla Beneficiario ya existe.';
END
GO