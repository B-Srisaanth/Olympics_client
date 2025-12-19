import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';

// Placeholder Layout
import Header from './Components/Header';
import Footer from './Components/Footer';

// Pages
import Home from './Pages/Home';
import Athletes from './Pages/Athletes';
import Games from './Pages/Games';
import News from './Pages/News';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import AdminDashboard from './Pages/AdminDashboard';
import ProtectedRoute from './Components/ProtectedRoute';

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

                        {/* Admin Routes */}
                        <Route element={<ProtectedRoute adminOnly />}>
                            <Route path="/admin" element={<AdminDashboard />} />
                        </Route>
                    </Routes>
                </main>
                <Footer />
            </Router>
        </ThemeProvider>
    );
}

export default App;
