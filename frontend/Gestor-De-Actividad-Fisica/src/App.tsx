import {ThemeProvider, CssBaseline} from '@mui/material'
import {AppProvider} from './context/AppContext'
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './context/store';
import AppRouter from './router'
import theme from './theme'

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
          <ThemeProvider theme={theme}>
              <CssBaseline />
              <AppProvider>
                  <AppRouter/>
              </AppProvider>
          </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}


