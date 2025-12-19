import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                py: 3,
                px: 2,
                mt: 'auto',
                backgroundColor: '#00008B', // Dark Blue
                color: 'white',
                position: 'fixed',
                bottom: 0,
                width: '100%',
                zIndex: 1000,
            }}
        >
            <Container maxWidth="sm">
                <Typography variant="body2" align="center">
                    {'© '}
                    {new Date().getFullYear()}
                    {'  |  Email:Olympics@gmail.com   |   Address:123 Main St, Anytown, USA'}
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;
