import React, { useState } from 'react'

const ToDoList = () => {
    const[list,setList]=useState([])
    const[todo,setTodo]=useState('')
    const add=()=>{
        setList([
            ...list,
            todo
        ])
    }
  return (
    <div>
        <input type="text" onChange={(e)=>setTodo(e.target.value)} />
        <button onClick={add}>add</button>
        <ul>{
            list.map((i)=>(
            <li>{i}</li>
            ))
            }</ul>
    </div>
  )
}

export default ToDoList