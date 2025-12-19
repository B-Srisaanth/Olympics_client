import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Avatar } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ManageGames = () => {
    const [games, setGames] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentGame, setCurrentGame] = useState(null);
    const [formData, setFormData] = useState({ eventName: '', location: '', date: '', imageUrl: '', description: '', highlights: '' });

    const { user } = useAuth();
    const token = user?.token;

    useEffect(() => {
        fetchGames();
    }, []);

    const fetchGames = async () => {
        try {
            const { data } = await axios.get('http://localhost:5001/api/games');
            setGames(data);
        } catch (error) {
            console.error('Error fetching games:', error);
        }
    };

    const handleOpen = (game = null) => {
        if (game) {
            setCurrentGame(game);
            setFormData({
                eventName: game.eventName,
                location: game.location,
                date: game.date.split('T')[0],
                imageUrl: game.imageUrl,
                description: game.description,
                highlights: game.highlights ? game.highlights.join('\n') : ''
            });
        } else {
            setCurrentGame(null);
            setFormData({ eventName: '', location: '', date: '', imageUrl: '', description: '', highlights: '' });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentGame(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };

    const handleSubmit = async () => {
        const payload = {
            ...formData,
            highlights: formData.highlights.split('\n').filter(line => line.trim() !== '')
        };

        try {
            if (currentGame) {
                await axios.put(`http://localhost:5001/api/games/${currentGame._id}`, payload, config);
            } else {
                await axios.post('http://localhost:5001/api/games', payload, config);
            }
            fetchGames();
            handleClose();
        } catch (error) {
            console.error('Error saving game:', error);
            alert(error.response?.data?.message || 'Error saving game');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this game?')) {
            try {
                await axios.delete(`http://localhost:5001/api/games/${id}`, config);
                fetchGames();
            } catch (error) {
                console.error('Error deleting game:', error);
            }
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1e3a8a' }}>Olympic Games Management</Typography>
                <Button variant="contained" color="secondary" onClick={() => handleOpen()} startIcon={<span>+</span>}>Add New Event</Button>
            </Box>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Logo/Img</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Event Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {games.map((game) => (
                            <TableRow key={game._id} hover>
                                <TableCell>
                                    <Avatar src={game.imageUrl} alt={game.eventName} variant="square" sx={{ width: 50, height: 40, bgcolor: 'transparent' }}>
                                        <Box component="img" src={game.imageUrl} sx={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                    </Avatar>
                                </TableCell>
                                <TableCell sx={{ fontWeight: '500' }}>{game.eventName}</TableCell>
                                <TableCell>{game.location}</TableCell>
                                <TableCell>{new Date(game.date).toLocaleDateString()}</TableCell>
                                <TableCell align="right">
                                    <IconButton color="primary" onClick={() => handleOpen(game)} size="small"><EditIcon /></IconButton>
                                    <IconButton color="error" onClick={() => handleDelete(game._id)} size="small"><DeleteIcon /></IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{currentGame ? 'Edit Game' : 'Add Game'}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        name="eventName"
                        label="Event Name"
                        fullWidth
                        value={formData.eventName}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="location"
                        label="Location"
                        fullWidth
                        value={formData.location}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="date"
                        label="Date"
                        type="date"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        value={formData.date}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="imageUrl"
                        label="Image URL"
                        fullWidth
                        value={formData.imageUrl}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="description"
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="highlights"
                        label="Highlights (One per line)"
                        fullWidth
                        multiline
                        rows={3}
                        value={formData.highlights}
                        onChange={handleChange}
                        helperText="Enter each highlight on a new line"
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default ManageGames;
