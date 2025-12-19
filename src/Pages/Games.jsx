import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Games = () => {
    return (
        <Container maxWidth="lg">
            <Box sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h3" component="h1" align="center" gutterBottom color="primary">
                    Olympic Games
                </Typography>
                <Typography variant="h6" align="center" color="text.secondary">
                    Explore upcoming and past events.
                </Typography>
                <Box sx={{ mt: 4, height: '400px', bgcolor: '#eee', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography>Games List Placeholder</Typography>
                </Box>
            </Box>
        </Container>
    );
};

export default Games;
