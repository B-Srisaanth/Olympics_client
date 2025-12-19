import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position="fixed" sx={{ backgroundColor: '#00008B' }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    {/* Logo */}
                    <Box
                        component="img"
                        sx={{
                            height: 'auto',
                            maxHeight: 60,
                            maxWidth: 150,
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
                        {user && user.role === 'admin' && (
                            <Button
                                component={NavLink}
                                to="/admin"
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
                                Dashboard
                            </Button>
                        )}
                    </Box>

                    {/* Right Links (Login/Signup or Logout) */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        {user ? (
                            <Button
                                onClick={handleLogout}
                                sx={{
                                    my: 2,
                                    ml: 1,
                                    color: 'white',
                                    display: 'block',
                                    transition: 'transform 0.2s',
                                    '&:hover': {
                                        color: 'secondary.main',
                                        backgroundColor: 'rgba(255, 215, 0, 0.1)',
                                        transform: 'scale(1.05)',
                                    },
                                }}
                            >
                                Logout
                            </Button>
                        ) : (
                            ['Login', 'Signup'].map((title) => (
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
                            ))
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Header;
