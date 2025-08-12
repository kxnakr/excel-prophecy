import React, { memo } from 'react';
import { Plus } from 'lucide-react';
import styles from './AddButton.module.css';

interface AddButtonProps {
  onClick: () => void;
  title: string;
  size?: 'small' | 'medium';
}

const AddButton: React.FC<AddButtonProps> = memo(({ 
  onClick, 
  title, 
  size = 'medium' 
}) => {
  const iconSize = size === 'small' ? 12 : 14;
  
  return (
    <button 
      className={`${styles.addBtn} ${styles[size]}`}
      onClick={onClick}
      title={title}
      type="button"
    >
      <Plus size={iconSize} className={styles.icon} />
    </button>
  );
});

AddButton.displayName = 'AddButton';

export default AddButton;