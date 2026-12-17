
import { useState } from 'react'
import './ToDoList.css'

export default function ToDoList() {
    const [tasks,setTasks]=useState([])
    const [inputValue,setInputValue]=useState("")

    function addTask(){
        setTasks([...tasks,inputValue])
        setInputValue("")
    }

    function deleteTask(index){
        setTasks(tasks.filter((items,i)=>i!==index))
    }

    return (
        <div className="todo-container">
            <h1 className="todo-title">To Do List</h1>

            <input
                className="todo-input"
                onChange={(e)=>{setInputValue(e.target.value)}}
                value={inputValue}
                type='text'
                placeholder='Add New Task'
            />

            <button className="add-btn" onClick={addTask}>
                Add Task
            </button>

            <ul className="tasks-list">
                {
                    tasks.map((task,index)=>{
                        return (
                            <li className="task-item" key={index}>
                                <span className="task-text">{task}</span>
                                <button
                                    className="delete-btn"
                                    onClick={()=>deleteTask(index)}
                                >
                                    Delete Task
                                </button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
