import React, { useState } from 'react'

const ProfileEditor = () => {
    const[user,setUser]=useState({name:'',age:0,email:''})
    
  return (
    <div class="container col-4">
        
            <div class="mb-3">
                <label for="" class="form-label">Name</label>
                <input
                    type="text"
                    class="form-control"
                    name=""
                    id=""
                    aria-describedby="helpId"
                    placeholder=""
                    onChange={(e)=>setUser({...user,name:e.target.value})}
                />

                
            </div>
            <div class="mb-3">
                <label for="" class="form-label">Age</label>
                <input
                    type="number"
                    class="form-control"
                    name=""
                    id=""
                    aria-describedby="helpId"
                    placeholder=""
                    onChange={(e)=>setUser({...user,age:e.target.value})}
                />
                
            </div>

            <div class="mb-3">
                <label for="" class="form-label">Email</label>
                <input
                    type="text"
                    class="form-control"
                    name=""
                    id=""
                    aria-describedby="helpId"
                    placeholder=""
                    onChange={(e)=>setUser({...user,email:e.target.value})}
                />
                
            </div>
            
           
            
            <h3>Name:{user.name}</h3>
            <h3>Age:{user.age}</h3>
            <h3>Email:{user.email}</h3>
            
        
    </div>
  )
}

export default ProfileEditor