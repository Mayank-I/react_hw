import React, { useState } from 'react'

const Form1 = () => {
    const[data,setData]=useState({fname:'',email:'',message:''})
    const[submitted,setSubmit]=useState(false)
    const handleSubmit=(e)=>{
        e.preventDefault();
        setSubmit(true)
       
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div className="form-floating mb-3">
                <input
                    type="text"
                    className="form-control"
                    name=""
                    id="formId1"
                    placeholder=""
                    onChange={(e)=>setData({...data,fname:e.target.value})}

                />
                <label htmlFor="formId1">Full Name</label>
            </div>

            <div className="form-floating mb-3">
                <input
                    type="text"
                    className="form-control"
                    name="email"
                    id="formId1"
                    placeholder=""
                    onChange={(e)=>setData({...data,email:e.target.value})}
                />
                <label htmlFor="formId1">Email</label>
            </div>
                        
            <div className="mb-3">
                <label htmlFor="" className="form-label">Message</label>
                <textarea className="form-control" name="message" id="" rows="3"
                onChange={(e)=>setData({...data,message:e.target.value})}></textarea>
            </div>
            
            <button
                type="submit"
                className="btn btn-primary"
            >
                Submit
            </button>
            
        </form>
        {submitted&&(
            <>
            <h3>Full Name: {data.fname}</h3>
            <h3>Email: {data.email}</h3>
            <h3>Message: {data.message}</h3>
            </>
        )  
        }
         
    </div>
  )
}

export default Form1