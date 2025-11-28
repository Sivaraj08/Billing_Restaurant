import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import Food from './Food3.jpg';
import food from './Food2.jpg';

const Reg = () => {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault(); // Prevents page reload
        alert("Details are Registered");
        navigate("/Login");
    };

    return (
        <div 
            style={{ 
                backgroundImage: `url(${Food})`, // Use the imported image directly
                backgroundSize: 'cover', // Ensure the image covers the entire div
                backgroundPosition: 'center', // Center the image
                width: '100%', // Full width
                height: '100vh' // Full viewport height
            }}
        >
            <Box 
                display="flex" 
                flexDirection="column" 
                alignItems="center" 
                justifyContent="center" 
                height="100vh"
            >
                <Paper 
                    elevation={6} // Increased elevation for a more pronounced shadow
                    sx={{
                        padding: '30px', 
                        maxWidth: '400px', 
                        width: '100%', 
                        backgroundColor: 'rgba(255, 255, 254, 0.8)', // Semi-transparent white
                        backdropFilter: 'blur(1px)', // Adds a blur effect
                        borderRadius: '50px', // Rounded corners
                        border: '2px solid grey', // Orange border
                    }}
                >
                    <Typography 
                        variant="h4" 
                        component="h1" 
                        color="secoundry" 
                        align="center" 
                        gutterBottom
                    >
                        <img src={food} alt='Rain_image' width={18} style={{ marginRight: '10px' }} />
                        Registration
                    </Typography>
                    <form onSubmit={handleLogin}>
                        <Box mb={2}>
                            <TextField 
                                label="Username" 
                                variant="outlined" 
                                fullWidth
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField 
                                label="Email ID" 
                                type="email" 
                                variant="outlined" 
                                fullWidth
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField 
                                label="Password" 
                                type="password" 
                                variant="outlined" 
                                fullWidth
                            />
                        </Box>
                        <Button 
                            type="submit" 
                            variant="contained" 
                            color="secondary"
                            fullWidth
                        >
                            Register
                        </Button>
                    </form>
                </Paper>
            </Box>
        </div>
    );
};

export default Reg;
