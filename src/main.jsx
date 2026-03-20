import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Theme } from './Theme project/Theme.jsx'
import { ThemeProvider } from './Theme project/context.jsx'

createRoot(document.getElementById('root')).render(
  //<StrictMode>
  <ThemeProvider>
    {/* <App /> */}
    <Theme/>
  </ThemeProvider>
  //</StrictMode>,
)

