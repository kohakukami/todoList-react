import { useEffect, useRef, useState } from "react";

function AddTask({addTask}) {
    const [text, setText] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            //Check for '/' OR 'Ctrl + K' (or Cmd + K for Mac users)
            if (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key === "k")) {
                
                //If the user is already typing in an input, don't hijack the focus
                if (document.activeElement.tagName === "INPUT") return;

                e.preventDefault(); // Prevent the '/' from being typed into the box
                inputRef.current.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        
        //Clean up the listener when the component unmounts
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const handleSubmit = event => {
        event.preventDefault();
        if(text.trim() == "") return;

        addTask(text);
        setText("");
    }

    return (
        <form className="add-task-container" onSubmit={handleSubmit}>
            <input  type="text" 
                    ref={inputRef}
                    placeholder="Press '/' to add a task.." 
                    value={text} 
                    onChange={e => setText(e.target.value)}
            />

            <button type="submit" className="add-btn">
                Add Task
            </button>
        </form>
    );
}

export default AddTask;