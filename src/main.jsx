import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TheRoute from './route'
import './component/styles.scss';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TheRoute />
  </StrictMode>,
)
