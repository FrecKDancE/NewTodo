import styles from './Footer.module.scss'

const Footer = ({tasksCount, cancelledCount, activeCount, completedCount, filter, onFilterChange}) => {
    // Подсчет отфильтрованных задач
    const getFilteredCount = () => {
        switch(filter) {
            case 'active': return activeCount
            case 'completed': return completedCount
            case 'cancelled': return cancelledCount
            default: return tasksCount
        }
    }
    
    return(
        <div className={styles.footer}>
            <div className={styles.info}>
                <p>Показано: {getFilteredCount()} из {tasksCount} задач</p>
            </div>
            <div className={styles.buttons}>
                <button 
                    className={`${styles.buttons__all} ${filter === 'all' ? styles.active : ''}`}
                    onClick={() => onFilterChange('all')}
                >
                    📋 Все ({tasksCount})
                </button>
                <button 
                    className={`${styles.buttons__active} ${filter === 'active' ? styles.active : ''}`}
                    onClick={() => onFilterChange('active')}
                >
                    🟢 Активные ({activeCount})
                </button>
                <button 
                    className={`${styles.buttons__completed} ${filter === 'completed' ? styles.active : ''}`}
                    onClick={() => onFilterChange('completed')}
                >
                    ✅ Выполненные ({completedCount})
                </button>
                <button 
                    className={`${styles.buttons__cancelled} ${filter === 'cancelled' ? styles.active : ''}`}
                    onClick={() => onFilterChange('cancelled')}
                >
                    ❌ Отменённые ({cancelledCount})
                </button>
            </div>
        </div>
    )
}

export default Footer