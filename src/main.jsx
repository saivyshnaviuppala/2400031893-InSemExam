import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Import your main Attendance Tracker component
import './index.css';     // Import global styles (including Tailwind directives)

// Renders the App component into the element with the ID 'root' in index.html.
// React.StrictMode is a tool for highlighting potential problems in an application.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

