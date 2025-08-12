import React, { memo } from 'react';
import AddButton from './AddButton';
import DeleteButton from './DeleteButton';
import styles from './RowHeader.module.css';

interface RowHeaderProps {
  rowIndex: number;
  displayIndex: number;
  isHighlighted: boolean;
  onAddRow: (rowIndex: number) => void;
  onDeleteRow: (rowIndex: number) => void;
}

const RowHeader: React.FC<RowHeaderProps> = memo(({
  rowIndex,
  displayIndex,
  isHighlighted,
  onAddRow,
  onDeleteRow
}) => {
  return (
    <div className={`${styles.rowHeader} ${isHighlighted ? styles.highlighted : ''}`}>
      <span className={styles.rowNumber}>{displayIndex}</span>
      <div className={styles.buttonContainer}>
        <AddButton
          onClick={() => onAddRow(rowIndex + 1)}
          title="Add row after"
          size="small"
        />
        <DeleteButton
          onClick={() => onDeleteRow(rowIndex)}
          title="Delete row"
          size="small"
        />
      </div>
    </div>
  );
});

RowHeader.displayName = 'RowHeader';

export default RowHeader;