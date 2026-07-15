export function TableBlockView({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="border-border overflow-x-auto rounded-lg border">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-canvas">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="border-border text-text-strong border-b px-4 py-2.5 font-semibold"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-border border-b last:border-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="text-text px-4 py-2.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
