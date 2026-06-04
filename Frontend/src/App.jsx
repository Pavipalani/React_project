import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Home from "./components/Home";
import Rentals from "./components/Rentals";

function App() {

const [user,setUser]=useState(null);
  return (
    <>
    

      <Routes>
        <Route path="/" element={<Home  user={user} setUser={setUser}/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/rentals" element={<Rentals />} />
      </Routes>
    </>
  );
}

export default App;