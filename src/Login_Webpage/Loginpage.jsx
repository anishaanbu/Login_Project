import React , { useState } from "react";
import { TextField, Button, Container, Typography, Snackbar } from "@mui/material";
import axios from "axios";


function Loginpage(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [open, setOpen] = useState(false)
    const [error, setError] = useState(false)

    // const handleLogin = async () => {
    //     try{
    //         const response = await axios.post("https://68fdb5317c700772bb11b8eb.mockapi.io/Users_Example" , 
    //             {email, password})
    //         console.log("Login success:" , response.data)
    //         alert("Login Successful")
    //     }
    //     catch(error){
    //         console.log("Login failed", error)
    //         alert("invalid credentials")
    //     }
    // }

    const handleLogin = async () => {
        const res = await
        axios.get("https://68fdb5317c700772bb11b8eb.mockapi.io/Login")

        const user = res.data.find(
            (u) => u.email === email && u.password === password
        )
        if(user){
            setOpen(true)
            setError(false)
        }
        else{
            setError(true)
        }
    }

    return (
        <Container sx={{mt:5}} maxWidth="sm">
            <Typography variant="h5" gutterBottom>
                Login
            </Typography>

            <TextField 
                fullWidth
                label="Email"
                margin="normal"
                value={email}
                onChange={(e) => setEmail(e.target.value)} />

                
            <TextField 
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)} />

                <Button
                    fullWidth
                    variant="contained"
                    sx={{mt:2}}
                    onClick={handleLogin}>
                        Login
                    </Button>

                    <Snackbar
                       open={open}
                       autoHideDuration={3000}
                       message="Login succesful"
                       onClose={() => setOpen(false)}/>
 
                     <Snackbar
                       open={error}
                       autoHideDuration={3000}
                       message="Invalid credentials"
                       onClose={() => setError(false)}/>
        </Container>
    )
}
export default Loginpage



