import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/sora'
import '@fontsource-variable/manrope'
import './index.css'
import Shell from './showcase/Shell.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Shell />
  </StrictMode>
)
