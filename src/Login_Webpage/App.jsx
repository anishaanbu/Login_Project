import React from "react";
import { Routes , Route } from "react-router-dom";
import Homepage from "./Homepage"
import Loginpage from "./Loginpage"
import Registerpage from "./Registerpage"


function App(){
    return(
        <Routes>
                <Route path="/" element={<Homepage/>} />
                <Route path="/login" element={<Loginpage/>} />
                <Route path="/register" element={<Registerpage/>} /> 
        </Routes>
    )
}
export default App