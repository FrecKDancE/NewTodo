import styles from './Header.module.scss'

const Header = ({ onOpenModal, onClearTasks }) => {
    return(
        <div className={styles.header}>
            <h1>TodoList</h1>
            <div className={styles.buttons}>
                <button onClick={onOpenModal} className={styles.buttons__addTaskBtn}>
                    Добавить задачу
                </button>
                <button onClick={onClearTasks} className={styles.buttons__clearTasksBtn}>
                    Очистить список задач
                </button>
            </div>
        </div>
    )
}

export default Header