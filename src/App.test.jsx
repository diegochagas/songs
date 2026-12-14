import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import { expect, test } from 'vitest';
import App from './App';
import reducers from './reducers';

test('lists the songs and waits for a selection', () => {
  render(
    <Provider store={createStore(reducers)}>
      <App />
    </Provider>
  );
  expect(screen.getByRole('heading', { name: 'Song List' })).toBeTruthy();
  expect(screen.getAllByRole('button', { name: 'Select' })).toHaveLength(5);
  expect(screen.getByRole('heading', { name: 'Select song' })).toBeTruthy();
});
