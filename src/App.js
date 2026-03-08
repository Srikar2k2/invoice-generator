import React from 'react';
import { Provider } from 'react-redux';
import { CssBaseline } from '@mui/material';
import store from './redux/store';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <Provider store={store}>
      <CssBaseline />
      <Navbar />
      <Home />
    </Provider>
  );
}

export default App;
