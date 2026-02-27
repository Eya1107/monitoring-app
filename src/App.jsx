import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';

import Login from './components/auth/Login';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header';
import Dashboard4G from './pages/Dashboard4G';
import Dashboard5G from './pages/Dashboard5G';
import History from './pages/History';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [networkType, setNetworkType] = useState('4G');

  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Login onLogin={() => setIsAuthenticated(true)} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex' }}>
          <Sidebar networkType={networkType} setNetworkType={setNetworkType} />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Header networkType={networkType} />
            <Box sx={{ p: 3 }}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/dashboard" element={
                  networkType === '4G' ? <Dashboard4G /> : <Dashboard5G />
                } />
                <Route path="/history" element={<History />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;