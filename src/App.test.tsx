import { render, screen } from '@testing-library/react';
import App from './App';

it('renders the personal AI hero, project entry, and public email only', () => {
  render(<App />);

  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /power ai/i })).toBeInTheDocument();
  expect(screen.getAllByText(/李豪涛/).length).toBeGreaterThan(0);
  expect(screen.getByText(/AI \/ LLM Engineer/)).toBeInTheDocument();
  expect(screen.getAllByText('RAG').length).toBeGreaterThan(1);
  expect(screen.getByText('技术栈')).toBeInTheDocument();
  expect(screen.queryByText(/Focused on AI/)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects');
  expect(screen.getByText('长沙旅游 RAG 智能对话系统')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute(
    'href',
    'mailto:17718964612@163.com',
  );
  expect(document.body).not.toHaveTextContent('17718964612');
});
