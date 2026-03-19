export default function Table({ columns, data, className = "", emptyMessage = "No records found." }) {
  const renderCell = (row, col) => {
    if (typeof col === "string") {
      return row[col] ?? "";
    }
    if (typeof col.accessor === "function") {
      return col.accessor(row);
    }
    return row[col.accessor] ?? "";
  };

  return (
    <div className={`table-responsive ${className}`}>
      <table className="table table-bordered table-striped mb-0">
        <thead className="table-dark">
          <tr>
            {columns.map((col, i) => (
              <th key={i}>{typeof col === "string" ? col : col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-4">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={row.id ?? i}>
                {columns.map((col, j) => (
                  <td key={j}>{renderCell(row, col)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
