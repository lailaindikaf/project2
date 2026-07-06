import React from "react";
import { BrowserRouter,Routes, Route } from "react-router-dom";

import Signup from "./Components/Pages/Signup";
import Login from "./Components/Pages/Login";
import Home from "./Components/Pages/Home"; 
import Profile from "./Components/Pages/Profile";
function App() {
  return (
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route path="/home" element={<Home />} />
  <Route path="/profile" element={<Profile />} />
   
</Routes>
</BrowserRouter>
</>

  );
}

export default App;