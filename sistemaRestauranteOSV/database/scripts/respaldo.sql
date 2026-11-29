-- Ejecutar con usuario de mantenimiento en la base del proyecto.
-- La ruta pertenece al SERVIDOR SQL, no al equipo que abre SSMS.
-- Cambiar @directorio solo si se necesita otra carpeta con permisos para SQL Server.
SET NOCOUNT ON;
IF OBJECT_ID(N'dbo.compras', N'U') IS NULL
    THROW 50001, 'Seleccione primero la base del proyecto.', 1;
DECLARE @base SYSNAME = DB_NAME();
DECLARE @directorio NVARCHAR(4000) = CAST(SERVERPROPERTY('InstanceDefaultBackupPath') AS NVARCHAR(4000));
IF NULLIF(@directorio, N'') IS NULL
    THROW 50002, 'Indique una carpeta de respaldo accesible para SQL Server.', 1;
DECLARE @separador NCHAR(1) = CASE WHEN CHARINDEX(N'/', @directorio) > 0 THEN N'/' ELSE NCHAR(92) END;
DECLARE @archivo NVARCHAR(4000) = @directorio +
    CASE WHEN RIGHT(@directorio, 1) IN (N'/', NCHAR(92)) THEN N'' ELSE @separador END +
    @base + N'_' + CONVERT(CHAR(8), GETUTCDATE(), 112) + N'_' +
    REPLACE(CONVERT(CHAR(12), GETUTCDATE(), 114), N':', N'') + N'_' +
    REPLACE(CONVERT(NVARCHAR(36), NEWID()), N'-', N'') + N'.bak';
DECLARE @sql NVARCHAR(MAX) = N'BACKUP DATABASE ' + QUOTENAME(@base) +
    N' TO DISK = @archivo WITH COPY_ONLY, CHECKSUM;';
EXEC sys.sp_executesql @sql, N'@archivo NVARCHAR(4000)', @archivo;
RESTORE VERIFYONLY FROM DISK = @archivo WITH CHECKSUM;
SELECT @base AS [database], @archivo AS archivo, CAST(1 AS BIT) AS copiaIndependiente,
       CAST(1 AS BIT) AS checksumVerificado;
