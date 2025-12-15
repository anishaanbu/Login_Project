import React from "react";
import { Button, Typography, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";


function Homepage(){
    const navigate = useNavigate()

    return(
        <Container sx={{mt:5}}>
            <Typography variant="h4" gutterBottom>
                Homepage
            </Typography>

            <Button variant="contained" sx={{mr:2}} 
            onClick={() => navigate("/login")}>Login</Button>

            <Button variant="outlined" 
            onClick={() => navigate("/register")}>Register</Button>
        </Container>
    )
}
export default Homepage