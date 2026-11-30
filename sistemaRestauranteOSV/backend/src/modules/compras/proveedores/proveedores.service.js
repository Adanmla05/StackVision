'use strict';

const { QueryTypes } = require('sequelize');
const sequelize = require('../../../config/database');

const crearError = (mensaje, estado = 400) => {
  const error = new Error(mensaje);
  error.estado = estado;
  return error;
};

const listarProveedores = async (search) => {
  let query = `
    SELECT id, nombre, nit, nrc, telefono, correo, direccion, dias_credito, activo
    FROM [proveedores]
    WHERE activo = 1
  `;
  const replacements = {};

  if (search && search.trim() !== '') {
    query += `
      AND (
        nombre LIKE :search
        OR nit LIKE :search
        OR nrc LIKE :search
      )
    `;
    replacements.search = `%${search.trim()}%`;
  }

  query += ` ORDER BY nombre ASC;`;

  return sequelize.query(query, {
    replacements,
    type: QueryTypes.SELECT
  });
};

const obtenerProveedorPorId = async (id) => {
  const [proveedor] = await sequelize.query(
    `
    SELECT
      p.id,
      p.nombre,
      p.nit,
      p.nrc,
      p.telefono,
      p.correo,
      p.direccion,
      p.dias_credito,
      COUNT(DISTINCT c.id) AS total_compras,
      ISNULL(SUM(CASE WHEN cxp.estado <> 'PAGADA' THEN cxp.saldo ELSE 0 END), 0) AS saldo_pendiente
    FROM [proveedores] p
    LEFT JOIN [compras] c ON c.proveedor_id = p.id
    LEFT JOIN [cuentas_por_pagar] cxp ON cxp.compra_id = c.id
    WHERE p.id = :id
    GROUP BY p.id, p.nombre, p.nit, p.nrc, p.telefono, p.correo, p.direccion, p.dias_credito;
    `,
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  );

  if (!proveedor) {
    throw crearError('Proveedor no encontrado.', 404);
  }

  return proveedor;
};

const crearProveedor = async (datos) => {
  const { nombre, nit, nrc, telefono, correo, direccion, dias_credito } = datos;
  const nitLimpio = nit && String(nit).trim() !== '' ? String(nit).trim() : null;

  if (nitLimpio) {
    const [duplicado] = await sequelize.query(
      `SELECT id FROM [proveedores] WHERE nit = :nit;`,
      {
        replacements: { nit: nitLimpio },
        type: QueryTypes.SELECT
      }
    );
    if (duplicado) {
      throw crearError('Ya existe un proveedor registrado con ese NIT.', 409);
    }
  }

  const [nuevo] = await sequelize.query(
    `
    INSERT INTO [proveedores] (nombre, nit, nrc, telefono, correo, direccion, dias_credito)
    OUTPUT INSERTED.*
    VALUES (:nombre, :nit, :nrc, :telefono, :correo, :direccion, :dias_credito);
    `,
    {
      replacements: {
        nombre: nombre.trim(),
        nit: nitLimpio,
        nrc: nrc && String(nrc).trim() !== '' ? String(nrc).trim() : null,
        telefono: telefono && String(telefono).trim() !== '' ? String(telefono).trim() : null,
        correo: correo && String(correo).trim() !== '' ? String(correo).trim() : null,
        direccion: direccion && String(direccion).trim() !== '' ? String(direccion).trim() : null,
        dias_credito: dias_credito !== undefined && dias_credito !== null ? Number(dias_credito) : 0
      },
      type: QueryTypes.SELECT
    }
  );

  return nuevo;
};

const actualizarProveedor = async (id, datos) => {
  const { nombre, nit, nrc, telefono, correo, direccion, dias_credito } = datos;

  const [existente] = await sequelize.query(
    `SELECT id FROM [proveedores] WHERE id = :id;`,
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  );

  if (!existente) {
    throw crearError('Proveedor no encontrado.', 404);
  }

  const nitLimpio = nit && String(nit).trim() !== '' ? String(nit).trim() : null;

  if (nitLimpio) {
    const [duplicado] = await sequelize.query(
      `SELECT id FROM [proveedores] WHERE nit = :nit AND id <> :id;`,
      {
        replacements: { nit: nitLimpio, id },
        type: QueryTypes.SELECT
      }
    );
    if (duplicado) {
      throw crearError('Otro proveedor ya utiliza ese NIT.', 409);
    }
  }

  const [actualizado] = await sequelize.query(
    `
    UPDATE [proveedores]
    SET nombre = :nombre,
        nit = :nit,
        nrc = :nrc,
        telefono = :telefono,
        correo = :correo,
        direccion = :direccion,
        dias_credito = :dias_credito
    OUTPUT INSERTED.*
    WHERE id = :id;
    `,
    {
      replacements: {
        id,
        nombre: nombre.trim(),
        nit: nitLimpio,
        nrc: nrc && String(nrc).trim() !== '' ? String(nrc).trim() : null,
        telefono: telefono && String(telefono).trim() !== '' ? String(telefono).trim() : null,
        correo: correo && String(correo).trim() !== '' ? String(correo).trim() : null,
        direccion: direccion && String(direccion).trim() !== '' ? String(direccion).trim() : null,
        dias_credito: dias_credito !== undefined && dias_credito !== null ? Number(dias_credito) : 0
      },
      type: QueryTypes.SELECT
    }
  );

  return actualizado;
};

const eliminarProveedor = async (id) => {
  const idNumerico = Number(id);
  if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
    throw crearError('El identificador del proveedor es inválido.', 400);
  }

  const [existente] = await sequelize.query(
    `SELECT id, nombre, activo FROM [proveedores] WHERE id = :id;`,
    {
      replacements: { id: idNumerico },
      type: QueryTypes.SELECT
    }
  );

  if (!existente || !existente.activo) {
    throw crearError('Proveedor no encontrado.', 404);
  }

  const [compraAsociada] = await sequelize.query(
    `SELECT TOP 1 id FROM [compras] WHERE proveedor_id = :id;`,
    {
      replacements: { id: idNumerico },
      type: QueryTypes.SELECT
    }
  );

  if (compraAsociada) {
    await sequelize.query(
      `UPDATE [proveedores] SET activo = 0 WHERE id = :id;`,
      {
        replacements: { id: idNumerico },
        type: QueryTypes.UPDATE
      }
    );
    return {
      ok: true,
      id: existente.id,
      eliminado: 'logico',
      mensaje: `Proveedor "${existente.nombre}" eliminado del directorio (se conserva su historial de compras).`
    };
  }

  try {
    await sequelize.query(
      `DELETE FROM [proveedores] WHERE id = :id;`,
      {
        replacements: { id: idNumerico },
        type: QueryTypes.DELETE
      }
    );
  } catch (error) {
    if (
      error?.original?.number === 547 ||
      error?.parent?.number === 547 ||
      error?.name === 'SequelizeForeignKeyConstraintError'
    ) {
      await sequelize.query(
        `UPDATE [proveedores] SET activo = 0 WHERE id = :id;`,
        {
          replacements: { id: idNumerico },
          type: QueryTypes.UPDATE
        }
      );
      return {
        ok: true,
        id: existente.id,
        eliminado: 'logico',
        mensaje: `Proveedor "${existente.nombre}" eliminado del directorio (se conserva su historial de compras).`
      };
    }
    throw error;
  }

  return {
    ok: true,
    id: existente.id,
    eliminado: 'fisico',
    mensaje: `Proveedor "${existente.nombre}" eliminado correctamente.`
  };
};

module.exports = {
  listarProveedores,
  obtenerProveedorPorId,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor
};