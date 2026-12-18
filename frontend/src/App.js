
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AddTask from './components/AddTask';
import EditTask from './components/EditTask';
import TaskList from './components/TaskList';
import TaskDashboard from './components/TaskDashboard.js';

import './App.css';
import { useEffect } from 'react';
import {
    checkStatus,
    addTaskToDB,
    fetchAllTasks,
    fetchTaskById,
    deleteTaskToDB,
    updateTaskInDB
} from './service/apiService';

function App() {
    const [tasks, setTasks] = useState([]);

    const [statusFilter, setStatusFilter] = useState("");
    useEffect(() => {
    doCheckServerStatus();
    fetchTasks();
}, []);

const doCheckServerStatus = async () => {
    try {
        const result = await checkStatus();
        console.log(result.data);
    } catch (error) {
        console.log("Backend connection error:", error.message);
    }
};
const fetchTasks = async () => {
    try {
        const result = await fetchAllTasks();
        setTasks(result.data);
    } catch (error) {
        console.log("Error fetching tasks:", error.message);
    }
};

    const addTask = async (newTask) => {
    try {
        const result = await addTaskToDB(newTask);
        setTasks([...tasks, result.data]);
    } catch (error) {
        console.log("Error adding task:", error.message);
    }
};

    const deleteTask = async (id) => {
    try {
        await deleteTaskToDB(id);

        setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
        console.log("Error deleting task:", error.message);
    }
};

    const updateTask = async (updatedTask) => {
    try {
        const result = await updateTaskInDB(
            updatedTask._id,
            updatedTask
        );

        setTasks(tasks.map((task) =>
            task._id === updatedTask._id ? result.data : task
        ));
    } catch (error) {
        console.log("Error updating task:", error.message);
    }
};

const findTaskById = async (id) => {
    if (!id) {
        alert("Please enter Task ID");
        return;
    }

    try {
        const result = await fetchTaskById(id);
        alert("Task Found: " + result.data.title);
    } catch (error) {
        alert("Task not found");
    }
};

const filterTasks = (status) => {
    setStatusFilter(status);
};

const filteredTasks = statusFilter
    ? tasks.filter((task) => task.status === statusFilter)
    : tasks;
    

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={
                    <>
                        <TaskDashboard tasks={tasks} />
                        <TaskList
    tasks={filteredTasks}
    deleteTask={deleteTask}
    filterTasks={filterTasks}
    findTaskById={findTaskById}
/>
                    </>
                } />

                <Route path="/add" element={
                    <AddTask addTask={addTask} />
                } />

                <Route path="/edit/:id" element={
                    <EditTask tasks={tasks} updateTask={updateTask} />
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
