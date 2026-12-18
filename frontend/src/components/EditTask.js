
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';

function EditTask({ tasks, updateTask }) {
    const { id } = useParams();

const task = tasks.find((task) => task._id === id);
    const [title, setTitle] = useState(task ? task.title : "");
    const [description, setDescription] = useState(task ? task.description : "");
    const [status, setStatus] = useState(task ? task.status : "Pending");
    const [priority, setPriority] = useState(task ? task.priority : "Medium");
    const [dueDate, setDueDate] = useState(task ? task.dueDate : "");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
    event.preventDefault();

    const updatedTask = {
        _id: id,
        title: title,
        description: description,
        status: status,
        priority: priority,
        dueDate: dueDate
    };

    try {
        await updateTask(updatedTask);
        navigate("/");
    } catch (error) {
        console.log("Error updating task:", error.message);
    }
};

    if (!task) {
        return <h2>Task Not Found</h2>;
    }

    return (
        <div>
            <h1>Task Manager App</h1>
            <h2>Edit Task</h2>

            <form className="basic-form" onSubmit={handleSubmit}>
                <label>Task Title</label>
                <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} required />
                <br />

                <label>Task Description</label>
                <input type="text" value={description} onChange={(event) => setDescription(event.target.value)} />
                <br />

                <label>Task Status</label>
                <select value={status} onChange={(event) => setStatus(event.target.value)}>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>
                <br />

                <label>Task Priority</label>
                <select value={priority} onChange={(event) => setPriority(event.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
                <br />

                <label>Task Due Date</label>
                <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
                <br />

                <button>Update Task</button>
            </form>
        </div>
    );
}

export default EditTask;
