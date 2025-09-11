import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import {
  Factory as FactoryIcon,
  Assignment as AssignmentIcon,
  VerifiedUser as VerifiedUserIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  Assessment as AssessmentIcon,
  LocalShipping as LocalShippingIcon,
  Star as StarIcon
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const SupplierDashboard = () => {
  const [loading, setLoading] = useState(false);

  const userCompany = localStorage.getItem('user_company') || 'EcoFiber Chile';

  // Order pipeline data
  const orderPipeline = [
    {
      id: 'ORD-001',
      brand: 'Vaude',
      material: 'Recycled Cotton Premium',
      quantity: 5000,
      status: 'In Production',
      delivery: '2025-02-15',
      value: '$19,250'
    },
    {
      id: 'ORD-002',
      brand: 'Haglöfs',
      material: 'rPET Ripstop',
      quantity: 3000,
      status: 'Planning',
      delivery: '2025-03-01',
      value: '$8,850'
    },
    {
      id: 'ORD-003',
      brand: 'Outdoor Brand A',
      material: 'Cotton-Hemp Blend',
      quantity: 2500,
      status: 'Quality Check',
      delivery: '2025-01-28',
      value: '$10,500'
    },
    {
      id: 'ORD-004',
      brand: 'Mountain Co.',
      material: 'Recycled Polyester Fleece',
      quantity: 4000,
      status: 'Shipped',
      delivery: '2025-01-20',
      value: '$13,800'
    }
  ];

  // Capacity utilization data
  const capacityData = [
    { month: 'Jan', utilized: 78, available: 100 },
    { month: 'Feb', utilized: 85, available: 100 },
    { month: 'Mar', utilized: 92, available: 100 },
    { month: 'Apr', utilized: 88, available: 100 },
    { month: 'May', utilized: 95, available: 100 },
    { month: 'Jun', utilized: 90, available: 100 }
  ];

  // Certification status
  const certifications = [
    {
      name: 'GOTS',
      status: 'Active',
      expiry: '2025-12-31',
      progress: 100,
      color: '#4CAF50'
    },
    {
      name: 'GRS',
      status: 'Active',
      expiry: '2025-08-15',
      progress: 100,
      color: '#4CAF50'
    },
    {
      name: 'OCS',
      status: 'Renewal',
      expiry: '2025-03-20',
      progress: 75,
      color: '#FF9800'
    },
    {
      name: 'bluesign',
      status: 'Pending',
      expiry: '2025-06-30',
      progress: 45,
      color: '#2196F3'
    }
  ];

  // Quality metrics
  const qualityMetrics = [
    { metric: 'Defect Rate', value: 0.8, target: 1.0, unit: '%' },
    { metric: 'On-time Delivery', value: 96.5, target: 95.0, unit: '%' },
    { metric: 'Customer Satisfaction', value: 4.7, target: 4.5, unit: '/5' },
    { metric: 'Sustainability Score', value: 92, target: 90, unit: '/100' }
  ];

  // Revenue projection
  const revenueData = [
    { month: 'Jan', revenue: 180, forecast: 175 },
    { month: 'Feb', revenue: 220, forecast: 210 },
    { month: 'Mar', revenue: 280, forecast: 270 },
    { month: 'Apr', revenue: 250, forecast: 260 },
    { month: 'May', revenue: 320, forecast: 310 },
    { month: 'Jun', forecast: 350 }
  ];

  // Material production breakdown
  const materialBreakdown = [
    { name: 'Recycled Cotton', value: 45, color: '#4CAF50' },
    { name: 'Recycled Polyester', value: 30, color: '#2196F3' },
    { name: 'Blends', value: 20, color: '#FF9800' },
    { name: 'Other', value: 5, color: '#9E9E9E' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Production': return 'primary';
      case 'Planning': return 'secondary';
      case 'Quality Check': return 'warning';
      case 'Shipped': return 'success';
      default: return 'default';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Box className="flex items-center justify-between mb-4">
          <Box>
            <Typography variant="h4" className="font-bold text-gray-800">
              🏭 Supplier Dashboard
            </Typography>
            <Typography variant="subtitle1" className="text-gray-600">
              {userCompany} - Production & Operations Management
            </Typography>
            <Typography variant="caption" className="text-green-600 font-semibold">
              Viewing as: Supplier Manager • Operations & Capacity Focus
            </Typography>
          </Box>
          <Chip 
            label="Supplier Manager" 
            color="success" 
            icon={<FactoryIcon />}
          />
        </Box>
      </motion.div>

      <Grid container spacing={3}>
        {/* Key Metrics */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Grid container spacing={2}>
              {qualityMetrics.map((metric, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card>
                    <CardContent className="text-center">
                      <Typography variant="h4" className={`font-bold ${metric.value >= metric.target ? 'text-green-600' : 'text-orange-600'}`}>
                        {metric.value}{metric.unit}
                      </Typography>
                      <Typography variant="body2" className="text-gray-600">
                        {metric.metric}
                      </Typography>
                      <Typography variant="caption" className="text-gray-500">
                        Target: {metric.target}{metric.unit}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Grid>

        {/* Order Pipeline */}
        <Grid item xs={12} lg={8}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <AssignmentIcon className="mr-2 text-blue-600" />
                  Order Pipeline
                </Typography>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Order ID</TableCell>
                        <TableCell>Brand</TableCell>
                        <TableCell>Material</TableCell>
                        <TableCell>Quantity (kg)</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Delivery</TableCell>
                        <TableCell>Value</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {orderPipeline.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono">{order.id}</TableCell>
                          <TableCell>{order.brand}</TableCell>
                          <TableCell>{order.material}</TableCell>
                          <TableCell>{order.quantity.toLocaleString()}</TableCell>
                          <TableCell>
                            <Chip 
                              label={order.status} 
                              color={getStatusColor(order.status)}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>{order.delivery}</TableCell>
                          <TableCell className="font-semibold">{order.value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Box className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <Typography variant="body2" className="text-blue-800">
                    <strong>Total Pipeline Value:</strong> $52,400 | <strong>Average Lead Time:</strong> 28 days
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Capacity Utilization */}
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full">
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <TrendingUpIcon className="mr-2 text-green-600" />
                  Capacity Utilization
                </Typography>

                <Box className="mb-4">
                  <Typography variant="h3" className="font-bold text-green-600">
                    78%
                  </Typography>
                  <Typography variant="body2" className="text-gray-600">
                    Current Month
                  </Typography>
                </Box>

                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={capacityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="utilized" fill="#4CAF50" name="Utilized" />
                    <Bar dataKey="available" fill="#E0E0E0" name="Available" />
                  </BarChart>
                </ResponsiveContainer>

                <Button 
                  variant="contained" 
                  fullWidth 
                  className="mt-4 bg-green-600 hover:bg-green-700"
                >
                  Optimize Capacity
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Certifications Status */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <VerifiedUserIcon className="mr-2 text-purple-600" />
                  Certifications Status
                </Typography>

                <List>
                  {certifications.map((cert, index) => (
                    <ListItem key={index} className="px-0">
                      <ListItemIcon>
                        <Avatar style={{ backgroundColor: cert.color, width: 32, height: 32 }}>
                          <VerifiedUserIcon fontSize="small" />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={cert.name}
                        secondary={
                          <Box>
                            <Typography variant="body2" className="mb-1">
                              Status: <strong>{cert.status}</strong> | Expires: {cert.expiry}
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={cert.progress} 
                              className="mb-1"
                              style={{ backgroundColor: '#f0f0f0' }}
                              sx={{
                                '& .MuiLinearProgress-bar': {
                                  backgroundColor: cert.color
                                }
                              }}
                            />
                            <Typography variant="caption">
                              {cert.progress}% Complete
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Material Production Breakdown */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <AssessmentIcon className="mr-2 text-indigo-600" />
                  Material Production Mix
                </Typography>

                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={materialBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {materialBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <Box className="mt-4 space-y-2">
                  {materialBreakdown.map((material, index) => (
                    <Box key={index} className="flex items-center justify-between">
                      <Box className="flex items-center">
                        <Box 
                          className="w-3 h-3 rounded mr-2"
                          style={{ backgroundColor: material.color }}
                        />
                        <Typography variant="body2">{material.name}</Typography>
                      </Box>
                      <Typography variant="body2" className="font-semibold">
                        {material.value}%
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Revenue Projection */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <TrendingUpIcon className="mr-2 text-green-600" />
                  Revenue Projection (USD Thousands)
                </Typography>

                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value}K`, '']} />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#4CAF50" 
                      strokeWidth={3}
                      name="Actual Revenue"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="forecast" 
                      stroke="#FF9800" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Forecast"
                    />
                  </LineChart>
                </ResponsiveContainer>

                <Grid container spacing={3} className="mt-4">
                  <Grid item xs={12} md={3}>
                    <Paper className="p-3 text-center">
                      <Typography variant="h6" className="text-green-600">$1.25M</Typography>
                      <Typography variant="caption">YTD Revenue</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Paper className="p-3 text-center">
                      <Typography variant="h6" className="text-blue-600">$2.1M</Typography>
                      <Typography variant="caption">Annual Forecast</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Paper className="p-3 text-center">
                      <Typography variant="h6" className="text-purple-600">+18%</Typography>
                      <Typography variant="caption">Growth Rate</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Paper className="p-3 text-center">
                      <Typography variant="h6" className="text-orange-600">92%</Typography>
                      <Typography variant="caption">Forecast Accuracy</Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </div>
  );
};

export default SupplierDashboard;