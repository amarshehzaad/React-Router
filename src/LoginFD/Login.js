import React, { useState } from "react";
function Login() {

    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [userErr, setUserErr] = useState(false);
    const [passwordErr, setPaswwordErr] = useState(false);

    function LoginHandle(e) {
       {
        if(user.length<3 || password.length<3)
        {
            alert("type correct vale")
        }else
        {
            alert("all good")
        }
       } 
        e.preventDefault();
    }

    function UserHandler(e) {
        let item = e.target.value
        if (item.length < 3) {
            setUserErr(true)
        }
        else {
            setUserErr(false)
        }
        setUser(item)
        console.warn(e.target.value)
    }

    function PasswordHandler(e) {
        let item = e.target.value
        if (item.length < 3) {
            setPaswwordErr(true)
        }
        else {
            setPaswwordErr(false)
        }
        setPassword(item)
        console.warn(e.target.value)
    }

    return (
        <div >
            <h1> Login Form Validation </h1>
            <form onSubmit={LoginHandle}>
                <input type="text" placeholder="Enter Your Name" onChange={UserHandler} />
                {userErr ? <span> user not Valid </span> : ""}
                <br /> <br />
                <input type="text" placeholder="Enter Your Password" onChange={PasswordHandler} />
                {passwordErr ? <span>password not Valid </span> : ""}
                <br /> <br />
                <button type="Submit"> Login </button>
            </form>
        </div>
    )
}
export default Login;