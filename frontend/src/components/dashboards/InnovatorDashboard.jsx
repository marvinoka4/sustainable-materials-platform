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
  Paper
} from '@mui/material';
import {
  Lightbulb as LightbulbIcon,
  TrendingUp as TrendingUpIcon,
  Science as ScienceIcon,
  Handshake as HandshakeIcon,
  Assessment as AssessmentIcon,
  Insights as InsightsIcon,
  EmojiObjects as EmojiObjectsIcon
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const InnovatorDashboard = () => {
  const [loading, setLoading] = useState(false);

  const userCompany = localStorage.getItem('user_company') || 'Fashion for Good';

  // Market trends data
  const marketTrends = [
    {
      trend: 'Recycled Polyester Demand',
      growth: '+45%',
      impact: 'high',
      description: 'Outdoor brands increasing rPET adoption',
      timeline: '2024-2025'
    },
    {
      trend: 'Bio-based Materials',
      growth: '+32%',
      impact: 'medium',
      description: 'Growing interest in plant-based alternatives',
      timeline: '2025-2026'
    },
    {
      trend: 'Circular Design',
      growth: '+28%',
      impact: 'high',
      description: 'Design for recyclability becoming standard',
      timeline: '2024-2027'
    },
    {
      trend: 'Digital Traceability',
      growth: '+67%',
      impact: 'high',
      description: 'Blockchain and digital passports adoption',
      timeline: '2025-2026'
    }
  ];

  // Innovation opportunities
  const innovationOpportunities = [
    {
      area: 'Mechanical Recycling Efficiency',
      potential: 'high',
      investment: '$2-5M',
      timeline: '18-24 months',
      description: 'Improve fiber quality retention in recycling',
      partners: ['Technical Universities', 'Equipment Manufacturers']
    },
    {
      area: 'Chemical Recycling Scale-up',
      potential: 'high',
      investment: '$10-25M',
      timeline: '3-5 years',
      description: 'Industrial scale chemical recycling facilities',
      partners: ['Chemical Companies', 'Waste Management']
    },
    {
      area: 'Bio-based Performance Fibers',
      potential: 'medium',
      investment: '$5-15M',
      timeline: '2-4 years',
      description: 'High-performance fibers from renewable sources',
      partners: ['Biotech Companies', 'Material Scientists']
    },
    {
      area: 'Smart Material Integration',
      potential: 'medium',
      investment: '$3-8M',
      timeline: '2-3 years',
      description: 'Integrate sensors and smart features',
      partners: ['Tech Companies', 'Electronics Manufacturers']
    }
  ];

  // Technology readiness levels
  const technologyReadiness = [
    { technology: 'Mechanical Recycling', level: 8, market: 'Commercial' },
    { technology: 'Chemical Recycling', level: 6, market: 'Pilot Scale' },
    { technology: 'Bio-based Fibers', level: 5, market: 'Development' },
    { technology: 'Smart Textiles', level: 4, market: 'Research' },
    { technology: 'Molecular Recycling', level: 3, market: 'Early Research' }
  ];

  // Investment landscape
  const investmentData = [
    { year: 2022, recycling: 150, biobased: 80, smart: 45 },
    { year: 2023, recycling: 220, biobased: 120, smart: 75 },
    { year: 2024, recycling: 340, biobased: 180, smart: 110 },
    { year: 2025, recycling: 480, biobased: 250, smart: 160 }
  ];

  // Innovation radar
  const innovationRadar = [
    { subject: 'Material Science', A: 85, B: 70, fullMark: 100 },
    { subject: 'Recycling Tech', A: 90, B: 80, fullMark: 100 },
    { subject: 'Bio-materials', A: 65, B: 75, fullMark: 100 },
    { subject: 'Digital Integration', A: 70, B: 60, fullMark: 100 },
    { subject: 'Circular Design', A: 80, B: 85, fullMark: 100 },
    { subject: 'Supply Chain', A: 75, B: 70, fullMark: 100 }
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
              💡 Innovation Dashboard
            </Typography>
            <Typography variant="subtitle1" className="text-gray-600">
              {userCompany} - Sustainable Material Innovation Intelligence
            </Typography>
            <Typography variant="caption" className="text-purple-600 font-semibold">
              Viewing as: Innovation Manager • Market Trends & Technology Focus
            </Typography>
          </Box>
          <Chip 
            label="Innovation Manager" 
            color="secondary" 
            icon={<LightbulbIcon />}
          />
        </Box>
      </motion.div>

      <Grid container spacing={3}>
        {/* Market Trends */}
        <Grid item xs={12} lg={8}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full">
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <TrendingUpIcon className="mr-2 text-purple-600" />
                  Market Trends & Opportunities
                </Typography>

                <Grid container spacing={2}>
                  {marketTrends.map((trend, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Paper className="p-4 h-full">
                        <Box className="flex items-start justify-between mb-2">
                          <Typography variant="subtitle1" className="font-semibold">
                            {trend.trend}
                          </Typography>
                          <Chip 
                            label={trend.growth} 
                            size="small"
                            className={trend.impact === 'high' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                          />
                        </Box>
                        <Typography variant="body2" className="text-gray-600 mb-2">
                          {trend.description}
                        </Typography>
                        <Typography variant="caption" className="text-gray-500">
                          Timeline: {trend.timeline}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>

                <Box className="mt-6">
                  <Typography variant="subtitle1" className="mb-3">
                    Investment Trends ($ Millions)
                  </Typography>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={investmentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="recycling" fill="#8884d8" name="Recycling Tech" />
                      <Bar dataKey="biobased" fill="#82ca9d" name="Bio-based Materials" />
                      <Bar dataKey="smart" fill="#ffc658" name="Smart Textiles" />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Technology Readiness */}
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <ScienceIcon className="mr-2 text-blue-600" />
                  Technology Readiness
                </Typography>

                <List>
                  {technologyReadiness.map((tech, index) => (
                    <ListItem key={index} className="px-0">
                      <ListItemText
                        primary={tech.technology}
                        secondary={
                          <Box>
                            <Box className="flex items-center mt-1">
                              <Typography variant="caption" className="mr-2">
                                TRL {tech.level}/9
                              </Typography>
                              <LinearProgress 
                                variant="determinate" 
                                value={(tech.level / 9) * 100} 
                                className="flex-1"
                              />
                            </Box>
                            <Typography variant="caption" className="text-gray-500">
                              {tech.market}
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
                  className="mt-4 bg-blue-600 hover:bg-blue-700"
                >
                  View Technology Roadmap
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Innovation Opportunities */}
        <Grid item xs={12} md={8}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <EmojiObjectsIcon className="mr-2 text-orange-600" />
                  Innovation Opportunities
                </Typography>

                <Grid container spacing={2}>
                  {innovationOpportunities.map((opportunity, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Paper className="p-4 h-full border-l-4 border-orange-500">
                        <Box className="flex items-start justify-between mb-2">
                          <Typography variant="subtitle1" className="font-semibold">
                            {opportunity.area}
                          </Typography>
                          <Chip 
                            label={opportunity.potential} 
                            size="small"
                            className={opportunity.potential === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}
                          />
                        </Box>
                        <Typography variant="body2" className="text-gray-600 mb-3">
                          {opportunity.description}
                        </Typography>
                        <Box className="space-y-1">
                          <Typography variant="caption" className="block">
                            <strong>Investment:</strong> {opportunity.investment}
                          </Typography>
                          <Typography variant="caption" className="block">
                            <strong>Timeline:</strong> {opportunity.timeline}
                          </Typography>
                          <Typography variant="caption" className="block">
                            <strong>Partners:</strong> {opportunity.partners.join(', ')}
                          </Typography>
                        </Box>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Innovation Radar */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <InsightsIcon className="mr-2 text-green-600" />
                  Innovation Radar
                </Typography>

                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={innovationRadar}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Current State"
                      dataKey="A"
                      stroke="#8884d8"
                      fill="#8884d8"
                      fillOpacity={0.3}
                    />
                    <Radar
                      name="Target State"
                      dataKey="B"
                      stroke="#82ca9d"
                      fill="#82ca9d"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>

                <Box className="mt-4 space-y-2">
                  <Box className="flex items-center">
                    <Box className="w-3 h-3 bg-blue-500 rounded mr-2" />
                    <Typography variant="caption">Current State</Typography>
                  </Box>
                  <Box className="flex items-center">
                    <Box className="w-3 h-3 bg-green-500 rounded mr-2" />
                    <Typography variant="caption">Target State (2027)</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Partnership Opportunities */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" className="flex items-center mb-4">
                  <HandshakeIcon className="mr-2 text-indigo-600" />
                  Strategic Partnership Opportunities
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Paper className="p-4 text-center">
                      <Avatar className="mx-auto mb-3 bg-purple-100 text-purple-600 w-12 h-12">
                        <ScienceIcon />
                      </Avatar>
                      <Typography variant="h6" className="mb-2">Research Partnerships</Typography>
                      <Typography variant="body2" className="text-gray-600 mb-3">
                        Collaborate with universities and research institutions on breakthrough technologies
                      </Typography>
                      <Button variant="outlined" size="small">
                        View Opportunities
                      </Button>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <Paper className="p-4 text-center">
                      <Avatar className="mx-auto mb-3 bg-green-100 text-green-600 w-12 h-12">
                        <HandshakeIcon />
                      </Avatar>
                      <Typography variant="h6" className="mb-2">Industry Alliances</Typography>
                      <Typography variant="body2" className="text-gray-600 mb-3">
                        Form strategic alliances with brands, suppliers, and technology providers
                      </Typography>
                      <Button variant="outlined" size="small">
                        Explore Alliances
                      </Button>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <Paper className="p-4 text-center">
                      <Avatar className="mx-auto mb-3 bg-blue-100 text-blue-600 w-12 h-12">
                        <AssessmentIcon />
                      </Avatar>
                      <Typography variant="h6" className="mb-2">Investment Syndication</Typography>
                      <Typography variant="body2" className="text-gray-600 mb-3">
                        Co-invest in promising sustainable material technologies and startups
                      </Typography>
                      <Button variant="outlined" size="small">
                        Investment Pipeline
                      </Button>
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

export default InnovatorDashboard;