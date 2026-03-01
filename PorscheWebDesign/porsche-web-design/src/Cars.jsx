import React from 'react'
import "./css/Cars.css"

function Cars({cars}) {

  const {car_id,brand,model,year,price,image} = cars;  

  return (
    <div>
      <div>
        <img src={image} alt="cars-image" width={576} height={400}/>
        Brand : {brand}
        <br />
        Model : {model}
        <br />
        Year : {year}
        <br />
        Price : {price} $
        <br />
        <br />
        <div style={{
            display:"flex",
            alignContent:"center",
            justifyContent:"center",
        }}>
           <button className='cars-button'>
            Aracı İncele
            </button> 
        </div>
        
      </div>
    </div>
  )
}

export default Cars
