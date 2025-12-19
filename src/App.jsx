import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';

// Placeholder Layout
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Athletes from './pages/Athletes';
import Games from './pages/Games';
import News from './pages/News';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Router>
                <Header />
                <main style={{ minHeight: 'calc(100vh - 128px)', paddingTop: '80px', paddingBottom: '2rem' }}>
                    {/* 128px is roughly header + footer height, adjustments might be needed */}
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/athletes" element={<Athletes />} />
                        <Route path="/games" element={<Games />} />
                        <Route path="/news" element={<News />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                    </Routes>
                </main>
                <Footer />
            </Router>
        </ThemeProvider>
    );
}

export default App;
