import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./Authpage";
import Dashboard from "./Dashboard";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={ isLoggedIn ? ( <Navigate to="/dashboard" />) : (<AuthPage setIsLoggedIn={setIsLoggedIn} />)}
        />
        <Route path="/dashboard" element={ isLoggedIn ? (<Dashboard setIsLoggedIn={setIsLoggedIn} />) : (  <Navigate to="/" />)}
        />
      </Routes>
    </Router>
  );
}

