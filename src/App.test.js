import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import Section from './components/layout/Section';

test('renders portfolio content and preserves experience links without IntersectionObserver', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /bramantio krisno aji/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /where i've made an impact/i })).toBeInTheDocument();
  expect(screen.getByText('Central Bank of Indonesia (Currently)')).toBeInTheDocument();
  expect(screen.getByText('Asset Management Project (On Going)')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /view experience/i })).toHaveAttribute('href', '#experiences');
  expect(document.getElementById('experiences')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /bramantioaji@gmail.com/i })).toHaveAttribute('href', 'mailto:bramantioaji@gmail.com');
});

test('mobile menu opens and closes when a section is selected or Escape is pressed', () => {
  render(<App />);

  const button = screen.getByRole('button', { name: /open menu/i });
  const menu = document.getElementById('mobile-menu');
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(menu).not.toBeVisible();

  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(menu).toBeVisible();
  fireEvent.click(within(menu).getByRole('link', { name: 'Experience' }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(menu).not.toBeVisible();

  fireEvent.click(button);
  within(menu).getByRole('link', { name: 'About' }).focus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();
});

test('reveals a section heading when it enters the viewport and disconnects the observer', () => {
  let onIntersection;
  const disconnect = jest.fn();
  window.IntersectionObserver = jest.fn((callback) => {
    onIntersection = callback;
    return { observe: jest.fn(), disconnect };
  });

  const { unmount } = render(<Section id="example" number="01" title="Example">Content</Section>);
  const headingContainer = screen.getByRole('heading', { name: 'Example' }).parentElement.parentElement;
  expect(headingContainer).not.toHaveClass('motion-safe:animate-reveal');

  act(() => onIntersection([{ isIntersecting: true }]));
  expect(headingContainer).toHaveClass('motion-safe:animate-reveal');
  expect(disconnect).toHaveBeenCalled();

  unmount();
  delete window.IntersectionObserver;
});
