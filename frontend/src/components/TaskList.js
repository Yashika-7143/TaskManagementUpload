
import { useState } from 'react';
import { Link } from 'react-router-dom';

function TaskList({ tasks, deleteTask, filterTasks, findTaskById }) {
    const [taskId, setTaskId] = useState("");

    return (
        <div className="task-container">

            <div className="task-header">
                <div>
                    <h1>Task Manager</h1>
                    <p>Manage and track all your tasks in one place.</p>
                </div>

                <Link to="/add">
                    <button className="add-btn">+ Add New Task</button>
                </Link>
            </div>

            <div className="task-tools">
                <div>
                    <label>Filter by Status</label>
                    <select onChange={(event) => filterTasks(event.target.value)}>
                        <option value="">All Tasks</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div>
                    <label>Find Task by ID</label>
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Enter Task ID"
                            value={taskId}
                            onChange={(event) => setTaskId(event.target.value)}
                        />
                        <button onClick={() => findTaskById(taskId)}>
                            Search
                        </button>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <h2>All Tasks</h2>

                <div className="table-wrapper">
                    <table className="task-table">
                        <thead>
                            <tr>
                                <th>Task</th>
                                <th>Task ID</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Priority</th>
                                <th>Due Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.length > 0 ? (
                                tasks.map((task) => (
                                    <tr key={task._id}>
                                        <td className="task-title">{task.title}</td>
                                        <td className="task-id">{task._id}</td>
                                        <td>{task.description || "-"}</td>
                                        <td>
                                            <span className={`status-badge ${task.status.toLowerCase().replace(" ", "-")}`}>
                                                {task.status}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                                                {task.priority}
                                            </span>
                                        </td>
                                        <td>
                                            {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <Link to={`/edit/${task._id}`}>
                                                    <button className="edit-btn">Edit</button>
                                                </Link>
                                                <button
                                                    className="delete-btn"
                                                    onClick={() => deleteTask(task._id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="empty-message">
                                        No tasks available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default TaskList;
