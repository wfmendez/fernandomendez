// Inline SVG icons shared across pages. Each one sits next to visible text,
// so they are hidden from screen readers.
const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const solid = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const;

export const ExternalIcon = () => (
  <svg {...line}><path d="M7 17 17 7M9 7h8v8" /></svg>
);
export const BackIcon = () => (
  <svg {...line}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const MailIcon = () => (
  <svg {...line}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
);
export const FileIcon = () => (
  <svg {...line}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
);
export const GitHubIcon = () => (
  <svg {...solid}><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
);
export const LinkedInIcon = () => (
  <svg {...solid}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" transform="translate(2 2) scale(.833)" /></svg>
);
export const WhatsAppIcon = () => (
  <svg {...line}><path d="M4 20l1.2-4A8 8 0 1 1 8.4 19L4 20z" /><path d="M9.2 9c0 3.2 2.6 5.8 5.8 5.8l1-1.8-2.2-1-1 .9a4.6 4.6 0 0 1-1.7-1.7l.9-1-1-2.2L9.2 9z" fill="currentColor" stroke="none" /></svg>
);
export const PlayIcon = () => (
  <svg {...solid}><path d="M8 5.5v13l11-6.5z" /></svg>
);
export const PauseIcon = () => (
  <svg {...solid}><path d="M7 5.5h3.6v13H7zM13.4 5.5H17v13h-3.6z" /></svg>
);
