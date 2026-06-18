import styles from './TodoList.module.scss'

const TodoList = ({ tasks, onCancelledTask, onRestoreTask, onCompletedTask, onEditTask }) => {

    const renderTaskText = (task) => {
        switch(task.status) {
            case 'completed':
                return <p className={styles.todoList__text}>✅ {task.text}</p>
            case 'cancelled':
                return <p className={styles.todoList__text}>❌ {task.text}</p>
            default:
                return <p className={styles.todoList__text}>🟢 {task.text}</p>
        }
    }

    const renderTaskButton = (task) => {
        switch(task.status) {
            case 'active':
                return (
                    <>            
                        <button onClick={() => onCompletedTask(task.id)}>✅</button>
                        <button onClick={() => onCancelledTask(task.id)}>❌</button> 
                    </>
                )
            case 'completed':
                return (
                    <>            
                        <button onClick={() => onCancelledTask(task.id)}>❌</button>
                        <button onClick={() => onRestoreTask(task.id)}>↩️</button>
                    </>    
                )
            case 'cancelled':
                return (
                    <>            
                        <button onClick={() => onCompletedTask(task.id)}>✅</button>
                        <button onClick={() => onRestoreTask(task.id)}>↩️</button>
                    </>       
                )
            default:
                return null
        }
    }

    return (
        <div className={styles.container}>
            <h2>Список задач:</h2>
            {tasks.length === 0 ? (
                <p>Нет задач. Добавьте первую задачу!</p>
            ) : (
                <ul className={styles.todoList}>
                    {tasks.map(task => (
                        <li 
                            key={task.id} 
                            className={`${styles.todoList__task} ${styles[task.status]}`}
                        >
                            {renderTaskText(task)}
                            <div className={styles.buttons}>
                                <button 
                                    aria-label='Редактировать'
                                    onClick={() => onEditTask(task)}
                                >
                                        ✏️
                                </button>
                                {renderTaskButton(task)}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default TodoList