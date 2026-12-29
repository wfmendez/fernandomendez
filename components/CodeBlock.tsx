import type { ReactNode } from 'react';
import { codeToHtml } from 'shiki';
import type { CodeExcerpt } from '@/data/cases';
import type { T } from '@/lib/i18n';

// `backticks` in a caption become <code>.
const inlineCode = (text: string): ReactNode[] =>
  text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

// A real excerpt from a project's code, highlighted on the server at build
// time: the page ships plain HTML and no highlighting JavaScript.
export default async function CodeBlock({ t, code }: { t: T; code: CodeExcerpt }) {
  const html = await codeToHtml(code.source, { lang: code.lang, theme: 'github-dark-default' });

  return (
    <figure className="code">
      <div className="code-bar">
        <span>{code.file}</span>
        {code.href ? (
          <a href={code.href} target="_blank" rel="noopener noreferrer">
            {t('View on GitHub')}
          </a>
        ) : (
          <span>{t('Private repository')}</span>
        )}
      </div>
      <div className="code-body" dangerouslySetInnerHTML={{ __html: html }} />
      <figcaption>{inlineCode(code.caption)}</figcaption>
    </figure>
  );
}
