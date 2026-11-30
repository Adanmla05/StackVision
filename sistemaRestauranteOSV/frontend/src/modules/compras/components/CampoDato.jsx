export default function CampoDato({ titulo, valor }) {
  return <div className="col-sm-6 col-lg-4"><dt className="text-secondary small">{titulo}</dt><dd className="fw-semibold mb-0">{valor == null || valor === '' ? '—' : valor}</dd></div>;
}
