import React from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';
import { NavLink } from 'react-router-dom';

import backgroundImg from '../assets/background.jpeg';

const Home = () => {
    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundImage: `url(${backgroundImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                textAlign: 'center',
                py: 4,
            }}
        >
            <Container maxWidth="md">
                <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                        fontWeight: 'bold',
                        color: '#C71585', // Dark Pink
                        mb: 2,
                        letterSpacing: '0.2rem',
                    }}
                >
                    OLYMPICS
                </Typography>
                <Typography
                    variant="h4"
                    component="h2"
                    sx={{
                        fontWeight: 'medium',
                        color: '#C71585', // Dark Pink
                        mb: 4,
                        fontSize: { xs: '1.5rem', md: '2.125rem' }
                    }}
                >
                    Global Sports Management Platform
                </Typography>
                <Typography variant="h6" sx={{ color: '#C71585', mb: 4 }}>
                    Celebrating excellence, friendship, and respect.
                    Manage events, track athletes, and stay updated with the latest Olympic news.
                </Typography>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    justifyContent="center"
                >
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        component={NavLink}
                        to="/games"
                        sx={{ px: 4, py: 1.5, borderRadius: '2rem' }}
                    >
                        Explore Games
                    </Button>
                    <Button
                        variant="outlined"
                        color="primary"
                        size="large"
                        component={NavLink}
                        to="/athletes"
                        sx={{ px: 4, py: 1.5, borderRadius: '2rem', borderWidth: 2 }}
                    >
                        View Athletes
                    </Button>
                </Stack>
            </Container>
        </Box>
    );
};

export default Home;
