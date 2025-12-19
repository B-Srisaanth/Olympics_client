import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, DialogContent, TextField, DialogActions, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ManageNews = () => {
    const [news, setNews] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentNews, setCurrentNews] = useState(null);
    const [formData, setFormData] = useState({ title: '', category: '', date: '', description: '' });

    const { user } = useAuth();
    const token = user?.token;

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            const { data } = await axios.get('http://localhost:5001/api/news');
            setNews(data);
        } catch (error) {
            console.error('Error fetching news:', error);
        }
    };

    const handleOpen = (item = null) => {
        if (item) {
            setCurrentNews(item);
            setFormData({
                title: item.title,
                category: item.category,
                date: item.date.split('T')[0],
                description: item.description
            });
        } else {
            setCurrentNews(null);
            setFormData({ title: '', category: '', date: '', description: '' });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentNews(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };

    const handleSubmit = async () => {
        try {
            if (currentNews) {
                await axios.put(`http://localhost:5001/api/news/${currentNews._id}`, formData, config);
            } else {
                await axios.post('http://localhost:5001/api/news', formData, config);
            }
            fetchNews();
            handleClose();
        } catch (error) {
            console.error('Error saving news:', error);
            alert(error.response?.data?.message || 'Error saving news');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this news?')) {
            try {
                await axios.delete(`http://localhost:5001/api/news/${id}`, config);
                fetchNews();
            } catch (error) {
                console.error('Error deleting news:', error);
            }
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1e3a8a' }}>News Management</Typography>
                <Button variant="contained" color="secondary" onClick={() => handleOpen()} startIcon={<span>+</span>}>Add News Article</Button>
            </Box>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Date Published</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {news.map((item) => (
                            <TableRow key={item._id} hover>
                                <TableCell sx={{ fontWeight: '500' }}>{item.title}</TableCell>
                                <TableCell>
                                    <Box sx={{
                                        bgcolor: item.category === 'Olympic Updates' ? '#dcfce7' : item.category === 'Sports News' ? '#dbeafe' : '#fef9c3',
                                        color: item.category === 'Olympic Updates' ? '#166534' : item.category === 'Sports News' ? '#1e40af' : '#854d0e',
                                        px: 1.5, py: 0.5, borderRadius: '1rem', display: 'inline-block', fontSize: '0.75rem', fontWeight: '600'
                                    }}>
                                        {item.category}
                                    </Box>
                                </TableCell>
                                <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                                <TableCell align="right">
                                    <IconButton color="primary" onClick={() => handleOpen(item)} size="small"><EditIcon /></IconButton>
                                    <IconButton color="error" onClick={() => handleDelete(item._id)} size="small"><DeleteIcon /></IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{currentNews ? 'Edit News' : 'Add News'}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        name="title"
                        label="Title"
                        fullWidth
                        value={formData.title}
                        onChange={handleChange}
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel>Category</InputLabel>
                        <Select
                            name="category"
                            value={formData.category}
                            label="Category"
                            onChange={handleChange}
                        >
                            <MenuItem value="Sports News">Sports News</MenuItem>
                            <MenuItem value="Player News">Player News</MenuItem>
                            <MenuItem value="Olympic Updates">Olympic Updates</MenuItem>
                        </Select>
                    </FormControl>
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
                        name="description"
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        value={formData.description}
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

export default ManageNews;
