
--listar documentos activos
USE PowerMasBeneficiarios;
GO

CREATE OR ALTER PROCEDURE dbo.sp_Documento_ListarActivos
AS
BEGIN 
	SET NOCOUNT ON;
	SELECT
        Id,
        Nombre,
        Abreviatura,
        Pais,
        Longitud,
        SoloNumeros,
        Activo
	FROM dbo.DocumentoIdentidad
	WHERE Activo = 1
	ORDER BY Pais, Nombre;
END;
GO
EXEC dbo.sp_Documento_ListarActivos;

--listar beneficiarios

USE PowerMasBeneficiarios;
GO

CREATE OR ALTER PROCEDURE dbo.sp_Beneficiario_Listar
AS
BEGIN
SET NOCOUNT ON;

    SELECT
        B.Id,
        B.Nombres,
        B.Apellidos,
        B.DocumentoIdentidadId,
        D.Nombre AS TipoDocumento,
        D.Abreviatura AS Abreviatura,
        D.Pais,
        B.NumeroDocumento,
        B.FechaNacimiento,
        B.Sexo
	FROM dbo.Beneficiario AS B
	INNER JOIN dbo.DocumentoIdentidad AS D
		ON B.DocumentoIdentidadId = D.Id
	ORDER BY B.Id DESC;
END
GO

--obtener beneficiario por ID

USE PowerMasBeneficiarios;
GO

CREATE OR ALTER PROCEDURE dbo.sp_Beneficiario_ObtenerPorId
	@Id INT
AS
BEGIN 
	SET NOCOUNT ON;

	SELECT
		B.Id,
		B.Nombres,
		B.Apellidos,
		B.DocumentoIdentidadId,
		D.Nombre AS TipoDocumento,
		D.Abreviatura,
		D.Pais,
		B.NumeroDocumento,
		B.FechaNacimiento,
		B.Sexo
	FROM dbo.Beneficiario AS B
	INNER JOIN dbo.DocumentoIdentidad AS D
		ON B.DocumentoIdentidadId = D.Id
	WHERE B.Id = @Id;
END;
GO

--registrar beneficiario

USE PowerMasBeneficiarios;
GO

CREATE OR ALTER PROCEDURE dbo.sp_Beneficiario_Registrar
	@Nombres VARCHAR(100),
	@Apellidos VARCHAR(100),
	@DocumentoIdentidadId INT,
	@NumeroDocumento VARCHAR(20),
	@FechaNacimiento DATE,
	@Sexo CHAR(1)
AS
BEGIN
	SET NOCOUNT ON;

	--1. Limpiar espacios
	SET @Nombres = LTRIM(RTRIM(@Nombres));
	SET @Apellidos = LTRIM(RTRIM(@Apellidos));
	SET @NumeroDocumento = LTRIM(RTRIM(@NumeroDocumento));

	--2. validar campos obligatorios
	IF @Nombres IS NULL OR @Nombres = ''
		THROW 500001, 'Los nombres son olbigatorios.', 1;
	
	IF @Apellidos IS NULL OR @Apellidos = ''
		THROW 50002, 'Los apellidos son obligatorios.', 1;

	IF @NumeroDocumento IS NULL OR @NumeroDocumento = ''
		THROW 50003, 'El numero de documento es obligatorio.', 1;

	IF @Sexo IS NULL OR @Sexo NOT IN ('M', 'F')
		THROW 50004, 'El sexo debe ser M o F.', 1;

	--3. Validar fecha de nacimiento
	IF @FechaNacimiento IS NULL
		OR @FechaNacimiento > CAST(GETDATE() AS DATE)
		 THROW 50005, 'La fecha de nacimiento no puede ser futura.', 1;

	--4. Obtener las reglas del documento
	DECLARE @Longitud INT;
	DECLARE @SoloNumeros BIT;

	SELECT
		@Longitud = Longitud,
		@SoloNumeros = SoloNumeros
	FROM dbo.DocumentoIdentidad
	WHERE Id = @DocumentoIdentidadId
		AND Activo = 1;

	IF @Longitud IS NULL
	THROW 50006, 'El tipo de documento no existe o esta inactivo.', 1;

	--5.Validar longitud
	IF LEN(@NumeroDocumento) <> @Longitud
		THROW 50007, 'La longitud del documento no es correcta.', 1;

	--6.Validar formato numerico
	IF @SoloNumeros = 1
		AND @NumeroDocumento LIKE '%[^0-9]%'
			THROW 50008, 'El documento solo debe contener numeros.', 1;

	--7.Validar duplicados
	IF EXISTS (
		SELECT 1
		FROM dbo.Beneficiario
		WHERE DocumentoIdentidadId = @DocumentoIdentidadId
			AND NumeroDocumento = @NumeroDocumento
	)
		THROW 50009, 'El documento ya se encuentra registrado.', 1;

	--8. Insertar beneficiario
	INSERT INTO dbo.Beneficiario
	(
		Nombres,
        Apellidos,
        DocumentoIdentidadId,
        NumeroDocumento,
        FechaNacimiento,
        Sexo
	
	)
	VALUES
	(
		@Nombres,
        @Apellidos,
        @DocumentoIdentidadId,
        @NumeroDocumento,
        @FechaNacimiento,
        @Sexo
	);

	--9.Devolver el Id generado
	SELECT CAST(SCOPE_IDENTITY() AS INT) AS Id;
