import React from 'react'
import { useState } from 'react'

const UseState_Object = () => {
    const[user,setUser]=useState({uname:'',upass:''})
  return (
    <div><input type="text" onChange={(e)=>setUser({...user,uname:e.target.value})} />
            <input type="text"onChange={(e)=>setUser({...user,upass:e.target.value})} />
            <h3> Username :{user.uname}  - Password : {user.upass}</h3>
    </div>
  )
}

export default UseState_Object
