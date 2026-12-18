import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './index.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages are pre-rendered to HTML, so React "hydrates" (attaches to)
// the existing markup. In development the page starts empty and renders normally.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
