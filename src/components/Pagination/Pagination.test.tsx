/*
Copyright 2024 Adobe
All Rights Reserved.

NOTICE: Adobe permits you to use, modify, and distribute this file in
accordance with the terms of the Adobe license agreement accompanying
it.
*/

/// <reference types="@types/jest" />;
import { fireEvent, render } from '@testing-library/preact';

import { useProducts } from '../../context';
import Pagination from './Pagination';

jest.mock('../../context', () => ({
  ...jest.requireActual('../../context'),
  useProducts: jest.fn(),
}));

const mockProducts = (overrides: Record<string, unknown> = {}) => {
  (useProducts as jest.Mock).mockReturnValue({
    currentPage: 1,
    totalPages: 3,
    loadNextPage: 2,
    loadPrevPage: 0,
    items: new Array(12).fill({}),
    totalCount: 30,
    ...overrides,
  });
};

describe('PLP widget/Pagination', () => {
  it('shows the counter and «Show more» below the list while products remain', () => {
    mockProducts();
    const onPageChange = jest.fn();
    const { getByText } = render(
      <Pagination currentPage={1} totalPages={3} onPageChange={onPageChange} isOnTop={false} />
    );

    expect(getByText('12 of 30 products')).toBeTruthy();
    fireEvent.click(getByText('Show more'));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('hides «Show more» once every product is loaded', () => {
    mockProducts({ items: new Array(30).fill({}), loadNextPage: 4 });
    const { queryByText } = render(
      <Pagination currentPage={3} totalPages={3} onPageChange={() => {}} isOnTop={false} />
    );

    expect(queryByText('Show more')).toBeNull();
  });

  it('shows «Show previous page» above the list when the list starts after page 1', () => {
    mockProducts({ currentPage: 2, loadPrevPage: 1 });
    const onPageChange = jest.fn();
    const { getByText } = render(
      <Pagination currentPage={2} totalPages={3} onPageChange={onPageChange} isOnTop={true} />
    );

    fireEvent.click(getByText('Show previous page'));
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('shows nothing above the list on page 1', () => {
    mockProducts();
    const { queryByText } = render(
      <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} isOnTop={true} />
    );

    expect(queryByText('Show previous page')).toBeNull();
  });
});
