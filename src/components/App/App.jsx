import { useState } from 'react'
import Header from '../Header/Header.jsx'
import TodoList from '../TodoList/TodoList.jsx'
import Footer from '../Footer/Footer.jsx'
import Modal from '../Modal/Modal.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [nextId, setNextId] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filter, setFilter] = useState('all') // 'all', 'active', 'completed', 'cancelled'

  const [activeCount, setActiveCount] = useState(0)
  const [completedCount, setCompletedCount] = useState(0)
  const [cancelledCount, setCancelledCount] = useState(0)
  
  // Фильтрация задач
  const getFilteredTasks = () => {
    switch(filter) {
      case 'active':
        return tasks.filter(task => task.status === 'active')
      case 'completed':
        return tasks.filter(task => task.status === 'completed')
      case 'cancelled':
        return tasks.filter(task => task.status === 'cancelled')
      default:
        return tasks
    }
  }

  const addTask = (taskText) => {
    const newTask = {
      id: nextId,
      text: taskText,
      status: 'active'
    } 
    setTasks(prevTasks => [...prevTasks, newTask])
    setNextId(prevId => prevId + 1)
    setActiveCount(prevActiveCount => prevActiveCount + 1)
  }

  const clearTaskList = () => {
    setTasks([])
    setNextId(1)
    setActiveCount(0)
    setCompletedCount(0)
    setCancelledCount(0)
  }

  const completedTask = (id) => {
    const task = tasks.find(task => task.id === id)
    if (task && task.status === 'active') {
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === id 
          ? { ...task, status: 'completed' }
          : task
      ))
      setActiveCount(prev => prev - 1)
      setCompletedCount(prev => prev + 1)  
    }
    else if (task && task.status === 'cancelled') {
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === id 
          ? { ...task, status: 'completed' }
          : task
      ))
      setCancelledCount(prev => prev - 1)
      setCompletedCount(prev => prev + 1)
    }
  }

  const cancelledTask = (id) => {
    const task = tasks.find(task => task.id === id)
    if (task && task.status === 'active') {
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === id 
          ? { ...task, status: 'cancelled' }
          : task
      ))
      setActiveCount(prev => prev - 1)
      setCancelledCount(prev => prev + 1)
    }
    else if (task && task.status === 'completed') {
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === id 
          ? { ...task, status: 'cancelled' }
          : task
      ))
      setCompletedCount(prev => prev - 1)
      setCancelledCount(prev => prev + 1)
    }
  }

  const restoreTask = (id) => {
    const task = tasks.find(task => task.id === id)
    if (task && task.status === 'completed') {
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === id 
          ? { ...task, status: 'active' }
          : task
      ))
      setCompletedCount(prev => prev - 1)
      setActiveCount(prev => prev + 1)    
    }
    else if (task && task.status === 'cancelled') {
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === id 
          ? { ...task, status: 'active' }
          : task
      ))
      setCancelledCount(prev => prev - 1)
      setActiveCount(prev => prev + 1)    
    }
  }

  const filteredTasks = getFilteredTasks()

  return (
    <>
      <Header 
        onOpenModal={() => setIsModalOpen(true)}
        onClearTasks={clearTaskList}
      />
      <TodoList 
        tasks={filteredTasks}
        onCompletedTask={completedTask}         
        onCancelledTask={cancelledTask}
        onRestoreTask={restoreTask}
      />
      <Footer 
        tasksCount={tasks.length}
        activeCount={activeCount}
        completedCount={completedCount}
        cancelledCount={cancelledCount}
        filter={filter}
        onFilterChange={setFilter}
      />
      
      <Modal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTask}
      />
    </>
  )
}

export default App