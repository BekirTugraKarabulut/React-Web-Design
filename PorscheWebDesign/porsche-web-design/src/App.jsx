import './App.css'
import Cars from './Cars'
import Headers from './Headers'
import {cars} from "./data"
import "./css/Cars.css"
import Footer from './Footer'

function App() {
  
  return (
    <div>
      <div>
        <Headers/>
      </div>
      <div className='cars-list'>
        {
          cars.map((cars) => (
            <Cars key={cars.car_id} cars={cars}/>
          ))
        }
      </div>
      <br /><br /><br />
      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default App
