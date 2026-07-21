import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./views/Home";
import LogInView from "./views/LogInView";
import SignUpView from "./views/SignUpView";
import CardsView from "./views/CardsView";
import Profile from "./views/Profile";
import AddNewCardView from "./views/AddNewCardView";
import EnglishTestView from "./views/EnglishTestView";
import TestResultView from "./views/TestResultView";

import { MessageProvider } from "./components/MessageProvider";
import { useAuth } from "./components/AuthContext";

function App() {
  const { isAuthenticated } = useAuth();
  // const [isAuthenticated, setIsAuthenticated] = useState(isAuthenticated);

  return (
    <BrowserRouter>
      <MessageProvider>
        <Navbar isLoggedIn={isAuthenticated} />
        <Routes>
          <Route
            path="/"
            element={isAuthenticated ? <CardsView /> : <Home />}
          />
          <Route path="/log-in" element={<LogInView />} />
          <Route path="/sign-up" element={<SignUpView />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-new-card" element={<AddNewCardView />} />
          <Route path="/test" element={<EnglishTestView />} />
          <Route path="/test/result" element={<TestResultView />} />
        </Routes>
        <Footer />
      </MessageProvider>
    </BrowserRouter>
  );
}

export default App;
