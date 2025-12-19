import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const News = () => {
    return (
        <Container maxWidth="lg">
            <Box sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h3" component="h1" align="center" gutterBottom color="primary">
                    Latest News
                </Typography>
                <Box sx={{ mt: 4, height: '400px', bgcolor: '#eee', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography>News Feed Placeholder</Typography>
                </Box>
            </Box>
        </Container>
    );
};

export default News;
