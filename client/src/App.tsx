


import { Chaicard } from './components/Chaicard.tsx'
import { Counter } from './components/Counter';

function App() {
 return(
  <>
  <div>
    <Chaicard name="Headphones" price={5000} />
    <Chaicard name="Iphone" price={80000} />
  </div>
  <div>
    <Counter/>
  </div>
  </>
 )
}

export default App
