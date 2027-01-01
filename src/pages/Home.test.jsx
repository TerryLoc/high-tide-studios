import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('closure landing page', () => {
  test('explains the closure and links to Terry L Media', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        name: 'High Tide Studios has closed',
      }),
    ).toBeTruthy();
    expect(screen.getByText('Terry L Media')).toBeTruthy();
    expect(
      screen.getByText(
        /video production, on-location filming, podcasts, editing, post-production/i,
      ),
    ).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /visit terry l media$/i }),
    ).toHaveProperty('href', 'https://terryloughran.com/');
  });
});
