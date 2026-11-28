'use strict';

/**
 * Seeder 05: Planillas mensuales por sucursal y detalle de nómina con ISSS, AFP y Renta
 * @type {import('sequelize-cli').Migration}
 */
async function insertInChunks(queryInterface, tableName, rows, chunkSize, transaction) {
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    await queryInterface.bulkInsert(tableName, chunk, { transaction });
  }
}

module.exports = {
  async up(queryInterface) {
    const planillas = [
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-01-01",
                "fecha_fin": "2026-01-31",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-01-01",
                "fecha_fin": "2026-01-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-01-01",
                "fecha_fin": "2026-01-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-01-01",
                "fecha_fin": "2026-01-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-01-01",
                "fecha_fin": "2026-01-31",
                "estado": "ANULADA",
                "total_neto": 0
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-02-01",
                "fecha_fin": "2026-02-28",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-02-01",
                "fecha_fin": "2026-02-28",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-02-01",
                "fecha_fin": "2026-02-28",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-02-01",
                "fecha_fin": "2026-02-28",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-02-01",
                "fecha_fin": "2026-02-28",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-03-01",
                "fecha_fin": "2026-03-31",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-03-01",
                "fecha_fin": "2026-03-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-03-01",
                "fecha_fin": "2026-03-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-03-01",
                "fecha_fin": "2026-03-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-03-01",
                "fecha_fin": "2026-03-31",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-04-01",
                "fecha_fin": "2026-04-30",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-04-01",
                "fecha_fin": "2026-04-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-04-01",
                "fecha_fin": "2026-04-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-04-01",
                "fecha_fin": "2026-04-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-04-01",
                "fecha_fin": "2026-04-30",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-05-01",
                "fecha_fin": "2026-05-31",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-05-01",
                "fecha_fin": "2026-05-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-05-01",
                "fecha_fin": "2026-05-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-05-01",
                "fecha_fin": "2026-05-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-05-01",
                "fecha_fin": "2026-05-31",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-06-01",
                "fecha_fin": "2026-06-30",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-06-01",
                "fecha_fin": "2026-06-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-06-01",
                "fecha_fin": "2026-06-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-06-01",
                "fecha_fin": "2026-06-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-06-01",
                "fecha_fin": "2026-06-30",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-07-01",
                "fecha_fin": "2026-07-31",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-07-01",
                "fecha_fin": "2026-07-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-07-01",
                "fecha_fin": "2026-07-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-07-01",
                "fecha_fin": "2026-07-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-07-01",
                "fecha_fin": "2026-07-31",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-08-01",
                "fecha_fin": "2026-08-31",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-08-01",
                "fecha_fin": "2026-08-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-08-01",
                "fecha_fin": "2026-08-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-08-01",
                "fecha_fin": "2026-08-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-08-01",
                "fecha_fin": "2026-08-31",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-09-01",
                "fecha_fin": "2026-09-30",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-09-01",
                "fecha_fin": "2026-09-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-09-01",
                "fecha_fin": "2026-09-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-09-01",
                "fecha_fin": "2026-09-30",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-09-01",
                "fecha_fin": "2026-09-30",
                "estado": "PAGADA",
                "total_neto": 4787.87
          },
          {
                "sucursal_id": 1,
                "fecha_inicio": "2026-10-01",
                "fecha_fin": "2026-10-31",
                "estado": "PAGADA",
                "total_neto": 5080.35
          },
          {
                "sucursal_id": 2,
                "fecha_inicio": "2026-10-01",
                "fecha_fin": "2026-10-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 3,
                "fecha_inicio": "2026-10-01",
                "fecha_fin": "2026-10-31",
                "estado": "PAGADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 4,
                "fecha_inicio": "2026-10-01",
                "fecha_fin": "2026-10-31",
                "estado": "GENERADA",
                "total_neto": 4706.29
          },
          {
                "sucursal_id": 5,
                "fecha_inicio": "2026-10-01",
                "fecha_fin": "2026-10-31",
                "estado": "BORRADOR",
                "total_neto": 4787.87
          }
    ];

    const planillaDetalle = [
          {
                "planilla_id": 1,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 1,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 1,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 1,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 1,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 1,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 1,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 1,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 1,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 1,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 2,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 2,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 2,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 2,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 2,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 2,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 2,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 2,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 2,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 2,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 3,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 3,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 3,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 3,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 3,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 3,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 3,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 3,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 3,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 3,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 4,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 4,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 4,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 4,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 4,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 4,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 4,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 4,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 4,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 4,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 6,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 6,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 6,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 6,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 6,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 6,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 6,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 6,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 6,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 6,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 7,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 7,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 7,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 7,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 7,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 7,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 7,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 7,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 7,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 7,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 8,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 8,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 8,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 8,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 8,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 8,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 8,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 8,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 8,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 8,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 9,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 9,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 9,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 9,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 9,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 9,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 9,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 9,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 9,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 9,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 10,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 10,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 10,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 10,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 10,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 10,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 10,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 10,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 10,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 10,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 11,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 11,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 11,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 11,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 11,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 11,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 11,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 11,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 11,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 11,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 12,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 12,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 12,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 12,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 12,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 12,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 12,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 12,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 12,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 12,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 13,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 13,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 13,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 13,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 13,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 13,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 13,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 13,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 13,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 13,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 14,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 14,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 14,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 14,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 14,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 14,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 14,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 14,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 14,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 14,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 15,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 15,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 15,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 15,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 15,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 15,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 15,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 15,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 15,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 15,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 16,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 16,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 16,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 16,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 16,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 16,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 16,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 16,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 16,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 16,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 17,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 17,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 17,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 17,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 17,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 17,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 17,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 17,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 17,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 17,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 18,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 18,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 18,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 18,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 18,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 18,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 18,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 18,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 18,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 18,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 19,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 19,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 19,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 19,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 19,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 19,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 19,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 19,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 19,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 19,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 20,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 20,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 20,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 20,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 20,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 20,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 20,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 20,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 20,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 20,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 21,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 21,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 21,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 21,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 21,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 21,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 21,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 21,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 21,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 21,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 22,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 22,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 22,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 22,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 22,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 22,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 22,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 22,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 22,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 22,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 23,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 23,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 23,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 23,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 23,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 23,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 23,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 23,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 23,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 23,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 24,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 24,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 24,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 24,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 24,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 24,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 24,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 24,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 24,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 24,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 25,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 25,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 25,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 25,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 25,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 25,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 25,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 25,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 25,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 25,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 26,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 26,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 26,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 26,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 26,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 26,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 26,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 26,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 26,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 26,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 27,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 27,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 27,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 27,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 27,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 27,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 27,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 27,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 27,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 27,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 28,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 28,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 28,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 28,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 28,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 28,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 28,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 28,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 28,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 28,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 29,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 29,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 29,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 29,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 29,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 29,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 29,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 29,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 29,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 29,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 30,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 30,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 30,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 30,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 30,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 30,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 30,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 30,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 30,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 30,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 31,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 31,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 31,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 31,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 31,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 31,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 31,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 31,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 31,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 31,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 32,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 32,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 32,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 32,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 32,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 32,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 32,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 32,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 32,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 32,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 33,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 33,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 33,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 33,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 33,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 33,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 33,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 33,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 33,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 33,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 34,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 34,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 34,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 34,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 34,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 34,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 34,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 34,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 34,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 34,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 35,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 35,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 35,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 35,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 35,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 35,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 35,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 35,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 35,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 35,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 36,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 36,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 36,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 36,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 36,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 36,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 36,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 36,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 36,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 36,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 37,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 37,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 37,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 37,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 37,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 37,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 37,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 37,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 37,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 37,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 38,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 38,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 38,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 38,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 38,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 38,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 38,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 38,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 38,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 38,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 39,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 39,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 39,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 39,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 39,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 39,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 39,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 39,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 39,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 39,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 40,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 40,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 40,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 40,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 40,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 40,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 40,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 40,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 40,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 40,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 41,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 41,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 41,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 41,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 41,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 41,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 41,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 41,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 41,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 41,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 42,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 42,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 42,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 42,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 42,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 42,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 42,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 42,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 42,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 42,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 43,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 43,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 43,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 43,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 43,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 43,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 43,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 43,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 43,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 43,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 44,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 44,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 44,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 44,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 44,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 44,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 44,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 44,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 44,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 44,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 45,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 45,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 45,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 45,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 45,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 45,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 45,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 45,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 45,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 45,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          },
          {
                "planilla_id": 46,
                "empleado_id": 1,
                "salario_devengado": 1450,
                "isss": 30,
                "afp": 105.12,
                "renta": 143.93,
                "otras_deducciones": 0,
                "neto_pagar": 1170.95
          },
          {
                "planilla_id": 46,
                "empleado_id": 2,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 46,
                "empleado_id": 3,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 46,
                "empleado_id": 4,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 46,
                "empleado_id": 5,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 46,
                "empleado_id": 6,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 46,
                "empleado_id": 7,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 46,
                "empleado_id": 8,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 46,
                "empleado_id": 9,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 46,
                "empleado_id": 10,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 47,
                "empleado_id": 11,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 47,
                "empleado_id": 12,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 47,
                "empleado_id": 13,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 47,
                "empleado_id": 14,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 47,
                "empleado_id": 15,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 47,
                "empleado_id": 16,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 47,
                "empleado_id": 17,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 47,
                "empleado_id": 18,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 47,
                "empleado_id": 19,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 47,
                "empleado_id": 20,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 48,
                "empleado_id": 21,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 48,
                "empleado_id": 22,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 48,
                "empleado_id": 23,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 48,
                "empleado_id": 24,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 48,
                "empleado_id": 25,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 48,
                "empleado_id": 26,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 48,
                "empleado_id": 27,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 48,
                "empleado_id": 28,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 48,
                "empleado_id": 29,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 48,
                "empleado_id": 30,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 49,
                "empleado_id": 31,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 49,
                "empleado_id": 32,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 49,
                "empleado_id": 33,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 49,
                "empleado_id": 34,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 49,
                "empleado_id": 35,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 49,
                "empleado_id": 36,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 49,
                "empleado_id": 37,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 49,
                "empleado_id": 38,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 49,
                "empleado_id": 39,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 49,
                "empleado_id": 40,
                "salario_devengado": 500,
                "isss": 15,
                "afp": 36.25,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 433.75
          },
          {
                "planilla_id": 50,
                "empleado_id": 41,
                "salario_devengado": 950,
                "isss": 28.5,
                "afp": 68.88,
                "renta": 55.73,
                "otras_deducciones": 0,
                "neto_pagar": 796.89
          },
          {
                "planilla_id": 50,
                "empleado_id": 42,
                "salario_devengado": 865,
                "isss": 25.95,
                "afp": 62.71,
                "renta": 48.1,
                "otras_deducciones": 0,
                "neto_pagar": 728.24
          },
          {
                "planilla_id": 50,
                "empleado_id": 43,
                "salario_devengado": 550,
                "isss": 16.5,
                "afp": 39.88,
                "renta": 19.83,
                "otras_deducciones": 0,
                "neto_pagar": 473.79
          },
          {
                "planilla_id": 50,
                "empleado_id": 44,
                "salario_devengado": 410,
                "isss": 12.3,
                "afp": 29.73,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 367.97
          },
          {
                "planilla_id": 50,
                "empleado_id": 45,
                "salario_devengado": 455,
                "isss": 13.65,
                "afp": 32.99,
                "renta": 0,
                "otras_deducciones": 15,
                "neto_pagar": 393.36
          },
          {
                "planilla_id": 50,
                "empleado_id": 46,
                "salario_devengado": 470,
                "isss": 14.1,
                "afp": 34.07,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 421.83
          },
          {
                "planilla_id": 50,
                "empleado_id": 47,
                "salario_devengado": 390,
                "isss": 11.7,
                "afp": 28.28,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 350.02
          },
          {
                "planilla_id": 50,
                "empleado_id": 48,
                "salario_devengado": 405,
                "isss": 12.15,
                "afp": 29.36,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 363.49
          },
          {
                "planilla_id": 50,
                "empleado_id": 49,
                "salario_devengado": 420,
                "isss": 12.6,
                "afp": 30.45,
                "renta": 0,
                "otras_deducciones": 0,
                "neto_pagar": 376.95
          },
          {
                "planilla_id": 50,
                "empleado_id": 50,
                "salario_devengado": 620,
                "isss": 18.6,
                "afp": 44.95,
                "renta": 26.12,
                "otras_deducciones": 15,
                "neto_pagar": 515.33
          }
    ];

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.bulkInsert('planillas', planillas, { transaction });
      await insertInChunks(queryInterface, 'planilla_detalle', planillaDetalle, 100, transaction);
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        DELETE FROM [planilla_detalle];
        DBCC CHECKIDENT ('[planilla_detalle]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [planillas];
        DBCC CHECKIDENT ('[planillas]', RESEED, 0);
      `, { transaction });
    });
  }
};
