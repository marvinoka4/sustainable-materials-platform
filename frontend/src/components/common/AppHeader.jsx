import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Chip,
  IconButton,
  Divider
} from '@mui/material';
import {
  Logout as LogoutIcon,
  AccountCircle as AccountCircleIcon,
  SwapHoriz as SwapHorizIcon,
  Business as BusinessIcon,
  Lightbulb as LightbulbIcon,
  Factory as FactoryIcon
} from '@mui/icons-material';

const AppHeader = ({ user, onLogout, onSwitchRole }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [roleMenuAnchor, setRoleMenuAnchor] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleRoleMenuOpen = (event) => {
    setRoleMenuAnchor(event.currentTarget);
  };

  const handleRoleMenuClose = () => {
    setRoleMenuAnchor(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    onLogout();
  };

  const handleSwitchRole = (newRole, email) => {
    handleRoleMenuClose();
    onSwitchRole(newRole, email);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'brand':
        return <BusinessIcon />;
      case 'innovator':
        return <LightbulbIcon />;
      case 'supplier':
        return <FactoryIcon />;
      default:
        return <AccountCircleIcon />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'brand':
        return 'primary';
      case 'innovator':
        return 'secondary';
      case 'supplier':
        return 'success';
      default:
        return 'default';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'brand':
        return 'Brand Manager';
      case 'innovator':
        return 'Innovation Manager';
      case 'supplier':
        return 'Supplier Manager';
      default:
        return 'User';
    }
  };

  const availableRoles = [
    {
      role: 'brand',
      email: 'brand@vaude.com',
      company: 'Vaude',
      label: 'Brand Manager'
    },
    {
      role: 'innovator',
      email: 'innovator@fashionforgood.com',
      company: 'Fashion for Good',
      label: 'Innovation Manager'
    },
    {
      role: 'supplier',
      email: 'supplier@ecofiber.cl',
      company: 'EcoFiber Chile',
      label: 'Supplier Manager'
    }
  ];

  return (
    <AppBar position="static" className="bg-gradient-to-r from-green-600 to-blue-600">
      <Toolbar>
        {/* Logo and Title */}
        <Box className="flex items-center flex-1">
          <Typography variant="h6" className="font-bold text-white mr-4">
            🏔️ Sustainable Materials Platform
          </Typography>
          <Chip
            label="Enterprise Demo"
            size="small"
            className="bg-white/20 text-white"
          />
        </Box>

        {/* User Info and Actions */}
        <Box className="flex items-center space-x-3">
          {/* Current Role */}
          <Chip
            icon={getRoleIcon(user?.role)}
            label={getRoleLabel(user?.role)}
            color={getRoleColor(user?.role)}
            variant="filled"
          />

          {/* Company */}
          <Typography variant="body2" className="text-white/90 hidden md:block">
            {user?.company}
          </Typography>

          {/* Switch Role Button */}
          <Button
            startIcon={<SwapHorizIcon />}
            onClick={handleRoleMenuOpen}
            variant="outlined"
            size="small"
            sx={{
              color: 'white',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(255, 255, 255, 0.5)',
                color: 'white'
              }
            }}
          >
            Switch Role
          </Button>

          {/* User Menu */}
          <IconButton
            onClick={handleMenuOpen}
            className="text-white"
          >
            <Avatar className="bg-white/20 text-white w-8 h-8">
              {user?.company?.charAt(0) || 'U'}
            </Avatar>
          </IconButton>
        </Box>

        {/* User Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem disabled>
            <Box>
              <Typography variant="subtitle2">{user?.company}</Typography>
              <Typography variant="caption" className="text-gray-500">
                {user?.email}
              </Typography>
            </Box>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <LogoutIcon className="mr-2" />
            Logout
          </MenuItem>
        </Menu>

        {/* Role Switch Menu */}
        <Menu
          anchorEl={roleMenuAnchor}
          open={Boolean(roleMenuAnchor)}
          onClose={handleRoleMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem disabled>
            <Typography variant="subtitle2">Switch to Different Role</Typography>
          </MenuItem>
          <Divider />
          {availableRoles.map((roleOption) => (
            <MenuItem
              key={roleOption.role}
              onClick={() => handleSwitchRole(roleOption.role, roleOption.email)}
              disabled={roleOption.role === user?.role}
            >
              <Box className="flex items-center w-full">
                <Avatar className="mr-3 w-8 h-8">
                  {getRoleIcon(roleOption.role)}
                </Avatar>
                <Box>
                  <Typography variant="body2">{roleOption.label}</Typography>
                  <Typography variant="caption" className="text-gray-500">
                    {roleOption.company}
                  </Typography>
                </Box>
              </Box>
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default AppHeader;