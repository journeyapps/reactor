import * as React from 'react';
import styled from '@emotion/styled';
import { TableRow, TableColumn, TableRowEventHandlers } from './TableWidget';
import * as _ from 'lodash';
import { themed } from '../../stores/themes/reactor-theme-fragment';
import { MousePosition } from '../../layers/combo/SmartPositionWidget';
import { useLongPressContextMenu } from '../../hooks/useLongPressContextMenu';
import { size, Size } from '../../hooks/useReactorSize';

export interface TableRowsWidgetProps<T extends TableRow = TableRow> extends TableRowEventHandlers<T> {
  rows: T[];
  cols: TableColumn[];
  size: Size;
}

namespace S {
  export const Row = themed.tr<{ selected: boolean }>`
    background: ${(p) => (p.selected ? p.theme.table.selectedEven : p.theme.table.even)};

    &:nth-of-type(odd) {
      background: ${(p) => (p.selected ? p.theme.table.selectedOdd : p.theme.table.odd)};
    }
  `;

  export const Cell = styled.td<{ $size: Size }>`
    padding: ${(p) => size(p, ['8px 10px', '10px 12px', '12px 14px'])};
    font-size: ${(p) => size(p, ['14px', '15px', '16px'])};
  `;

  export const Max = styled.div``;
}

function createCellEvent<T extends TableRow>(row: T, column: TableColumn, { clientX, clientY }: MousePosition) {
  return {
    row,
    cell: { column, value: row.cells[column.key] },
    position: { clientX, clientY }
  };
}

interface TableCellWidgetProps<T extends TableRow> extends TableRowEventHandlers<T> {
  children: React.ReactNode;
  column: TableColumn;
  row: T;
  size: Size;
}

const TableCellWidget = <T extends TableRow>(props: TableCellWidgetProps<T>) => {
  const { column, row, onRowDoubleClick, onContextMenu } = props;
  const ref = React.useRef<HTMLTableCellElement>(null);
  const showContextMenu = React.useCallback(
    (position: MousePosition) => onContextMenu?.(createCellEvent(row, column, position)),
    [onContextMenu, row, column]
  );
  useLongPressContextMenu(ref, showContextMenu, !onContextMenu);

  return (
    <S.Cell
      ref={ref}
      $size={props.size}
      onDoubleClick={onRowDoubleClick && ((event) => onRowDoubleClick(createCellEvent(row, column, event)))}
    >
      {props.children}
    </S.Cell>
  );
};

export class TableRowsWidget<T extends TableRow = TableRow> extends React.Component<TableRowsWidgetProps<T>> {
  getCell(col: TableColumn, row: T) {
    const val = col.accessor(row.cells[col.key], row);
    if (React.isValidElement(val)) {
      return val;
    }

    if (col.length) {
      let v = `${val}`;
      if (v.length > col.length) {
        return <S.Max title={v}>{v.substring(9, col.length)}...</S.Max>;
      }
    }
    return val;
  }

  render() {
    return (
      <>
        {_.map(this.props.rows, (row) => {
          return (
            <S.Row selected={!!row.selected} key={row.key}>
              {_.map(this.props.cols, (col) => {
                return (
                  <TableCellWidget
                    key={col.key}
                    column={col}
                    row={row}
                    size={this.props.size}
                    onContextMenu={this.props.onContextMenu}
                    onRowDoubleClick={this.props.onRowDoubleClick}
                  >
                    {this.getCell(col, row)}
                  </TableCellWidget>
                );
              })}
            </S.Row>
          );
        })}
      </>
    );
  }
}
