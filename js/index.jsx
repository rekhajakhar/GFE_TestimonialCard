import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx'; // Import the component you just made

// 1. Grab the empty <div id="root"> from your index.html
const container = document.getElementById('root');

// 2. Create the React root engine
const root = createRoot(container);

// 3. Inject your App component into the screen
root.render(<App />);