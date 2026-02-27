import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  AccountCircle,
  Notifications,
  Refresh,
} from '@mui/icons-material';

const Header = ({ networkType }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Tableau de bord {networkType}
        </Typography>
        
        <Chip
          label={`Mode: ${networkType}`}
          color={networkType === '5G' ? 'secondary' : 'primary'}
          size="small"
          sx={{ mr: 2 }}
        />
        
        <IconButton color="inherit">
          <Refresh />
        </IconButton>
        
        <IconButton color="inherit">
          <Notifications />
        </IconButton>
        
        <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
          <AccountCircle />
        </IconButton>
        
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem>Profil</MenuItem>
          <MenuItem>Paramètres</MenuItem>
          <MenuItem>Déconnexion</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;