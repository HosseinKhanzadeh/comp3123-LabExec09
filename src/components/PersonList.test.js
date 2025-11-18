import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import PersonList from './PersonList';


jest.mock('axios');

describe(' PersonList Component ', () => {
    const mockUsers = [
        {
            login: { uuid: '1' },
            name: { first: 'John', last: 'Doe' },
            email: 'john.doe@example.com',
            picture: { large: 'https://example.com/john.jpg' }
        },
        {
            login: { uuid: '2' },
            name: { first: 'Jane', last: 'Smith' },
            email: 'jane.smith@example.com',
            picture: { large: 'https://example.com/jane.jpg' }
        }
    ] ;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test( 'displays loading spinner initially', () => {
        axios.get.mockImplementation(() => new Promise(() => {})); // Never resolves
        
        render(<PersonList />);

        expect(screen.getByRole('status')).toBeInTheDocument();
        expect(screen.getByText(/Loading/i)).toBeInTheDocument();
    });

    test('fetches and displays users successfully', async () => {
        axios.get.mockResolvedValue({

            data: { results: mockUsers }
        });

        render(<PersonList />);

        await waitFor(() => {
            expect(screen.queryByRole('status')).not.toBeInTheDocument();
        });

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
        expect(screen.getByText(/john\.doe@example\.com/i)).toBeInTheDocument();
        expect(screen.getByText(/jane\.smith@example\.com/i)).toBeInTheDocument();

        expect(axios.get).toHaveBeenCalledWith('https://randomuser.me/api/?results=10');
    });

    test('displays error message when API call fails', async () => {
        const errorMessage = 'Network Error';
        axios.get.mockRejectedValue(new Error(errorMessage));

        render(<PersonList />);

        await waitFor(() => {
            expect(screen.getByText(/Error loading users/i)).toBeInTheDocument();
            expect(screen.getByText(errorMessage)).toBeInTheDocument();
        });
    });

    test('renders user cards with correct structure', async () => {
        axios.get.mockResolvedValue({
            data: { results: mockUsers }
        });

        render(<PersonList />);

        await waitFor(() => {
            expect(screen.queryByRole('status')).not.toBeInTheDocument();
        });

        const images = screen.getAllByRole('img');
        expect(images).toHaveLength(2);
        expect(images[0]).toHaveAttribute('src', 'https://example.com/john.jpg');
        expect(images[0]).toHaveAttribute('alt', 'John Doe');
    });
});

