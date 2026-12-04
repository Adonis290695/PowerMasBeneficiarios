USE PowerMasBeneficiarios
GO

-- =============================================
-- SCRIPT: 03_InsertDocuments.sql
-- DATOS INICIALES DE DOCUMENTOIDENTIDAD
-- =============================================

-- PERU: DNI

IF NOT EXISTS (
	SELECT 1
	FROM dbo.DocumentoIdentidad
	WHERE Abreviatura = 'DNI'
		AND Pais = 'PERU'
)
BEGIN
	INSERT INTO dbo.DocumentoIdentidad
	(	
		Nombre,
		Abreviatura,
		Pais,
		Longitud,
		SoloNumeros,
		Activo	
	)
	VALUES
	(
		'Documento Nacional de Identidad',
		'DNI',
		'PERU',
		8,
		1,
		1

	);
END
GO

-- PERU: CARNET DE EXTRANJERIA

IF NOT EXISTS (
	SELECT 1
	FROM dbo.DocumentoIdentidad
	WHERE Abreviatura = 'CE'
		AND Pais = 'PERU'
)
BEGIN
	INSERT INTO dbo.DocumentoIdentidad
	(
		Nombre,
		Abreviatura,
		Pais,
		Longitud,
		SoloNumeros,
		Activo
	)
	VALUES
	(
		'Carnet de Extranjeria',
        'CE',
        'Peru',
        9,
        1,
        1
	);
	END
	GO

-- COLOMBIA: CEDULA DE CIUDADANIA

IF NOT EXISTS (
    SELECT 1
    FROM dbo.DocumentoIdentidad
    WHERE Abreviatura = 'CC'
      AND Pais = 'Colombia'
)
BEGIN
    INSERT INTO dbo.DocumentoIdentidad
    (
        Nombre,
        Abreviatura,
        Pais,
        Longitud,
        SoloNumeros,
        Activo
    )
    VALUES
    (
        'Cedula de Ciudadania',
        'CC',
        'Colombia',
        10,
        1,
        1
    );
END
GO

-- COLOMBIA: TARJETA DE IDENTIDAD
IF NOT EXISTS (
    SELECT 1
    FROM dbo.DocumentoIdentidad
    WHERE Abreviatura = 'TI'
      AND Pais = 'Colombia'
)
BEGIN
    INSERT INTO dbo.DocumentoIdentidad
    (
        Nombre,
        Abreviatura,
        Pais,
        Longitud,
        SoloNumeros,
        Activo
    )
    VALUES
    (
        'Tarjeta de Identidad',
        'TI',
        'Colombia',
        10,
        1,
        1
    );
END
GO

PRINT 'Datos iniciales procesados correctamente.';
GO