import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, Chip, Box } from '@mui/material';
import axios from 'axios';

const News = () => {
    const [news, setNews] = useState([]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const { data } = await axios.get('https://olympics-server.onrender.com/api/news');
                setNews(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchNews();
    }, []);

    return (
        <Container maxWidth="xl">
            <Typography variant="h4" sx={{ mb: 4, mt: 4, fontWeight: 'bold', color: 'primary.main', textAlign: 'center' }}>
                Olympic News
            </Typography>
            <Grid container spacing={3}>
                {news.map((item) => (
                    <Grid item key={item._id} xs={12}>
                        <Card sx={{ display: 'flex', mb: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                            <CardContent sx={{ flex: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                    <Typography component="h5" variant="h5">
                                        {item.title}
                                    </Typography>
                                    <Chip label={item.category} color="secondary" size="small" />
                                </Box>
                                <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                                    {new Date(item.date).toLocaleDateString()}
                                </Typography>
                                <Typography variant="body1" paragraph>
                                    {item.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
            {news.length === 0 && <Typography align="center" sx={{ mt: 4 }}>No news articles found.</Typography>}
        </Container>
    );
};

export default News;
