import React, { memo } from 'react';
import { Minus } from 'lucide-react';
import styles from './DeleteButton.module.css';

interface DeleteButtonProps {
  onClick: () => void;
  title: string;
  size?: 'small' | 'medium';
}

const DeleteButton: React.FC<DeleteButtonProps> = memo(({ 
  onClick, 
  title, 
  size = 'medium' 
}) => {
  const iconSize = size === 'small' ? 12 : 14;
  
  return (
    <button 
      className={`${styles.deleteBtn} ${styles[size]}`}
      onClick={onClick}
      title={title}
      type="button"
    >
      <Minus size={iconSize} className={styles.icon} />
    </button>
  );
});

DeleteButton.displayName = 'DeleteButton';

export default DeleteButton;