import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Avatar } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ManageAthletes = () => {
    const [athletes, setAthletes] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentAthlete, setCurrentAthlete] = useState(null);
    const [formData, setFormData] = useState({ fullName: '', famousFor: '', sport: '', imageUrl: '' });

    const { user } = useAuth();
    const token = user?.token;

    useEffect(() => {
        fetchAthletes();
    }, []);

    const fetchAthletes = async () => {
        try {
            const { data } = await axios.get('http://localhost:5001/api/athletes');
            setAthletes(data);
        } catch (error) {
            console.error('Error fetching athletes:', error);
        }
    };

    const handleOpen = (athlete = null) => {
        if (athlete) {
            setCurrentAthlete(athlete);
            setFormData({ fullName: athlete.fullName, famousFor: athlete.famousFor, sport: athlete.sport, imageUrl: athlete.imageUrl });
        } else {
            setCurrentAthlete(null);
            setFormData({ fullName: '', famousFor: '', sport: '', imageUrl: '' });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentAthlete(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const handleSubmit = async () => {
        try {
            if (currentAthlete) {
                await axios.put(`http://localhost:5001/api/athletes/${currentAthlete._id}`, formData, config);
            } else {
                await axios.post('http://localhost:5001/api/athletes', formData, config);
            }
            fetchAthletes();
            handleClose();
        } catch (error) {
            console.error('Error saving athlete:', error);
            alert(error.response?.data?.message || 'Error saving athlete');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this athlete?')) {
            try {
                await axios.delete(`http://localhost:5001/api/athletes/${id}`, config);
                fetchAthletes();
            } catch (error) {
                console.error('Error deleting athlete:', error);
            }
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1e3a8a' }}>Athletes Management</Typography>
                <Button variant="contained" color="secondary" onClick={() => handleOpen()} startIcon={<span>+</span>}>Add New Athlete</Button>
            </Box>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Image</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Full Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Sport</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Famous For</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {athletes.map((athlete) => (
                            <TableRow key={athlete._id} hover>
                                <TableCell>
                                    <Avatar src={athlete.imageUrl} alt={athlete.fullName} variant="rounded" sx={{ width: 50, height: 50 }} />
                                </TableCell>
                                <TableCell sx={{ fontWeight: '500' }}>{athlete.fullName}</TableCell>
                                <TableCell>{athlete.sport}</TableCell>
                                <TableCell sx={{ maxWidth: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {athlete.famousFor}
                                </TableCell>
                                <TableCell align="right">
                                    <IconButton color="primary" onClick={() => handleOpen(athlete)} size="small"><EditIcon /></IconButton>
                                    <IconButton color="error" onClick={() => handleDelete(athlete._id)} size="small"><DeleteIcon /></IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{currentAthlete ? 'Edit Athlete' : 'Add Athlete'}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        name="fullName"
                        label="Full Name"
                        fullWidth
                        value={formData.fullName}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="famousFor"
                        label="Famous For"
                        fullWidth
                        value={formData.famousFor}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="sport"
                        label="Sport"
                        fullWidth
                        value={formData.sport}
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
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default ManageAthletes;
