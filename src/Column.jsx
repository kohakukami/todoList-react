import Task from './Task'
function Collumn({name, tasks, moveTask, deleteTask}) {
    return (
        <div className='column'>
            <h2 className='category'>{name.toUpperCase()}</h2>
            {tasks
            .filter(t => t.status === name)
            .map(t => (
                <Task task={t} moveTask={moveTask} deleteTask={deleteTask}/>
            ))}
        </div>
    );
}
export default Collumn;