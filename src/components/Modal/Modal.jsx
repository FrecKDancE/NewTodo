// src/components/Modal/Modal.jsx
import { useState, useCallback } from 'react';
import styles from './Modal.module.scss';

const Modal = ({ isOpen, onAdd, onEdit, editingTask, onClose }) => {
    const [taskText, setTaskText] = useState(() => {
        if (editingTask){ return editingTask.text} return ''
    });

    const isEditing = !!editingTask;

    const handleSubmit = useCallback(() => {
        const trimmedText = taskText.trim();
        if (!trimmedText) return;

        if (isEditing && editingTask) {
            onEdit(editingTask.id, trimmedText);
        } else {
            onAdd(trimmedText);
        }

        setTaskText('');
        onClose();
    }, [taskText, isEditing, editingTask, onAdd, onEdit, onClose]);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSubmit();
        }
        if (e.key === 'Escape') {
            onClose();
        }
    }, [handleSubmit, onClose]);

    const handleOverlayClick = useCallback((e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div 
            className={styles.overlay} 
            onClick={handleOverlayClick}
        >
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2>{isEditing ? 'Редактировать задачу' : 'Добавить новую задачу'}</h2>
                </div>
                
                <div className={styles.content}>
                    <input 
                        type="text"
                        value={taskText}
                        onChange={(e) => setTaskText(e.target.value)}
                        onKeyDown={handleKeyDown} // onKeyPress устарел
                        placeholder={isEditing ? "Введите новый текст..." : "Введите текст задачи..."}
                        className={styles.input}
                        maxLength={100}
                    />

                    <div className={styles.buttons}>
                        <button 
                            onClick={handleSubmit} 
                            className={styles.buttons__addBtn}
                            disabled={!taskText.trim()}
                        >
                            {isEditing ? 'Сохранить' : 'Добавить'}
                        </button>
                        <button 
                            onClick={onClose} 
                            className={styles.buttons__cancelBtn}
                        >
                            Отмена
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;