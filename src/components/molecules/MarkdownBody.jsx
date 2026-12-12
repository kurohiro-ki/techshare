import ReactMarkdown from 'react-markdown';

export function MarkdownBody({ content }) {
  return <div className="markdown"><ReactMarkdown>{content}</ReactMarkdown></div>;
}
