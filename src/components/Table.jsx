const Table = ({ columns, data }) => (
  <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
    <table className="min-w-full text-sm">
      <thead className="bg-gray-50 text-gray-700">
        <tr>
          {columns.map((c) => (
            <th key={c.key} className="px-3 py-2 text-left font-medium">
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={row.id || idx} className="border-t border-gray-100">
            {columns.map((c) => (
              <td key={c.key} className="px-3 py-2 text-gray-800">
                {typeof c.render === "function" ? c.render(row) : row[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;
