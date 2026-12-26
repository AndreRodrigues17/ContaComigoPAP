import type { ReactNode } from "react";
import "../../styles/Estilo-tabelas-ferramentas/DataTable.css";

export type DataTableColumn = {
  id: string;
  header: string;
};

export type DataTableRow = Record<string, string | number>;

type DataTableProps = {
  caption: string;
  /** Se `true`, a legenda fica só visível a leitores de ecrã (usada quando o título já aparece visualmente por cima). */
  visuallyHiddenCaption?: boolean;
  columns: DataTableColumn[];
  rows: DataTableRow[];
  /** Controlo mostrado à direita do título (ex.: escolha "Ver por: Anos / Meses"). */
  toolbar?: ReactNode;
};

/**
 * Tabela de dados responsiva e acessível, reutilizada por todos os
 * simuladores que mostram uma tabela (ano a ano, mês a mês). Em ecrãs
 * estreitos, em vez de cortar colunas ou esconder informação, a tabela
 * ganha scroll horizontal contido no próprio bloco (nunca a página toda).
 */
export function DataTable({ caption, visuallyHiddenCaption = false, columns, rows, toolbar }: DataTableProps) {
  // Com um controlo ao lado, o título visível passa para fora da tabela (para
  // ficarem os dois na mesma linha) e a <caption> fica só para leitores de ecrã.
  const hasToolbar = toolbar !== undefined;
  const table = (
    <div className="data-table__wrapper">
      <table className="data-table">
        <caption className={visuallyHiddenCaption || hasToolbar ? "visually-hidden" : "data-table__caption"}>
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th scope="col" key={column.id}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column.id}>{row[column.id]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (!hasToolbar) return table;

  return (
    <div className="data-table__block">
      <div className="data-table__header">
        <p className="data-table__caption" aria-hidden="true">
          {caption}
        </p>
        {toolbar}
      </div>
      {table}
    </div>
  );
}
