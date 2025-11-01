import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReviewForm from '../ReviewForm';

jest.mock('../../services/reviews', () => ({
  addReview: jest.fn(),
  updateReview: jest.fn(),
  getCurrentUser: jest.fn()
}));

import { getCurrentUser } from '../../services/reviews';

describe('ReviewForm', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('name input is disabled when not logged in', () => {
    getCurrentUser.mockReturnValue(null);
    render(<ReviewForm itemType="movie" itemId="1" itemTitle="Test" />);

    const nameInput = screen.getByLabelText(/name/i);
    expect(nameInput).toBeDisabled();
  });

  test('name input is editable when logged in', async () => {
    getCurrentUser.mockReturnValue({ uid: 'u1', displayName: 'Bob', email: 'bob@example.com' });
    render(<ReviewForm itemType="movie" itemId="1" itemTitle="Test" />);

    const nameInput = screen.getByLabelText(/name/i);
    expect(nameInput).toBeEnabled();

    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, 'Robert');

    expect(nameInput.value).toBe('Robert');
  });
});
