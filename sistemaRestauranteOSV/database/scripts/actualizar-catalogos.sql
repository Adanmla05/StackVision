-- Ejecutar despues de las migraciones, en la base existente y con usuario de mantenimiento.
-- No modifica facturas, salarios ni planillas historicas. Puede repetirse.
-- Fuentes de las versiones incorporadas:
-- https://transparencia.mh.gob.sv/downloads/pdf/700-DGII-DC-2025-01.pdf
-- https://www.mtps.gob.sv/2025/05/27/aprueban-incremento-del-12-al-salario-minimo-solicitado-por-el-gobierno-del-presidente-nayib-bukele/
SET NOCOUNT ON;
SET XACT_ABORT ON;
IF OBJECT_ID(N'dbo.parametros_legales', N'U') IS NULL OR COL_LENGTH(N'dbo.tramos_renta', N'periodicidad') IS NULL
    THROW 50001, 'Seleccione la base del proyecto y aplique primero sus migraciones.', 1;
DECLARE @nuevos INT = 0;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.parametros_legales SET vigente_hasta = '20250531'
    WHERE nombre = 'SALARIO_MINIMO_SERVICIOS' AND valor = 365
      AND vigente_hasta IS NULL AND vigente_desde < '20250601';
    IF NOT EXISTS (SELECT 1 FROM dbo.parametros_legales WITH (UPDLOCK, HOLDLOCK)
                   WHERE nombre = 'SALARIO_MINIMO_SERVICIOS' AND vigente_desde = '20250601')
    BEGIN
        INSERT dbo.parametros_legales (nombre, valor, tope, vigente_desde, vigente_hasta)
        VALUES ('SALARIO_MINIMO_SERVICIOS', 408.80, NULL, '20250601', NULL);
        SET @nuevos += 1;
    END;
    IF EXISTS (SELECT 1 FROM dbo.tramos_renta WHERE periodicidad = 'MENSUAL' AND desde = 472.01
               AND vigente_desde = '20240101' AND vigente_hasta IS NULL)
        UPDATE dbo.tramos_renta SET vigente_hasta = '20250507'
        WHERE periodicidad = 'MENSUAL' AND vigente_desde = '20240101' AND vigente_hasta IS NULL;
    INSERT dbo.tramos_renta (periodicidad, desde, hasta, porcentaje, cuota_fija, exceso_sobre, vigente_desde, vigente_hasta)
    SELECT v.periodicidad, v.desde, v.hasta, v.porcentaje, v.cuota_fija, v.exceso_sobre, v.vigente_desde, NULL
    FROM (VALUES
    (N'MENSUAL', N'0.00', N'550.00', N'0', N'0.00', N'0.00', N'2025-05-08'),
    (N'MENSUAL', N'550.01', N'895.24', N'0.1', N'17.67', N'550.00', N'2025-05-08'),
    (N'MENSUAL', N'895.25', N'2038.10', N'0.2', N'60.00', N'895.24', N'2025-05-08'),
    (N'MENSUAL', N'2038.11', NULL, N'0.3', N'288.57', N'2038.10', N'2025-05-08'),
    (N'QUINCENAL', N'0.00', N'275.00', N'0', N'0.00', N'0.00', N'2025-05-08'),
    (N'QUINCENAL', N'275.01', N'447.62', N'0.1', N'8.83', N'275.00', N'2025-05-08'),
    (N'QUINCENAL', N'447.63', N'1019.05', N'0.2', N'30.00', N'447.62', N'2025-05-08'),
    (N'QUINCENAL', N'1019.06', NULL, N'0.3', N'144.28', N'1019.05', N'2025-05-08'),
    (N'SEMANAL', N'0.00', N'137.50', N'0', N'0.00', N'0.00', N'2025-05-08'),
    (N'SEMANAL', N'137.51', N'223.81', N'0.1', N'4.42', N'137.50', N'2025-05-08'),
    (N'SEMANAL', N'223.82', N'509.52', N'0.2', N'15.00', N'223.81', N'2025-05-08'),
    (N'SEMANAL', N'509.53', NULL, N'0.3', N'72.14', N'509.52', N'2025-05-08')
    ) v (periodicidad, desde, hasta, porcentaje, cuota_fija, exceso_sobre, vigente_desde)
    WHERE NOT EXISTS (SELECT 1 FROM dbo.tramos_renta t WITH (UPDLOCK, HOLDLOCK)
                      WHERE t.periodicidad = v.periodicidad AND t.desde = CONVERT(DECIMAL(12,2), v.desde)
                        AND t.vigente_desde = CONVERT(DATE, v.vigente_desde));
    SET @nuevos += @@ROWCOUNT;
    COMMIT TRANSACTION;
    SELECT DB_NAME() AS [database], @nuevos AS versionesNuevas;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
