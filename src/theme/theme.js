import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0A1AFF', // Deep Olympic Blue
    },
    secondary: {
      main: '#FFD700', // Olympic Gold
    },
    background: {
      default: '#F5F7FA', // Soft White
      paper: '#FFFFFF',
    },
    text: {
      primary: '#222222', // Dark Charcoal
    },
  },
  typography: {
    fontFamily: [
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

export default theme;
