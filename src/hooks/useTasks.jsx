import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'tasks';

// Загрузка задач из localStorage
const loadTasksFromStorage = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                const maxId = Math.max(...parsed.map(task => task.id), 0);
                return { tasks: parsed, nextId: maxId + 1 };
            }
        }
    } catch (error) {
        console.error('Ошибка загрузки задач:', error);
    }
    return { tasks: [], nextId: 1 };
};

export const useTasks = () => {
    const initialData = loadTasksFromStorage();
    const [tasks, setTasks] = useState(initialData.tasks);
    const [nextId, setNextId] = useState(initialData.nextId);

    // Сохранение в localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch (error) {
            console.error('Ошибка сохранения задач:', error);
        }
    }, [tasks]);

    // Добавление задачи
    const addTask = useCallback((taskText) => {
        const trimmedText = taskText.trim();
        if (!trimmedText) return;

        const newTask = {
            id: nextId,
            text: trimmedText,
            status: 'active'
        };

        setTasks(prevTasks => [...prevTasks, newTask]);
        setNextId(prevId => prevId + 1);
    }, [nextId]);

    // Редактировать задачи
    const editTask = useCallback((id, newText) => {
        setTasks(prevTasks => prevTasks.map(task =>
            task.id === id
                ? { ...task, text: newText }
                : task
        ));
    }, []);

    // Очистка всего списка
    const clearTasks = useCallback(() => {
        setTasks([]);
        setNextId(1);
    }, []);

    // Завершить задачу (active или cancelled -> completed)
    const completeTask = useCallback((id) => {
        setTasks(prevTasks => prevTasks.map(task =>
            task.id === id && task.status !== 'completed'
                ? { ...task, status: 'completed' }
                : task
        ));
    }, []);

    // Отменить задачу (active или completed -> cancelled)
    const cancelTask = useCallback((id) => {
        setTasks(prevTasks => prevTasks.map(task =>
            task.id === id && task.status !== 'cancelled'
                ? { ...task, status: 'cancelled' }
                : task
        ));
    }, []);

    // Восстановить задачу (completed или cancelled -> active)
    const restoreTask = useCallback((id) => {
        setTasks(prevTasks => prevTasks.map(task =>
            task.id === id && task.status !== 'active'
                ? { ...task, status: 'active' }
                : task
        ));
    }, []);

    // Получение задач с фильтром
    const getFilteredTasks = useCallback((filter) => {
        switch (filter) {
            case 'active':
                return tasks.filter(task => task.status === 'active');
            case 'completed':
                return tasks.filter(task => task.status === 'completed');
            case 'cancelled':
                return tasks.filter(task => task.status === 'cancelled');
            default:
                return tasks;
        }
    }, [tasks]);

    // Получение количества задач по статусам
    const getCounts = useCallback(() => {
        const active = tasks.filter(task => task.status === 'active').length;
        const completed = tasks.filter(task => task.status === 'completed').length;
        const cancelled = tasks.filter(task => task.status === 'cancelled').length;
        return { active, completed, cancelled };
    }, [tasks]);

    return {
        tasks,
        addTask,
        editTask,
        clearTasks,
        completeTask,
        cancelTask,
        restoreTask,
        getFilteredTasks,
        getCounts,
    };
};