import React, { useState } from 'react';

function MyComponent(){

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    function addTask(){
        if(newTask.trim().length > 0){
            setTasks(t => [...t, newTask]);
            setNewTask('');
        }
    }

    function addNewTask(e){
        setNewTask(e.target.value);
    }

    function deleteTask(index){
        setTasks(t => t.filter((_, i) => i !== index));
    }

    function moveup(index){
        if(index > 0){
            const updatedTasks = [...tasks];

            [updatedTasks[index - 1], updatedTasks[index]] =
            [updatedTasks[index], updatedTasks[index - 1]];

            setTasks(updatedTasks);
        }
    }

    function movedown(index){
        if(index < tasks.length - 1){
            const updatedTasks = [...tasks];

            [updatedTasks[index + 1], updatedTasks[index]] =
            [updatedTasks[index], updatedTasks[index + 1]];

            setTasks(updatedTasks);
        }
    }

    return(
        <div className="My-to-do-list">
            <h1 className="header">To Do List</h1>

            <input
                className="addtask"
                onChange={addNewTask}
                placeholder="Enter a new Task"
                value={newTask}
                type="text"
            />

            <button className="add" onClick={addTask}>Add Task</button>

            <ol className="tasks">
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}

                        <span className="up" onClick={() => moveup(index)}>⬆ Up</span>

                        <span className="down" onClick={() => movedown(index)}>⬇ Down</span>

                        <span className="delete" onClick={() => deleteTask(index)}>Delete</span>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default MyComponent;