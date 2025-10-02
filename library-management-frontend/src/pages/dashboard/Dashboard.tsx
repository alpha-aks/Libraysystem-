import React from 'react';
import { Box, Container, Paper, Typography, Button, styled } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

// Define the type for the stats items
interface StatItem {
  title: string;
  value: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  // Mock data - in a real app, this would come from an API
  const stats: StatItem[] = [
    { title: 'Total Books', value: '1,234' },
    { title: 'Available Books', value: '856' },
    { title: 'Borrowed Books', value: '378' },
    { title: 'Total Members', value: '245' },
  ];

  return (
    <Box sx={{ flexGrow: 1, p: 3, maxWidth: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        
        <Typography variant="subtitle1" color="textSecondary" paragraph>
          Welcome back, {user?.name || 'User'}!
        </Typography>

        {/* Stats Cards */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4, '& > *': { flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' }, minWidth: 0 } }}>
          {stats.map((stat, index) => (
            <Paper key={index} elevation={2} sx={{ p: 3, borderRadius: 2, transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 } }}>
              <Typography variant="h5" color="primary" fontWeight="bold">
                {stat.value}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {stat.title}
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* Main Content Area */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {/* Recent Activity Section */}
          <Box sx={{ flex: { md: 2 }, minWidth: 0 }}>
            <Paper sx={{ p: 3, borderRadius: 2, height: '100%', minHeight: 400 }}>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <Box sx={{ mt: 2 }}>
                {[1, 2, 3].map((item) => (
                  <Box key={item} sx={{ p: 2, mb: 1.5, borderRadius: 1, bgcolor: 'action.hover', '&:last-child': { mb: 0 } }}>
                    <Typography>Activity log entry {item}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      {new Date().toLocaleDateString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Box>
          
          {/* Quick Actions Section */}
          <Box sx={{ flex: { md: 1 }, minWidth: { md: 300 } }}>
            <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <ActionButton variant="outlined" fullWidth>
                  Add New Book
                </ActionButton>
                <ActionButton variant="outlined" fullWidth>
                  Issue Book
                </ActionButton>
                <ActionButton variant="outlined" fullWidth>
                  Return Book
                </ActionButton>
                <ActionButton variant="outlined" fullWidth>
                  Add New Member
                </ActionButton>
              </Box>
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
// Styled button component for quick actions
const ActionButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.25),
  borderRadius: 8,
  textTransform: 'none',
  fontWeight: 500,
  textAlign: 'center',
  transition: 'all 0.2s',
  '&:hover': {
    opacity: 0.9,
    transform: 'translateY(-1px)',
    boxShadow: theme.shadows[1],
  },
}));

export default Dashboard;
