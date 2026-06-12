import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Rentals from "./pages/Rentals";
import About from "./pages/About"
function App() {

const [user,setUser]=useState(null);
  return (
    <>
    

      <Routes>
        <Route path="/" element={<Home  user={user} setUser={setUser}/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/rentals" element={<Rentals />} />
      </Routes>
    </>
  );
}

export default App;