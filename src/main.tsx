import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { VariableVsState } from './playground/VariableVsState'

// A real router arrives in stage 2. Until then: ?demo=state opens the experiment.
const demo = new URLSearchParams(window.location.search).get('demo')

createRoot(document.getElementById('root')!).render(
  <StrictMode>{demo === 'state' ? <VariableVsState /> : <App />}</StrictMode>,
)
