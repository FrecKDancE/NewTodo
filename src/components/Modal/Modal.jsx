import { useState } from 'react'
import styles from './Modal.module.scss'

const Modal = ({ isOpen, onClose, onAdd }) => {
    const [taskText, setTaskText] = useState('')

    const handleSubmit = () => {
        if (taskText.trim() === '') return
        onAdd(taskText)
        setTaskText('')
        onClose()
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSubmit()
        }
    }

    if (!isOpen) return null

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2>Добавить новую задачу</h2>
                </div>
                
                <div className={styles.content}>
                    <input 
                        type="text"
                        value={taskText}
                        onChange={(e) => setTaskText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Введите текст задачи..."
                        autoFocus
                        className={styles.input}
                    />

                    <div className={styles.buttons}>
                        <button onClick={handleSubmit} className={styles.buttons__addBtn}>
                            Добавить
                        </button>
                        <button onClick={onClose} className={styles.buttons__cancelBtn}>
                            Отмена
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Modal