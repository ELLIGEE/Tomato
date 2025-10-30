import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'> 
      <p>Para Uma Melhor Experiencia Baixe o Nosos App <br /> Tomato App</p>
      <div className='app-download-plataforms'>
        <img src={assets.play_store}alt="loja aplitavo google" />
        <img src={assets.app_store} alt="loja aplicativo apple" />
      </div>
    </div>
  )
}

export default AppDownload
