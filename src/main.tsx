import React from 'react'
import {createRoot} from 'react-dom/client'
import App from './App'
import {event} from './config/event'
import './index.css'
const rgb=(h:string)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(' ')
Object.entries(event.palette).forEach(([k,v])=>document.documentElement.style.setProperty(`--${k}`,rgb(v)))
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
