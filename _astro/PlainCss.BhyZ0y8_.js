import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { f, i, p, r, s, t as o, u } from "./doc.BrzFd5Td.js";
import { g } from "./useOverflow.B66oVrUV.js";
var c = e(t(), 1), d = g(), n = [...new Set([...`/*
   Plain classes for pages with no React and no Tailwind. They match the React
   components and use only --sk-* variables. The layer lets a page's own CSS
   win with no specificity fights.
*/
@layer components {
  :root {
    --sk-glyph-check: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E");
    --sk-glyph-minus: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3C/svg%3E");
    --sk-glyph-chevron-down: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    --sk-glyph-chevron-right: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E");
    --sk-glyph-sort: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m7 15 5 5 5-5'/%3E%3Cpath d='m7 9 5-5 5 5'/%3E%3C/svg%3E");
    --sk-glyph-sort-up: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12 7-7 7 7'/%3E%3Cpath d='M12 19V5'/%3E%3C/svg%3E");
    --sk-glyph-sort-down: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 5v14'/%3E%3Cpath d='m19 12-7 7-7-7'/%3E%3C/svg%3E");
    --sk-glyph-ok: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='m16 9-5.5 5.5L8 12'/%3E%3C/svg%3E");
    --sk-glyph-info: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M12 16v-4'/%3E%3Cpath d='M12 8h.01'/%3E%3C/svg%3E");
    --sk-glyph-warn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'/%3E%3Cpath d='M12 9v4'/%3E%3Cpath d='M12 17h.01'/%3E%3C/svg%3E");
    --sk-glyph-danger: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 16h.01'/%3E%3Cpath d='M12 8v4'/%3E%3Cpath d='M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z'/%3E%3C/svg%3E");
    --sk-glyph-error: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='8' x2='12' y2='12'/%3E%3Cline x1='12' y1='16' x2='12.01' y2='16'/%3E%3C/svg%3E");
    --sk-glyph-tip: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5'/%3E%3Cpath d='M9 18h6'/%3E%3Cpath d='M10 22h4'/%3E%3C/svg%3E");
  }

  :root:has(.sk-dialog:modal) {
    overflow: hidden;
  }

  .sk-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--sk-space-2);
    box-sizing: border-box;
    max-width: 100%;
    min-height: var(--sk-control-md);
    padding-block: var(--sk-space-1);
    padding-inline: var(--sk-space-3);
    border: 1px solid transparent;
    border-radius: var(--sk-radius-md);
    background: var(--sk-accent);
    color: var(--sk-accent-fg);
    font: inherit;
    font-size: var(--sk-text-body);
    font-weight: 500;
    line-height: var(--sk-leading-tight);
    text-align: center;
    text-decoration: none;
    overflow-wrap: break-word;
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--sk-duration-fast) var(--sk-ease-out),
      border-color var(--sk-duration-fast) var(--sk-ease-out),
      color var(--sk-duration-fast) var(--sk-ease-out),
      transform var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-button:hover {
    background: var(--sk-accent-strong);
  }

  .sk-button:active:not(:disabled, [aria-disabled='true']) {
    transform: translateY(1px);
  }

  .sk-button:disabled,
  .sk-button[aria-disabled='true'] {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .sk-button[aria-busy='true'] {
    cursor: progress;
  }

  .sk-button[aria-busy='true']::before {
    content: '';
    flex: none;
    box-sizing: border-box;
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-inline-end-color: transparent;
    border-radius: var(--sk-radius-full);
    animation: sk-spin 0.8s linear infinite;
  }

  .sk-button svg {
    flex: none;
    width: 1rem;
    height: 1rem;
  }

  .sk-button--outline {
    border: 1px solid var(--sk-border-strong);
    background: var(--sk-surface);
    color: var(--sk-fg);
  }

  .sk-button--outline:hover {
    background: var(--sk-hover);
  }

  .sk-button--ghost {
    background: transparent;
    color: var(--sk-fg);
  }

  .sk-button--ghost:hover {
    background: var(--sk-hover);
  }

  :is(.sk-button--outline, .sk-button--ghost)[aria-pressed='true'],
  :is(.sk-button--outline, .sk-button--ghost)[aria-expanded='true'] {
    background: var(--sk-selected);
  }

  .sk-button--danger {
    background: var(--sk-danger);
    color: var(--sk-danger-fg);
  }

  .sk-button--danger:hover {
    background: var(--sk-danger);
    opacity: 0.9;
  }

  .sk-button--sm {
    min-height: var(--sk-control-sm);
    padding-inline: var(--sk-space-2);
    font-size: var(--sk-text-caption);
  }

  .sk-button--lg {
    min-height: var(--sk-control-lg);
    padding-inline: var(--sk-space-4);
  }

  .sk-button--icon {
    width: var(--sk-control-md);
    padding: 0;
  }

  .sk-button--icon.sk-button--sm {
    width: var(--sk-control-sm);
  }

  .sk-button--icon.sk-button--lg {
    width: var(--sk-control-lg);
  }

  .sk-link {
    border-radius: var(--sk-radius-sm);
    color: var(--sk-accent-text);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.15em;
  }

  .sk-link:hover {
    text-decoration-thickness: 2px;
  }

  .sk-link[aria-current]:not([aria-current='false']) {
    font-weight: 600;
    text-decoration: none;
  }

  .sk-field {
    display: flex;
    flex-direction: column;
    gap: var(--sk-space-1);
    min-width: 0;
  }

  .sk-field > * {
    margin-block: 0;
  }

  .sk-label {
    color: var(--sk-fg);
    font-size: var(--sk-text-caption);
    font-weight: 500;
  }

  .sk-required {
    margin-inline-start: 0.125rem;
    color: var(--sk-danger);
  }

  .sk-optional {
    margin-inline-start: var(--sk-space-1);
    color: var(--sk-muted);
    font-weight: 400;
  }

  .sk-hint {
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
  }

  .sk-hint a {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  .sk-input {
    height: var(--sk-control-md);
    padding-inline: var(--sk-space-2);
    border: 1px solid var(--sk-border-strong);
    border-radius: var(--sk-radius-md);
    background: var(--sk-input);
    color: var(--sk-fg);
    font: inherit;
    font-size: var(--sk-text-body);
  }

  .sk-input[aria-invalid='true'] {
    border-color: var(--sk-danger);
  }

  .sk-input,
  .sk-textarea,
  .sk-select {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    margin: 0;
    border: 1px solid var(--sk-border-strong);
    border-radius: var(--sk-radius-md);
    background-color: var(--sk-input);
    color: var(--sk-fg);
    font: inherit;
    font-size: var(--sk-text-body);
    transition:
      border-color var(--sk-duration-fast) var(--sk-ease-out),
      background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  :is(.sk-input, .sk-textarea)::placeholder {
    color: var(--sk-muted);
    opacity: 1;
  }

  :is(.sk-input, .sk-textarea, .sk-select):hover:not(:is(:disabled, [aria-invalid='true'], :user-invalid)) {
    border-color: var(--sk-muted);
  }

  :is(.sk-input, .sk-textarea, .sk-select):is([aria-invalid='true'], :user-invalid) {
    border-color: var(--sk-danger);
  }

  :is(.sk-input, .sk-textarea):read-only:not(:disabled) {
    background-color: var(--sk-sunken);
  }

  :is(.sk-input, .sk-textarea, .sk-select):disabled {
    border-color: var(--sk-border);
    background-color: var(--sk-sunken);
    color: var(--sk-muted);
    cursor: not-allowed;
  }

  .sk-textarea {
    display: block;
    min-height: 5rem;
    padding: var(--sk-space-2) 0.625rem;
    line-height: var(--sk-leading-prose);
    resize: vertical;
  }

  .sk-textarea--mono {
    font-family: var(--sk-font-mono);
  }

  .sk-select {
    height: var(--sk-control-md);
    padding-block: 0;
    padding-inline: 0.625rem 2rem;
    appearance: none;
    background-image:
      linear-gradient(45deg, transparent 50%, var(--sk-muted) 50%),
      linear-gradient(135deg, var(--sk-muted) 50%, transparent 50%);
    background-position:
      calc(100% - 1rem) 50%,
      calc(100% - 0.6875rem) 50%;
    background-size: 0.3125rem 0.3125rem;
    background-repeat: no-repeat;
    cursor: pointer;
  }

  .sk-select:dir(rtl) {
    background-position:
      0.375rem 50%,
      0.6875rem 50%;
  }

  .sk-select:is([multiple], [size]:not([size='1'])) {
    height: auto;
    padding: var(--sk-space-1);
    background-image: none;
  }

  .sk-select option {
    background-color: var(--sk-surface);
    color: var(--sk-fg);
  }

  @media (max-width: 40rem) {
    .sk-input,
    .sk-textarea,
    .sk-select {
      font-size: 1rem;
    }
  }

  .sk-fieldset {
    display: flex;
    flex-direction: column;
    gap: var(--sk-space-2);
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .sk-fieldset > legend {
    margin-block-end: var(--sk-space-2);
    padding: 0;
    color: var(--sk-fg);
    font-size: var(--sk-text-caption);
    font-weight: 500;
  }

  .sk-checkbox,
  .sk-radio,
  .sk-switch {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    width: fit-content;
    max-width: 100%;
    min-height: 1.5rem;
    box-sizing: border-box;
    padding-block: 0.125rem;
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-body);
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  .sk-switch {
    align-items: center;
  }

  :is(.sk-checkbox, .sk-radio, .sk-switch):has(input:disabled) {
    color: var(--sk-muted);
    cursor: not-allowed;
  }

  :is(.sk-checkbox, .sk-radio, .sk-switch) > input {
    flex: none;
    box-sizing: border-box;
    margin: 0;
    border: 1px solid var(--sk-border-strong);
    appearance: none;
    cursor: inherit;
    transition:
      border-color var(--sk-duration-fast) var(--sk-ease-out),
      background-color var(--sk-duration-fast) var(--sk-ease-out),
      transform var(--sk-duration-fast) var(--sk-ease-out);
  }

  :is(.sk-checkbox, .sk-radio) > input {
    display: inline-grid;
    place-items: center;
    width: 1rem;
    height: 1rem;
    margin-block-start: 0.1875rem;
    margin-block-start: max(0px, (1lh - 1rem) / 2);
    background-color: var(--sk-input);
  }

  :is(.sk-checkbox, .sk-radio, .sk-switch):hover
    > input:not(:disabled, :checked, :indeterminate, [aria-invalid='true']) {
    border-color: var(--sk-muted);
  }

  :is(.sk-checkbox, .sk-radio, .sk-switch) > input[aria-invalid='true'] {
    border-color: var(--sk-danger);
  }

  .sk-checkbox > input {
    border-radius: var(--sk-radius-sm);
  }

  .sk-checkbox > input::before {
    content: '';
    width: 0.75rem;
    height: 0.75rem;
    background: var(--sk-accent-fg);
    -webkit-mask: var(--sk-glyph-check) center / contain no-repeat;
    mask: var(--sk-glyph-check) center / contain no-repeat;
    transform: scale(0);
    transition: transform var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-checkbox > input:is(:checked, :indeterminate) {
    border-color: var(--sk-accent);
    background-color: var(--sk-accent);
  }

  .sk-checkbox > input:is(:checked, :indeterminate)::before {
    transform: scale(1);
  }

  .sk-checkbox > input:indeterminate::before {
    -webkit-mask-image: var(--sk-glyph-minus);
    mask-image: var(--sk-glyph-minus);
  }

  .sk-checkbox > input:active:not(:disabled) {
    transform: scale(0.95);
  }

  .sk-radio > input {
    border-radius: var(--sk-radius-full);
  }

  .sk-radio > input::before {
    content: '';
    width: 0.5rem;
    height: 0.5rem;
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
    transform: scale(0);
    transition: transform var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-radio > input:checked {
    border-color: var(--sk-accent);
  }

  .sk-radio > input:checked::before {
    transform: scale(1);
  }

  :is(.sk-checkbox, .sk-radio) > input:disabled {
    border-color: var(--sk-border-strong);
    background-color: var(--sk-sunken);
    opacity: 0.6;
  }

  .sk-checkbox > input:disabled::before {
    background: var(--sk-muted);
  }

  .sk-radio > input:disabled::before {
    background: var(--sk-muted);
  }

  .sk-switch > input {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 2.25rem;
    height: 1.25rem;
    padding: 0.125rem;
    border-radius: var(--sk-radius-full);
    background-color: var(--sk-sunken);
  }

  .sk-switch > input::before {
    content: '';
    flex: none;
    width: 0.875rem;
    height: 0.875rem;
    border-radius: var(--sk-radius-full);
    background: var(--sk-muted);
    box-shadow: var(--sk-shadow-sm);
    transition:
      margin-inline-start var(--sk-duration-base) var(--sk-ease-out),
      background-color var(--sk-duration-base) var(--sk-ease-out),
      transform var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-switch > input::after {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-start: 1.25rem;
    width: 0.625rem;
    height: 0.625rem;
    margin-block: auto;
    background: var(--sk-accent);
    -webkit-mask: var(--sk-glyph-check) center / contain no-repeat;
    mask: var(--sk-glyph-check) center / contain no-repeat;
    visibility: hidden;
  }

  .sk-switch > input:checked {
    border-color: var(--sk-accent);
    background-color: var(--sk-accent);
  }

  .sk-switch > input:checked::before {
    margin-inline-start: 1rem;
    background: var(--sk-accent-fg);
  }

  .sk-switch > input:checked::after {
    visibility: visible;
  }

  .sk-switch > input:active:not(:disabled)::before {
    transform: scale(0.9);
  }

  .sk-switch > input:disabled {
    border-color: var(--sk-border);
    opacity: 0.6;
  }

  .sk-field > :is(.sk-checkbox, .sk-radio) ~ :is(.sk-hint, .sk-error, .sk-status) {
    padding-inline-start: 1.625rem;
  }

  .sk-field > .sk-switch ~ :is(.sk-hint, .sk-error, .sk-status) {
    padding-inline-start: 2.875rem;
  }

  .sk-error,
  .sk-status {
    --sk-tone: var(--sk-danger);
    --sk-glyph: var(--sk-glyph-error);
    display: flex;
    align-items: flex-start;
    gap: 0.375rem;
    margin: 0;
    color: var(--sk-tone);
    font-size: var(--sk-text-caption);
    font-weight: 500;
    line-height: var(--sk-leading-body);
    overflow-wrap: anywhere;
  }

  .sk-status {
    --sk-tone: var(--sk-info);
    --sk-glyph: var(--sk-glyph-info);
  }

  .sk-status--ok {
    --sk-tone: var(--sk-ok);
    --sk-glyph: var(--sk-glyph-ok);
  }

  .sk-status--warn {
    --sk-tone: var(--sk-warn);
    --sk-glyph: var(--sk-glyph-warn);
  }

  .sk-status--info {
    --sk-tone: var(--sk-info);
    --sk-glyph: var(--sk-glyph-info);
  }

  :is(.sk-error, .sk-status)::before {
    content: '';
    flex: none;
    width: 0.875rem;
    height: 0.875rem;
    margin-block-start: 0.125rem;
    margin-block-start: max(0px, (1lh - 0.875rem) / 2);
    background: var(--sk-tone);
    -webkit-mask: var(--sk-glyph) center / contain no-repeat;
    mask: var(--sk-glyph) center / contain no-repeat;
  }

  :is(.sk-error, .sk-status):empty {
    display: none;
  }

  .sk-card {
    padding: var(--sk-space-4);
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-lg);
    background: var(--sk-surface);
    color: var(--sk-fg);
    box-shadow: var(--sk-shadow-sm);
  }

  .sk-card--link {
    position: relative;
    transition:
      border-color var(--sk-duration-fast) var(--sk-ease-out),
      box-shadow var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-card--link:hover {
    border-color: var(--sk-border-strong);
    box-shadow: var(--sk-shadow-md);
  }

  .sk-card__link::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  .sk-card__link:focus-visible {
    outline: none;
  }

  .sk-card--link:has(.sk-card__link:focus-visible) {
    outline: var(--sk-focus-width) solid var(--sk-focus);
    outline-offset: var(--sk-focus-offset);
  }

  .sk-badge {
    display: inline-flex;
    align-items: center;
    gap: var(--sk-space-1);
    padding: 0.125rem var(--sk-space-2);
    border: 1px solid transparent;
    border-radius: var(--sk-radius-full);
    background: var(--sk-sunken);
    color: var(--sk-fg);
    font-size: var(--sk-text-caption);
    font-weight: 500;
    line-height: var(--sk-leading-body);
    white-space: nowrap;
  }

  .sk-badge--accent {
    background: var(--sk-accent-soft);
    color: var(--sk-accent-text);
  }

  .sk-badge--ok {
    background: var(--sk-ok-soft);
    color: var(--sk-ok);
  }

  .sk-badge--warn {
    background: var(--sk-warn-soft);
    color: var(--sk-warn);
  }

  .sk-badge--danger {
    background: var(--sk-danger-soft);
    color: var(--sk-danger);
  }

  .sk-badge--info {
    background: var(--sk-info-soft);
    color: var(--sk-info);
  }

  .sk-alert {
    --sk-tone: var(--sk-info);
    --sk-glyph: var(--sk-glyph-info);
    position: relative;
    padding: var(--sk-space-3);
    padding-inline-start: calc(var(--sk-space-3) * 2 + 1rem);
    border: 1px solid var(--sk-info);
    border-left: 4px solid var(--sk-info);
    border-radius: var(--sk-radius-md);
    background: var(--sk-info-soft);
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-body);
    overflow-wrap: anywhere;
  }

  .sk-alert--info {
    --sk-tone: var(--sk-info);
    --sk-glyph: var(--sk-glyph-info);
  }

  .sk-alert--ok {
    --sk-tone: var(--sk-ok);
    --sk-glyph: var(--sk-glyph-ok);
    border-color: var(--sk-ok);
    background: var(--sk-ok-soft);
  }

  .sk-alert--warn {
    --sk-tone: var(--sk-warn);
    --sk-glyph: var(--sk-glyph-warn);
    border-color: var(--sk-warn);
    background: var(--sk-warn-soft);
  }

  .sk-alert--danger {
    --sk-tone: var(--sk-danger);
    --sk-glyph: var(--sk-glyph-danger);
    border-color: var(--sk-danger);
    background: var(--sk-danger-soft);
  }

  .sk-alert:dir(rtl) {
    border-left-width: 1px;
    border-right-width: 4px;
  }

  .sk-callout {
    --sk-tone: var(--sk-info);
    --sk-glyph: var(--sk-glyph-info);
    position: relative;
    padding: var(--sk-space-3) var(--sk-space-4);
    padding-inline-start: calc(var(--sk-space-4) + 1rem + var(--sk-space-3));
    border: 1px solid var(--sk-border);
    border-inline-start: 4px solid var(--sk-tone);
    border-radius: var(--sk-radius-md);
    background: var(--sk-sunken);
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-prose);
    overflow-wrap: anywhere;
  }

  .sk-callout--info {
    --sk-tone: var(--sk-info);
    --sk-glyph: var(--sk-glyph-info);
  }

  .sk-callout--tip {
    --sk-tone: var(--sk-accent-text);
    --sk-glyph: var(--sk-glyph-tip);
  }

  .sk-callout--ok {
    --sk-tone: var(--sk-ok);
    --sk-glyph: var(--sk-glyph-ok);
  }

  .sk-callout--warn {
    --sk-tone: var(--sk-warn);
    --sk-glyph: var(--sk-glyph-warn);
  }

  .sk-callout--danger {
    --sk-tone: var(--sk-danger);
    --sk-glyph: var(--sk-glyph-danger);
  }

  .sk-callout__title {
    display: block;
    color: var(--sk-tone);
    font-weight: 600;
  }

  :is(.sk-alert, .sk-callout)::before {
    content: '';
    position: absolute;
    inset-block-start: calc(var(--sk-space-3) + 0.125rem);
    inset-block-start: calc(var(--sk-space-3) + max(0px, (1lh - 1rem) / 2));
    width: 1rem;
    height: 1rem;
    background: var(--sk-tone);
    -webkit-mask: var(--sk-glyph) center / contain no-repeat;
    mask: var(--sk-glyph) center / contain no-repeat;
  }

  .sk-alert::before {
    inset-inline-start: var(--sk-space-3);
  }

  .sk-callout::before {
    inset-inline-start: var(--sk-space-4);
  }

  .sk-alert__title {
    display: block;
    font-weight: 600;
  }

  :is(.sk-alert, .sk-callout) > * {
    margin-block: 0;
  }

  :is(.sk-alert, .sk-callout) > * + * {
    margin-block-start: var(--sk-space-1);
  }

  :is(.sk-alert, .sk-callout) a:not([class]) {
    color: inherit;
    font-weight: 500;
    text-decoration: underline;
  }

  :is(.sk-alert, .sk-callout) :is(ul, ol) {
    padding-inline-start: var(--sk-space-5);
  }

  .sk-alert__actions,
  .sk-callout__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--sk-space-2);
  }

  :is(.sk-alert, .sk-callout) > :is(.sk-alert__actions, .sk-callout__actions) {
    margin-block-start: var(--sk-space-3);
  }

  .sk-table-wrap {
    container-type: inline-size;
    position: relative;
    max-width: 100%;
    overflow-x: auto;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-lg);
    background: var(--sk-surface);
    overscroll-behavior-inline: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--sk-border-strong) var(--sk-sunken);
  }

  .sk-table:not(.sk-table--stack) :is(th, td) {
    min-width: 7rem;
  }

  .sk-table-scroll {
    position: relative;
    max-width: 100%;
    min-width: 0;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-lg);
    background: var(--sk-surface);
    overflow: hidden;
  }

  .sk-table-scroll::before,
  .sk-table-scroll::after {
    content: '';
    position: absolute;
    inset-block: 0;
    z-index: 4;
    width: 1.5rem;
    pointer-events: none;
    opacity: 0;
    transition: opacity var(--sk-duration-fast, 120ms) ease;
  }

  .sk-table-scroll::before {
    inset-inline-start: 0;
    background: linear-gradient(to right, color-mix(in oklab, var(--sk-fg) 24%, transparent), transparent);
  }

  .sk-table-scroll::after {
    inset-inline-end: 0;
    background: linear-gradient(to left, color-mix(in oklab, var(--sk-fg) 24%, transparent), transparent);
  }

  .sk-table-scroll:dir(rtl)::before {
    background: linear-gradient(to left, color-mix(in oklab, var(--sk-fg) 24%, transparent), transparent);
  }

  .sk-table-scroll:dir(rtl)::after {
    background: linear-gradient(to right, color-mix(in oklab, var(--sk-fg) 24%, transparent), transparent);
  }

  @supports not (animation-timeline: scroll()) {
    .sk-table-scroll[data-sk-table-start]::before,
    .sk-table-scroll[data-sk-table-end]::after {
      opacity: 1;
    }

    .sk-table-scroll[data-sk-table-start]
      > .sk-table-scroll__box
      > table[data-sk-table-sticky]
      > :is(thead, tbody, tfoot)
      > tr
      > :first-child,
    .sk-table-scroll[data-sk-table-start] > .sk-table-scroll__box > table [data-sk-pinned] {
      box-shadow: 1px 0 0 var(--sk-border-strong);
    }

    .sk-table-scroll[data-sk-table-start]:dir(rtl)
      > .sk-table-scroll__box
      > table[data-sk-table-sticky]
      > :is(thead, tbody, tfoot)
      > tr
      > :first-child,
    .sk-table-scroll[data-sk-table-start]:dir(rtl) > .sk-table-scroll__box > table [data-sk-pinned] {
      box-shadow: -1px 0 0 var(--sk-border-strong);
    }
  }

  @supports (animation-timeline: scroll()) {
    .sk-table-scroll {
      timeline-scope: --sk-table-x;
    }

    .sk-table-scroll > .sk-table-scroll__box {
      scroll-timeline: --sk-table-x inline;
    }

    .sk-table-scroll::before {
      animation-name: sk-table-shade-in;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: --sk-table-x;
      animation-range: 0 1.5rem;
    }

    .sk-table-scroll::after {
      animation-name: sk-table-shade-out;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: --sk-table-x;
      animation-range: calc(100% - 1.5rem) 100%;
    }

    .sk-table-scroll__box > table[data-sk-table-sticky] > :is(thead, tbody, tfoot) > tr > :first-child,
    .sk-table-scroll__box > table [data-sk-pinned] {
      animation-name: sk-table-stuck;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: scroll(nearest inline);
      animation-range: 0 1rem;
    }

    .sk-table-scroll__box > table[data-sk-table-sticky-head] > thead > tr > *::after {
      animation-name: sk-table-lift;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: scroll(nearest block);
      animation-range: 0 1rem;
    }
  }

  @keyframes sk-table-shade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes sk-table-shade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @keyframes sk-table-stuck {
    from {
      box-shadow: 1px 0 0 transparent;
    }
    to {
      box-shadow: 1px 0 0 var(--sk-border-strong);
    }
  }

  @keyframes sk-table-lift {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .sk-table-scroll > .sk-table-scroll__box {
    position: relative;
    max-width: 100%;
    margin: 0;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    border: 0;
    border-radius: 0;
    background: transparent;
    scrollbar-width: thin;
    scrollbar-color: var(--sk-border-strong) var(--sk-sunken);
  }

  .sk-table-scroll > .sk-table-scroll__box:has(> table[data-sk-table-sticky-head]) {
    max-block-size: var(--sk-table-height, 28rem);
    overflow-y: auto;
    overscroll-behavior-block: contain;
  }

  .sk-table-scroll__box > table {
    width: 100%;
    margin: 0;
    border-collapse: separate;
    border-spacing: 0;
  }

  .sk-table-scroll__box :is(th, td) {
    min-width: 7rem;
    overflow-wrap: break-word;
  }

  .sk-table-scroll__box td:has(> .sk-badge, > .sk-status, > time),
  .sk-table-scroll__box th > a {
    white-space: nowrap;
  }

  .sk-table-scroll__box > :is(table:not([class]), table[data-sk-styled]) :is(th, td) {
    padding: var(--sk-space-3) var(--sk-space-4);
    border-bottom: 1px solid var(--sk-border);
    text-align: start;
    vertical-align: top;
  }

  .sk-table-scroll__box > :is(table:not([class]), table[data-sk-styled]) > thead th {
    background: var(--sk-sunken);
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 600;
    vertical-align: bottom;
  }

  .sk-table-scroll__box > table[data-sk-styled] {
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-body);
  }

  .sk-table-scroll__box > table[data-sk-styled] > thead th {
    letter-spacing: var(--sk-tracking-label);
    text-transform: uppercase;
    white-space: nowrap;
  }

  .sk-table-scroll__box > table[data-sk-styled] > tbody > tr > th {
    font-weight: 500;
  }

  .sk-table-scroll__box :is(th, td)[data-actions] {
    inline-size: 1px;
    white-space: nowrap;
    text-align: end;
  }

  .sk-table-scroll__box > table > :last-child > tr:last-child > * {
    border-bottom: 0;
  }

  .sk-table-scroll__box > table > tbody > tr {
    background: var(--sk-surface);
  }

  .sk-table-scroll__box > table > tbody > tr > :is(th, td) {
    background-image: linear-gradient(var(--sk-row-tint, transparent), var(--sk-row-tint, transparent));
  }

  .sk-table-scroll__box > table > tbody > tr:hover {
    --sk-row-tint: var(--sk-hover);
    background: var(--sk-surface);
  }

  .sk-table-scroll__box > table > tbody > tr:is([aria-selected='true'], [aria-current]:not([aria-current='false'])) {
    --sk-row-tint: var(--sk-selected);
    background: var(--sk-surface);
  }

  .sk-table-scroll__box > table[data-sk-zebra] > tbody > tr:nth-child(even):not(:hover) {
    --sk-row-tint: color-mix(in oklab, var(--sk-fg) 4%, transparent);
  }

  .sk-table-scroll__box > table[data-sk-density='compact'] :is(th, td) {
    padding-block: var(--sk-space-2);
  }

  .sk-table-scroll__box > table[data-sk-density='spacious'] :is(th, td) {
    padding-block: var(--sk-space-4);
  }

  .sk-table-scroll__box :is(th, td):is([data-numeric], .sk-table__num) {
    font-variant-numeric: tabular-nums;
    text-align: end;
  }

  .sk-table__truncate {
    display: block;
    max-inline-size: var(--sk-table-truncate, 16rem);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sk-table-scroll__box > table[data-sk-table-sticky] > :is(thead, tbody, tfoot) > tr > :first-child {
    position: sticky;
    inset-inline-start: 0;
    z-index: 2;
    background-color: var(--sk-surface);
  }

  .sk-table-scroll__box > table > thead > tr > *,
  .sk-table-scroll__box > table[data-sk-table-sticky] > thead > tr > :first-child {
    background-color: var(--sk-sunken);
  }

  .sk-table-scroll__box > table[data-sk-table-sticky-head] > thead > tr > * {
    position: sticky;
    inset-block-start: 0;
    z-index: 3;
    background-color: var(--sk-sunken);
  }

  .sk-table-scroll__box > table[data-sk-table-sticky-head][data-sk-table-sticky] > thead > tr > :first-child {
    z-index: 4;
  }

  .sk-table-scroll__box > table[data-sk-table-sticky-head] > thead > tr > *::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    inset-block-end: -1px;
    height: 1px;
    background: var(--sk-border-strong);
    opacity: 0;
    pointer-events: none;
  }

  @supports not (animation-timeline: scroll()) {
    .sk-table-scroll__box > table[data-sk-table-sticky-head] > thead > tr > *::after {
      opacity: 1;
    }
  }

  .sk-table-scroll__hint {
    margin: 0 0 var(--sk-space-2);
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
  }

  .sk-table-scroll__hint[hidden] {
    display: none;
  }

  @media (hover: hover) and (pointer: fine) {
    .sk-table-scroll__hint {
      display: none;
    }
  }

  .sk-table-scroll__tools {
    display: none;
    margin: 0 0 var(--sk-space-2);
  }

  .sk-table-scroll__panel {
    margin: var(--sk-space-2) 0 0;
    padding: var(--sk-space-3) var(--sk-space-4);
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-lg);
    background: var(--sk-surface);
  }

  .sk-table-scroll__panel[hidden] {
    display: none;
  }

  .sk-table-scroll__panel > legend {
    padding-inline: var(--sk-space-1);
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
  }

  .sk-table-scroll__panel > label {
    display: flex;
    align-items: center;
    gap: var(--sk-space-3);
    min-block-size: 2.75rem;
  }

  .sk-table-scroll__panel input {
    inline-size: 1.25rem;
    block-size: 1.25rem;
    accent-color: var(--sk-accent);
  }

  @media screen and (max-width: 40rem) {
    .sk-table-scroll__tools {
      display: block;
    }

    .sk-table-scroll__box > table[data-sk-phone='priority'] :is(th, td)[data-sk-priority='low']:not([data-sk-shown]) {
      display: none;
    }

    .sk-table-scroll:has(> .sk-table-scroll__box > table[data-sk-phone='cards']) {
      border: 0;
      border-radius: 0;
      background: transparent;
      overflow: visible;
    }

    .sk-table-scroll:has(> .sk-table-scroll__box > table[data-sk-phone='cards'])::before,
    .sk-table-scroll:has(> .sk-table-scroll__box > table[data-sk-phone='cards'])::after {
      display: none;
    }

    .sk-table-scroll > .sk-table-scroll__box:has(> table[data-sk-phone='cards']) {
      overflow: visible;
      max-block-size: none;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'],
    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(caption, thead, tbody, tfoot) {
      display: block;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > caption {
      padding: 0 0 var(--sk-space-3);
      border: 0;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > thead:not(:has(th[aria-sort])),
    .sk-table-scroll__box > table[data-sk-phone='cards'] > thead th:not([aria-sort]) {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > thead > tr {
      display: flex;
      flex-wrap: wrap;
      gap: var(--sk-space-1) var(--sk-space-4);
      padding-block-end: var(--sk-space-3);
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > thead th[aria-sort] {
      display: block;
      min-width: 0;
      padding: 0;
      border: 0;
      background: none;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) {
      display: flex;
      flex-direction: column;
      gap: var(--sk-space-3);
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) > tr {
      display: grid;
      grid-template-columns: fit-content(40%) minmax(0, 1fr);
      column-gap: var(--sk-space-4);
      padding: var(--sk-space-2) var(--sk-space-4);
      border: 1px solid var(--sk-border);
      border-radius: var(--sk-radius-lg);
      background: var(--sk-surface);
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) > tr > :is(th, td) {
      display: grid;
      grid-column: 1 / -1;
      grid-template-columns: subgrid;
      min-width: 0;
      padding: 0.375rem 0;
      border: 0;
      background: none;
      box-shadow: none;
      text-align: start;
      position: static;
      animation: none;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) > tr > :not([data-label]) {
      display: block;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) > tr > [data-label]::before {
      content: attr(data-label);
      content: attr(data-label) / '';
      color: var(--sk-muted);
      font-size: var(--sk-text-caption);
      font-weight: 500;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) > tr > [data-label] > * {
      justify-self: start;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] > :is(tbody, tfoot) > tr > th:first-child {
      display: block;
      padding-block: var(--sk-space-2);
      border-block-end: 1px solid var(--sk-border);
      font-size: var(--sk-text-title);
      font-weight: 600;
    }

    .sk-table-scroll__box
      > table[data-sk-phone='cards']
      > :is(tbody, tfoot)
      > tr
      > :is([data-numeric], .sk-table__num) {
      text-align: start;
    }

    .sk-table-scroll__box > table[data-sk-phone='cards'] .sk-table__truncate {
      max-inline-size: none;
      white-space: normal;
    }
  }

  @media (forced-colors: active) {
    .sk-table-scroll::before,
    .sk-table-scroll::after {
      display: none;
    }

    .sk-table-scroll,
    .sk-table-scroll__panel {
      border-color: CanvasText;
    }

    .sk-table-scroll__box > table[data-sk-table-sticky] > :is(thead, tbody, tfoot) > tr > :first-child,
    .sk-table-scroll__box > table [data-sk-pinned] {
      border-inline-end: 1px solid CanvasText;
    }

    .sk-table-scroll__box > table[data-sk-table-sticky-head] > thead > tr > *::after {
      background: CanvasText;
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sk-table-scroll::before,
    .sk-table-scroll::after {
      transition: none;
    }
  }

  @media print {
    .sk-table-scroll {
      border-color: CanvasText;
      overflow: visible;
    }

    .sk-table-scroll::before,
    .sk-table-scroll::after,
    .sk-table-scroll__hint,
    .sk-table-scroll__tools {
      display: none;
    }

    .sk-table-scroll > .sk-table-scroll__box,
    .sk-table-scroll > .sk-table-scroll__box:has(> table[data-sk-table-sticky-head]) {
      overflow: visible;
      max-block-size: none;
    }

    .sk-table-scroll__box > table[data-sk-phone] :is(th, td)[data-sk-priority='low'] {
      display: table-cell;
    }

    .sk-table-scroll__box > table > thead {
      display: table-header-group;
    }

    .sk-table-scroll__box > table > tbody > tr {
      break-inside: avoid;
    }

    .sk-table-scroll__box > table :is(th, td) {
      position: static;
      min-width: 0;
      animation: none;
      box-shadow: none;
    }

    .sk-table-scroll__box > table > thead > tr > *::after {
      display: none;
    }
  }

  .sk-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-body);
    text-align: start;
  }

  .sk-table > caption {
    padding: var(--sk-space-3) var(--sk-space-4);
    border-bottom: 1px solid var(--sk-border);
    font-size: var(--sk-text-title);
    font-weight: 600;
    text-align: start;
  }

  .sk-table :is(th, td) {
    padding: var(--sk-space-3) var(--sk-space-4);
    border-bottom: 1px solid var(--sk-border);
    text-align: start;
    vertical-align: middle;
    overflow-wrap: anywhere;
  }

  .sk-table > thead th {
    padding-block: 0.625rem;
    background: var(--sk-sunken);
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 600;
    letter-spacing: var(--sk-tracking-label);
    text-transform: uppercase;
    vertical-align: bottom;
    overflow-wrap: normal;
  }

  .sk-table > tbody th {
    font-weight: 500;
  }

  .sk-table > tbody > tr {
    transition: background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-table > tbody > tr:hover {
    background: var(--sk-hover);
  }

  .sk-table > tbody > tr:is([aria-selected='true'], [aria-current]:not([aria-current='false'])) {
    background: var(--sk-selected);
  }

  .sk-table > tbody > tr:last-child > * {
    border-bottom: 0;
  }

  .sk-table > tfoot > tr > * {
    border-top: 1px solid var(--sk-border-strong);
    border-bottom: 0;
    font-weight: 600;
  }

  .sk-table :is(th, td).sk-table__num {
    font-variant-numeric: tabular-nums;
    text-align: end;
  }

  .sk-table :is(th, td).sk-table__actions {
    width: 1px;
    white-space: nowrap;
    text-align: end;
  }

  .sk-table--compact :is(th, td) {
    padding-block: var(--sk-space-2);
  }

  .sk-table th[aria-sort] > button {
    display: inline-flex;
    align-items: center;
    gap: var(--sk-space-1);
    margin: calc(var(--sk-space-1) * -1);
    padding: var(--sk-space-1);
    border: 0;
    border-radius: var(--sk-radius-sm);
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;
  }

  .sk-table th[aria-sort] > button:hover {
    background: var(--sk-hover);
    color: var(--sk-fg);
  }

  .sk-table th[aria-sort] > button:focus-visible {
    outline: var(--sk-focus-width) solid var(--sk-focus);
    outline-offset: calc(var(--sk-focus-width) * -1);
  }

  .sk-table th[aria-sort] > button::after {
    content: '';
    flex: none;
    width: 0.875rem;
    height: 0.875rem;
    background: currentColor;
    -webkit-mask: var(--sk-glyph-sort) center / contain no-repeat;
    mask: var(--sk-glyph-sort) center / contain no-repeat;
    opacity: 0.6;
  }

  .sk-table th[aria-sort='ascending'],
  .sk-table th[aria-sort='descending'] {
    color: var(--sk-fg);
  }

  .sk-table th[aria-sort='ascending'] > button::after {
    -webkit-mask-image: var(--sk-glyph-sort-up);
    mask-image: var(--sk-glyph-sort-up);
    opacity: 1;
  }

  .sk-table th[aria-sort='descending'] > button::after {
    -webkit-mask-image: var(--sk-glyph-sort-down);
    mask-image: var(--sk-glyph-sort-down);
    opacity: 1;
  }

  @container (max-width: 40rem) {
    .sk-table--stack,
    .sk-table--stack > :is(thead, tbody, tfoot),
    .sk-table--stack > :is(tbody, tfoot) > tr,
    .sk-table--stack > caption {
      display: block;
    }

    .sk-table--stack > thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .sk-table--stack > :is(tbody, tfoot) > tr {
      padding: var(--sk-space-2) var(--sk-space-4);
      border-bottom: 1px solid var(--sk-border);
    }

    .sk-table--stack > :is(tbody, tfoot) > tr:last-child {
      border-bottom: 0;
    }

    .sk-table--stack > :is(tbody, tfoot) > tr > * {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
      gap: var(--sk-space-3);
      padding: 0.375rem 0;
      border: 0;
      text-align: start;
    }

    .sk-table--stack > :is(tbody, tfoot) > tr > .sk-table__num {
      text-align: start;
    }

    .sk-table--stack > :is(tbody, tfoot) > tr > :not([data-label]) {
      display: block;
    }

    .sk-table--stack > :is(tbody, tfoot) > tr > [data-label]::before {
      content: attr(data-label);
      content: attr(data-label) / '';
      color: var(--sk-muted);
      font-size: var(--sk-text-caption);
      font-weight: 500;
    }

    .sk-table--stack > :is(tbody, tfoot) > tr > .sk-table__actions {
      display: flex;
      justify-content: flex-end;
      width: auto;
    }
  }

  .sk-tabs {
    display: flex;
    gap: var(--sk-space-1);
    min-width: 0;
    max-width: 100%;
    margin: 0;
    padding: 0;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    border-bottom: 1px solid var(--sk-border);
    list-style: none;
    scrollbar-width: thin;
  }

  .sk-tabs > li {
    display: flex;
    flex: none;
  }

  .sk-tabs :is(a, button, [role='tab']) {
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--sk-space-2);
    box-sizing: border-box;
    min-width: 1.5rem;
    height: var(--sk-control-md);
    margin: 0;
    padding-inline: var(--sk-space-3);
    border: 0;
    border-radius: var(--sk-radius-md) var(--sk-radius-md) 0 0;
    background: transparent;
    color: var(--sk-muted);
    font: inherit;
    font-size: var(--sk-text-body);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition:
      color var(--sk-duration-fast) var(--sk-ease-out),
      background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-tabs :is(a, button, [role='tab']):hover {
    background: var(--sk-hover);
    color: var(--sk-fg);
  }

  .sk-tabs :is(a, button, [role='tab']):active {
    background: var(--sk-sunken);
  }

  .sk-tabs :is(a, button, [role='tab']):focus-visible {
    outline: var(--sk-focus-width) solid var(--sk-focus);
    outline-offset: calc(var(--sk-focus-width) * -1);
  }

  .sk-tabs :is([aria-selected='true'], [aria-current]:not([aria-current='false'])) {
    color: var(--sk-fg);
  }

  .sk-tabs :is([aria-selected='true'], [aria-current]:not([aria-current='false']))::after {
    content: '';
    position: absolute;
    inset-inline: var(--sk-space-2);
    bottom: 0;
    height: 2px;
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
  }

  .sk-tabs :is(a, button, [role='tab']):is(:disabled, [aria-disabled='true']) {
    background: transparent;
    color: var(--sk-muted);
    cursor: not-allowed;
    opacity: 0.5;
  }

  .sk-tabs svg {
    flex: none;
    width: 1rem;
    height: 1rem;
  }

  .sk-tabs--vertical {
    flex-direction: column;
    gap: 0.125rem;
    overflow: visible;
    border-bottom: 0;
    border-inline-start: 1px solid var(--sk-border);
  }

  .sk-tabs--vertical :is(a, button, [role='tab']) {
    justify-content: flex-start;
    width: 100%;
    height: auto;
    min-height: var(--sk-control-md);
    padding-block: 0.375rem;
    border-radius: 0;
    border-start-end-radius: var(--sk-radius-md);
    border-end-end-radius: var(--sk-radius-md);
    text-align: start;
    white-space: normal;
  }

  .sk-tabs--vertical :is([aria-selected='true'], [aria-current]:not([aria-current='false']))::after {
    inset-block: 0.375rem;
    inset-inline: -1px auto;
    bottom: 0.375rem;
    width: 2px;
    height: auto;
  }

  .sk-rail {
    position: relative;
    z-index: var(--sk-z-sidebar);
    display: flex;
    flex-shrink: 0;
    block-size: 100%;
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-tight);
  }

  .sk-rail[data-desktop='mac'] {
    --sk-title-bar: 52px;
  }

  .sk-rail:is([data-desktop='windows'], [data-desktop='linux']) {
    --sk-title-bar: 32px;
  }

  .sk-rail :is(ul, ol),
  dialog[data-rail='drawer'] :is(ul, ol) {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .sk-rail [data-rail='drag'],
  dialog[data-rail='drawer'] [data-rail='drag'] {
    flex-shrink: 0;
    block-size: var(--sk-title-bar);
    -webkit-app-region: drag;
    app-region: drag;
  }

  .sk-rail [data-rail='bar'] {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    inline-size: 4.5rem;
    block-size: 100%;
    padding-block: var(--sk-space-2);
    border-inline-end: 1px solid var(--sk-border);
    background: var(--sk-sunken);
  }

  .sk-rail[data-desktop] [data-rail='bar'] {
    padding-block-start: 0;
  }

  .sk-rail [data-rail='top'] {
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    padding-inline: 0.375rem;
    padding-block-end: var(--sk-space-2);
  }

  .sk-rail [data-rail='nav'] {
    flex: 1;
    min-block-size: 0;
    padding-block: var(--sk-space-1);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  }

  .sk-rail [data-rail='nav'] > ul {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0.125rem;
    padding-inline: var(--sk-space-1);
  }

  .sk-rail [data-rail='bottom'] {
    display: flex;
    flex-shrink: 0;
    flex-direction: column;
    align-items: center;
    gap: var(--sk-space-1);
    padding-inline: 0.375rem;
    padding-block-start: var(--sk-space-2);
    border-block-start: 1px solid var(--sk-border);
  }

  .sk-rail [data-rail-item] {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.125rem;
    box-sizing: border-box;
    inline-size: 100%;
    min-block-size: 2.75rem;
    padding: var(--sk-space-1) 0.125rem;
    border: 0;
    border-radius: var(--sk-radius-lg);
    background: transparent;
    color: inherit;
    font: inherit;
    text-decoration: none;
    cursor: pointer;
  }

  .sk-rail [data-rail-item] [data-rail='icon'] {
    position: relative;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    inline-size: 2.25rem;
    block-size: 2.25rem;
    border-radius: var(--sk-radius-lg);
    color: var(--sk-accent-text);
    transition: background-color var(--sk-duration-hover) var(--sk-ease-out);
  }

  .sk-rail [data-rail='icon'] > svg {
    inline-size: 1.25rem;
    block-size: 1.25rem;
  }

  .sk-rail [data-rail-item]:hover [data-rail='icon'],
  .sk-rail [data-rail-item][aria-expanded='true'] [data-rail='icon'] {
    background: var(--sk-hover);
  }

  .sk-rail [data-rail-item][data-current] [data-rail='icon'] {
    background: var(--sk-accent-soft);
    color: var(--sk-accent);
    box-shadow: 0 0 0 1px var(--sk-accent);
  }

  .sk-rail [data-rail-item][data-current] [data-rail='icon'] .sk-icon {
    --sk-icon-fill: var(--sk-icon-soft, var(--sk-accent-soft));
  }

  .sk-rail [data-rail='label'] {
    max-inline-size: 100%;
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 500;
    line-height: var(--sk-leading-tight);
    text-align: center;
    overflow-wrap: break-word;
    hyphens: auto;
  }

  .sk-rail [data-rail-item]:hover [data-rail='label'] {
    color: var(--sk-fg);
  }

  .sk-rail [data-rail-item][data-current] [data-rail='label'] {
    color: var(--sk-fg);
    font-weight: 600;
  }

  .sk-rail [data-rail='count'] {
    position: absolute;
    inset-block-start: -0.25rem;
    inset-inline-end: -0.375rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: 1rem;
    block-size: 1rem;
    padding-inline: var(--sk-space-1);
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
    box-shadow: 0 0 0 2px var(--sk-sunken);
    color: var(--sk-accent-fg);
    font-size: 0.625rem;
    font-weight: 600;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  .sk-rail [data-rail='dock'] {
    flex-shrink: 0;
    block-size: 100%;
    inline-size: 0;
    transition: inline-size var(--sk-duration-hover) ease-out;
  }

  .sk-rail[data-docked='true']:not([data-open='']) [data-rail='dock'] {
    inline-size: 15rem;
  }

  .sk-rail [data-rail='panel'] {
    position: absolute;
    inset-block: 0.5rem;
    inset-inline-start: calc(4.5rem - 1px);
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    inline-size: 15rem;
    min-block-size: 0;
    border: 1px solid var(--sk-border);
    border-start-end-radius: var(--sk-radius-xl);
    border-end-end-radius: var(--sk-radius-xl);
    background: var(--sk-surface);
    box-shadow: var(--sk-shadow-lg);
    visibility: visible;
    opacity: 1;
    translate: 0 0;
    transition:
      opacity var(--sk-duration-hover) ease-out,
      translate var(--sk-duration-hover) ease-out,
      visibility var(--sk-duration-hover) ease-out,
      box-shadow var(--sk-duration-hover) ease-out,
      inset-block var(--sk-duration-hover) ease-out,
      border-radius var(--sk-duration-hover) ease-out;
  }

  .sk-rail [data-rail='panel'][hidden] {
    display: none;
  }

  .sk-rail[data-docked='true'] [data-rail='panel'] {
    inset-block: 0;
    border-block: 0;
    border-inline-start: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .sk-rail[data-open=''] [data-rail='panel'] {
    visibility: hidden;
    opacity: 0;
    translate: -0.5rem 0;
  }

  .sk-rail[data-open='']:dir(rtl) [data-rail='panel'] {
    translate: 0.5rem 0;
  }

  .sk-rail [data-rail='edge'] {
    position: absolute;
    inset-block-start: 1rem;
    inset-inline-start: calc(4.5rem - 0.75rem);
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: 1.5rem;
    block-size: 1.5rem;
    padding: 0;
    border: 1px solid var(--sk-border);
    border-radius: 999px;
    background: var(--sk-surface);
    color: var(--sk-muted);
    box-shadow: var(--sk-shadow-sm);
    cursor: pointer;
    transition:
      inset-inline-start var(--sk-duration-hover) ease-out,
      color var(--sk-duration-fast) ease-out;
  }

  .sk-rail [data-rail='edge']::before {
    position: absolute;
    inset: -0.625rem;
    content: '';
  }

  .sk-rail [data-rail='edge']:hover {
    color: var(--sk-fg);
  }

  .sk-rail:not([data-open='']) [data-rail='edge'] {
    inset-inline-start: calc(4.5rem + 15rem - 0.75rem);
  }

  .sk-rail [data-rail='edge'][aria-expanded='true'] > * {
    rotate: 180deg;
  }

  .sk-rail:dir(rtl) [data-rail='edge'] > * {
    rotate: 180deg;
  }

  .sk-rail:dir(rtl) [data-rail='edge'][aria-expanded='true'] > * {
    rotate: 0deg;
  }

  .sk-rail[data-desktop] [data-rail='panel'] {
    padding-block-start: 0;
  }

  .sk-rail [data-rail='panel'] > :has(> [data-rail='title']),
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > :has(> [data-rail='title']) {
    display: flex;
    align-items: center;
    gap: var(--sk-space-2);
    padding-block: var(--sk-space-3) var(--sk-space-2);
    padding-inline: var(--sk-space-3);
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > :has(> [data-rail='title']) {
    padding-block-start: var(--sk-space-1);
  }

  .sk-rail [data-rail='title'],
  dialog[data-rail='drawer'] [data-rail='title'] {
    flex: 1;
    min-inline-size: 0;
    margin: 0;
    padding-inline-start: var(--sk-space-1);
    color: var(--sk-fg);
    font-size: var(--sk-text-title);
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .sk-rail [data-rail='pin'],
  dialog[data-rail='drawer'] [data-rail='pin'],
  dialog[data-rail='drawer'] [data-rail='close'],
  dialog[data-rail='drawer'] [data-rail='back'] {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    border: 1px solid transparent;
    border-radius: var(--sk-radius-md);
    background: transparent;
    color: var(--sk-muted);
    font: inherit;
    cursor: pointer;
  }

  .sk-rail [data-rail='pin'],
  dialog[data-rail='drawer'] [data-rail='pin'] {
    inline-size: var(--sk-control-sm);
    block-size: var(--sk-control-sm);
  }

  .sk-rail [data-rail='pin']:hover,
  dialog[data-rail='drawer'] [data-rail='pin']:hover,
  dialog[data-rail='drawer'] [data-rail='close']:hover,
  dialog[data-rail='drawer'] [data-rail='back']:hover {
    background: var(--sk-hover);
    color: var(--sk-fg);
  }

  .sk-rail [data-rail='pin'][aria-pressed='true'],
  dialog[data-rail='drawer'] [data-rail='pin'][aria-pressed='true'] {
    border-color: var(--sk-border);
    background: var(--sk-selected);
    color: var(--sk-accent-text);
  }

  .sk-rail [data-rail='filter'],
  dialog[data-rail='drawer'] [data-rail='filter'] {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    box-sizing: border-box;
    block-size: var(--sk-control-sm);
    margin-inline: var(--sk-space-3);
    margin-block-end: var(--sk-space-2);
    padding-inline: var(--sk-space-2);
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-md);
    background: var(--sk-input);
    color: var(--sk-fg);
  }

  .sk-rail [data-rail='filter']:has(input:focus-visible),
  dialog[data-rail='drawer'] [data-rail='filter']:has(input:focus-visible) {
    outline: var(--sk-focus-width) solid var(--sk-focus);
    outline-offset: var(--sk-focus-offset);
  }

  .sk-rail [data-rail='filter'] > svg,
  dialog[data-rail='drawer'] [data-rail='filter'] > svg {
    flex-shrink: 0;
    inline-size: 0.875rem;
    block-size: 0.875rem;
    color: var(--sk-muted);
  }

  .sk-rail [data-rail='filter'] input,
  dialog[data-rail='drawer'] [data-rail='filter'] input {
    flex: 1;
    min-inline-size: 0;
    block-size: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--sk-fg);
    font: inherit;
    font-size: var(--sk-text-body);
    appearance: none;
  }

  .sk-rail [data-rail='filter'] input:focus-visible,
  dialog[data-rail='drawer'] [data-rail='filter'] input:focus-visible {
    outline: none;
  }

  .sk-rail [data-rail='filter'] input::placeholder,
  dialog[data-rail='drawer'] [data-rail='filter'] input::placeholder {
    color: var(--sk-muted);
  }

  .sk-rail [data-rail='filter'] input::-webkit-search-cancel-button,
  dialog[data-rail='drawer'] [data-rail='filter'] input::-webkit-search-cancel-button {
    display: none;
  }

  .sk-rail [data-rail='links'],
  dialog[data-rail='drawer'] [data-rail='links'] {
    flex: 1;
    min-block-size: 0;
    padding-inline: var(--sk-space-2);
    padding-block: var(--sk-space-1) var(--sk-space-3);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .sk-rail [data-rail='links'] ul,
  dialog[data-rail='drawer'] [data-rail='links'] ul,
  .sk-rail [data-rail='flyout-links'],
  dialog[data-rail='drawer'] [data-rail='flyout-links'],
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav ul {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }

  .sk-rail [data-rail='links'] > div,
  dialog[data-rail='drawer'] [data-rail='links'] > div {
    display: flex;
    flex-direction: column;
    gap: var(--sk-space-3);
  }

  .sk-rail [data-rail='links'] > p,
  dialog[data-rail='drawer'] [data-rail='links'] > p {
    margin: 0;
    padding: var(--sk-space-2) var(--sk-space-3);
    color: var(--sk-muted);
  }

  .sk-rail [data-rail='heading'],
  dialog[data-rail='drawer'] [data-rail='heading'] {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin: 0;
    padding-block-end: var(--sk-space-1);
    padding-inline: var(--sk-space-3);
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .sk-rail [data-rail='heading']:has(~ ul :is([aria-current='page'], [data-current-path])),
  dialog[data-rail='drawer'] [data-rail='heading']:has(~ ul :is([aria-current='page'], [data-current-path])) {
    color: var(--sk-accent-text);
  }

  .sk-rail [data-rail='heading']:has(~ ul :is([aria-current='page'], [data-current-path]))::before,
  dialog[data-rail='drawer'] [data-rail='heading']:has(~ ul :is([aria-current='page'], [data-current-path]))::before {
    content: '';
    flex-shrink: 0;
    inline-size: 0.375rem;
    block-size: 0.375rem;
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
  }

  .sk-rail [data-rail='links'] a,
  .sk-rail [data-rail='flyout-links'] a,
  .sk-rail [data-rail='parent'],
  .sk-rail a[data-rail='flyout-title'],
  dialog[data-rail='drawer'] [data-rail='links'] a,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a,
  dialog[data-rail='drawer'] [data-rail='parent'],
  dialog[data-rail='drawer'] a[data-rail='flyout-title'],
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a,
  dialog[data-rail='drawer'] [data-drawer-item] {
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    inline-size: 100%;
    min-block-size: 2.75rem;
    padding: 0.375rem var(--sk-space-3);
    gap: var(--sk-space-3);
    border: 0;
    border-radius: var(--sk-radius-lg);
    background: transparent;
    color: var(--sk-fg);
    font: inherit;
    text-align: start;
    text-decoration: none;
    cursor: pointer;
    transition:
      color var(--sk-duration-fast) var(--sk-ease-out),
      background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-rail [data-rail='links'] a:hover,
  .sk-rail [data-rail='flyout-links'] a:hover,
  .sk-rail [data-rail='parent']:hover,
  .sk-rail a[data-rail='flyout-title']:hover,
  dialog[data-rail='drawer'] [data-rail='links'] a:hover,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a:hover,
  dialog[data-rail='drawer'] [data-rail='parent']:hover,
  dialog[data-rail='drawer'] a[data-rail='flyout-title']:hover,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a:hover,
  dialog[data-rail='drawer'] [data-drawer-item]:hover,
  .sk-rail [data-rail='parent'][aria-expanded='true'],
  dialog[data-rail='drawer'] [data-rail='parent'][aria-expanded='true'] {
    background: var(--sk-hover);
    color: var(--sk-fg);
  }

  .sk-rail [data-rail='links'] a:active,
  .sk-rail [data-rail='flyout-links'] a:active,
  .sk-rail [data-rail='parent']:active,
  .sk-rail a[data-rail='flyout-title']:active,
  dialog[data-rail='drawer'] [data-rail='links'] a:active,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a:active,
  dialog[data-rail='drawer'] [data-rail='parent']:active,
  dialog[data-rail='drawer'] a[data-rail='flyout-title']:active,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a:active,
  dialog[data-rail='drawer'] [data-drawer-item]:active {
    background: var(--sk-selected);
  }

  .sk-rail [data-rail='links'] a[aria-current='page'],
  .sk-rail [data-rail='flyout-links'] a[aria-current='page'],
  .sk-rail [data-rail='parent'][aria-current='page'],
  .sk-rail a[data-rail='flyout-title'][aria-current='page'],
  dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page'],
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page'],
  dialog[data-rail='drawer'] [data-rail='parent'][aria-current='page'],
  dialog[data-rail='drawer'] a[data-rail='flyout-title'][aria-current='page'],
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page'],
  dialog[data-rail='drawer'] [data-drawer-item][aria-current='page'] {
    background: var(--sk-accent-soft);
    color: var(--sk-accent-text);
    font-weight: 500;
  }

  .sk-rail [data-rail='links'] a[aria-current='page']:active,
  .sk-rail [data-rail='flyout-links'] a[aria-current='page']:active,
  .sk-rail [data-rail='parent'][aria-current='page']:active,
  .sk-rail a[data-rail='flyout-title'][aria-current='page']:active,
  dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page']:active,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page']:active,
  dialog[data-rail='drawer'] [data-rail='parent'][aria-current='page']:active,
  dialog[data-rail='drawer'] a[data-rail='flyout-title'][aria-current='page']:active,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page']:active,
  dialog[data-rail='drawer'] [data-drawer-item][aria-current='page']:active {
    background: var(--sk-accent-soft);
  }

  .sk-rail [data-rail='parent'][data-current-path],
  dialog[data-rail='drawer'] [data-rail='parent'][data-current-path] {
    color: var(--sk-accent-text);
    font-weight: 500;
  }

  .sk-rail [data-rail='links'] a > svg,
  .sk-rail [data-rail='flyout-links'] a > svg,
  .sk-rail [data-rail='parent'] > svg,
  .sk-rail a[data-rail='flyout-title'] > svg,
  dialog[data-rail='drawer'] [data-rail='links'] a > svg,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a > svg,
  dialog[data-rail='drawer'] [data-rail='parent'] > svg,
  dialog[data-rail='drawer'] a[data-rail='flyout-title'] > svg,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a > svg,
  dialog[data-rail='drawer'] [data-drawer-item] > svg {
    flex-shrink: 0;
    inline-size: 1.125rem;
    block-size: 1.125rem;
    color: var(--sk-muted);
  }

  .sk-rail [data-rail='links'] a:hover > svg,
  .sk-rail [data-rail='flyout-links'] a:hover > svg,
  .sk-rail [data-rail='parent']:hover > svg,
  .sk-rail a[data-rail='flyout-title']:hover > svg,
  dialog[data-rail='drawer'] [data-rail='links'] a:hover > svg,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a:hover > svg,
  dialog[data-rail='drawer'] [data-rail='parent']:hover > svg,
  dialog[data-rail='drawer'] a[data-rail='flyout-title']:hover > svg,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a:hover > svg,
  dialog[data-rail='drawer'] [data-drawer-item]:hover > svg {
    color: var(--sk-fg);
  }

  .sk-rail [data-rail='links'] a[aria-current='page'] > svg,
  .sk-rail [data-rail='flyout-links'] a[aria-current='page'] > svg,
  .sk-rail [data-rail='parent'][aria-current='page'] > svg,
  .sk-rail a[data-rail='flyout-title'][aria-current='page'] > svg,
  dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page'] > svg,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page'] > svg,
  dialog[data-rail='drawer'] [data-rail='parent'][aria-current='page'] > svg,
  dialog[data-rail='drawer'] a[data-rail='flyout-title'][aria-current='page'] > svg,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page'] > svg,
  dialog[data-rail='drawer'] [data-drawer-item][aria-current='page'] > svg,
  .sk-rail [data-rail='parent'][data-current-path] > svg,
  dialog[data-rail='drawer'] [data-rail='parent'][data-current-path] > svg {
    color: var(--sk-accent);
  }

  .sk-rail [data-rail='links'] a .sk-badge,
  dialog[data-rail='drawer'] [data-rail='links'] a .sk-badge,
  .sk-rail [data-rail='flyout-links'] a .sk-badge,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a .sk-badge,
  .sk-rail [data-rail='parent'] .sk-badge,
  dialog[data-rail='drawer'] [data-rail='parent'] .sk-badge,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a .sk-badge {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: 1.25rem;
    block-size: 1.25rem;
    margin-inline-start: auto;
    padding-inline: 0.375rem;
    border: 0;
    border-radius: var(--sk-radius-full);
    background: var(--sk-sunken);
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .sk-rail [data-rail='links'] a[aria-current='page'] .sk-badge,
  dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page'] .sk-badge,
  .sk-rail [data-rail='flyout-links'] a[aria-current='page'] .sk-badge,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page'] .sk-badge,
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page'] .sk-badge {
    background: var(--sk-surface);
    color: var(--sk-accent-text);
  }

  .sk-rail [data-rail='links'] a small,
  dialog[data-rail='drawer'] [data-rail='links'] a small,
  .sk-rail [data-rail='flyout-links'] a small,
  dialog[data-rail='drawer'] [data-rail='flyout-links'] a small {
    margin-inline-start: 0.375rem;
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
    font-weight: 400;
  }

  .sk-rail [data-rail='chevron'],
  dialog[data-rail='drawer'] [data-rail='chevron'] {
    display: flex;
    flex-shrink: 0;
    margin-inline-start: auto;
    color: var(--sk-muted);
  }

  .sk-rail [data-rail='chevron']:dir(rtl),
  dialog[data-rail='drawer'] [data-rail='chevron']:dir(rtl) {
    scale: -1 1;
  }

  .sk-rail [data-rail='chevron'] > svg,
  dialog[data-rail='drawer'] [data-rail='chevron'] > svg {
    inline-size: 1rem;
    block-size: 1rem;
  }

  .sk-rail .sk-badge + [data-rail='chevron'],
  dialog[data-rail='drawer'] .sk-badge + [data-rail='chevron'] {
    margin-inline-start: 0;
  }

  .sk-rail [data-rail='flyout'] {
    position: absolute;
    inset-block-start: 0.5rem;
    inset-inline-start: calc(4.5rem + 15rem - 2px);
    z-index: 1;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    inline-size: 15rem;
    max-block-size: calc(100% - 1rem);
    padding-block-end: var(--sk-space-2);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    border: 1px solid var(--sk-border);
    border-start-end-radius: var(--sk-radius-xl);
    border-end-end-radius: var(--sk-radius-xl);
    background: var(--sk-surface);
    box-shadow: var(--sk-shadow-lg);
    transition:
      opacity var(--sk-duration-hover) ease-out,
      translate var(--sk-duration-hover) ease-out;
  }

  .sk-rail [data-rail='flyout'][data-level='3'] {
    inset-inline-start: calc(4.5rem + 30rem - 3px);
  }

  .sk-rail [data-rail='flyout'][hidden] {
    display: none;
  }

  @starting-style {
    .sk-rail [data-rail='flyout'] {
      opacity: 0;
      translate: -0.5rem 0;
    }
  }

  @starting-style {
    .sk-rail:dir(rtl) [data-rail='flyout'] {
      translate: 0.5rem 0;
    }
  }

  .sk-rail [data-rail='flyout'] > :has(> [data-rail='flyout-title']),
  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > :has(> [data-rail='flyout-title']) {
    padding-block: var(--sk-space-2) var(--sk-space-1);
    padding-inline: var(--sk-space-2);
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > :has(> [data-rail='flyout-title']) {
    padding-block-start: 0;
  }

  .sk-rail p[data-rail='flyout-title'],
  dialog[data-rail='drawer'] p[data-rail='flyout-title'] {
    margin: 0;
    padding: var(--sk-space-2) var(--sk-space-3);
    color: var(--sk-fg);
    font-weight: 600;
  }

  .sk-rail a[data-rail='flyout-title'],
  dialog[data-rail='drawer'] a[data-rail='flyout-title'] {
    font-weight: 600;
  }

  dialog[data-rail='drawer'] [data-rail='flyout-title'] {
    font-size: var(--sk-text-title);
  }

  .sk-rail [data-rail='flyout-links'] {
    padding-inline: var(--sk-space-2);
  }

  dialog[data-rail='drawer'] {
    position: fixed;
    inset-block: 0;
    inset-inline: 0 auto;
    box-sizing: border-box;
    inline-size: 20rem;
    max-inline-size: calc(100% - 3rem);
    block-size: 100dvh;
    max-block-size: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-inline-end: 1px solid var(--sk-border);
    background: var(--sk-sunken);
    color: var(--sk-fg);
    box-shadow: var(--sk-shadow-lg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-tight);
  }

  dialog[data-rail='drawer'][open] {
    display: flex;
    flex-direction: column;
    animation: sk-rail-slide var(--sk-duration-base) var(--sk-ease-out);
  }

  dialog[data-rail='drawer']::backdrop {
    background: var(--sk-scrim);
    animation: sk-fade var(--sk-duration-base) var(--sk-ease-out);
  }

  dialog[data-rail='drawer'] > div {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-block-size: 0;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] {
    display: flex;
    flex-direction: column;
    min-block-size: 0;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'][hidden] {
    display: none;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'][data-level='0'] {
    block-size: 100%;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen']:not([data-level='0']) {
    position: absolute;
    inset: 0;
    background: var(--sk-surface);
    transition: translate var(--sk-duration-hover) ease-out;
  }

  @starting-style {
    dialog[data-rail='drawer'] [data-rail='drawer-screen']:not([data-level='0']) {
      translate: 100% 0;
    }
  }

  @starting-style {
    dialog[data-rail='drawer']:dir(rtl) [data-rail='drawer-screen']:not([data-level='0']) {
      translate: -100% 0;
    }
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > nav {
    flex: 1;
    min-block-size: 0;
    padding-inline: var(--sk-space-2);
    padding-block: var(--sk-space-1) var(--sk-space-3);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > p {
    margin: 0;
    padding: 0 var(--sk-space-4) var(--sk-space-2);
    color: var(--sk-fg);
    font-size: var(--sk-text-title);
    font-weight: 600;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'][data-level='0'] > :not(nav) {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--sk-space-2);
    padding: var(--sk-space-2) var(--sk-space-3);
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'][data-level='0'] > :last-child:not(nav) {
    border-block-start: 1px solid var(--sk-border);
  }

  dialog[data-rail='drawer']
    [data-rail='drawer-screen'][data-level='0']
    > :first-child
    > :first-child:not([data-rail='close']) {
    flex: 1;
    min-inline-size: 0;
  }

  dialog[data-rail='drawer'] [data-drawer-item] [data-rail='icon'] {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    inline-size: 2rem;
    block-size: 2rem;
    border-radius: var(--sk-radius-lg);
    color: var(--sk-accent-text);
  }

  dialog[data-rail='drawer'] [data-drawer-item] [data-rail='icon'] > svg {
    inline-size: 1.25rem;
    block-size: 1.25rem;
  }

  dialog[data-rail='drawer'] [data-drawer-item][data-current] [data-rail='icon'] {
    background: var(--sk-accent-soft);
    color: var(--sk-accent);
  }

  dialog[data-rail='drawer'] [data-drawer-item] [data-rail='label'] {
    flex: 1;
    min-inline-size: 0;
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
    text-align: start;
    overflow-wrap: anywhere;
  }

  dialog[data-rail='drawer'] [data-drawer-item][data-current] [data-rail='label'] {
    font-weight: 600;
  }

  dialog[data-rail='drawer'] [data-drawer-item] [data-rail='count'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: 1.25rem;
    block-size: 1.25rem;
    padding-inline: 0.375rem;
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
    color: var(--sk-accent-fg);
    font-size: var(--sk-text-label);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  dialog[data-rail='drawer'] [data-drawer-item] [data-rail='count'] + [data-rail='chevron'] {
    margin-inline-start: 0;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] > :has(> [data-rail='back']) {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--sk-space-1);
    padding: var(--sk-space-2) var(--sk-space-1);
  }

  dialog[data-rail='drawer'] [data-rail='back'] {
    min-block-size: 2.75rem;
    gap: var(--sk-space-1);
    padding-inline: var(--sk-space-2);
    font-size: var(--sk-text-body);
  }

  dialog[data-rail='drawer'] [data-rail='back'] > svg:first-child {
    flex-shrink: 0;
  }

  dialog[data-rail='drawer'] [data-rail='back']:dir(rtl) > svg:first-child {
    rotate: 180deg;
  }

  dialog[data-rail='drawer'] [data-rail='close'] {
    inline-size: 2.75rem;
    block-size: 2.75rem;
  }

  dialog[data-rail='drawer'] [data-rail='drawer-screen'] [data-rail='filter'] {
    block-size: 2.75rem;
  }

  @keyframes sk-rail-slide {
    from {
      translate: -100% 0;
    }

    to {
      translate: 0 0;
    }
  }

  @media (max-width: 47.999rem) {
    .sk-rail {
      display: none;
    }
  }

  @media (min-width: 48rem) {
    dialog[data-rail='drawer'] {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sk-rail [data-rail='icon'],
    .sk-rail [data-rail='dock'],
    .sk-rail [data-rail='edge'],
    .sk-rail [data-rail='panel'],
    .sk-rail [data-rail='flyout'],
    dialog[data-rail='drawer'] [data-rail='drawer-screen'] {
      transition: none;
    }

    dialog[data-rail='drawer'][open],
    dialog[data-rail='drawer']::backdrop {
      animation: none;
    }
  }

  .sk-rail:where(.a11y-reduce-motion *) [data-rail='icon'],
  .sk-rail:where(.a11y-reduce-motion *) [data-rail='dock'],
  .sk-rail:where(.a11y-reduce-motion *) [data-rail='edge'],
  .sk-rail:where(.a11y-reduce-motion *) [data-rail='panel'],
  .sk-rail:where(.a11y-reduce-motion *) [data-rail='flyout'],
  dialog[data-rail='drawer']:where(.a11y-reduce-motion *) [data-rail='drawer-screen'] {
    transition: none;
  }

  dialog[data-rail='drawer']:where(.a11y-reduce-motion *)[open],
  dialog[data-rail='drawer']:where(.a11y-reduce-motion *)::backdrop {
    animation: none;
  }

  @media (forced-colors: active) {
    .sk-rail [data-rail='bar'],
    .sk-rail [data-rail='edge'],
    .sk-rail [data-rail='panel'],
    .sk-rail [data-rail='flyout'],
    dialog[data-rail='drawer'] {
      border-color: CanvasText;
    }

    .sk-rail [data-rail='flyout'] {
      box-shadow: none;
    }

    .sk-rail [data-rail-item][data-current] [data-rail='icon'] {
      box-shadow: none;
      outline: 2px solid Highlight;
      outline-offset: -2px;
    }

    .sk-rail [data-rail='count'] {
      border: 1px solid CanvasText;
      box-shadow: none;
    }

    .sk-rail [data-rail='pin'][aria-pressed='true'],
    dialog[data-rail='drawer'] [data-rail='pin'][aria-pressed='true'] {
      border-color: Highlight;
    }

    .sk-rail [data-rail='links'] a[aria-current='page'],
    .sk-rail [data-rail='flyout-links'] a[aria-current='page'],
    .sk-rail [data-rail='parent'][aria-current='page'],
    .sk-rail a[data-rail='flyout-title'][aria-current='page'],
    dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page'],
    dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page'],
    dialog[data-rail='drawer'] [data-rail='parent'][aria-current='page'],
    dialog[data-rail='drawer'] a[data-rail='flyout-title'][aria-current='page'],
    dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page'],
    dialog[data-rail='drawer'] [data-drawer-item][aria-current='page'] {
      background: Highlight;
      color: HighlightText;
    }

    .sk-rail [data-rail='links'] a[aria-current='page'] > svg,
    .sk-rail [data-rail='flyout-links'] a[aria-current='page'] > svg,
    .sk-rail [data-rail='parent'][aria-current='page'] > svg,
    .sk-rail a[data-rail='flyout-title'][aria-current='page'] > svg,
    dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page'] > svg,
    dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page'] > svg,
    dialog[data-rail='drawer'] [data-rail='parent'][aria-current='page'] > svg,
    dialog[data-rail='drawer'] a[data-rail='flyout-title'][aria-current='page'] > svg,
    dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page'] > svg,
    dialog[data-rail='drawer'] [data-drawer-item][aria-current='page'] > svg,
    .sk-rail [data-rail='links'] a[aria-current='page'] .sk-badge,
    dialog[data-rail='drawer'] [data-rail='links'] a[aria-current='page'] .sk-badge,
    .sk-rail [data-rail='flyout-links'] a[aria-current='page'] .sk-badge,
    dialog[data-rail='drawer'] [data-rail='flyout-links'] a[aria-current='page'] .sk-badge,
    dialog[data-rail='drawer'] [data-rail='drawer-screen'] nav a[aria-current='page'] .sk-badge {
      color: HighlightText;
    }

    .sk-rail [data-rail='parent'][data-current-path],
    dialog[data-rail='drawer'] [data-rail='parent'][data-current-path] {
      text-decoration: underline;
    }

    .sk-rail [data-rail='heading']:has(~ ul :is([aria-current='page'], [data-current-path]))::before,
    dialog[data-rail='drawer'] [data-rail='heading']:has(~ ul :is([aria-current='page'], [data-current-path]))::before {
      forced-color-adjust: none;
      background: Highlight;
    }
  }

  .sk-flynav {
    position: relative;
    z-index: calc(var(--sk-z-sidebar) + 1);
    min-inline-size: 0;
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-tight);
  }

  @media (min-width: 64rem) and (min-height: 46rem) {
    .sk-flynav {
      position: sticky;
      inset-block-start: 5rem;
      align-self: start;
    }
  }

  @media (max-width: 63.99rem) {
    .sk-flynav {
      overflow-x: clip;
    }
  }

  .sk-flynav :is(ul, p) {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .sk-flynav [data-fly='heading'] {
    margin-block-end: var(--sk-space-2);
    padding-inline: var(--sk-space-3);
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 600;
    text-transform: uppercase;
  }

  .sk-flynav [data-fly='list'] {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .sk-flynav [data-fly-item] {
    display: flex;
    align-items: center;
    min-inline-size: 0;
  }

  .sk-flynav
    :is([data-fly='link'], [data-fly='toggle'], [data-fly='back'], [data-fly='title'], [data-fly='panel'] li a) {
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-block-size: 2rem;
    gap: var(--sk-space-2);
    border: 0;
    border-radius: var(--sk-radius-md);
    background: transparent;
    color: var(--sk-muted);
    font: inherit;
    text-align: start;
    text-decoration: none;
    cursor: pointer;
    transition:
      color var(--sk-duration-fast) var(--sk-ease-out),
      background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  @media (pointer: coarse), (max-width: 63.99rem) {
    .sk-flynav
      :is([data-fly='link'], [data-fly='toggle'], [data-fly='back'], [data-fly='title'], [data-fly='panel'] li a) {
      min-block-size: 2.75rem;
    }
  }

  .sk-flynav :is([data-fly='link'], [data-fly='title'], [data-fly='panel'] li a) {
    flex: 1;
    min-inline-size: 0;
    padding: 0.25rem var(--sk-space-3);
  }

  .sk-flynav
    :is([data-fly='link'], [data-fly='toggle'], [data-fly='back'], [data-fly='title'], [data-fly='panel'] li a):hover,
  .sk-flynav [data-fly-item][data-open] > :is([data-fly='link'], [data-fly='toggle']) {
    background: var(--sk-hover);
    color: var(--sk-fg);
  }

  .sk-flynav :is([data-fly='link'], [data-fly='title'], [data-fly='panel'] li a):active {
    background: var(--sk-selected);
  }

  .sk-flynav [data-fly='link'][data-current-path] {
    color: var(--sk-accent-text);
    font-weight: 500;
  }

  .sk-flynav :is([data-fly='link'], [data-fly='title'], [data-fly='panel'] li a)[aria-current='page'] {
    background: var(--sk-accent-soft);
    color: var(--sk-accent-text);
    font-weight: 600;
  }

  .sk-flynav :is([data-fly='link'], [data-fly='panel'] li a):is([aria-current='page'], [data-current-path])::before {
    content: '';
    position: absolute;
    inset-block: 0.375rem;
    inset-inline-start: 0;
    inline-size: 0.1875rem;
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
  }

  .sk-flynav [data-fly='name'] {
    flex: 1;
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sk-flynav [data-fly='panel'] li a {
    overflow-wrap: anywhere;
  }

  .sk-flynav [data-fly='count'] {
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
    font-variant-numeric: tabular-nums;
  }

  .sk-flynav [data-fly='toggle'] {
    flex-shrink: 0;
    justify-content: center;
    inline-size: 2rem;
    padding: 0;
  }

  @media (pointer: coarse), (max-width: 63.99rem) {
    .sk-flynav [data-fly='toggle'] {
      inline-size: 2.75rem;
    }
  }

  .sk-flynav [data-fly='toggle'] > svg,
  .sk-flynav [data-fly='back'] > svg {
    flex-shrink: 0;
    inline-size: 1rem;
    block-size: 1rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .sk-flynav :is([data-fly='toggle'], [data-fly='back']) > svg:dir(rtl) {
    scale: -1 1;
  }

  .sk-flynav [data-fly='panel'] {
    position: absolute;
    inset-block-start: var(--sk-fly-top, 0);
    inset-inline-start: calc(100% + 0.5rem);
    z-index: calc(var(--sk-z-sidebar) + 1);
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    inline-size: 16.5rem;
    max-block-size: calc(100dvh - 4.25rem - 0.5rem);
    padding: var(--sk-space-2);
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    border: 1px solid var(--sk-border);
    border-start-end-radius: var(--sk-radius-xl);
    border-end-end-radius: var(--sk-radius-xl);
    background: var(--sk-surface);
    box-shadow: var(--sk-shadow-lg);
    visibility: hidden;
    opacity: 0;
    translate: -0.5rem 0;
    transition:
      opacity var(--sk-duration-hover) ease-out,
      translate var(--sk-duration-hover) ease-out,
      visibility var(--sk-duration-hover) ease-out;
  }

  .sk-flynav [data-fly-item][data-open] > [data-fly='panel'] {
    visibility: visible;
    opacity: 1;
    translate: 0 0;
    transition:
      opacity var(--sk-duration-hover) ease-out,
      translate var(--sk-duration-hover) ease-out,
      visibility 0s;
  }

  .sk-flynav:dir(rtl) [data-fly='panel'] {
    translate: 0.5rem 0;
  }

  .sk-flynav:dir(rtl) [data-fly-item][data-open] > [data-fly='panel'] {
    translate: 0 0;
  }

  .sk-flynav [data-fly='panel'] > ul {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .sk-flynav [data-fly='panel'] > [data-fly='title'] {
    flex: none;
    margin-block-end: var(--sk-space-1);
    color: var(--sk-fg);
    font-weight: 600;
  }

  .sk-flynav [data-fly='panel'] > [data-fly='back'] {
    display: none;
    padding-inline: var(--sk-space-2) var(--sk-space-3);
  }

  @media (max-width: 63.99rem) {
    .sk-flynav [data-fly='panel'] {
      inset-block-start: 0;
      inset-inline: 0;
      inline-size: auto;
      min-block-size: 100%;
      max-block-size: none;
      overflow-y: visible;
      border-inline: 0;
      border-radius: var(--sk-radius-lg);
      box-shadow: none;
      translate: 100% 0;
    }

    .sk-flynav:dir(rtl) [data-fly='panel'] {
      translate: -100% 0;
    }

    .sk-flynav [data-fly='panel'] > [data-fly='back'] {
      display: flex;
    }

    .sk-flynav [data-fly-item][data-open] > :is([data-fly='link'], [data-fly='toggle']),
    .sk-flynav[data-screen] > [data-fly='heading'] {
      visibility: hidden;
    }

    .sk-flynav[data-screen] [data-fly-item]:not([data-open]) {
      visibility: hidden;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sk-flynav [data-fly='panel'],
    .sk-flynav [data-fly-item][data-open] > [data-fly='panel'] {
      transition: none;
    }
  }

  .sk-flynav:where(.a11y-reduce-motion *) [data-fly='panel'],
  .sk-flynav:where(.a11y-reduce-motion *) [data-fly-item][data-open] > [data-fly='panel'] {
    transition: none;
  }

  @media (forced-colors: active) {
    .sk-flynav [data-fly='panel'] {
      border-color: CanvasText;
      box-shadow: none;
    }

    .sk-flynav :is([data-fly='link'], [data-fly='title'], [data-fly='panel'] li a)[aria-current='page'] {
      background: Highlight;
      color: HighlightText;
    }

    .sk-flynav [data-fly='link'][data-current-path] {
      text-decoration: underline;
    }

    .sk-flynav :is([data-fly='link'], [data-fly='panel'] li a):is([aria-current='page'], [data-current-path])::before {
      forced-color-adjust: none;
      background: Highlight;
    }

    .sk-flynav :is([data-fly='link'], [data-fly='panel'] li a)[aria-current='page']::before {
      background: HighlightText;
    }
  }

  .sk-nav {
    min-width: 0;
    font-size: var(--sk-text-body);
  }

  .sk-nav :is(ul, ol) {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sk-space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .sk-nav a {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--sk-space-2);
    box-sizing: border-box;
    min-height: var(--sk-control-md);
    padding: 0.375rem var(--sk-space-3);
    border-radius: var(--sk-radius-md);
    color: var(--sk-muted);
    font-weight: 500;
    text-decoration: none;
    transition:
      color var(--sk-duration-fast) var(--sk-ease-out),
      background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-nav a:hover {
    background: var(--sk-hover);
    color: var(--sk-fg);
  }

  .sk-nav a:focus-visible {
    outline: var(--sk-focus-width) solid var(--sk-focus);
    outline-offset: calc(var(--sk-focus-width) * -1);
  }

  .sk-nav a[aria-current]:not([aria-current='false']) {
    color: var(--sk-fg);
  }

  .sk-nav a[aria-current]:not([aria-current='false'])::after {
    content: '';
    position: absolute;
    inset-inline: var(--sk-space-3);
    bottom: 0;
    height: 2px;
    border-radius: var(--sk-radius-full);
    background: var(--sk-accent);
  }

  .sk-nav a[aria-disabled='true'] {
    background: transparent;
    cursor: not-allowed;
    opacity: 0.5;
  }

  .sk-nav svg {
    flex: none;
    width: 1.125rem;
    height: 1.125rem;
  }

  .sk-nav--vertical :is(ul, ol) {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 0.125rem;
  }

  .sk-nav--vertical a[aria-current]:not([aria-current='false']) {
    background: var(--sk-selected);
  }

  .sk-nav--vertical a[aria-current]:not([aria-current='false'])::after {
    inset-block: var(--sk-space-1);
    inset-inline: 0 auto;
    bottom: var(--sk-space-1);
    width: 3px;
    height: auto;
  }

  .sk-nav--dark {
    padding: var(--sk-space-2);
    background: var(--sk-nav);
    color: var(--sk-nav-fg);
  }

  .sk-nav--dark a {
    color: var(--sk-nav-fg);
  }

  .sk-nav--dark a:hover {
    background: var(--sk-nav-hover);
    color: var(--sk-nav-fg);
  }

  .sk-nav--dark a[aria-current]:not([aria-current='false']) {
    background: var(--sk-nav-active);
    color: var(--sk-nav-fg);
  }

  .sk-nav--dark a[aria-current]:not([aria-current='false'])::after {
    background: var(--sk-nav-accent);
  }

  .sk-breadcrumbs {
    min-width: 0;
    font-size: var(--sk-text-caption);
  }

  .sk-breadcrumbs :is(ol, ul) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    row-gap: var(--sk-space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .sk-breadcrumbs li {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  .sk-breadcrumbs li + li::before {
    content: '';
    flex: none;
    width: 0.875rem;
    height: 0.875rem;
    margin-inline: 0.125rem;
    background: var(--sk-muted);
    -webkit-mask: var(--sk-glyph-chevron-right) center / contain no-repeat;
    mask: var(--sk-glyph-chevron-right) center / contain no-repeat;
  }

  .sk-breadcrumbs li + li:dir(rtl)::before {
    transform: scaleX(-1);
  }

  .sk-breadcrumbs :is(a, [aria-current='page']) {
    display: inline-block;
    max-width: min(16rem, 100%);
    overflow: hidden;
    padding-inline: var(--sk-space-1);
    border-radius: var(--sk-radius-sm);
    color: var(--sk-muted);
    line-height: 1.5rem;
    text-decoration: none;
    text-overflow: ellipsis;
    text-underline-offset: 2px;
    white-space: nowrap;
    vertical-align: middle;
    transition: color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-breadcrumbs a:hover {
    color: var(--sk-fg);
    text-decoration: underline;
  }

  .sk-breadcrumbs [aria-current='page'] {
    color: var(--sk-fg);
    font-weight: 500;
    text-decoration: none;
    cursor: default;
  }

  .sk-pagination {
    container-type: inline-size;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--sk-space-2) var(--sk-space-4);
    min-width: 0;
    font-size: var(--sk-text-caption);
  }

  .sk-pagination :is(ul, ol) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--sk-space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .sk-pagination li {
    display: flex;
  }

  .sk-pagination :is(a, button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--sk-space-1);
    box-sizing: border-box;
    min-width: var(--sk-control-sm);
    height: var(--sk-control-sm);
    margin: 0;
    padding-inline: var(--sk-space-2);
    border: 1px solid var(--sk-border-strong);
    border-radius: var(--sk-radius-md);
    background: var(--sk-surface);
    color: var(--sk-fg);
    font: inherit;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color var(--sk-duration-fast) var(--sk-ease-out),
      border-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-pagination :is(a, button):hover:not(:disabled, [aria-disabled='true'], [aria-current='page']) {
    background: var(--sk-hover);
  }

  .sk-pagination :is(a, button):active:not(:disabled, [aria-disabled='true'], [aria-current='page']) {
    background: var(--sk-sunken);
  }

  .sk-pagination [aria-current='page'] {
    border-color: var(--sk-accent);
    background: var(--sk-accent);
    color: var(--sk-accent-fg);
    font-weight: 600;
  }

  .sk-pagination :is(a, button):is(:disabled, [aria-disabled='true']) {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .sk-pagination [rel='prev']::before,
  .sk-pagination [rel='next']::after {
    content: '';
    flex: none;
    width: 1rem;
    height: 1rem;
    background: currentColor;
    -webkit-mask: var(--sk-glyph-chevron-right) center / contain no-repeat;
    mask: var(--sk-glyph-chevron-right) center / contain no-repeat;
  }

  .sk-pagination [rel='prev']::before {
    transform: scaleX(-1);
  }

  .sk-pagination [rel='prev']:dir(rtl)::before {
    transform: none;
  }

  .sk-pagination [rel='next']:dir(rtl)::after {
    transform: scaleX(-1);
  }

  .sk-pagination__gap {
    display: inline-grid;
    place-items: center;
    min-width: 1.5rem;
    color: var(--sk-muted);
  }

  .sk-pagination__summary {
    margin: 0;
    color: var(--sk-muted);
  }

  @container (max-width: 30rem) {
    .sk-pagination li:not(:has(> [aria-current='page'], > [rel='prev'], > [rel='next'])) {
      display: none;
    }
  }

  .sk-pagination li.sk-pagination__narrow {
    display: none;
  }

  @container (max-width: 30rem) {
    .sk-pagination.sk-pagination--ends li {
      display: flex;
    }

    .sk-pagination.sk-pagination--ends li.sk-pagination__wide {
      display: none;
    }
  }

  @container (max-width: 24rem) {
    .sk-pagination__word {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }

  @media (pointer: coarse) {
    .sk-pagination :is(a, button) {
      min-width: 44px;
      height: 44px;
    }
  }

  .sk-kbd {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 1.375rem;
    height: 1.375rem;
    padding-inline: 0.375rem;
    border: 1px solid var(--sk-border-strong);
    border-bottom-width: 2px;
    border-radius: var(--sk-radius-sm);
    background: var(--sk-surface);
    color: var(--sk-muted);
    font-family: var(--sk-font-mono);
    font-size: var(--sk-text-caption);
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    vertical-align: middle;
  }

  .sk-kbd + .sk-kbd {
    margin-inline-start: var(--sk-space-1);
  }

  .sk-divider {
    flex: none;
    box-sizing: border-box;
    width: 100%;
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--sk-border);
  }

  .sk-divider--vertical {
    align-self: stretch;
    width: 0;
    height: auto;
    min-height: 1em;
    margin-inline: var(--sk-space-1);
    border-top: 0;
    border-inline-start: 1px solid var(--sk-border);
  }

  .sk-divider--label {
    display: flex;
    align-items: center;
    gap: var(--sk-space-3);
    height: auto;
    border-top: 0;
    color: var(--sk-muted);
    font-size: var(--sk-text-label);
    font-weight: 600;
    letter-spacing: var(--sk-tracking-label);
    text-align: center;
    text-transform: uppercase;
  }

  .sk-divider--label::before,
  .sk-divider--label::after {
    content: '';
    flex: 1 1 0;
    min-width: 1rem;
    border-top: 1px solid var(--sk-border);
  }

  .sk-skip-link {
    position: fixed;
    inset-block-start: var(--sk-space-3);
    inset-inline-start: var(--sk-space-3);
    z-index: var(--sk-z-tour);
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    min-height: var(--sk-control-lg);
    padding: var(--sk-space-2) var(--sk-space-4);
    border: 2px solid var(--sk-accent);
    border-radius: var(--sk-radius-md);
    background: var(--sk-surface);
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    font-weight: 600;
    text-decoration: none;
    box-shadow: var(--sk-shadow-lg);
  }

  .sk-skip-link:not(:focus, :focus-within),
  .sk-visually-hidden:not(.sk-visually-hidden--focusable:focus-within) {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    border: 0;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .sk-tooltip {
    position: relative;
    display: inline-flex;
    vertical-align: middle;
  }

  .sk-tooltip__content {
    position: absolute;
    bottom: calc(100% + var(--sk-space-2));
    left: 50%;
    z-index: var(--sk-z-toast);
    box-sizing: border-box;
    width: max-content;
    max-width: min(18rem, calc(100vw - 1.5rem));
    padding: 0.375rem 0.625rem;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-md);
    background: var(--sk-surface);
    color: var(--sk-fg);
    box-shadow: var(--sk-shadow-md);
    font-size: var(--sk-text-caption);
    font-weight: 500;
    line-height: var(--sk-leading-body);
    text-align: start;
    white-space: normal;
    overflow-wrap: anywhere;
    opacity: 0;
    visibility: hidden;
    translate: -50% 0.25rem;
    transition:
      opacity var(--sk-duration-base) var(--sk-ease-out),
      translate var(--sk-duration-base) var(--sk-ease-out),
      visibility 0s linear var(--sk-duration-base);
  }

  .sk-tooltip__content::before {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    width: 0.5rem;
    height: 0.5rem;
    border: solid var(--sk-border);
    border-width: 0 1px 1px 0;
    background: var(--sk-surface);
    transform: translate(-50%, -50%) rotate(45deg);
  }

  .sk-tooltip__content::after {
    content: '';
    position: absolute;
    top: 100%;
    inset-inline: 0;
    height: var(--sk-space-2);
  }

  .sk-tooltip:hover > .sk-tooltip__content,
  .sk-tooltip:focus-within > .sk-tooltip__content {
    opacity: 1;
    visibility: visible;
    translate: -50% 0;
    transition:
      opacity var(--sk-duration-base) var(--sk-ease-out) 300ms,
      translate var(--sk-duration-base) var(--sk-ease-out) 300ms,
      visibility 0s linear 300ms;
  }

  .sk-tooltip:focus-within > .sk-tooltip__content {
    transition-delay: 0s;
  }

  .sk-tooltip[data-dismissed] > .sk-tooltip__content {
    opacity: 0;
    visibility: hidden;
  }

  .sk-tooltip--bottom > .sk-tooltip__content {
    top: calc(100% + var(--sk-space-2));
    bottom: auto;
    translate: -50% -0.25rem;
  }

  .sk-tooltip--bottom > .sk-tooltip__content::before {
    top: auto;
    bottom: 100%;
    border-width: 1px 0 0 1px;
    transform: translate(-50%, 50%) rotate(45deg);
  }

  .sk-tooltip--bottom > .sk-tooltip__content::after {
    top: auto;
    bottom: 100%;
  }

  .sk-dialog {
    box-sizing: border-box;
    width: min(40rem, calc(100% - var(--sk-space-8)));
    max-width: 100%;
    max-height: min(80dvh, calc(100% - var(--sk-space-8)));
    margin: 10vh auto auto;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-xl);
    background: var(--sk-surface);
    color: var(--sk-fg);
    box-shadow: var(--sk-shadow-lg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-body);
    overflow-wrap: anywhere;
  }

  .sk-dialog[open] {
    display: flex;
    flex-direction: column;
    animation: sk-rise var(--sk-duration-base) var(--sk-ease-out);
  }

  .sk-dialog::backdrop {
    background: var(--sk-scrim);
    animation: sk-fade var(--sk-duration-base) var(--sk-ease-out);
  }

  .sk-dialog--sm {
    width: min(28rem, calc(100% - var(--sk-space-8)));
  }

  .sk-dialog--lg {
    width: min(56rem, calc(100% - var(--sk-space-8)));
  }

  .sk-dialog__header {
    display: flex;
    flex: none;
    align-items: flex-start;
    gap: var(--sk-space-3);
    padding: var(--sk-space-4) var(--sk-space-5) var(--sk-space-3);
  }

  .sk-dialog__header > :first-child {
    flex: 1;
    min-width: 0;
  }

  .sk-dialog__title {
    margin: 0;
    color: var(--sk-fg);
    font-size: var(--sk-text-title);
    font-weight: 600;
    line-height: var(--sk-leading-tight);
  }

  .sk-dialog__description {
    margin: var(--sk-space-1) 0 0;
    color: var(--sk-muted);
  }

  .sk-dialog__close {
    flex: none;
    margin-block-start: calc(var(--sk-space-1) * -1);
    margin-inline-end: calc(var(--sk-space-1) * -1);
  }

  .sk-dialog__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--sk-space-3);
    min-height: 0;
    overflow-y: auto;
    padding: 0 var(--sk-space-5) var(--sk-space-4);
  }

  .sk-dialog__body > * {
    margin-block: 0;
  }

  .sk-dialog__footer {
    display: flex;
    flex: none;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--sk-space-2);
    padding: var(--sk-space-3) var(--sk-space-5);
    border-top: 1px solid var(--sk-border);
    background: var(--sk-sunken);
  }

  .sk-dialog > form {
    display: contents;
  }

  @media (max-width: 40rem) {
    .sk-dialog,
    .sk-dialog--sm,
    .sk-dialog--lg {
      width: 100%;
      max-height: 92dvh;
      margin: auto 0 0;
      border-bottom: 0;
      border-radius: var(--sk-radius-xl) var(--sk-radius-xl) 0 0;
    }

    .sk-dialog__header,
    .sk-dialog__body {
      padding-inline: var(--sk-space-4);
    }

    .sk-dialog__footer {
      flex-direction: column-reverse;
      padding-inline: var(--sk-space-4);
      padding-bottom: max(var(--sk-space-3), env(safe-area-inset-bottom));
    }

    .sk-dialog__footer > * {
      width: 100%;
    }
  }

  .sk-details {
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-lg);
    background: var(--sk-surface);
    color: var(--sk-fg);
  }

  .sk-details + .sk-details {
    margin-block-start: var(--sk-space-2);
  }

  .sk-details > summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--sk-space-3);
    box-sizing: border-box;
    min-height: var(--sk-control-lg);
    padding: var(--sk-space-2) var(--sk-space-4);
    border-radius: calc(var(--sk-radius-lg) - 1px);
    font-size: var(--sk-text-body);
    font-weight: 600;
    list-style: none;
    cursor: pointer;
    transition: background-color var(--sk-duration-fast) var(--sk-ease-out);
  }

  .sk-details > summary::-webkit-details-marker {
    display: none;
  }

  .sk-details > summary::after {
    content: '';
    flex: none;
    width: 1rem;
    height: 1rem;
    background: var(--sk-muted);
    -webkit-mask: var(--sk-glyph-chevron-down) center / contain no-repeat;
    mask: var(--sk-glyph-chevron-down) center / contain no-repeat;
    transition: rotate var(--sk-duration-base) var(--sk-ease-out);
  }

  .sk-details > summary:hover {
    background: var(--sk-hover);
  }

  .sk-details > summary:focus-visible {
    outline: var(--sk-focus-width) solid var(--sk-focus);
    outline-offset: calc(var(--sk-focus-width) * -1);
  }

  .sk-details[open] > summary {
    border-bottom: 1px solid var(--sk-border);
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  .sk-details[open] > summary::after {
    rotate: 180deg;
  }

  .sk-details__body {
    padding: var(--sk-space-3) var(--sk-space-4) var(--sk-space-4);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-prose);
  }

  .sk-details__body > * {
    margin-block: 0;
  }

  .sk-details__body > * + * {
    margin-block-start: var(--sk-space-3);
  }

  @supports (interpolate-size: allow-keywords) {
    .sk-details {
      interpolate-size: allow-keywords;
    }

    .sk-details::details-content {
      height: 0;
      overflow: clip;
      transition:
        height var(--sk-duration-base) var(--sk-ease-out),
        content-visibility var(--sk-duration-base) allow-discrete;
    }

    .sk-details[open]::details-content {
      height: auto;
    }
  }

  .sk-code {
    padding: 0.0625rem var(--sk-space-1);
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-sm);
    background: var(--sk-sunken);
    color: var(--sk-fg);
    font-family: var(--sk-font-mono);
    font-size: 0.875em;
    overflow-wrap: anywhere;
  }

  pre.sk-code {
    display: block;
    max-width: 100%;
    margin: 0;
    padding: var(--sk-space-3);
    overflow: auto;
    border-radius: var(--sk-radius-lg);
    font-size: var(--sk-text-caption);
    line-height: 1.625;
    white-space: pre;
    overflow-wrap: normal;
    tab-size: 2;
  }

  pre.sk-code > code {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
  }

  .sk-code--wrap,
  pre.sk-code--wrap {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .sk-prose {
    min-width: 0;
    color: var(--sk-fg);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-prose);
    overflow-wrap: anywhere;
  }

  :where(.sk-prose) > * {
    margin-block: 0;
  }

  :where(.sk-prose) > * + * {
    margin-block-start: var(--sk-space-3);
  }

  :where(.sk-prose) :is(h1, h2, h3, h4, h5, h6) {
    color: var(--sk-fg);
    font-weight: 600;
    line-height: var(--sk-leading-tight);
    letter-spacing: var(--sk-tracking-tight);
    text-wrap: balance;
    scroll-margin-block-start: var(--sk-space-12);
  }

  :where(.sk-prose) > :is(h1, h2, h3, h4, h5, h6) {
    margin-block-start: var(--sk-space-5);
  }

  :where(.sk-prose) > :is(h1, h2, h3, h4, h5, h6) + * {
    margin-block-start: var(--sk-space-2);
  }

  :where(.sk-prose) > :first-child {
    margin-block-start: 0;
  }

  :where(.sk-prose) h1 {
    font-size: var(--sk-text-heading);
  }

  :where(.sk-prose) h2 {
    font-size: var(--sk-text-title);
  }

  :where(.sk-prose) :is(h3, h4, h5, h6) {
    font-size: var(--sk-text-body);
  }

  .sk-prose--lg {
    font-size: var(--sk-text-title);
  }

  :where(.sk-prose--lg) h1 {
    font-size: var(--sk-text-page);
  }

  :where(.sk-prose--lg) h2 {
    font-size: var(--sk-text-heading);
  }

  :where(.sk-prose--lg) h3 {
    font-size: var(--sk-text-title);
  }

  :where(.sk-prose) :is(strong, b) {
    font-weight: 600;
  }

  :where(.sk-prose) a {
    border-radius: var(--sk-radius-sm);
    color: var(--sk-accent-text);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 2px;
  }

  :where(.sk-prose) a:hover {
    text-decoration-thickness: 2px;
  }

  :where(.sk-prose) :is(ul, ol) {
    padding-inline-start: var(--sk-space-5);
  }

  :where(.sk-prose) ul {
    list-style: disc;
  }

  :where(.sk-prose) ol {
    list-style: decimal;
  }

  :where(.sk-prose) li {
    padding-inline-start: var(--sk-space-1);
  }

  :where(.sk-prose) li + li,
  :where(.sk-prose) li > :is(ul, ol) {
    margin-block-start: var(--sk-space-1);
  }

  :where(.sk-prose) li > p {
    margin-block: 0;
  }

  :where(.sk-prose) li > p + p {
    margin-block-start: var(--sk-space-2);
  }

  :where(.sk-prose) li::marker {
    color: var(--sk-muted);
  }

  :where(.sk-prose) input[type='checkbox'] {
    width: 1rem;
    height: 1rem;
    margin: 0;
    margin-inline-end: var(--sk-space-2);
    accent-color: var(--sk-accent);
    vertical-align: -0.125rem;
  }

  :where(.sk-prose) blockquote {
    margin-inline: 0;
    padding-inline-start: var(--sk-space-3);
    border-inline-start: 4px solid var(--sk-border-strong);
    color: var(--sk-muted);
  }

  :where(.sk-prose) blockquote > * {
    margin-block: 0;
  }

  :where(.sk-prose) blockquote > * + * {
    margin-block-start: var(--sk-space-2);
  }

  :where(.sk-prose) :not(pre) > code {
    padding: 0.0625rem var(--sk-space-1);
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-sm);
    background: var(--sk-sunken);
    font-family: var(--sk-font-mono);
    font-size: 0.875em;
  }

  :where(.sk-prose) pre {
    max-width: 100%;
    padding: var(--sk-space-3);
    overflow-x: auto;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-md);
    background: var(--sk-sunken);
    font-family: var(--sk-font-mono);
    font-size: var(--sk-text-caption);
    line-height: 1.625;
    white-space: pre;
    overflow-wrap: normal;
  }

  :where(.sk-prose) pre > code {
    font: inherit;
  }

  :where(.sk-prose) kbd {
    padding-inline: var(--sk-space-1);
    border: 1px solid var(--sk-border-strong);
    border-radius: var(--sk-radius-sm);
    background: var(--sk-surface);
    box-shadow: var(--sk-shadow-sm);
    font-family: var(--sk-font-mono);
    font-size: 0.8125em;
  }

  :where(.sk-prose) :is([data-scroll], .sk-table-wrap) {
    max-width: 100%;
    overflow-x: auto;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-md);
  }

  :where(.sk-prose) table {
    width: 100%;
    border-collapse: collapse;
    text-align: start;
    overflow-wrap: normal;
  }

  :where(.sk-prose) :is(th, td) {
    padding: 0.375rem var(--sk-space-3);
    border-bottom: 1px solid var(--sk-border);
    text-align: start;
    vertical-align: top;
  }

  :where(.sk-prose) th {
    background: var(--sk-sunken);
    font-weight: 600;
  }

  :where(.sk-prose) tr:last-child > td {
    border-bottom: 0;
  }

  :where(.sk-prose) > table {
    border: 1px solid var(--sk-border);
  }

  :where(.sk-prose) hr {
    margin-block: var(--sk-space-5);
    border: 0;
    border-top: 1px solid var(--sk-border);
  }

  :where(.sk-prose) :is(img, video, svg) {
    max-width: 100%;
    height: auto;
  }

  :where(.sk-prose) :is(img, video) {
    border-radius: var(--sk-radius-md);
  }

  :where(.sk-prose) figure {
    margin-inline: 0;
  }

  :where(.sk-prose) figcaption {
    margin-block-start: var(--sk-space-2);
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
  }

  :where(.sk-prose) mark {
    padding-inline: 0.125rem;
    border-radius: var(--sk-radius-sm);
    background: var(--sk-accent-soft);
    color: var(--sk-fg);
  }

  :where(.sk-prose) dt {
    font-weight: 600;
  }

  :where(.sk-prose) dd {
    margin-inline-start: var(--sk-space-4);
  }

  :where(.sk-prose) abbr[title] {
    text-decoration: underline dotted;
    cursor: help;
  }

  :where(.sk-prose) small {
    font-size: var(--sk-text-caption);
  }

  .sk-container {
    box-sizing: border-box;
    width: 100%;
    max-width: 72rem;
    margin-inline: auto;
    padding-inline: clamp(var(--sk-space-4), 4vw, var(--sk-space-8));
  }

  .sk-container--narrow {
    max-width: 45rem;
  }

  .sk-container--wide {
    max-width: 90rem;
  }

  .sk-stack {
    display: flex;
    flex-direction: column;
    gap: var(--sk-space-4);
    min-width: 0;
  }

  .sk-stack > * {
    margin-block: 0;
  }

  .sk-stack--sm {
    gap: var(--sk-space-2);
  }

  .sk-stack--lg {
    gap: var(--sk-space-6);
  }

  .sk-stack--xl {
    gap: var(--sk-space-10);
  }

  .sk-cluster {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--sk-space-2);
    min-width: 0;
  }

  .sk-cluster > * {
    margin: 0;
  }

  .sk-cluster--lg {
    gap: var(--sk-space-4);
  }

  .sk-cluster--between {
    justify-content: space-between;
  }

  .sk-cluster--end {
    justify-content: flex-end;
  }

  .sk-grid {
    --sk-grid-min: 16rem;
    --sk-grid-cols: 12;
    --sk-grid-gap: var(--sk-space-4);
    display: grid;
    grid-template-columns: repeat(
      auto-fit,
      minmax(
        min(
          100%,
          max(var(--sk-grid-min), (100% - (var(--sk-grid-cols) - 1) * var(--sk-grid-gap)) / var(--sk-grid-cols))
        ),
        1fr
      )
    );
    gap: var(--sk-grid-gap);
    min-width: 0;
  }

  .sk-grid--2 {
    --sk-grid-cols: 2;
  }

  .sk-grid--3 {
    --sk-grid-cols: 3;
  }

  .sk-grid--4 {
    --sk-grid-cols: 4;
    --sk-grid-min: 12rem;
  }

  .sk-hero {
    container-type: inline-size;
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--sk-space-6);
    box-sizing: border-box;
    min-width: 0;
    padding: clamp(var(--sk-space-5), 4vw, var(--sk-space-8));
    overflow: hidden;
    border: 1px solid var(--sk-border);
    border-radius: var(--sk-radius-xl);
    background: linear-gradient(135deg, var(--sk-accent-soft), var(--sk-side) 60%);
    color: var(--sk-fg);
  }

  .sk-hero__body {
    flex: 1 1 20rem;
    min-width: 0;
  }

  .sk-hero__eyebrow {
    margin: 0 0 var(--sk-space-1);
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
    font-weight: 500;
  }

  .sk-hero__title {
    margin: 0;
    color: var(--sk-fg);
    font-size: var(--sk-text-page);
    font-weight: 600;
    line-height: var(--sk-leading-tight);
    letter-spacing: var(--sk-tracking-tight);
    text-wrap: balance;
    overflow-wrap: break-word;
  }

  .sk-hero__lead {
    max-width: 65ch;
    margin: var(--sk-space-2) 0 0;
    color: var(--sk-muted);
    font-size: var(--sk-text-body);
    line-height: var(--sk-leading-prose);
  }

  .sk-hero__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--sk-space-2);
    margin-block-start: var(--sk-space-5);
  }

  .sk-hero__art {
    display: none;
    flex: none;
  }

  .sk-hero--display .sk-hero__title {
    font-family: var(--sk-font-display);
    font-size: clamp(var(--sk-text-display), 4cqi + 1rem, 3.25rem);
  }

  .sk-hero--display .sk-hero__lead {
    font-size: var(--sk-text-title);
  }

  @container (min-width: 32rem) {
    .sk-hero__title {
      font-size: var(--sk-text-display);
    }
  }

  @container (min-width: 48rem) {
    .sk-hero__art {
      display: block;
    }
  }

  .sk-spinner {
    display: inline-flex;
    align-items: center;
    gap: var(--sk-space-2);
    max-width: 100%;
    color: var(--sk-muted);
    font-size: var(--sk-text-body);
    vertical-align: middle;
  }

  .sk-spinner::before {
    content: '';
    flex: none;
    box-sizing: border-box;
    width: 1rem;
    height: 1rem;
    border: 0.125rem solid color-mix(in srgb, var(--sk-accent-text) 25%, transparent);
    border-top-color: var(--sk-accent-text);
    border-radius: var(--sk-radius-full);
    animation: sk-spin 0.8s linear infinite;
  }

  .sk-spinner--sm::before {
    width: 0.875rem;
    height: 0.875rem;
  }

  .sk-spinner--lg::before {
    width: 1.5rem;
    height: 1.5rem;
    border-width: 0.1875rem;
  }

  .sk-progress {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 0.5rem;
    margin: 0;
    overflow: hidden;
    border: 1px solid transparent;
    border-radius: var(--sk-radius-full);
    appearance: none;
    background: var(--sk-hover);
    color: var(--sk-accent);
  }

  .sk-progress::-webkit-progress-bar {
    background: transparent;
  }

  .sk-progress::-webkit-progress-value {
    border-radius: var(--sk-radius-full);
    background: currentColor;
    transition: width var(--sk-duration-slow) var(--sk-ease-out);
  }

  .sk-progress::-moz-progress-bar {
    border-radius: var(--sk-radius-full);
    background: currentColor;
  }

  .sk-progress:indeterminate {
    background:
      linear-gradient(90deg, transparent 35%, currentColor 35% 65%, transparent 65%) 0 0 / 250% 100% no-repeat,
      var(--sk-hover);
    animation: sk-progress 1.4s var(--sk-ease-in-out) infinite;
  }

  .sk-progress:indeterminate::-moz-progress-bar {
    background: transparent;
  }

  .sk-progress--sm {
    height: 0.375rem;
  }

  .sk-progress--ok {
    color: var(--sk-ok);
  }

  .sk-progress--warn {
    color: var(--sk-warn);
  }

  .sk-progress--danger {
    color: var(--sk-danger);
  }

  .sk-progress--info {
    color: var(--sk-info);
  }

  .sk-avatar {
    --sk-avatar-color: var(--sk-muted);
    display: inline-grid;
    flex: none;
    place-items: center;
    box-sizing: border-box;
    width: 1.5rem;
    height: 1.5rem;
    overflow: hidden;
    border: 1px solid var(--sk-avatar-color);
    border-radius: var(--sk-radius-full);
    background: color-mix(in srgb, var(--sk-avatar-color) 24%, var(--sk-surface));
    color: var(--sk-fg);
    font-size: 0.5625rem;
    font-weight: 700;
    line-height: 1;
    object-fit: cover;
    user-select: none;
    vertical-align: middle;
  }

  .sk-avatar > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .sk-avatar--xs {
    width: 1.25rem;
    height: 1.25rem;
    font-size: 0.5rem;
  }

  .sk-avatar--md {
    width: 2rem;
    height: 2rem;
    font-size: 0.75rem;
  }

  .sk-avatar--lg {
    width: 2.5rem;
    height: 2.5rem;
    font-size: 0.9375rem;
  }

  .sk-avatar--xl {
    width: 3.5rem;
    height: 3.5rem;
    font-size: 1.3125rem;
  }

  .sk-avatar--square {
    border-radius: 28%;
  }

  .sk-avatar--empty {
    border-style: dashed;
    border-color: var(--sk-border-strong);
    background: transparent;
  }

  @keyframes sk-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes sk-fade {
    from {
      opacity: 0;
    }
  }

  @keyframes sk-rise {
    from {
      transform: translateY(8px) scale(0.98);
      opacity: 0;
    }
  }

  @keyframes sk-progress {
    from {
      background-position:
        150% 0,
        0 0;
    }

    to {
      background-position:
        -50% 0,
        0 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sk-spinner::before,
    .sk-button[aria-busy='true']::before {
      animation-duration: 2.4s;
    }

    .sk-progress:indeterminate {
      background-position:
        50% 0,
        0 0;
      animation: none;
    }
  }

  .a11y-reduce-motion .sk-spinner::before,
  .a11y-reduce-motion .sk-button[aria-busy='true']::before {
    animation-duration: 2.4s;
  }

  .a11y-reduce-motion .sk-progress:indeterminate {
    background-position:
      50% 0,
      0 0;
    animation: none;
  }

  @media (forced-colors: active) {
    .sk-select,
    .sk-progress {
      appearance: auto;
    }

    :is(.sk-checkbox, .sk-radio, .sk-switch) > input,
    :is(.sk-checkbox, .sk-radio, .sk-switch) > input::before,
    :is(.sk-checkbox, .sk-radio, .sk-switch) > input::after,
    :is(.sk-alert, .sk-callout, .sk-error, .sk-status)::before,
    .sk-spinner::before,
    .sk-tabs :is([aria-selected='true'], [aria-current])::after,
    .sk-nav a[aria-current]::after,
    .sk-breadcrumbs li + li::before,
    .sk-pagination [rel='prev']::before,
    .sk-pagination [rel='next']::after,
    .sk-details > summary::after,
    .sk-table th[aria-sort] > button::after {
      forced-color-adjust: none;
    }

    :is(.sk-checkbox, .sk-radio, .sk-switch) > input {
      border-color: CanvasText;
      background-color: Canvas;
    }

    .sk-checkbox > input:is(:checked, :indeterminate),
    .sk-switch > input:checked {
      border-color: Highlight;
      background-color: Highlight;
    }

    .sk-checkbox > input::before,
    .sk-switch > input:checked::before {
      background: HighlightText;
    }

    .sk-radio > input:checked {
      border-color: Highlight;
    }

    .sk-radio > input::before,
    .sk-switch > input::after {
      background: Highlight;
    }

    .sk-switch > input::before {
      background: CanvasText;
    }

    :is(.sk-checkbox, .sk-radio, .sk-switch) > input:disabled {
      border-color: GrayText;
    }

    :is(.sk-checkbox, .sk-radio) > input:disabled::before {
      background: GrayText;
    }

    :is(.sk-alert, .sk-callout, .sk-error, .sk-status)::before,
    .sk-breadcrumbs li + li::before,
    .sk-details > summary::after {
      background: CanvasText;
    }

    .sk-pagination [rel='prev']::before,
    .sk-pagination [rel='next']::after,
    .sk-table th[aria-sort] > button::after {
      background: ButtonText;
    }

    .sk-spinner::before {
      border-color: GrayText;
      border-top-color: Highlight;
    }

    .sk-tabs :is([aria-selected='true'], [aria-current])::after,
    .sk-nav a[aria-current]::after {
      background: Highlight;
    }

    .sk-nav a[aria-current]:not([aria-current='false']) {
      text-decoration: underline;
    }

    .sk-pagination [aria-current='page'] {
      border: 2px solid Highlight;
    }

    .sk-button:disabled,
    .sk-button[aria-disabled='true'] {
      border-color: GrayText;
      color: GrayText;
      opacity: 1;
    }
  }

  .sk-ai-note {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--sk-space-1) var(--sk-space-2);
    margin: 0;
    color: var(--sk-muted);
    font-size: var(--sk-text-caption);
  }

  .sk-ai-note__badge {
    padding: 0 var(--sk-space-2);
    border: 1px solid var(--sk-border-strong);
    border-radius: var(--sk-radius-full);
    background: var(--sk-sunken);
    color: var(--sk-fg);
    font-weight: 600;
  }

  .sk-ai-note__link {
    color: var(--sk-accent-text);
    text-decoration: underline;
  }
}
`.matchAll(/\.(sk-[a-z0-9]+(?:--[a-z0-9-]+)?)/g)].map((e) => e[1] ?? ``))].filter(Boolean), a = n.filter((e) => !e.includes(`--`)), m = (e) => n.filter((t) => t.startsWith(`${e}--`));
function h() {
	let e = c.useId();
	return d.jsxs(`div`, {
		className: `grid max-w-md gap-4`,
		children: [d.jsxs(`div`, {
			className: `sk-field`,
			children: [
				d.jsx(`label`, {
					className: `sk-label`,
					htmlFor: `${e}-name`,
					children: `Project name`
				}),
				d.jsx(`input`, {
					className: `sk-input`,
					id: `${e}-name`,
					defaultValue: `Quarterly report`,
					"aria-describedby": `${e}-name-hint`
				}),
				d.jsx(`span`, {
					className: `sk-hint`,
					id: `${e}-name-hint`,
					children: `Shown to everyone in the workspace.`
				})
			]
		}), d.jsxs(`div`, {
			className: `sk-field`,
			children: [
				d.jsx(`label`, {
					className: `sk-label`,
					htmlFor: `${e}-email`,
					children: `Email`
				}),
				d.jsx(`input`, {
					className: `sk-input`,
					id: `${e}-email`,
					type: `email`,
					defaultValue: `dawid@`,
					"aria-invalid": `true`,
					"aria-describedby": `${e}-email-error`
				}),
				d.jsx(`span`, {
					className: `sk-hint`,
					id: `${e}-email-error`,
					children: `Error: enter an email address like name@example.com.`
				})
			]
		})]
	});
}
var l = {
	"sk-button": {
		label: `Buttons`,
		html: `<button class="sk-button">Save</button>
<button class="sk-button sk-button--outline">Cancel</button>
<button class="sk-button sk-button--ghost">Skip</button>
<button class="sk-button sk-button--danger">Delete</button>
<button class="sk-button sk-button--sm">Small</button>
<button class="sk-button sk-button--lg">Large</button>
<button class="sk-button" disabled>Disabled</button>`,
		render: () => d.jsxs(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: [
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button`,
					children: `Save`
				}),
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button sk-button--outline`,
					children: `Cancel`
				}),
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button sk-button--ghost`,
					children: `Skip`
				}),
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button sk-button--danger`,
					children: `Delete`
				}),
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button sk-button--sm`,
					children: `Small`
				}),
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button sk-button--lg`,
					children: `Large`
				}),
				d.jsx(`button`, {
					type: `button`,
					className: `sk-button`,
					disabled: !0,
					children: `Disabled`
				})
			]
		})
	},
	"sk-link": {
		label: `Link`,
		html: `<a class="sk-link" href="/docs">Read the guide</a>`,
		render: () => d.jsxs(`p`, { children: [
			`Questions? `,
			d.jsx(`a`, {
				className: `sk-link`,
				href: `/start/`,
				children: `Read the guide`
			}),
			`.`
		] })
	},
	"sk-field": {
		label: `Fields`,
		html: `<div class="sk-field">
  <label class="sk-label" for="name">Project name</label>
  <input class="sk-input" id="name" aria-describedby="name-hint" />
  <span class="sk-hint" id="name-hint">Shown to everyone in the workspace.</span>
</div>

<input class="sk-input" aria-invalid="true" aria-describedby="email-error" />
<span class="sk-hint" id="email-error">Error: enter an email address like name@example.com.</span>`,
		render: () => d.jsx(h, {})
	},
	"sk-card": {
		label: `Card`,
		html: `<div class="sk-card">
  <h3>Weekly report</h3>
  <p>12 tasks done, 3 waiting for review.</p>
</div>`,
		render: () => d.jsxs(`div`, {
			className: `sk-card max-w-sm`,
			children: [d.jsx(`h3`, {
				className: `text-title font-semibold`,
				children: `Weekly report`
			}), d.jsx(`p`, {
				className: `mt-1 text-muted`,
				children: `12 tasks done, 3 waiting for review.`
			})]
		})
	},
	"sk-badge": {
		label: `Badges`,
		html: `<span class="sk-badge">Draft</span>
<span class="sk-badge sk-badge--accent">New</span>
<span class="sk-badge sk-badge--ok">Done</span>
<span class="sk-badge sk-badge--warn">Waiting</span>
<span class="sk-badge sk-badge--danger">Failed</span>
<span class="sk-badge sk-badge--info">Beta</span>`,
		render: () => d.jsxs(`div`, {
			className: `flex flex-wrap gap-2`,
			children: [
				d.jsx(`span`, {
					className: `sk-badge`,
					children: `Draft`
				}),
				d.jsx(`span`, {
					className: `sk-badge sk-badge--accent`,
					children: `New`
				}),
				d.jsx(`span`, {
					className: `sk-badge sk-badge--ok`,
					children: `Done`
				}),
				d.jsx(`span`, {
					className: `sk-badge sk-badge--warn`,
					children: `Waiting`
				}),
				d.jsx(`span`, {
					className: `sk-badge sk-badge--danger`,
					children: `Failed`
				}),
				d.jsx(`span`, {
					className: `sk-badge sk-badge--info`,
					children: `Beta`
				})
			]
		})
	},
	"sk-alert": {
		label: `Alerts`,
		html: `<div class="sk-alert" role="status"><strong>Information:</strong> Imports run at night.</div>
<div class="sk-alert sk-alert--ok" role="status"><strong>Success:</strong> Invitation sent.</div>
<div class="sk-alert sk-alert--warn"><strong>Warning:</strong> Your draft is kept for 7 days.</div>
<div class="sk-alert sk-alert--danger" role="alert"><strong>Error:</strong> The form was not sent.</div>`,
		render: () => d.jsxs(`div`, {
			className: `grid max-w-xl gap-2`,
			children: [
				d.jsxs(`div`, {
					className: `sk-alert`,
					children: [d.jsx(`strong`, { children: `Information:` }), ` Imports run at night.`]
				}),
				d.jsxs(`div`, {
					className: `sk-alert sk-alert--ok`,
					children: [d.jsx(`strong`, { children: `Success:` }), ` Invitation sent.`]
				}),
				d.jsxs(`div`, {
					className: `sk-alert sk-alert--warn`,
					children: [d.jsx(`strong`, { children: `Warning:` }), ` Your draft is kept for 7 days.`]
				}),
				d.jsxs(`div`, {
					className: `sk-alert sk-alert--danger`,
					children: [d.jsx(`strong`, { children: `Error:` }), ` The form was not sent.`]
				})
			]
		})
	}
}, _ = new Set([
	`sk-label`,
	`sk-hint`,
	`sk-input`
]), v = {
	"sk-button": `Przyciski`,
	"sk-link": `Link`,
	"sk-field": `Pola`,
	"sk-card": `Karta`,
	"sk-badge": `Plakietki`,
	"sk-alert": `Alerty`
};
function y({ lang: e = `en` }) {
	let t = e === `pl`, g = (e) => t ? v[e] ?? l[e]?.label : l[e]?.label;
	return d.jsxs(r, {
		lang: e,
		children: [
			d.jsx(s, {
				eyebrow: t ? `Podstawy` : `Foundations`,
				title: t ? `Czysty CSS` : `Plain CSS`,
				lead: t ? `Klasy: ${n.length}, dla stron bez Reacta i bez Tailwinda. Odpowiadają komponentom React, czytają tylko zmienne --sk-* i leżą w warstwie kaskady components, więc własny CSS strony ma pierwszeństwo.` : `${n.length} classes for pages with no React and no Tailwind. They match the React components, read only the --sk-* variables, and sit in the components cascade layer so a page’s own CSS wins.`
			}),
			d.jsxs(u, {
				id: `setup`,
				title: t ? `Konfiguracja` : `Set up`,
				children: [
					d.jsx(o, {
						language: `css`,
						title: t ? `Z bundlerem` : `With a bundler`,
						code: `@import "@skribly/ui/plain.css";`
					}),
					d.jsx(o, {
						language: `html`,
						title: t ? `Albo prosto z HTML` : `Or straight from the HTML`,
						code: `<link rel="stylesheet" href="/node_modules/@skribly/ui/plain.css" />
<html data-theme="light">`
					}),
					d.jsx(p, { children: t ? d.jsxs(`p`, { children: [
						`Klasy czystego CSS dają wygląd, a nie zachowanie. Używaj prawdziwych elementów, takich jak `,
						d.jsx(`code`, { children: `button` }),
						`, `,
						d.jsx(`code`, { children: `a` }),
						` i `,
						d.jsx(`code`, { children: `label` }),
						`, i pisz ARIA sam tam, gdzie dodałby je komponent: podpowiedzi łącz przez `,
						d.jsx(`code`, { children: `aria-describedby` }),
						`, błędy oznaczaj przez `,
						d.jsx(`code`, { children: `aria-invalid` }),
						` i umieszczaj słowo tonu, takie jak „Błąd:”, w każdym alercie, aby kolor nigdy nie niósł znaczenia sam.`
					] }) : d.jsxs(`p`, { children: [
						`Plain classes give the look and not the behaviour. Use real elements, such as `,
						d.jsx(`code`, { children: `button` }),
						`, `,
						d.jsx(`code`, { children: `a` }),
						` and `,
						d.jsx(`code`, { children: `label` }),
						`, and write the ARIA yourself where a component would have added it: link hints with `,
						d.jsx(`code`, { children: `aria-describedby` }),
						`, mark errors with `,
						d.jsx(`code`, { children: `aria-invalid` }),
						`, and put a tone word such as “Error:” in every alert, so colour never carries the meaning alone.`
					] }) })
				]
			}),
			a.filter((e) => l[e]).map((e) => {
				let t = l[e];
				return t ? d.jsx(u, {
					id: e.slice(3),
					title: g(e) ?? t.label,
					children: d.jsx(i, {
						label: `.${e}`,
						language: `html`,
						code: t.html,
						children: t.render()
					})
				}, e) : null;
			}),
			d.jsx(u, {
				id: `reference`,
				title: t ? `Spis klas` : `Class reference`,
				children: d.jsxs(f, {
					label: t ? `Każda klasa czystego CSS` : `Every plain CSS class`,
					children: [
						d.jsx(`caption`, {
							className: `sr-only`,
							children: t ? `Każda klasa z components.css wraz z modyfikatorami` : `Every class in components.css with its modifiers`
						}),
						d.jsx(`thead`, { children: d.jsxs(`tr`, { children: [
							d.jsx(`th`, {
								scope: `col`,
								children: t ? `Klasa` : `Class`
							}),
							d.jsx(`th`, {
								scope: `col`,
								children: t ? `Modyfikatory` : `Modifiers`
							}),
							d.jsx(`th`, {
								scope: `col`,
								children: t ? `Przykład` : `Example`
							})
						] }) }),
						d.jsx(`tbody`, { children: a.map((e) => {
							let f = m(e);
							return d.jsxs(`tr`, { children: [
								d.jsx(`th`, {
									scope: `row`,
									className: `font-mono text-caption font-semibold`,
									children: `.${e}`
								}),
								d.jsx(`td`, { children: f.length ? d.jsx(`span`, {
									className: `flex flex-wrap gap-1`,
									children: f.map((e) => d.jsx(`code`, { children: `.${e}` }, e))
								}) : d.jsx(`span`, {
									className: `text-muted`,
									children: t ? `Brak` : `None`
								}) }),
								d.jsx(`td`, { children: l[e] ? d.jsx(`a`, {
									className: `text-accent-text underline`,
									href: `#${e.slice(3)}`,
									children: g(e)
								}) : _.has(e) ? d.jsx(`a`, {
									className: `text-accent-text underline`,
									href: `#field`,
									children: t ? v[`sk-field`] : `Fields`
								}) : d.jsx(`span`, {
									className: `text-muted`,
									children: t ? `Jeszcze nie pokazano` : `Not shown yet`
								}) })
							] }, e);
						}) })
					]
				})
			})
		]
	});
}
export { y as PlainCss };
