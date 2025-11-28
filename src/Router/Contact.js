import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';

const Contact = () => {
    const navigate = useNavigate();

    const homepage = (e) => {
        e.preventDefault(); // Prevents page reload
        alert("Thank you for booking");
        navigate("/");
    };

    return (
        <Box 
            display="flex" 
            flexDirection="column" 
            alignItems="center" 
            justifyContent="center" 
            height="100vh"
            bgcolor="background.default"
        >
            <Paper elevation={3} style={{ padding: '30px', maxWidth: '400px', width: '100%' }}>
                <Typography variant="h4" component="h1" color="primary" align="center" gutterBottom>
                    Contact Us!!!
                </Typography>
                <form onSubmit={homepage}>
                    <Box mb={2}>
                        <TextField 
                            label="Name" 
                            variant="outlined" 
                            fullWidth
                            required
                        />
                    </Box>
                    <Box mb={2}>
                        <TextField 
                            label="Address" 
                            variant="outlined" 
                            fullWidth
                            required
                        />
                    </Box>
                    <Box mb={2}>
                        <TextField 
                            label="Phone Number" 
                            type="tel" 
                            variant="outlined" 
                            fullWidth
                            required
                        />
                    </Box>
                    <Button 
                        type="submit" 
                        variant="contained" 
                        color="secondary"
                        fullWidth
                    >
                        Back to Home
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default Contact;
