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
  Alert,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  Savings as SavingsIcon,
  Public as PublicIcon,
  Timeline as TimelineIcon,
  Assessment as AssessmentIcon
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const SimpleBrandDashboard = () => {
  const [loading, setLoading] = useState(false);

  const userCompany = localStorage.getItem('user_company') || 'Outdoor Brand';

  // Sample data for demo
  const sampleForecastData = [
    { year: 2025, cost: 3.85, regulatory: 3.85, market: 3.85 },
    { year: 2026, cost: 4.20, regulatory: 4.35, market: 4.05 },
    { year: 2027, cost: 4.85, regulatory: 5.25, market: 4.65 },
    { year: 2028, cost: 5.25, regulatory: 5.85, market: 5.05 },
    { year: 2029, cost: 5.65, regulatory: 6.45, market: 5.45 }
  ];

  const complianceAlerts = [
    {
      regulation: 'EU PFAS Ban 2027',
      severity: 'high',
      daysUntil: 730,
      impact: '+15% cost increase',
      action: 'Source PFAS-free alternatives'
    },
    {
      regulation: 'EU Textile Strategy EPR',
      severity: 'medium',
      daysUntil: 180,
      impact: '+8% compliance cost',
      action: 'Implement digital passports'
    }
  ];

  const savingsOpportunities = [
    {
      opportunity: 'Volume Optimization',
      savings: '$0.39/kg',
      potential: '10%',
      timeline: 'Immediate'
    },
    {
      opportunity: 'LATAM Sourcing',
      savings: '$0.31/kg',
      potential: '8%',
      timeline: '3-6 months'
    },
    {
      opportunity: 'Advanced Recycling',
      savings: '$0.58/kg',
      potential: '15%',
      timeline: '12-18 months'
    }
  ];

  const sustainabilityMetrics = [
    { name: 'CO₂ Reduction', value: 68, color: '#4CAF50' },
    { name: 'Water Savings', value: 77, color: '#2196F3' },
    { name: 'Circularity', value: 85, color: '#FF9800' }
  ];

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
              🏔️ Brand Dashboard
            </Typography>
            <Typography variant="subtitle1" className="text-gray-600">
              {userCompany} - Sustainable Material Intelligence
            </Typography>
            <Typography variant="caption" className="text-blue-600 font-semibold">
              Viewing as: Brand Manager • Cost Forecasting & Compliance Focus
            </Typography>
          </Box>
          <Chip 
            label="Brand Manager" 
            color="primary" 
            icon={<AssessmentIcon />}
          />
        </Box>
      </motion.div>

      <Grid container spacing={3}>
        {/* Cost Forecasting Widget */}
        <Grid item xs={12} lg={8}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full">
              <CardContent>
                <Box className="flex items-center justify-between mb-4">
                  <Typography variant="h6" className="flex items-center">
                    <TimelineIcon className="mr-2 text-blue-600" />
                    5-Year Cost Forecasting
                  </Typography>
                  <Button variant="outlined" size="small">
                    Change Material
                  </Button>
                </Box>
                
                <Box className="mb-4">
                  <Typography variant="body2" className="text-gray-600 mb-2">
                    Recycled Cotton - Outdoor Premium
                  </Typography>
                  <Box className="flex space-x-4 text-sm">
                    <span>Current: <strong>$3.85/kg</strong></span>
                    <span>5-Year: <strong>$5.65/kg</strong></span>
                    <span>Increase: <strong>+47%</strong></span>
                  </Box>
                </Box>

                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sampleForecastData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [`$${value}/kg`, name]}
                      labelFormatter={(year) => `Year ${year}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="cost" 
                      stroke="#2E7D32" 
                      strokeWidth={3}
                      name="Base Forecast"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="regulatory" 
                      stroke="#F57C00" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="With Regulatory Impact"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="market" 
                      stroke="#1976D2" 
                      strokeWidth={2}
                      strokeDasharray="3 3"
                      name="Market Optimized"
                    />
                  </LineChart>
                </ResponsiveContainer>

                <Box className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <Box>
                    <Typography variant="h6" className="text-green-600">47%</Typography>
                    <Typography variant="caption">Base Increase</Typography>
                  </Box>
                  <Box>
                    <Typography variant="h6" className="text-orange-600">67%</Typography>
                    <Typography variant="caption">With Regulations</Typography>
                  </Box>
                  <Box>
                    <Typography variant="h6" className="text-blue-600">42%</Typography>
                    <Typography variant="caption">Optimized</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Compliance Alerts */}
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <WarningIcon className="mr-2 text-orange-600" />
                  Compliance Alerts
                </Typography>

                <List>
                  {complianceAlerts.map((alert, index) => (
                    <ListItem key={index} className="px-0">
                      <ListItemIcon>
                        <Avatar className={`${alert.severity === 'high' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                          <WarningIcon />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={alert.regulation}
                        secondary={
                          <Box>
                            <Typography variant="body2" className="text-gray-600">
                              {Math.floor(alert.daysUntil / 365)} years, {alert.daysUntil % 365} days
                            </Typography>
                            <Typography variant="body2" className="font-semibold text-red-600">
                              {alert.impact}
                            </Typography>
                            <Typography variant="caption" className="text-gray-500">
                              Action: {alert.action}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>

                <Button 
                  variant="contained" 
                  fullWidth 
                  className="mt-4 bg-orange-600 hover:bg-orange-700"
                >
                  View All Compliance Requirements
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Savings Opportunities */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <SavingsIcon className="mr-2 text-green-600" />
                  Cost Savings Opportunities
                </Typography>

                <List>
                  {savingsOpportunities.map((opportunity, index) => (
                    <ListItem key={index} className="px-0">
                      <ListItemText
                        primary={opportunity.opportunity}
                        secondary={
                          <Box className="flex justify-between items-center">
                            <span>{opportunity.timeline}</span>
                            <Box className="text-right">
                              <Typography variant="body2" className="font-semibold text-green-600">
                                {opportunity.savings}
                              </Typography>
                              <Typography variant="caption">
                                {opportunity.potential} savings
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>

                <Box className="mt-4 p-3 bg-green-50 rounded-lg">
                  <Typography variant="body2" className="text-green-800">
                    <strong>Total Potential:</strong> $1.28/kg savings (33% reduction)
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Sustainability Metrics */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <PublicIcon className="mr-2 text-blue-600" />
                  Sustainability Impact
                </Typography>

                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={sustainabilityMetrics}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {sustainabilityMetrics.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>

                <Box className="grid grid-cols-3 gap-2 mt-4">
                  {sustainabilityMetrics.map((metric, index) => (
                    <Box key={index} className="text-center">
                      <Box 
                        className="w-4 h-4 rounded mx-auto mb-1"
                        style={{ backgroundColor: metric.color }}
                      />
                      <Typography variant="caption" className="block">
                        {metric.name}
                      </Typography>
                      <Typography variant="body2" className="font-semibold">
                        {metric.value}%
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Alert severity="success" className="mt-4">
                  <Typography variant="body2">
                    <strong>59-73% CO₂ reduction</strong> vs conventional materials
                  </Typography>
                </Alert>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </div>
  );
};

export default SimpleBrandDashboard;