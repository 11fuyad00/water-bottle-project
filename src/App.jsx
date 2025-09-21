
import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles';


const bottlesPromise = fetch('bottle.json').then(res => res.json());

function App() {

  return (
    <>
      


      <h1 className='title'>Buy Awesome Water Bottle</h1>


      <Suspense fallback={<h3>Bottles are loading....</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
 
    </>
  )
}

export default App
