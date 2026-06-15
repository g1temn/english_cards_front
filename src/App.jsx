import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./views/Home";
import LogInView from "./views/LogInView";
import SignInView from "./views/SignInView";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/log-in" element={<LogInView />} />
        <Route path="/sign-in" element={<SignInView />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
