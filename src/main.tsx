import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Vazirmatn for Farsi (Google Fonts). Loaded lazily via CSS @import in styles is
// avoided here; the link is added once so English does not pay for it.
const fontLink = document.createElement('link')
fontLink.rel = 'stylesheet'
fontLink.href =
  'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;600;700&display=swap'
document.head.appendChild(fontLink)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
