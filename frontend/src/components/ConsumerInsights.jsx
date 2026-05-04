import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  HeartIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';

const ConsumerInsights = ({ userRole = 'brand' }) => {
  const [selectedMaterial, setSelectedMaterial] = useState('recycled_polyester');
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeRange, setTimeRange] = useState('30d');

  const materialOptions = [
    { key: 'recycled_polyester', name: 'Recycled Polyester', color: '#10b981' },
    { key: 'recycled_cotton', name: 'Recycled Cotton', color: '#059669' },
    { key: 'organic_cotton', name: 'Organic Cotton', color: '#84cc16' },
    { key: 'hemp_fiber', name: 'Hemp Fiber', color: '#22c55e' },
    { key: 'tencel', name: 'Tencel/Lyocell', color: '#16a34a' }
  ];

  useEffect(() => {
    fetchConsumerInsights();
  }, [selectedMaterial, timeRange]);

  const fetchConsumerInsights = async () => {
    setLoading(true);
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${API_URL}/api/consumer-insights/${selectedMaterial}?timeRange=${timeRange}`);
      
      if (response.ok) {
        const data = await response.json();
        setInsights(data);
      } else {
        // Fallback demo data
        generateDemoInsights();
      }
    } catch (error) {
      console.error('Error fetching insights:', error);
      generateDemoInsights();
    } finally {
      setLoading(false);
    }
  };

  const generateDemoInsights = () => {
    const demoData = {
      recycled_polyester: {
        total_mentions: 1247,
        sentiment_breakdown: {
          positive: { count: 748, percentage: 60.0 },
          neutral: { count: 374, percentage: 30.0 },
          negative: { count: 125, percentage: 10.0 }
        },
        key_themes: [
          { theme: 'Performance', mentions: 423, sentiment: 'positive', trend: 'up' },
          { theme: 'Sustainability', mentions: 389, sentiment: 'positive', trend: 'up' },
          { theme: 'Price', mentions: 267, sentiment: 'neutral', trend: 'stable' },
          { theme: 'Durability', mentions: 198, sentiment: 'positive', trend: 'up' },
          { theme: 'Feel/Texture', mentions: 156, sentiment: 'mixed', trend: 'down' }
        ],
        trending_topics: [
          'Ocean plastic recycling',
          'Athletic wear performance',
          'Brand transparency',
          'Certification standards'
        ],
        sentiment_over_time: [
          { date: '2024-01-01', positive: 58, neutral: 32, negative: 10 },
          { date: '2024-01-08', positive: 61, neutral: 29, negative: 10 },
          { date: '2024-01-15', positive: 63, neutral: 28, negative: 9 },
          { date: '2024-01-22', positive: 60, neutral: 30, negative: 10 },
          { date: '2024-01-29', positive: 65, neutral: 27, negative: 8 }
        ],
        demographic_insights: {
          age_groups: [
            { group: '18-24', positive: 72, neutral: 20, negative: 8 },
            { group: '25-34', positive: 68, neutral: 25, negative: 7 },
            { group: '35-44', positive: 58, neutral: 32, negative: 10 },
            { group: '45-54', positive: 52, neutral: 35, negative: 13 },
            { group: '55+', positive: 45, neutral: 38, negative: 17 }
          ]
        },
        platform_breakdown: {
          twitter: { mentions: 456, sentiment: 62 },
          instagram: { mentions: 389, sentiment: 68 },
          linkedin: { mentions: 234, sentiment: 71 },
          tiktok: { mentions: 168, sentiment: 74 }
        }
      }
    };

    setInsights(demoData[selectedMaterial] || demoData.recycled_polyester);
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return '#10b981';
      case 'negative': return '#ef4444';
      case 'neutral': return '#6b7280';
      case 'mixed': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUpIcon className="h-4 w-4 text-green-600" />;
      case 'down': return <TrendingDownIcon className="h-4 w-4 text-red-600" />;
      default: return <div className="h-4 w-4" />;
    }
  };

  const sentimentData = insights ? [
    { name: 'Positive', value: insights.sentiment_breakdown.positive.count, color: '#10b981' },
    { name: 'Neutral', value: insights.sentiment_breakdown.neutral.count, color: '#6b7280' },
    { name: 'Negative', value: insights.sentiment_breakdown.negative.count, color: '#ef4444' }
  ] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-2 mb-4"
        >
          <UserGroupIcon className="h-8 w-8 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">Consumer Insights</h2>
          <ChatBubbleLeftRightIcon className="h-6 w-6 text-blue-600" />
        </motion.div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Real-time sentiment analysis and consumer perception tracking across social media platforms
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {materialOptions.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time Range</label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 3 months</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>
        <button
          onClick={fetchConsumerInsights}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          <MagnifyingGlassIcon className="h-4 w-4" />
          <span>Refresh Data</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-gray-500">Analyzing consumer sentiment...</p>
          </div>
        </div>
      ) : insights ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Overview Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 text-center"
            >
              <ChatBubbleLeftRightIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900">{insights.total_mentions.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Total Mentions</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 text-center"
            >
              <HeartIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-green-600">
                {insights.sentiment_breakdown.positive.percentage}%
              </p>
              <p className="text-sm text-gray-600">Positive Sentiment</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 text-center"
            >
              <TrendingUpIcon className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-purple-600">
                {insights.key_themes.filter(t => t.trend === 'up').length}
              </p>
              <p className="text-sm text-gray-600">Trending Up</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 text-center"
            >
              <GlobeAltIcon className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-orange-600">
                {Object.keys(insights.platform_breakdown).length}
              </p>
              <p className="text-sm text-gray-600">Platforms</p>
            </motion.div>
          </div>

          {/* Sentiment Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Sentiment Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, 'Mentions']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              {sentimentData.map((entry) => (
                <div key={entry.name} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-gray-600">{entry.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Key Themes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Themes</h3>
            <div className="space-y-3">
              {insights.key_themes.map((theme, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getSentimentColor(theme.sentiment) }}
                    />
                    <span className="font-medium text-gray-900">{theme.theme}</span>
                    {getTrendIcon(theme.trend)}
                  </div>
                  <span className="text-sm text-gray-600">{theme.mentions}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Platform Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Platform Analysis</h3>
            <div className="space-y-4">
              {Object.entries(insights.platform_breakdown).map(([platform, data]) => (
                <div key={platform} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 capitalize">{platform}</span>
                    <span className="text-sm text-gray-600">{data.mentions} mentions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${data.sentiment}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-green-600">{data.sentiment}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Sentiment Over Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Sentiment Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={insights.sentiment_over_time}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="positive"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Positive %"
                  />
                  <Line
                    type="monotone"
                    dataKey="neutral"
                    stroke="#6b7280"
                    strokeWidth={2}
                    name="Neutral %"
                  />
                  <Line
                    type="monotone"
                    dataKey="negative"
                    stroke="#ef4444"
                    strokeWidth={2}
                    name="Negative %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Demographic Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Age Demographics</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={insights.demographic_insights.age_groups}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="group" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="positive" fill="#10b981" name="Positive %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Trending Topics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-3 glass-card p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Trending Topics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {insights.trending_topics.map((topic, index) => (
                <div
                  key={index}
                  className="p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200"
                >
                  <div className="flex items-center space-x-2">
                    <TrendingUpIcon className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900">{topic}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      ) : null}

      {/* Insights Summary */}
      {insights && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-6 bg-gradient-to-r from-blue-50 to-green-50"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Insights & Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Consumer Sentiment</h4>
              <p className="text-sm text-gray-700">
                {insights.sentiment_breakdown.positive.percentage}% positive sentiment indicates strong consumer 
                acceptance of {materialOptions.find(m => m.key === selectedMaterial)?.name.toLowerCase()}. 
                Performance and sustainability are key positive drivers.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Marketing Opportunities</h4>
              <p className="text-sm text-gray-700">
                Focus messaging on {insights.key_themes.filter(t => t.sentiment === 'positive')[0]?.theme.toLowerCase()} 
                and {insights.key_themes.filter(t => t.sentiment === 'positive')[1]?.theme.toLowerCase()}. 
                Address concerns about {insights.key_themes.filter(t => t.sentiment === 'negative')[0]?.theme.toLowerCase()} 
                through education and transparency.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ConsumerInsights;