
-- =============================================
-- PROYECTO: POWERMAS
-- BASE DE DATOS: PowerMasBeneficiarios
-- =============================================

USE master;
GO

-- Verificar si la base de datos ya existe
IF NOT EXISTS (
    SELECT 1
    FROM sys.databases
    WHERE name = 'PowerMasBeneficiarios'
)
BEGIN
    CREATE DATABASE PowerMasBeneficiarios;
    PRINT 'Base de datos creada correctamente.';
END
ELSE
BEGIN
    PRINT 'La base de datos ya existe.';
END
GO

-- Seleccionar nuestra base de datos
USE PowerMasBeneficiarios;
GO

-- Verificar la base de datos actual
SELECT DB_NAME() AS BaseDatosActual;
GO
