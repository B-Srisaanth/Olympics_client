import React, { useState } from 'react';
import { Container, Typography, Box, Tabs, Tab, Paper, AppBar, Toolbar, Button, Avatar } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import ManageAthletes from '../Dashboard/ManageAthletes';
import ManageGames from '../Dashboard/ManageGames';
import ManageNews from '../Dashboard/ManageNews';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [value, setValue] = useState(0);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Box sx={{ flexGrow: 1, backgroundColor: '#f5f5f5', minHeight: '100vh', pb: 4 }}>
            <AppBar position="static" sx={{ backgroundColor: '#1e3a8a', mb: 4 }}>
                <Toolbar>
                    <DashboardIcon sx={{ mr: 2 }} />
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                        Olympics Admin Management
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="body1" sx={{ display: { xs: 'none', sm: 'block' } }}>
                            Welcome, {user?.name || 'Admin'}
                        </Typography>
                        <Avatar sx={{ bgcolor: 'secondary.main' }}>A</Avatar>
                        <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
                            Logout
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>

            <Container maxWidth="xl">
                <Paper elevation={4} sx={{ borderRadius: '1rem', overflow: 'hidden' }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white' }}>
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            variant="fullWidth"
                            indicatorColor="primary"
                            textColor="primary"
                            aria-label="admin dashboard tabs"
                        >
                            <Tab label="Athletes Management" sx={{ fontWeight: 'bold', py: 2 }} />
                            <Tab label="Games Management" sx={{ fontWeight: 'bold', py: 2 }} />
                            <Tab label="News Management" sx={{ fontWeight: 'bold', py: 2 }} />
                        </Tabs>
                    </Box>

                    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'white' }}>
                        {value === 0 && <ManageAthletes />}
                        {value === 1 && <ManageGames />}
                        {value === 2 && <ManageNews />}
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default AdminDashboard;
