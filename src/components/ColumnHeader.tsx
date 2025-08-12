import React, { memo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import AddButton from './AddButton';
import DeleteButton from './DeleteButton';
import styles from './ColumnHeader.module.css';

interface ColumnHeaderProps {
  columnIndex: number;
  label: string;
  isHighlighted: boolean;
  isSorted: boolean;
  sortDirection: 'asc' | 'desc';
  onSort: (columnIndex: number) => void;
  onAddColumn: (columnIndex: number) => void;
  onDeleteColumn: (columnIndex: number) => void;
}

const ColumnHeader: React.FC<ColumnHeaderProps> = memo(({
  columnIndex,
  label,
  isHighlighted,
  isSorted,
  sortDirection,
  onSort,
  onAddColumn,
  onDeleteColumn
}) => {
  return (
    <div className={`${styles.columnHeader} ${isHighlighted ? styles.highlighted : ''}`}>
      <div className={styles.headerContent}>
        <button 
          onClick={() => onSort(columnIndex)} 
          className={styles.sortable}
          type="button"
          title={`Sort column ${label}`}
        >
          <span>{label}</span>
        </button>
        <div className={styles.rightControls}>
          <AddButton
            onClick={() => onAddColumn(columnIndex + 1)}
            title="Add column after"
            size="small"
          />
          <DeleteButton
            onClick={() => onDeleteColumn(columnIndex)}
            title="Delete column"
            size="small"
          />
          <button 
            className={styles.sortIndicator}
            onClick={() => onSort(columnIndex)}
            title={`Sort column ${label}`}
            type="button"
          >
            {isSorted && sortDirection === 'asc' ? (
              <ChevronUp size={12} />
            ) : isSorted && sortDirection === 'desc' ? (
              <ChevronDown size={12} />
            ) : (
              <ChevronUp size={12} className={styles.sortHidden} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
});

ColumnHeader.displayName = 'ColumnHeader';

export default ColumnHeader;