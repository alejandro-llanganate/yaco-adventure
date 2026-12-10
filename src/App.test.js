import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { AppProvider } from './context/AppContext';

test('muestra la marca YACO', () => {
  render(
    <MemoryRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </MemoryRouter>
  );
  expect(screen.getAllByText(/YACO/i).length).toBeGreaterThan(0);
});
