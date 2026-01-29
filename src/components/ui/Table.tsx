import type { ReactNode } from 'react';

export interface TableColumn<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  widthClassName?: string;
}

interface TableProps<T> {
  columns: Array<TableColumn<T>>;
  rows: T[];
  getRowKey: (row: T, index: number) => string;
  density?: 'normal' | 'dense';
  onRowClick?: (row: T) => void;
}

export const Table = <T,>({ columns, rows, getRowKey, density = 'normal', onRowClick }: TableProps<T>) => {
  const headerPadding = density === 'dense' ? 'px-4 py-2' : 'px-4 py-3';
  const cellPadding = density === 'dense' ? 'px-4 py-2' : 'px-4 py-3';

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`${headerPadding} text-left text-xs font-semibold uppercase tracking-wide text-gray-600 ${
                  col.widthClassName ?? ''
                }`.trim()}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={getRowKey(row, rowIndex)}
              className={`${
                onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''
              } border-t border-gray-200`.trim()}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((col) => (
                <td key={col.key} className={`${cellPadding} text-sm text-gray-800`}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
