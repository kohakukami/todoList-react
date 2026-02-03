function Task({task, moveTask, deleteTask}) {
    return (
    <div className="task-card">
        <p>{task.content}</p>
        <div className="button-row">
            <button className="move-btn"  onClick={() => moveTask(task.id, -1)}>Left</button>
            <button className="move-btn" onClick={() => moveTask(task.id, +1)}>Right</button>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
        </div>

    </div>
    );
}
export default Task;