import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios');

test('renders Random Users heading', async () => {
  axios.get.mockResolvedValue({
    data: { results: [] }
  });

  render(<App />);
  const headingElement = screen.getByText(/Random Users/i);
  expect(headingElement).toBeInTheDocument();
  
  await waitFor(() => {
    expect(axios.get).toHaveBeenCalled();
  });
});
