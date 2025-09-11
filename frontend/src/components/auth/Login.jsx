import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Avatar
} from '@mui/material';
import {
  Business as BusinessIcon,
  Lightbulb as LightbulbIcon,
  Factory as FactoryIcon,
  Login as LoginIcon
} from '@mui/icons-material';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: 'demo',
    selectedRole: 'brand'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const userRoles = [
    {
      value: 'brand',
      label: 'Brand Manager',
      email: 'brand@vaude.com',
      icon: <BusinessIcon />,
      description: 'Cost forecasting, compliance alerts, ROI analysis',
      company: 'Vaude'
    },
    {
      value: 'innovator',
      label: 'Innovation Manager',
      email: 'innovator@fashionforgood.com',
      icon: <LightbulbIcon />,
      description: 'Market trends, innovation opportunities, partnerships',
      company: 'Fashion for Good'
    },
    {
      value: 'supplier',
      label: 'Supplier Manager',
      email: 'supplier@ecofiber.cl',
      icon: <FactoryIcon />,
      description: 'Capacity planning, orders, certifications',
      company: 'EcoFiber Chile'
    }
  ];

  const handleRoleSelect = (role) => {
    const selectedUser = userRoles.find(r => r.value === role);
    setCredentials({
      ...credentials,
      selectedRole: role,
      email: selectedUser.email
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5002'}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password
        }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('user_role', data.user.role);
        localStorage.setItem('user_company', data.user.company);
        onLogin(data.user);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection error. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const selectedUser = userRoles.find(r => r.value === credentials.selectedRole);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl">
          <CardContent className="p-8">
            {/* Header */}
            <Box className="text-center mb-6">
              <Typography variant="h4" className="font-bold text-gray-800 mb-2">
                🏔️ Sustainable Materials
              </Typography>
              <Typography variant="subtitle1" className="text-gray-600">
                Platform for Outdoor Apparel Brands
              </Typography>
            </Box>

            {/* Role Selection */}
            <Box className="mb-6">
              <Typography variant="h6" className="mb-3 text-gray-700">
                Select Your Role
              </Typography>
              <div className="grid gap-3">
                {userRoles.map((role) => (
                  <motion.div
                    key={role.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      className={`cursor-pointer transition-all ${
                        credentials.selectedRole === role.value
                          ? 'ring-2 ring-green-500 bg-green-50'
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => handleRoleSelect(role.value)}
                    >
                      <CardContent className="p-4">
                        <Box className="flex items-center space-x-3">
                          <Avatar className="bg-green-100 text-green-600">
                            {role.icon}
                          </Avatar>
                          <Box className="flex-1">
                            <Typography variant="subtitle1" className="font-semibold">
                              {role.label}
                            </Typography>
                            <Typography variant="caption" className="text-gray-600">
                              {role.company}
                            </Typography>
                            <Typography variant="body2" className="text-gray-500 text-xs">
                              {role.description}
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Box>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                disabled
                variant="outlined"
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                variant="outlined"
              />

              {error && (
                <Alert severity="error" className="mb-4">
                  {error}
                </Alert>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={<LoginIcon />}
                className="bg-green-600 hover:bg-green-700 py-3"
              >
                {loading ? 'Signing In...' : `Sign In as ${selectedUser?.label}`}
              </Button>
            </form>

            {/* Demo Info */}
            <Box className="mt-6 p-4 bg-blue-50 rounded-lg">
              <Typography variant="caption" className="text-blue-800">
                <strong>Demo Platform:</strong> All accounts use password "demo". 
                Each role provides different dashboard views and capabilities.
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;