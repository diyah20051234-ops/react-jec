import React from 'react'

import { Routes,Route,Link,BrowserRouter} from 'react-router-dom'
import Homepage from './component/Homepage'
import Aboutpage from './component/Aboutpage'
import Contactpage from './component/Contactpage'


const App = () => {
  return (
    <>
<BrowserRouter>
<nav>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>

</nav>

<Routes>
  <Route path="/" element={<Homepage></Homepage>} />
  <Route path="/about" element={<Aboutpage></Aboutpage>} />
  <Route path="/contact" element={<Contactpage></Contactpage>} />
</Routes>
</BrowserRouter>
    </>
  )
}

export default App