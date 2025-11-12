import { Outlet } from "react-router-dom"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { SignIn } from "./signUpFolder/SignIn"
import { useState } from "react"
export const AppLayout=()=>{
      const [showLogin,setShowLogin]=useState(false)
    return (
        <>
        {showLogin?<SignIn setShowLogin={setShowLogin}/>:<></>}
        <Navbar setShowLogin={setShowLogin}/>
        <div className="mainContent">
            <Outlet/>
        </div>
        <Footer/>
        </>
    )
}