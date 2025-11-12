import { useState } from "react"
import { RxCross1 } from "react-icons/rx";
export const SignIn = ({setShowLogin}) => {
    const [curState,setCurState]=useState("Login")
    return (
        <div className="signInContainer">
            <div className="container">
             <form className="sign">
                <div className="signInUpper">
                    <h2>{curState}</h2>
                    <i><RxCross1 onClick={()=>setShowLogin(false)}/></i>
                </div>
                <div className="signUpInputs">
                    {curState==="Login"?"": <input type="text" name="username" placeholder="Enter your name" required autoComplete="off" />}
                    <input type="email" name="email" placeholder="Enter your email" required autoComplete="off" />
                    <input type="password" name="password" placeholder="Enter your password" required autoComplete="off" />
                <button>{curState==="Login"?"Login":"Create account"}</button>
                </div>
                <div className="inputCheckbox">
                    <input type="checkbox" required />
                 <p>By continuing, i agree to the terms of use & privacy policy</p>
                </div>
                {curState==="Login"? <p>Create a new account? <span onClick={()=>setCurState("Sign Up")}>click here</span></p>:  <p>Already have an account? <span onClick={()=>setCurState("Login")}>Login here</span></p>}
                
             </form>
            </div>
        </div>
    )
}