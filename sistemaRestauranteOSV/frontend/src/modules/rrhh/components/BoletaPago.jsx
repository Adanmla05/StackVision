import { Col, Row, Table } from 'reactstrap';
import { dinero } from '../../../utils/formato';
import { fechaCorta, nombrePeriodo } from '../rrhh.utils';

export default function BoletaPago({ linea, planilla }) {
  const deducciones = [
    { concepto: 'ISSS', monto: linea.isss },
    { concepto: 'AFP', monto: linea.afp },
    { concepto: 'Impuesto sobre la renta', monto: linea.renta },
    { concepto: 'Otras deducciones', monto: linea.otras_deducciones },
  ].filter((d) => d.concepto !== 'Otras deducciones' || Number(d.monto) > 0);

  return (
    <div className="boleta">
      <div className="d-flex justify-content-between border-bottom pb-2 mb-3">
        <div>
          <div className="fw-bold fs-5">Restaurante Orígenes SV</div>
          <div className="small">{planilla.sucursal?.nombre}</div>
        </div>
        <div className="text-end">
          <div className="fw-semibold">Boleta de pago</div>
          <div className="small">{nombrePeriodo(planilla)}</div>
          <div className="small">{fechaCorta(planilla.fecha_inicio)} al {fechaCorta(planilla.fecha_fin)}</div>
        </div>
      </div>
      <Row className="mb-3 small g-2">
        <Col xs={6}><strong>Empleado:</strong> {linea.empleado_nombre}</Col>
        <Col xs={3}><strong>DUI:</strong> {linea.empleado_dui}</Col>
        <Col xs={3}><strong>Puesto:</strong> {linea.puesto}</Col>
        <Col xs={6}><strong>NUP AFP:</strong> {linea.empleado_nup_afp ?? '—'}</Col>
        <Col xs={6}><strong>N.º ISSS:</strong> {linea.empleado_num_isss ?? '—'}</Col>
      </Row>
      <Table size="sm" bordered className="mb-2">
        <tbody>
          <tr><td>Salario devengado en la quincena</td><td className="text-end">{dinero(linea.salario_devengado)}</td></tr>
          {deducciones.map((d) => (
            <tr key={d.concepto}><td className="ps-4">− {d.concepto}</td><td className="text-end texto-deduccion">{dinero(d.monto)}</td></tr>
          ))}
          <tr><th>Total deducciones</th><th className="text-end texto-deduccion">{dinero(linea.total_deducciones)}</th></tr>
          <tr><th className="fs-5">Líquido a recibir</th><th className="text-end fs-5 texto-neto">{dinero(linea.neto_pagar)}</th></tr>
        </tbody>
      </Table>
      <div className="small text-muted mb-4">Base para renta: {dinero(linea.base_renta)} (devengado − ISSS − AFP)</div>
      <Row className="pt-4 small text-center">
        <Col xs={6}><div className="border-top mx-4 pt-1">Firma del empleado</div></Col>
        <Col xs={6}><div className="border-top mx-4 pt-1">Firma de gerencia</div></Col>
      </Row>
    </div>
  );
}
