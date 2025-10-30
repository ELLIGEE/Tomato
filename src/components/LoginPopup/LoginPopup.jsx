import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'

const LoginPopup = ({setShowLogin}) => {

    const [currState,setCurrState] = useState("Login")

  return (
    <div className='login-popup'>
      <form className='login-popup-container'>
        <div className='login-popup-title'>
            <h2>{currState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className='login-popup-inputs'>
            {currState==="Login"?<></>:<input type="text" placeholder='Seu nome'  required/>}
            <input type="email" placeholder='Seu email' required />
            <input type="password" placeholder='Password' required/>
        </div>
        <button>{currState==="Sign Up"?"Crique sua conta":"Login"}</button>
        <div className='login-popup-condition'>
             <input type="checkbox" required />
             <p>Ao continuar, concordo com os termos de uso e a política de privacidade.</p>
        </div>
        {currState==="Login"
        ? <p>Crie uma nova conta?<span onClick={()=>setCurrState("Sign Up")}>Clique Aqui</span></p>
        :<p>Já possui uma conta?<span onClick={()=>setCurrState("Login")}>Entrar Aqui</span></p>
        }
       
        
      </form>
    </div>
  )
}

export default LoginPopup
