import React from 'react'

const LoginStatus = ({isLoggedIn}) => {
    if (isLoggedIn) {
        return <h1>Welcome back, User!</h1>
    }else{
        return <h1>Please log in</h1>
    }
  
}

export default LoginStatus