
function TaskDashboard({ tasks }) {

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    return (
        <div>
            <h1>Task Manager App</h1>
            <h2>Task Dashboard</h2>

            <p>Total Tasks: {totalTasks}</p>
            <p>Pending Tasks: {pendingTasks}</p>
            <p>In Progress Tasks: {inProgressTasks}</p>
            <p>Completed Tasks: {completedTasks}</p>
        </div>
    );
}

export default TaskDashboard;
