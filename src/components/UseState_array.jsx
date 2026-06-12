import React from 'react'
import { useState } from 'react'

const UseState_array = () => {
    const[emps,setEmps]=useState([])
    const[name,setName]=useState('')
    const[sal,setSal]=useState(0)
    const addEmp=()=>{
        setEmps([
        ...emps ,
        {id:emps.length+1,
        ename:name,
        esal:sal}
      ])
    }
  return (
    <div>
      <input type="text" onChange={(e)=>{
        setName(e.target.value)
      }} />
      <input type="number" onChange={(e)=>{
        setSal(e.target.value)
      }} />
      <button onClick={addEmp}> ADD EMP</button>
      <ul>
        {
          emps.map((emp)=>(
            <li key={emp.id}>
              ID: {emp.id}  -  Name: {emp.ename} -  Salary: {emp.esal}
            </li>
          ))
        }
      </ul>
      
    </div>
  )
}

export default UseState_array
