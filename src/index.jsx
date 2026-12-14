import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createStore } from 'redux';

import './index.css';
import App from './App';
import reducers from './reducers';

createRoot(document.getElementById('root')).render(
  <Provider store={createStore(reducers)}>
    <App />
  </Provider>
);
