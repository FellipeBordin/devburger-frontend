import React from 'react'
import ReactDOM from 'react-dom/client'
import { ToastContainer } from 'react-toastify'
import { BrowserRouter} from 'react-router-dom'


import GlobalStyle from './styles/globalStyles.js'
import AppProviders from './hooks'
import { Elements } from '@stripe/react-stripe-js'
import stripePromise from './config/stripeConfig.js'
import { ThemeProvider } from 'styled-components'
import { standardTheme } from './styles/themes/standard.js'
import { Router } from './routes/index.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={standardTheme}>
      <AppProviders>
      <GlobalStyle />
      <Elements stripe={stripePromise}>
      <BrowserRouter>
      <Router />
      </BrowserRouter>
      </Elements>
      <ToastContainer autoClose={2000} theme='colored' />
    </AppProviders>
    </ThemeProvider>
  </React.StrictMode>
)
