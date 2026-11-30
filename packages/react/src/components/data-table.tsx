"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import { ChevronDownIcon } from "../lib/table-shared";

export type DataTableCellValue = string | number;

export interface DataTableRow {
  id?: string | number;
  [key: string]: DataTableCellValue | undefined;
}

export interface DataTableColumn {
  /** Key read from each row. */
  accessorKey: string;
  /** Header label. */
  header: string;
  /** Header click toggles sorting on this column. */
  sortable?: boolean;
  /** Custom cell renderer; defaults to the raw value. */
  cell?: (row: DataTableRow) => React.ReactNode;
}

export interface DataTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: DataTableColumn[];
  data?: DataTableRow[];
  /** Row key searched by the toolbar input. Empty disables search. */
  searchKey?: string;
  placeholder?: string;
  pageSize?: number;
}

const DEMO_COLUMNS: DataTableColumn[] = [
  { accessorKey: "name", header: "Name", sortable: true },
  { accessorKey: "role", header: "Role", sortable: true },
  { accessorKey: "status", header: "Status", sortable: true },
  { accessorKey: "seats", header: "Seats", sortable: true },
];
const DEMO_DATA: DataTableRow[] = [
  { id: 1, name: "Ava Morgan", role: "Designer", status: "Active", seats: 4 },
  { id: 2, name: "Noah Patel", role: "Engineer", status: "Active", seats: 12 },
  { id: 3, name: "Mia Chen", role: "Product", status: "Invited", seats: 2 },
  { id: 4, name: "Leo Garcia", role: "Support", status: "Active", seats: 6 },
  { id: 5, name: "Zoe Kim", role: "Marketing", status: "Paused", seats: 3 },
  { id: 6, name: "Ivan Petrov", role: "Engineer", status: "Active", seats: 9 },
];

/** Data grid with search, column sorting, row selection and pagination. */
const DataTable = React.forwardRef<HTMLDivElement, DataTableProps>(
  (
    { columns = DEMO_COLUMNS, data = DEMO_DATA, searchKey = "name", placeholder = "Search...", pageSize = 5, className, ...props },
    ref
  ) => {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [sortConfig, setSortConfig] = React.useState<{ key: string; direction: "ascending" | "descending" } | null>(null);
    const [selectedRows, setSelectedRows] = React.useState<Set<string | number>>(new Set());
    const [currentPage, setCurrentPage] = React.useState(1);

    React.useEffect(() => {
      setCurrentPage(1);
    }, [searchTerm]);

    const searchedData = React.useMemo(() => {
      if (!searchTerm || !searchKey) return data;
      return data.filter((row) => String(row[searchKey] ?? "").toLowerCase().includes(searchTerm.toLowerCase()));
    }, [data, searchTerm, searchKey]);

    const sortedData = React.useMemo(() => {
      const sortableItems = [...searchedData];
      if (sortConfig !== null) {
        sortableItems.sort((a, b) => {
          const aVal = a[sortConfig.key];
          const bVal = b[sortConfig.key];
          if (typeof aVal === "number" && typeof bVal === "number") return sortConfig.direction === "ascending" ? aVal - bVal : bVal - aVal;
          const cmp = String(aVal ?? "").localeCompare(String(bVal ?? ""));
          return sortConfig.direction === "ascending" ? cmp : -cmp;
        });
      }
      return sortableItems;
    }, [searchedData, sortConfig]);

    const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
    const paginatedData = React.useMemo(() => {
      const start = (currentPage - 1) * pageSize;
      return sortedData.slice(start, start + pageSize);
    }, [sortedData, currentPage, pageSize]);

    const requestSort = (key: string) => {
      setSortConfig((prev) =>
        prev && prev.key === key && prev.direction === "ascending"
          ? { key, direction: "descending" }
          : { key, direction: "ascending" }
      );
    };

    const rowId = (row: DataTableRow, idx: number) => row.id ?? idx;
    const allPageRowsSelected =
      paginatedData.length > 0 && paginatedData.every((row, idx) => selectedRows.has(rowId(row, idx)));

    const handleSelectAll = () => {
      setSelectedRows(allPageRowsSelected ? new Set() : new Set(paginatedData.map((row, idx) => rowId(row, idx))));
    };
    const handleSelectRow = (id: string | number) => {
      setSelectedRows((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    };

    return (
      <div ref={ref} className={cn("w-full space-y-4", className)} {...props}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {searchKey && (
            <div className="w-full sm:max-w-xs">
              <Input
                placeholder={placeholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 border border-border bg-card text-xs"
              />
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              Showing {paginatedData.length} of {sortedData.length} entries
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/50 font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="w-10 px-4 py-3.5">
                    <Checkbox aria-label="Select all rows" checked={allPageRowsSelected} onCheckedChange={handleSelectAll} />
                  </th>
                  {columns.map((col) => (
                    <th key={col.accessorKey} className="px-4 py-3.5">
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => requestSort(col.accessorKey)}
                          aria-sort={sortConfig?.key === col.accessorKey ? sortConfig.direction : undefined}
                          className="flex select-none items-center gap-1.5 rounded text-[10px] font-bold uppercase tracking-wider outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span>{col.header}</span>
                          <ChevronDownIcon
                            size={12}
                            className={cn(
                              "text-muted-foreground transition-transform",
                              sortConfig?.key === col.accessorKey && sortConfig.direction === "ascending" && "rotate-180"
                            )}
                          />
                        </button>
                      ) : (
                        <span className="text-[10px]">{col.header}</span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + 1} className="py-10 text-center font-medium text-muted-foreground">
                      No results found
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((row, idx) => {
                    const id = rowId(row, idx);
                    const isSelected = selectedRows.has(id);
                    return (
                      <tr key={id} className={cn("transition-colors hover:bg-muted/50", isSelected && "bg-muted/50")}>
                        <td className="px-4 py-3">
                          <Checkbox aria-label={`Select row ${id}`} checked={isSelected} onCheckedChange={() => handleSelectRow(id)} />
                        </td>
                        {columns.map((col) => (
                          <td key={col.accessorKey} className="px-4 py-3 font-semibold text-foreground">
                            {col.cell ? col.cell(row) : row[col.accessorKey]}
                          </td>
                        ))}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border pt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="h-8 rounded-lg px-2.5 text-xs"
            >
              Previous
            </Button>
            <span className="text-xs font-semibold text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              className="h-8 rounded-lg px-2.5 text-xs"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    );
  }
);
DataTable.displayName = "DataTable";

export { DataTable };
