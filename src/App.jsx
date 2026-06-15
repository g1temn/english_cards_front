import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './views/Home'
import LogInView from './views/LogInView'

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <LogInView />
      <Footer />
    </>
  )
}

export default App