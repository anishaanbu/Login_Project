import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Login_Webpage/App'
import ReactDOM from "react-dom/client"
import { BrowserRouter } from 'react-router-dom'
// import { createRoot } from 'react-dom/client'
// import Counter from './Code_Clarification_part1/Usestate'
// import App from './App.jsx'

// function App() {
//   return(
//     <div> 
//       <Counter/>
//     </div>
//   )

// }
// export default App

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    {/* <Counter/> */}
    <App/>
  </BrowserRouter>
)  
// )


// import React from "react"
// import ReactDOM from "react-dom/client"
// import { BrowserRouter } from "react-router-dom" 
// import App from "./App"


// ReactDOM.createRoot(document.getElementById("root")).render(
//     <BrowserRouter>
//       <App/>
//     </BrowserRouter>
// )

  