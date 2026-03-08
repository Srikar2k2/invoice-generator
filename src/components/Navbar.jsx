import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

const Navbar = () => {
  return (
    <AppBar position="static" elevation={2} sx={{ backgroundColor: '#1a1a2e' }}>
      <Toolbar>
        <ReceiptLongIcon sx={{ mr: 1.5, color: '#e94560' }} />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            letterSpacing: 1.5,
            color: '#ffffff',
            flexGrow: 1,
          }}
        >
          Invoice<span style={{ color: '#e94560' }}>Generator</span>
        </Typography>
        <Box>
          <Typography variant="body2" sx={{ color: '#aaa' }}>
            Professional Invoice Tool
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;