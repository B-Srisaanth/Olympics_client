import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardMedia, CardContent, Box } from '@mui/material';
import axios from 'axios';

const Games = () => {
    const [games, setGames] = useState([]);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const { data } = await axios.get('https://olympics-server.onrender.com/api/games');
                // Requirement: Display exactly 10 games
                setGames(data.slice(0, 10));
            } catch (error) {
                console.error(error);
            }
        };
        fetchGames();
    }, []);

    return (
        <Container maxWidth="xl">
            <Typography variant="h4" sx={{ mb: 4, mt: 4, fontWeight: 'bold', color: 'primary.main', textAlign: 'center' }}>
                Olympic Games
            </Typography>
            <Grid container spacing={4}>
                {games.map((game) => (
                    <Grid item key={game._id} xs={12} sm={6} md={4}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 2, boxShadow: 3 }}>
                            <CardMedia
                                component="img"
                                height="220"
                                image={game.imageUrl}
                                alt={game.eventName}
                            />
                            <CardContent>
                                <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
                                    {game.eventName}
                                </Typography>
                                <Typography variant="subtitle2" color="primary" gutterBottom>
                                    {game.location} • {new Date(game.date).getFullYear()}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                    {game.description && game.description.substring(0, 120)}...
                                </Typography>

                                {game.highlights && game.highlights.length > 0 && (
                                    <Box sx={{ mt: 1 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Highlights:</Typography>
                                        <ul style={{ paddingLeft: '20px', margin: '5px 0', fontSize: '0.875rem', color: '#555' }}>
                                            {game.highlights.map((point, index) => (
                                                <li key={index}>{point}</li>
                                            ))}
                                        </ul>
                                    </Box>
                                )}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
            {games.length === 0 && <Typography align="center" sx={{ mt: 4 }}>No games found.</Typography>}
        </Container>
    );
};

export default Games;
