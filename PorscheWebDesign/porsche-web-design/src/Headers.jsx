import React from 'react'
import Porsche from "./images/porsche-logo.png"
import "./css/Header.css"

function Headers() {

  return (
    <div className='header'>
        <div className='header-logo'>
            <img src={Porsche} alt="porsche-logo" width={200} height={180} />
        </div>
        <div className='header-butons'>
            <button className='header-buton1'>
                Ana Sayfa
            </button>
            <button className='header-buton2'>
                Arabalar
            </button>
            <button className='header-buton3'>
                Galeri
            </button>
            <button className='header-buton4'>
                Hakkımızda
            </button>
        </div>
    </div>
  )

}

export default Headers
