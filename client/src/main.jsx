
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Swal from 'sweetalert2'


import Enquiry from './enquiry.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Enquiry/>
  </StrictMode>,
)
