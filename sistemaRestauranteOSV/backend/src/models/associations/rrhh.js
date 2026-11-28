'use strict';

module.exports = (models) => {
  const {
    Rol,
    Puesto,
    Empleado,
    Usuario,
    Sucursal,
    Planilla,
    PlanillaDetalle
  } = models;

  // Un rol puede tener muchos usuarios
  Rol.hasMany(Usuario, { foreignKey: 'rol_id' });
  Usuario.belongsTo(Rol, { foreignKey: 'rol_id' });

  // Un puesto puede tener muchos empleados
  Puesto.hasMany(Empleado, { foreignKey: 'puesto_id' });
  Empleado.belongsTo(Puesto, { foreignKey: 'puesto_id' });

  // Una sucursal puede tener muchos empleados
  Sucursal.hasMany(Empleado, { foreignKey: 'sucursal_id' });
  Empleado.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Un empleado puede tener un usuario
  Empleado.hasOne(Usuario, { foreignKey: 'empleado_id' });
  Usuario.belongsTo(Empleado, { foreignKey: 'empleado_id' });

  // Una sucursal puede tener muchas planillas
  Sucursal.hasMany(Planilla, { foreignKey: 'sucursal_id' });
  Planilla.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Una planilla puede tener muchos detalles
  Planilla.hasMany(PlanillaDetalle, { foreignKey: 'planilla_id' });
  PlanillaDetalle.belongsTo(Planilla, { foreignKey: 'planilla_id' });

  // Un empleado puede aparecer en muchos detalles de planilla
  Empleado.hasMany(PlanillaDetalle, { foreignKey: 'empleado_id' });
  PlanillaDetalle.belongsTo(Empleado, { foreignKey: 'empleado_id' });
};