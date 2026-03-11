import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //strict mode makes components mount, then unount, then mount (to make sure useEffect is used correctly)
  //see here for better explanation : https://www.youtube.com/watch?v=j8s01ThR7bQ
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

