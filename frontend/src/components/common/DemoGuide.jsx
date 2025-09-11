import React, { useState, useEffect } from 'react';
import {
  Snackbar,
  Alert,
  AlertTitle,
  Button,
  Box,
  Typography
} from '@mui/material';
import {
  SwapHoriz as SwapHorizIcon,
  Close as CloseIcon
} from '@mui/icons-material';

const DemoGuide = ({ user }) => {
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    // Show guide on first login or role switch
    const hasSeenGuide = localStorage.getItem('demo_guide_seen');
    if (!hasSeenGuide) {
      setShowGuide(true);
    }
  }, [user]);

  const handleClose = () => {
    setShowGuide(false);
    localStorage.setItem('demo_guide_seen', 'true');
  };

  const getRoleDescription = (role) => {
    switch (role) {
      case 'brand':
        return 'Cost forecasting, compliance alerts, and sustainability ROI analysis for outdoor apparel procurement decisions.';
      case 'innovator':
        return 'Market trends, technology readiness levels, and innovation opportunities in sustainable materials.';
      case 'supplier':
        return 'Order pipeline management, capacity utilization, and certification tracking for LATAM suppliers.';
      default:
        return 'Role-specific dashboard with tailored features and insights.';
    }
  };

  return (
    <Snackbar
      open={showGuide}
      autoHideDuration={8000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        severity="info"
        onClose={handleClose}
        className="max-w-md"
        action={
          <Button
            color="inherit"
            size="small"
            startIcon={<SwapHorizIcon />}
            onClick={handleClose}
          >
            Got it!
          </Button>
        }
      >
        <AlertTitle>🎯 Demo Platform Guide</AlertTitle>
        <Box className="space-y-2">
          <Typography variant="body2">
            <strong>Current Role:</strong> {user?.role === 'brand' ? 'Brand Manager' : user?.role === 'innovator' ? 'Innovation Manager' : 'Supplier Manager'}
          </Typography>
          <Typography variant="body2" className="text-gray-600">
            {getRoleDescription(user?.role)}
          </Typography>
          <Typography variant="caption" className="text-blue-600">
            💡 Use "Switch Role" in the header to explore different user perspectives!
          </Typography>
        </Box>
      </Alert>
    </Snackbar>
  );
};

export default DemoGuide;