import React from 'react'

const UserCard = ({name,email}) => {
  return (
    
        <div
            className="container d-flex justify-content-center my-3"
        >
            <div className="card col-3 ">
                        <div className="card-body">
                            <h4 className="card-title">Name:{name}</h4>
                            <p className="card-text">Email:{email}</p>
                        </div>
                    </div>
            
        </div>
        
    
  )
}

export default UserCard