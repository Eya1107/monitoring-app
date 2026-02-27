import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  Box,
  Typography,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  History as HistoryIcon,
  SignalCellular4Bar as Signal4GIcon,
  SignalCellularAlt as Signal5GIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ networkType, setNetworkType }) => {
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Historique', icon: <HistoryIcon />, path: '/history' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          backgroundColor: '#1e293b',
          color: 'white',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" align="center" gutterBottom>
          Network Monitor
        </Typography>
        <Typography variant="body2" align="center" color="gray">
          v1.0.0
        </Typography>
      </Box>
      
      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />
      
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => navigate(item.path)}
              sx={{
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
              }}
            >
              <ListItemIcon sx={{ color: 'white' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />
      
      <List>
        <ListItem disablePadding>
          <ListItemButton
            selected={networkType === '4G'}
            onClick={() => setNetworkType('4G')}
            sx={{
              '&.Mui-selected': {
                backgroundColor: '#1976d2',
                '&:hover': { backgroundColor: '#1565c0' },
              },
            }}
          >
            <ListItemIcon sx={{ color: 'white' }}>
              <Signal4GIcon />
            </ListItemIcon>
            <ListItemText primary="Vue 4G" />
          </ListItemButton>
        </ListItem>
        
        <ListItem disablePadding>
          <ListItemButton
            selected={networkType === '5G'}
            onClick={() => setNetworkType('5G')}
            sx={{
              '&.Mui-selected': {
                backgroundColor: '#1976d2',
                '&:hover': { backgroundColor: '#1565c0' },
              },
            }}
          >
            <ListItemIcon sx={{ color: 'white' }}>
              <Signal5GIcon />
            </ListItemIcon>
            <ListItemText primary="Vue 5G" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;