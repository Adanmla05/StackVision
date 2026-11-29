-- Ejecutar con usuario de mantenimiento en la base existente.
-- El nombre predeterminado coincide con el usado por la instalacion local.
-- Para CREAR un login nuevo, asignar una clave propia a @clave en esta ejecucion.
-- No guardar una clave real en Git. Un login existente conserva su clave.
-- Despues configurar DB_APP_USER y DB_APP_PASSWORD en backend/.env.
SET NOCOUNT ON;
SET XACT_ABORT ON;
IF OBJECT_ID(N'dbo.compras', N'U') IS NULL
    THROW 50001, 'Seleccione primero la base del proyecto.', 1;
DECLARE @usuario SYSNAME = LEFT(N'stackvision_app_' + DB_NAME(), 100);
DECLARE @clave NVARCHAR(128) = NULL;
DECLARE @sql NVARCHAR(MAX);
IF SUSER_ID(@usuario) IS NULL
BEGIN
    IF NULLIF(@clave, N'') IS NULL
        THROW 50002, 'Asigne una clave propia a @clave para crear el login de la aplicacion.', 1;
    SET @sql = N'CREATE LOGIN ' + QUOTENAME(@usuario) + N' WITH PASSWORD = N' +
        QUOTENAME(@clave, N'''') + N', CHECK_POLICY = ON;';
    EXEC sys.sp_executesql @sql;
END;
IF IS_SRVROLEMEMBER(N'sysadmin', @usuario) = 1
    THROW 50003, 'El login de la aplicacion no debe pertenecer a sysadmin.', 1;
BEGIN TRY
    BEGIN TRANSACTION;
    IF DATABASE_PRINCIPAL_ID(N'stackvision_app_role') IS NULL
        CREATE ROLE [stackvision_app_role] AUTHORIZATION [dbo];
    SET @sql = CASE WHEN DATABASE_PRINCIPAL_ID(@usuario) IS NULL THEN N'CREATE USER ' ELSE N'ALTER USER ' END +
        QUOTENAME(@usuario) + CASE WHEN DATABASE_PRINCIPAL_ID(@usuario) IS NULL THEN N' FOR LOGIN ' ELSE N' WITH LOGIN = ' END +
        QUOTENAME(@usuario) + N';';
    EXEC sys.sp_executesql @sql;
    IF IS_ROLEMEMBER(N'db_owner', @usuario) = 1
        THROW 50004, 'El usuario de aplicacion no debe pertenecer a db_owner.', 1;
    IF IS_ROLEMEMBER(N'stackvision_app_role', @usuario) <> 1
    BEGIN
        SET @sql = N'ALTER ROLE [stackvision_app_role] ADD MEMBER ' + QUOTENAME(@usuario) + N';';
        EXEC sys.sp_executesql @sql;
    END;
    REVOKE SELECT, INSERT, UPDATE, DELETE ON SCHEMA::dbo FROM [stackvision_app_role];
    SELECT @sql = STRING_AGG(CONVERT(NVARCHAR(MAX), N'GRANT SELECT, INSERT, UPDATE, DELETE ON OBJECT::' +
        QUOTENAME(SCHEMA_NAME(schema_id)) + N'.' + QUOTENAME(name) + N' TO [stackvision_app_role];'), NCHAR(10))
    FROM sys.tables WHERE schema_id = SCHEMA_ID(N'dbo') AND name <> N'SequelizeMeta';
    EXEC sys.sp_executesql @sql;
    COMMIT TRANSACTION;
    SELECT DB_NAME() AS [database], @usuario AS usuario, N'CRUD en tablas de negocio; sin permisos DDL concedidos' AS permisos;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
