import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Filter, X } from 'lucide-react';
import Cell from './components/Cell';
import ColumnHeader from './components/ColumnHeader';
import RowHeader from './components/RowHeader';
import CustomDropdown from './components/CustomDropdown';
import styles from './styles/ExcelGrid.module.css';

interface ExcelGridProps {
  initialData?: string[][];
  rows?: number;
  columns?: number;
}

interface CellPosition {
  row: number;
  col: number;
}

const ExcelGrid: React.FC<ExcelGridProps> = ({
  initialData,
  rows = 10,
  columns = 10
}) => {
  const [data, setData] = useState<string[][]>(() => {
    if (initialData) return initialData;
    return Array(rows).fill(null).map(() => Array(columns).fill(''));
  });
  
  const [focusedCell, setFocusedCell] = useState<CellPosition>({ row: 0, col: 0 });
  const [editingCell, setEditingCell] = useState<CellPosition | null>(null);
  const [editValue, setEditValue] = useState('');
  const [sortColumn, setSortColumn] = useState<number | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [showFilterBox, setShowFilterBox] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [filterColumn, setFilterColumn] = useState<number>(0);
  
  const gridRef = useRef<HTMLDivElement>(null);

  const getColumnLabel = useCallback((index: number): string => {
    let result = '';
    let num = index;
    while (num >= 0) {
      result = String.fromCharCode(65 + (num % 26)) + result;
      num = Math.floor(num / 26) - 1;
    }
    return result;
  }, []);

  const handleCellClick = useCallback((row: number, col: number) => {
    setFocusedCell({ row, col });
    setEditingCell({ row, col });
    setEditValue(data[row][col]);
  }, [data]);

  const handleCellDoubleClick = useCallback((row: number, col: number) => {
    setEditingCell({ row, col });
    setEditValue(data[row][col]);
  }, [data]);

  const saveCellValue = useCallback(() => {
    if (editingCell) {
      const newData = [...data];
      newData[editingCell.row][editingCell.col] = editValue;
      setData(newData);
      setEditingCell(null);
      setEditValue('');
    }
  }, [editingCell, editValue, data]);

  const cancelEdit = useCallback(() => {
    setEditingCell(null);
    setEditValue('');
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (showFilterBox) {
        e.preventDefault();
        setShowFilterBox(false);
        setFilterText('');
        return;
      }
      
      if (editingCell) {
        e.preventDefault();
        cancelEdit();
        return;
      }
    }

    if (editingCell) {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveCellValue();
        setFocusedCell(prev => ({ 
          row: Math.min(prev.row + 1, data.length - 1), 
          col: prev.col 
        }));
      }
      return;
    }

    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        setFocusedCell(prev => ({ 
          ...prev, 
          row: Math.max(0, prev.row - 1) 
        }));
        break;
      case 'ArrowDown':
        e.preventDefault();
        setFocusedCell(prev => ({ 
          ...prev, 
          row: Math.min(data.length - 1, prev.row + 1) 
        }));
        break;
      case 'ArrowLeft':
        e.preventDefault();
        setFocusedCell(prev => ({ 
          ...prev, 
          col: Math.max(0, prev.col - 1) 
        }));
        break;
      case 'ArrowRight':
      case 'Tab':
        e.preventDefault();
        setFocusedCell(prev => ({ 
          ...prev, 
          col: Math.min(data[0]?.length - 1 || 0, prev.col + 1) 
        }));
        break;
      case 'Enter':
        e.preventDefault();
        handleCellDoubleClick(focusedCell.row, focusedCell.col);
        break;
    }
  }, [editingCell, focusedCell, data, saveCellValue, cancelEdit, handleCellDoubleClick, showFilterBox]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const sortByColumn = useCallback((columnIndex: number) => {
    const newDirection = sortColumn === columnIndex && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortColumn(columnIndex);
    setSortDirection(newDirection);
    
    const sortedData = [...data].sort((a, b) => {
      const aVal = a[columnIndex] || '';
      const bVal = b[columnIndex] || '';
      
      const numA = parseFloat(aVal);
      const numB = parseFloat(bVal);
      
      if (!isNaN(numA) && !isNaN(numB)) {
        return newDirection === 'asc' ? numA - numB : numB - numA;
      }
      
      return newDirection === 'asc' 
        ? aVal.localeCompare(bVal) 
        : bVal.localeCompare(aVal);
    });
    
    setData(sortedData);
  }, [data, sortColumn, sortDirection]);

  const addRow = useCallback((index: number) => {
    const newRow = Array(data[0]?.length || columns).fill('');
    const newData = [...data];
    newData.splice(index, 0, newRow);
    setData(newData);
  }, [data, columns]);

  const deleteRow = useCallback((index: number) => {
    if (data.length <= 1) return;
    const newData = [...data];
    newData.splice(index, 1);
    setData(newData);
    if (focusedCell.row >= newData.length) {
      setFocusedCell(prev => ({ ...prev, row: Math.max(0, newData.length - 1) }));
    }
  }, [data, focusedCell.row]);

  const addColumn = useCallback((index: number) => {
    const newData = data.map(row => {
      const newRow = [...row];
      newRow.splice(index, 0, '');
      return newRow;
    });
    setData(newData);
  }, [data]);

  const deleteColumn = useCallback((index: number) => {
    if (data[0]?.length <= 1) return;
    const newData = data.map(row => {
      const newRow = [...row];
      newRow.splice(index, 1);
      return newRow;
    });
    setData(newData);
    if (focusedCell.col >= newData[0]?.length) {
      setFocusedCell(prev => ({ ...prev, col: Math.max(0, (newData[0]?.length || 1) - 1) }));
    }
  }, [data, focusedCell.col]);

  const filteredDataWithOriginalIndices = useMemo(() => {
    return data.map((row, originalIndex) => ({
      row,
      originalIndex
    })).filter(({ row }) => {
      if (!filterText.trim()) return true;
      const cellValue = row[filterColumn] || '';
      return cellValue.toLowerCase().includes(filterText.toLowerCase());
    });
  }, [data, filterText, filterColumn]);

  const columnOptions = useMemo(() => {
    return data[0]?.map((_, colIndex) => ({
      value: colIndex,
      label: `Column ${getColumnLabel(colIndex)}`
    })) || [];
  }, [data, getColumnLabel]);

  if (data.length === 0) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.excelContainer} ref={gridRef} tabIndex={0} role="grid">
      <div className={styles.excelGrid}>
        {showFilterBox && (
          <div className={styles.filterBox}>
            <div className={styles.filterContent}>
              <input
                type="text"
                placeholder="Search..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className={styles.filterInput}
              />
              <CustomDropdown
                value={filterColumn}
                onChange={setFilterColumn}
                options={columnOptions}
                placeholder="Select column"
              />
              <button
                onClick={() => {
                  setShowFilterBox(false);
                  setFilterText('');
                }}
                className={styles.filterClose}
                title="Close filter"
                type="button"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}
        
        <div className={styles.dataContainer}>
          <div className={styles.headerRow} role="row">
            <div className={styles.cornerCell}>
              <button
                className={styles.filterButton}
                onClick={() => setShowFilterBox(!showFilterBox)}
                title="Toggle filter"
                type="button"
              >
                <Filter size={16} />
              </button>
            </div>
            {data[0].map((_, colIndex) => (
              <ColumnHeader
                key={colIndex}
                columnIndex={colIndex}
                label={getColumnLabel(colIndex)}
                isHighlighted={focusedCell.col === colIndex}
                isSorted={sortColumn === colIndex}
                sortDirection={sortDirection}
                onSort={sortByColumn}
                onAddColumn={addColumn}
                onDeleteColumn={deleteColumn}
              />
            ))}
          </div>
          
          {filteredDataWithOriginalIndices.map(({ row, originalIndex }, displayIndex) => (
            <div key={originalIndex} className={styles.dataRow} role="row">
              <RowHeader
                rowIndex={originalIndex}
                displayIndex={displayIndex + 1}
                isHighlighted={focusedCell.row === displayIndex}
                onAddRow={addRow}
                onDeleteRow={deleteRow}
              />
              {row.map((cellValue, colIndex) => (
                <Cell
                  key={`${originalIndex}-${colIndex}`}
                  value={cellValue}
                  rowIndex={displayIndex}
                  colIndex={colIndex}
                  isEditing={editingCell?.row === displayIndex && editingCell?.col === colIndex}
                  isFocused={focusedCell.row === displayIndex && focusedCell.col === colIndex}
                  editValue={editValue}
                  isEvenRow={displayIndex % 2 === 1}
                  onCellClick={handleCellClick}
                  onCellDoubleClick={handleCellDoubleClick}
                  onEditValueChange={setEditValue}
                  onSaveCell={saveCellValue}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExcelGrid;