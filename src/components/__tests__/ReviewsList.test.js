import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ReviewsList from '../ReviewsList';

jest.mock('../../services/reviews', () => ({
  getReviewsForItem: jest.fn(),
  deleteReview: jest.fn(),
  getCurrentUser: jest.fn()
}));

import { getReviewsForItem, getCurrentUser } from '../../services/reviews';

describe('ReviewsList', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('renders reviews returned from service', async () => {
    const fakeReviews = [
      { id: 'r1', userName: 'Alice', text: 'Great movie', rating: 5, createdAt: new Date() }
    ];

    getReviewsForItem.mockResolvedValueOnce(fakeReviews);
    getCurrentUser.mockReturnValue(null);

    render(<ReviewsList itemType="movie" itemId="1" />);

    await waitFor(() => expect(getReviewsForItem).toHaveBeenCalled());

    await waitFor(() => expect(screen.getByText('Great movie')).toBeInTheDocument());
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  test('shows "No reviews yet." when service returns empty array', async () => {
    getReviewsForItem.mockResolvedValueOnce([]);
    getCurrentUser.mockReturnValue(null);

    render(<ReviewsList itemType="movie" itemId="1" />);

    await waitFor(() => expect(getReviewsForItem).toHaveBeenCalled());

    expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
  });
});
