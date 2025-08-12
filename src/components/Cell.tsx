import React, { memo, useRef, useEffect } from 'react';
import styles from './Cell.module.css';

interface CellProps {
  value: string;
  rowIndex: number;
  colIndex: number;
  isEditing: boolean;
  isFocused: boolean;
  editValue: string;
  isEvenRow?: boolean;
  onCellClick: (row: number, col: number) => void;
  onCellDoubleClick: (row: number, col: number) => void;
  onEditValueChange: (value: string) => void;
  onSaveCell: () => void;
}

const Cell: React.FC<CellProps> = memo(({
  value,
  rowIndex,
  colIndex,
  isEditing,
  isFocused,
  editValue,
  isEvenRow = false,
  onCellClick,
  onCellDoubleClick,
  onEditValueChange,
  onSaveCell
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const cellClasses = [
    styles.cell,
    isFocused && styles.focused,
    isEvenRow && styles.evenRow
  ].filter(Boolean).join(' ');

  return (
    <div
      className={cellClasses}
      onClick={() => onCellClick(rowIndex, colIndex)}
      onDoubleClick={() => onCellDoubleClick(rowIndex, colIndex)}
      role="gridcell"
      tabIndex={isFocused ? 0 : -1}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => onEditValueChange(e.target.value)}
          onBlur={onSaveCell}
          className={styles.cellInput}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onSaveCell();
            } else if (e.key === 'Escape') {
              e.preventDefault();
              inputRef.current?.blur();
            }
          }}
        />
      ) : (
        <span className={styles.cellContent} title={value}>
          {value}
        </span>
      )}
    </div>
  );
});

Cell.displayName = 'Cell';

export default Cell;