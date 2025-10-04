import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

function Dashboard({ onLogout }) {
    return (
        <div >

            <h2>Welcome to the Dashboard</h2>

            <button onClick={onLogout}> Logout </button>
        </div>
    )
}

function LoginForm({ onLogin }) {
    return (
        <div >

            <h2>Enter the Login Details to login</h2>

            <button onClick={onLogin}> Login </button>
        </div>
    )
}




const Login = () => {

    const [isLoggedIn, setIsLoggedIn] = useState(false);


    function handleLogin() {
        setIsLoggedIn(true);
    }


    function handleLogout() {
        setIsLoggedIn(false);
    }

    useEffect(() => {
        { isLoggedIn ? console.log("You are logged in !!!!!") : console.log("You are logged out !!!!!") }
    }, [isLoggedIn]);


    return (
        <div>

            {isLoggedIn ? (<Dashboard onLogout={handleLogout} />) : (<LoginForm onLogin={handleLogin} />)}

        </div>
    )
}

export default Login