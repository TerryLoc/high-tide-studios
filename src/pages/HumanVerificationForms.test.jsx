import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import Contact from './Contact';
import Booking from './Booking';
import { siteConfig } from '../config/site';

const originalContactFormEnabled = process.env.REACT_APP_CONTACT_FORM_ENABLED;

jest.mock('@emailjs/browser', () => ({ send: jest.fn() }));
jest.mock('react-router-dom', () => ({
  useSearchParams: () => [new URLSearchParams()],
  Link: ({ children }) => <>{children}</>,
}));
jest.mock('../components/SEO', () => () => null);
jest.mock('../components/AnimatedSection', () => ({
  FadeIn: ({ children }) => <>{children}</>,
  FadeInUp: ({ children }) => <>{children}</>,
}));
jest.mock('../components/HumanVerification', () => ({ onChange, error }) => (
  <div>
    <button type="button" onClick={() => onChange('test-token')}>Verify</button>
    <button type="button" onClick={() => onChange('')}>Expire</button>
    {error && <span>{error}</span>}
  </div>
));

beforeEach(() => {
  process.env.REACT_APP_CONTACT_FORM_ENABLED = 'true';
  emailjs.send.mockReset();
  emailjs.send.mockResolvedValue({});
});

afterEach(() => {
  if (originalContactFormEnabled === undefined) {
    delete process.env.REACT_APP_CONTACT_FORM_ENABLED;
  } else {
    process.env.REACT_APP_CONTACT_FORM_ENABLED = originalContactFormEnabled;
  }
});

function fillContact() {
  fireEvent.change(screen.getByLabelText(/^Name/), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'alex@example.com' } });
  fireEvent.change(screen.getByLabelText(/^Message/), { target: { value: 'A valid message' } });
}

test('contact form is closed by default and offers direct email', () => {
  delete process.env.REACT_APP_CONTACT_FORM_ENABLED;
  render(<Contact />);
  expect(screen.getByText('Contact Form Temporarily Closed')).toBeTruthy();
  expect(screen.queryByRole('button', { name: /send message/i })).toBeNull();
  expect(screen.queryByText('Verify')).toBeNull();
  expect(screen.getByRole('link', { name: siteConfig.contact.email }).getAttribute('href'))
    .toBe(`mailto:${siteConfig.contact.email}`);
  expect(emailjs.send).not.toHaveBeenCalled();
});

test('contact requires a current token and sends one verified request', async () => {
  render(<Contact />);
  fillContact();
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  expect(screen.getByText('Please confirm you are human.')).toBeTruthy();
  expect(emailjs.send).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText('Verify'));
  fireEvent.click(screen.getByText('Expire'));
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  expect(emailjs.send).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText('Verify'));
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  await screen.findByText('Message Sent');
  expect(emailjs.send).toHaveBeenCalledTimes(1);
  expect(emailjs.send.mock.calls[0][2]).toEqual(expect.objectContaining({
    'g-recaptcha-response': 'test-token',
    from_email: 'alex@example.com',
    client_eyebrow_text: 'Message Received',
    client_content_html: expect.stringContaining('A valid message'),
  }));
});

test('contact requires a fresh verification after a failed send', async () => {
  emailjs.send.mockRejectedValueOnce(new Error('Network error'));
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  render(<Contact />);
  fillContact();
  fireEvent.click(screen.getByText('Verify'));
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  await screen.findByText(/Failed to send message/);
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  expect(screen.getByText('Please confirm you are human.')).toBeTruthy();
  expect(emailjs.send).toHaveBeenCalledTimes(1);
  consoleError.mockRestore();
});

test('booking requires verification and sends the token with both email contents', async () => {
  render(<Booking />);
  fireEvent.click(screen.getByRole('button', { name: 'Next month' }));
  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1, 1);
  const dateLabel = `1 ${nextMonth.toLocaleString('en-US', { month: 'long' })} ${nextMonth.getFullYear()}`;
  fireEvent.click(screen.getByRole('button', { name: dateLabel }));
  fireEvent.change(screen.getByLabelText(/^Full Name/), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'alex@example.com' } });
  fireEvent.change(screen.getByLabelText(/^Phone/), { target: { value: '123456789' } });
  fireEvent.change(screen.getByLabelText(/^Select Package/), { target: { value: 'bronze' } });
  fireEvent.click(screen.getByRole('checkbox'));

  fireEvent.click(screen.getByRole('button', { name: /request booking/i }));
  expect(screen.getByText('Please confirm you are human.')).toBeTruthy();
  expect(emailjs.send).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Verify'));
  fireEvent.click(screen.getByRole('button', { name: /request booking/i }));
  await waitFor(() => expect(emailjs.send).toHaveBeenCalledTimes(1));
  expect(emailjs.send.mock.calls[0][2]).toEqual(expect.objectContaining({
    'g-recaptcha-response': 'test-token',
    from_email: 'alex@example.com',
    client_eyebrow_text: 'Studio Booking',
    client_content_html: expect.stringContaining('BRONZE'),
  }));
  await screen.findByText('Booking Request Received');
});
