import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png'; // Using logo.png as requested

const Header = () => {


    return (
        <AppBar position="fixed" sx={{ backgroundColor: '#00008B' }}> {/* Dark Blue */}
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    {/* Logo */}
                    <Box
                        component="img"
                        sx={{
                            height: 'auto',
                            maxHeight: 60, // Adjusted to fit within toolbar
                            maxWidth: 150, // Prevent it from being too wide
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            objectFit: 'contain'
                        }}
                        alt="Olympics Logo"
                        src={logo}
                    />
                    <Typography
                        variant="h6"
                        noWrap
                        component="div"
                        sx={{ mr: 2, display: { xs: 'none', md: 'flex' }, fontWeight: 'bold', letterSpacing: '.1rem' }}
                    >
                        OLYMPICS
                    </Typography>

                    {/* Center Links */}
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 2 }}>
                        {['Home', 'Athletes', 'Olympic Games', 'News'].map((title) => {
                            const path = title === 'Home' ? '/' : title === 'Olympic Games' ? '/games' : `/${title.toLowerCase().replace(' ', '')}`;
                            return (
                                <Button
                                    key={title}
                                    component={NavLink}
                                    to={path}
                                    sx={{
                                        my: 2,
                                        color: 'white',
                                        display: 'block',
                                        transition: 'transform 0.2s',
                                        '&.active': {
                                            color: 'secondary.main',
                                            fontWeight: 'bold',
                                        },
                                        '&:hover': {
                                            color: 'secondary.main',
                                            backgroundColor: 'rgba(255, 215, 0, 0.1)',
                                            transform: 'scale(1.05)',
                                        },
                                    }}
                                >
                                    {title}
                                </Button>
                            );
                        })}
                    </Box>

                    {/* Right Links (Login/Signup) */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        {['Login', 'Signup'].map((title) => (
                            <Button
                                key={title}
                                component={NavLink}
                                to={`/${title.toLowerCase()}`}
                                sx={{
                                    my: 2,
                                    ml: 1,
                                    color: 'white',
                                    display: 'block',
                                    transition: 'transform 0.2s',
                                    '&.active': {
                                        color: 'secondary.main',
                                        fontWeight: 'bold',
                                    },
                                    '&:hover': {
                                        color: 'secondary.main',
                                        backgroundColor: 'rgba(255, 215, 0, 0.1)',
                                        transform: 'scale(1.05)',
                                    },
                                }}
                            >
                                {title}
                            </Button>
                        ))}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Header;
