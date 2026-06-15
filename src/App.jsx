import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './views/Home'
import LogInView from './views/LogInView'
import SignInView from './views/SignInView'

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <LogInView />
      <SignInView />
      <Footer />
    </>
  )
}

export default App