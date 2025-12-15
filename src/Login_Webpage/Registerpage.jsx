import React , { useState } from "react";
import { TextField, Button, Container, Typography, Snackbar } from "@mui/material";
import axios from "axios";


function Registerpage(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [open, setOpen] = useState(false)

    // const handleRegister = async () => {
    //     try{
    //         const response = await axios.post("https://68fdb5317c700772bb11b8eb.mockapi.io/Users_Example" , 
    //             {email, password})
    //         console.log("Register success:" , response.data)
    //         alert("Register Successful")
    //     }
    //     catch(error){
    //         console.log("Registration failed", error)
    //         alert("invalid credentials")
    //     }
    // }

    const handleRegister = async() => {
        await
        axios.post("https://68fdb5317c700772bb11b8eb.mockapi.io/Login", {email, password})
        setOpen(true)
        setEmail("")
        setPassword("")
    }

    return (
        <Container sx={{mt:5}} maxWidth="sm">
            <Typography variant="h5" gutterBottom>
                Register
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
                    onClick={handleRegister}>
                        Register
                    </Button>

                    <Snackbar
                        open={open}
                        autoHideDuration={3000}
                        message="Registered successfully"
                        onClose={()=> setOpen(false)}/>
        </Container>
    )
}
export default Registerpage



