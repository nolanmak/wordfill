import { waitFor } from '@testing-library/react';
import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals';
import reportWebVitals from './reportWebVitals';

jest.mock('web-vitals', () => ({
  getCLS: jest.fn(),
  getFCP: jest.fn(),
  getFID: jest.fn(),
  getLCP: jest.fn(),
  getTTFB: jest.fn(),
  onCLS: jest.fn(),
  onFCP: jest.fn(),
  onINP: jest.fn(),
  onLCP: jest.fn(),
  onTTFB: jest.fn()
}));

test('registers the callback for the current Web Vitals metrics', async () => {
  const callback = jest.fn();
  reportWebVitals(callback);

  await waitFor(() => {
    for (const register of [onCLS, onFCP, onINP, onLCP, onTTFB]) {
      expect(register).toHaveBeenCalledWith(callback);
    }
  });
});
