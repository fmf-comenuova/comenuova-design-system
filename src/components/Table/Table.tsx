import type { ReactNode } from "react";
import styles from "./Table.module.css";

export interface TableColumn<Row> {
  key: string;
  header: ReactNode;
  /** Cell renderer; defaults to `row[key]`. */
  render?: (row: Row) => ReactNode;
  align?: "left" | "right" | "center";
}

export interface TableProps<Row extends Record<string, unknown>> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Zebra-striped rows. */
  striped?: boolean;
  caption?: ReactNode;
}

/** Data table in the brand style. */
export function Table<Row extends Record<string, unknown>>({
  columns,
  rows,
  striped = true,
  caption,
}: TableProps<Row>) {
  return (
    <table className={[styles.table, striped ? styles.striped : ""].filter(Boolean).join(" ")}>
      {caption && <caption className={styles.caption}>{caption}</caption>}
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} className={styles.th} style={{ textAlign: c.align ?? "left" }}>
              {c.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={styles.tr}>
            {columns.map((c) => (
              <td key={c.key} className={styles.td} style={{ textAlign: c.align ?? "left" }}>
                {c.render ? c.render(row) : (row[c.key] as ReactNode)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
