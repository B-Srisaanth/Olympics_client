import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardMedia, CardContent, Box } from '@mui/material';
import axios from 'axios';

const Athletes = () => {
    const [athletes, setAthletes] = useState([]);

    useEffect(() => {
        const fetchAthletes = async () => {
            try {
                const { data } = await axios.get('https://olympics-server.onrender.com/api/athletes');
                setAthletes(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchAthletes();
    }, []);

    return (
        <Container maxWidth="xl">
            <Typography variant="h4" sx={{ mb: 4, mt: 4, fontWeight: 'bold', color: 'primary.main', textAlign: 'center' }}>
                Athletes
            </Typography>
            <Grid container spacing={4} sx={{ display: 'flex' }}>
                {athletes.map((athlete) => (
                    <Grid item key={athlete._id} xs={12} sm={6} md={4} lg={3} sx={{ display: 'flex' }}>
                        <Card
                            sx={{
                                width: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                borderRadius: '1rem',
                                overflow: 'hidden',
                                transition: 'all 0.3s ease-in-out',
                                '&:hover': {
                                    transform: 'scale(1.05)',
                                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                    cursor: 'pointer'
                                }
                            }}
                        >
                            <Box sx={{ height: 300, overflow: 'hidden' }}>
                                <CardMedia
                                    component="img"
                                    image={athlete.imageUrl}
                                    alt={athlete.fullName}
                                    sx={{
                                        height: '100%',
                                        width: '100%',
                                        objectFit: 'cover',
                                        objectPosition: 'top'
                                    }}
                                />
                            </Box>
                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', color: '#C71585' }}>
                                    {athlete.fullName}
                                </Typography>
                                <Typography variant="subtitle1" sx={{ fontWeight: '600', color: 'text.primary' }}>
                                    {athlete.sport}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {athlete.famousFor}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
            {athletes.length === 0 && <Typography align="center" sx={{ mt: 4 }}>No athletes found.</Typography>}
        </Container>
    );
};

export default Athletes;
