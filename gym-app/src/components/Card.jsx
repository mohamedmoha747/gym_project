export default function Card({ title, value }) {
  return (
    <div className="card p-3 shadow-sm">
      <h6>{title}</h6>
      <h4>{value}</h4>
    </div>
  );
}