END;
GO

--actualizar beneficiario

USE PowerMasBeneficiarios;
GO

CREATE OR ALTER PROCEDURE dbo.sp_Beneficiario_Actualizar
	@Id INT,
	@Nombres VARCHAR(100),
	@Apellidos VARCHAR(100),
	@DocumentoIdentidadId INT,
	@NumeroDocumento VARCHAR(20),
	@FechaNacimiento DATE,
	@Sexo CHAR(1)
AS
BEGIN
	SET NOCOUNT ON;

	--1.Comprobar que existe el beneficiario
	IF NOT EXISTS (
		SELECT 1
		FROM dbo.Beneficiario
		WHERE Id = @Id
	)
		THROW 50010, 'El beneficiario no existe.', 1;

	--2.Limpiar espacios
	SET @Nombres = LTRIM(RTRIM(@Nombres));
	SET @Apellidos = LTRIM(RTRIM(@Apellidos));
	SET @NumeroDocumento = LTRIM(RTRIM(@NumeroDocumento));

	--3.Validar campos obligatorios
	IF @Nombres IS NULL OR @Nombres = ''
		THROW 50011, 'Los nombres son obligatorios.', 1;

    IF @Apellidos IS NULL OR @Apellidos = ''
        THROW 50012, 'Los apellidos son obligatorios.', 1;

    IF @NumeroDocumento IS NULL OR @NumeroDocumento = ''
        THROW 50013, 'El documento es obligatorio.', 1;

    IF @Sexo IS NULL OR @Sexo NOT IN ('M', 'F')
        THROW 50014, 'El sexo debe ser M o F.', 1;

	--4.Validar fecha
	IF @FechaNacimiento IS NULL
	   OR @FechaNacimiento > CAST(GETDATE() AS DATE)
		THROW 50015, 'La fecha nacimiento no puede ser futura.', 1;
	
	--5. obtener reglas del documento
	DECLARE @Longitud INT;
	DECLARE @SoloNumeros BIT;

	SELECT
		@Longitud = Longitud,
		@SoloNumeros = SoloNumeros
	FROM dbo.DocumentoIdentidad
	WHERE Id = @DocumentoIdentidadId
		AND Activo = 1;

	IF @Longitud IS NULL
	THROW 50016, 'El tipo de documento no existe o esta inactivo.', 1;

	--6.Validar longitud
	IF LEN(@NumeroDocumento) <> @Longitud
		THROW 50017, 'La longitud del documento no es correcta.', 1;
	
	--7.Valida formato
	IF @SoloNumeros = 1
		AND @NumeroDocumento LIKE '%[^0-9]%'
			THROW 50018, 'El documento solo debe contener numeros.', 1;

	--8.Comprobar duplicados excluyendo al mismo beneficiario
	IF EXISTS (
		SELECT 1
		FROM dbo.Beneficiario
		WHERE DocumentoIdentidadId = @DocumentoIdentidadId
			AND NumeroDocumento = @NumeroDocumento
			AND Id <> @Id
	)
		THROW 50019, 'El documento ya pertenece a otro beneficiario.', 1;

	--9.Actualizar informacion
	UPDATE dbo.Beneficiario
	SET
		Nombres = @Nombres,
		Apellidos = @Apellidos,
		DocumentoIdentidadId = @DocumentoIdentidadId,
		NumeroDocumento = @NumeroDocumento,
		FechaNacimiento = @FechaNacimiento,
		Sexo = @Sexo
	WHERE Id = @Id;

	SELECT @Id AS Id;
END;
GO

--eliminar beneficiario
USE PowerMasBeneficiarios;
GO

CREATE OR ALTER PROCEDURE dbo.sp_Beneficiario_Eliminar
	@Id INT
AS
BEGIN
	SET NOCOUNT ON;

	--COMPROBAR QUE EXISTE
	IF NOT EXISTS (
		SELECT 1
		FROM dbo.Beneficiario
		WHERE Id = @Id
	)
		THROW 50020, 'El beneficiario no existe.', 1;

	--Eliminar beneficiario
	DELETE FROM dbo.Beneficiario
	WHERE Id = @Id;

	SELECT @Id AS Id
END;
GO
