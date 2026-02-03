import { useEffect, useState } from "react";
import Column from './Column'
import AddTask from './AddTask'
import './App.css';

function Board() {
    const [tasks, setTasks] = useState(() =>
        {
            const saved = localStorage.getItem("kanban-save");
            return saved ? JSON.parse(saved) : [{id: Date.now(), content: "Welcome!", status: "todo"}];
        }
    )

    const [theme, setTheme] = useState(() =>
        {
            const saved = localStorage.getItem("kanban-theme");
            return saved ? saved : "latte";
        });

    useEffect(() => 
        {
        //This applies the class to the <body> tag itself
            localStorage.setItem("kanban-theme", theme)
            document.body.className = theme;
         }, [theme]);


    useEffect(() => 
        {
        //fetching tasks from local storage
            localStorage.setItem("kanban-save", JSON.stringify(tasks));
        },[tasks]);


    const moveTask = (id, direction) => {
        const statusOrder = ["todo", "doing", "done"];
        
        setTasks(prevTasks => prevTasks.map(t => {
            if (t.id === id) {
                const currentIndex = statusOrder.indexOf(t.status);
                const nextIndex = Math.max(0, Math.min(2, currentIndex + direction));
                return { ...t, status: statusOrder[nextIndex] };
            }
            return t;
        }));
    };

    const addTask = (content) => {
        const newTask = {
            id: Date.now(),
            content: content,
            status: "todo"
        };
        setTasks(tasks => [...tasks, newTask]);
    };

    const deleteTask = (id) => {
        setTasks(tasks => tasks.filter(t => t.id !== id));
    };

    const switchTheme = () => {
        setTheme (prev => prev == "mocha" ? "latte" : "mocha");
    };

    return (
        <>
        <div className="board-container">
            <AddTask addTask={addTask}/>

            <div className="board-layout">
                <Column name="todo" tasks={tasks} moveTask={moveTask} deleteTask={deleteTask}/>
                <Column name="doing" tasks={tasks} moveTask={moveTask} deleteTask={deleteTask}/>
                <Column name="done" tasks={tasks} moveTask={moveTask} deleteTask={deleteTask}/>
            </div>
        </div>
        </>
    );
}

export default Board;