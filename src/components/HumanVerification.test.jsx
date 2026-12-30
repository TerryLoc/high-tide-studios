import { act, render, screen, waitFor } from '@testing-library/react';
import HumanVerification from './HumanVerification';

const originalSiteKey = process.env.REACT_APP_RECAPTCHA_SITE_KEY;

afterEach(() => {
  if (originalSiteKey === undefined) delete process.env.REACT_APP_RECAPTCHA_SITE_KEY;
  else process.env.REACT_APP_RECAPTCHA_SITE_KEY = originalSiteKey;
  delete window.grecaptcha;
});

test('reports missing configuration without accepting verification', () => {
  delete process.env.REACT_APP_RECAPTCHA_SITE_KEY;
  const onChange = jest.fn();
  render(<HumanVerification onChange={onChange} />);
  expect(screen.getByRole('alert').textContent).toMatch(/unavailable/i);
  expect(onChange).not.toHaveBeenCalled();
});

test('passes verification and expiry through to the form', async () => {
  process.env.REACT_APP_RECAPTCHA_SITE_KEY = 'test-site-key';
  window.grecaptcha = { render: jest.fn().mockReturnValue(0), reset: jest.fn() };
  const onChange = jest.fn();
  const { unmount } = render(<HumanVerification onChange={onChange} />);
  await waitFor(() => expect(window.grecaptcha.render).toHaveBeenCalledTimes(1));
  const options = window.grecaptcha.render.mock.calls[0][1];
  expect(options.sitekey).toBe('test-site-key');
  act(() => options.callback('token'));
  act(() => options['expired-callback']());
  expect(onChange.mock.calls).toEqual([['token'], ['']]);
  unmount();
  expect(window.grecaptcha.reset).toHaveBeenCalledWith(0);
  act(() => options.callback('stale-token'));
  expect(onChange).toHaveBeenCalledTimes(2);
});

test('reports an error when the verification script cannot load', async () => {
  process.env.REACT_APP_RECAPTCHA_SITE_KEY = 'test-site-key';
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  render(<HumanVerification onChange={jest.fn()} />);
  const script = document.querySelector('script[src*="recaptcha/api.js"]');
  await act(async () => script.dispatchEvent(new Event('error')));
  expect(screen.getByRole('alert').textContent).toMatch(/unavailable/i);
  script.remove();
  consoleError.mockRestore();
});
