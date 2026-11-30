import { Table } from 'reactstrap';

// Mantiene los encabezados visibles incluso cuando no se puede consultar la API.
export default function TablaConsulta({ columnas, consulta, vacio, renderFila }) {
  const datos = consulta.data ?? [];
  const mensaje = consulta.cargando ? 'Cargando registros…' : consulta.error
    ? 'No se pudieron consultar los registros.' : vacio;
  return <Table responsive hover className="mb-0">
    <thead><tr>{columnas.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
    <tbody>{!consulta.cargando && !consulta.error && datos.length
      ? datos.map(renderFila)
      : <tr><td colSpan={columnas.length} className="compras-tabla-vacia">{mensaje}</td></tr>}
    </tbody>
  </Table>;
}
