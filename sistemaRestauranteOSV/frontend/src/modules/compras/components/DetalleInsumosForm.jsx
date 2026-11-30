
import {
  Table,
  Input,
  Button,
} from 'reactstrap';

import {
  moneda,
  totales,
} from '../compras.utils';

export default function DetalleInsumosForm({
  items,
  catalogo,
  onChange,
  bloqueado = false,
}) {

  // Actualizar una propiedad de una fila
  const cambiar = (idx, k, v) =>
    onChange(
      items.map((i, j) =>
        j === idx
          ? { ...i, [k]: v }
          : i
      )
    );

  return (
    <>

      <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-2">

        <h2 className="h5 mb-0">
          Detalle de insumos
        </h2>

        <Button
          type="button"
          color="primary"
          onClick={() =>
            onChange([
              ...items,
              {
                item_id: '',
                cantidad: '1',
                costo_unitario: '',
              },
            ])
          }
        >
          + Agregar insumo
        </Button>

      </div>

      <Table responsive>

        <thead>
          <tr>
            <th>Insumo</th>
            <th>Cantidad</th>
            <th>Costo unitario</th>
            <th>Subtotal</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>

          {items.map((i, j) => (

            <tr key={j}>

              {/* Seleccion del insumo */}

              <td>

                <Input
                  aria-label={`Insumo ${j + 1}`}
                  type="select"
                  disabled={bloqueado}
                  required
                  value={i.item_id}
                  onChange={e => {

                    const id = e.target.value;

                    const item = catalogo.find(
                      x => String(x.id) === id
                    );

                    onChange(
                      items.map((r, k) =>
                        k === j
                          ? {
                            ...r,
                            item_id: id,
                            costo_unitario:
                              item?.costo_promedio ?? '',
                          }
                          : r
                      )
                    );

                  }}
                >

                  <option value="">
                    {bloqueado
                      ? 'Catálogo no disponible'
                      : 'Seleccione'}
                  </option>

                  {catalogo.map(x => (
                    <option
                      key={x.id}
                      value={x.id}
                    >
                      {x.nombre} ({x.abreviatura})
                    </option>
                  ))}

                </Input>

              </td>

              {/* Cantidad */}

              <td>

                <Input
                  aria-label={`Cantidad ${j + 1}`}
                  type="number"
                  required
                  min="0.001"
                  step="0.001"
                  value={i.cantidad}
                  onChange={e =>
                    cambiar(
                      j,
                      'cantidad',
                      e.target.value
                    )
                  }
                />

              </td>

              {/* Costo unitario */}

              <td>

                <Input
                  aria-label={`Costo ${j + 1}`}
                  type="number"
                  required
                  min="0"
                  step="0.0001"
                  value={i.costo_unitario}
                  onChange={e =>
                    cambiar(
                      j,
                      'costo_unitario',
                      e.target.value
                    )
                  }
                />

              </td>

              {/* Subtotal calculado */}

              <td>

                {i.costo_unitario === '' ||
                  i.cantidad === ''
                  ? '—'
                  : moneda(
                    totales([i], false).subtotal
                  )}

              </td>

              {/* Eliminar linea */}

              <td>

                <Button
                  type="button"
                  size="sm"
                  outline
                  color="danger"
                  onClick={() =>
                    onChange(
                      items.filter(
                        (_, k) => k !== j
                      )
                    )
                  }
                >
                  Quitar
                </Button>

              </td>

            </tr>

          ))}

          {/* Tabla sin insumos */}

          {!items.length && (

            <tr>

              <td
                className="compras-tabla-vacia"
                colSpan="5"
              >
                Agrega una línea para comenzar.
              </td>

            </tr>

          )}

        </tbody>

      </Table>

    </>
  );
}
