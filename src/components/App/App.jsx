// src/App.jsx
import { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import Header from '../Header/Header.jsx';
import TodoList from '../TodoList/TodoList.jsx';
import Footer from '../Footer/Footer.jsx';
import Modal from '../Modal/Modal.jsx';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null)

  // Вся логика с задачами в хуке
  const {
    tasks,
    addTask,
    editTask,
    clearTasks,
    completeTask,
    cancelTask,
    restoreTask,
    getFilteredTasks,
    getCounts,
  } = useTasks();

  const filteredTasks = getFilteredTasks(filter);
  const counts = getCounts();

  const handleOpenAddModal = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleEditModal = (task) => {
    setEditingTask(task)
    setIsModalOpen(true)  
  }

  const handleCloseModal = () => {
    setEditingTask(null)
    setIsModalOpen(false)
  }

  return (
    <>
      <Header 
        onOpenModal={handleOpenAddModal}
        onClearTasks={clearTasks}
      />
      <TodoList 
        tasks={filteredTasks}
        onCompletedTask={completeTask}
        onCancelledTask={cancelTask}
        onRestoreTask={restoreTask}
        onEditTask={handleEditModal}
      />
      <Footer 
        tasksCount={tasks.length}
        activeCount={counts.active}
        completedCount={counts.completed}
        cancelledCount={counts.cancelled}
        filter={filter}
        onFilterChange={setFilter}
      />
      
      <Modal 
        key={editingTask ? editingTask.id : 'new'}
        isOpen={isModalOpen}
        onAdd={addTask}
        onEdit={editTask}
        editingTask={editingTask}
        onClose={handleCloseModal}
        
      />
    </>
  );
}

export default App;