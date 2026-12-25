import { g as e, i } from "./useOverflow.B66oVrUV.js";
import { t } from "./Badge.DcIR66lV.js";
import { t as c } from "./fonts.B-FXkai-.js";
import { d, i as a, o, p, r, s, t as n, u } from "./doc.BrzFd5Td.js";
import { t as f } from "./Button.BowyvRdH.js";
var l = e();
function m() {
	return l.jsxs(r, { children: [
		l.jsx(s, {
			eyebrow: `Get started`,
			title: `Install and use Skribly UI`,
			lead: `The library is a private package installed from git over SSH. Apps with React use the components; any other page uses the plain CSS. Both read the same tokens.`
		}),
		l.jsxs(u, {
			id: `requirements`,
			title: `Requirements`,
			children: [l.jsx(`ul`, {
				className: `grid gap-3 sm:grid-cols-3`,
				children: [
					[`Node 26`, `The package and its build need Node 26 or newer.`],
					[`SSH access`, `A GitHub account with read access to skribly/ui and an SSH key on it.`],
					[`React 19 and Tailwind 4`, `Only for the React layer. The plain CSS needs neither.`]
				].map(([e, i]) => l.jsxs(`li`, {
					className: `rounded-xl border border-border bg-surface p-4`,
					children: [l.jsx(`p`, {
						className: `font-semibold text-fg`,
						children: e
					}), l.jsx(`p`, {
						className: `mt-1 text-body text-muted`,
						children: i
					})]
				}, e))
			}), l.jsx(n, {
				code: `. ~/.nvm/nvm.sh && nvm use 26
ssh -T git@github.com`,
				language: `bash`,
				title: `Check Node and your SSH key`
			})]
		}),
		l.jsxs(u, {
			id: `install`,
			title: `Install from git over SSH`,
			children: [
				l.jsx(p, { children: l.jsxs(`p`, { children: [
					`Add the dependency with the `,
					l.jsx(`code`, { children: `git+ssh` }),
					` address. The `,
					l.jsx(`code`, { children: `semver` }),
					` range picks the newest matching tag. `,
					l.jsx(`code`, { children: `<ui-repository>` }),
					` is the SSH address of the repository (host and path), which comes with your access.`
				] }) }),
				l.jsx(n, {
					title: `package.json`,
					language: `json`,
					code: `{
  "dependencies": {
    "@skribly/ui": "git+ssh://<ui-repository>#semver:^0.1.0"
  }
}`
				}),
				l.jsx(n, {
					language: `bash`,
					title: `Install`,
					code: `npm install`
				}),
				l.jsxs(i, {
					tone: `info`,
					toneLabel: `Information`,
					title: `The package builds itself during install`,
					children: [
						l.jsx(`code`, { children: `dist` }),
						` is not committed. The `,
						l.jsx(`code`, { children: `prepare` }),
						` script builds it, and npm 11 prints an install-scripts warning while the build still runs. For local work next to this repository, `,
						l.jsx(`code`, { children: `file:../skriblyUI` }),
						` is a symlink that runs no build, so run `,
						l.jsx(`code`, { children: `npm install` }),
						` in the library first.`
					]
				})
			]
		}),
		l.jsxs(u, {
			id: `react`,
			title: `Use in React`,
			children: [
				l.jsxs(d, {
					title: `1. Import the styles`,
					children: [l.jsx(p, { children: l.jsxs(`p`, { children: [
						l.jsx(`code`, { children: `styles.css` }),
						` holds the tokens, the Tailwind mapping, the page defaults, the plain classes and the `,
						l.jsx(`code`, { children: `@source` }),
						` that shows Tailwind the built components.`
					] }) }), l.jsx(n, {
						title: `app.css`,
						language: `css`,
						code: `@import "tailwindcss";
@import "@skribly/ui/styles.css";`
					})]
				}),
				l.jsxs(d, {
					title: `2. Set the theme before the first paint`,
					children: [l.jsx(p, { children: l.jsxs(`p`, { children: [
						l.jsx(`code`, { children: `ThemeScript` }),
						` goes first in the head, so a stored dark theme never flashes light. `,
						l.jsx(`code`, { children: `ThemeProvider` }),
						` keeps the choice and follows the system until the reader picks one.`
					] }) }), l.jsx(n, {
						title: `layout.tsx`,
						language: `tsx`,
						code: `import { ThemeProvider, ThemeScript } from '@skribly/ui/theme'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}`
					})]
				}),
				l.jsxs(d, {
					title: `3. Use a component`,
					children: [l.jsx(p, { children: l.jsx(`p`, { children: `Import from the package root, or from one group to load only that group. Every visible word and every accessible name is a prop.` }) }), l.jsx(a, {
						label: `A button and a badge`,
						code: `import { Button } from '@skribly/ui/actions'
import { Badge } from '@skribly/ui/feedback'

<Button onPress={save}>{t('save')}</Button>
<Badge tone="ok">{t('status.done')}</Badge>`,
						children: l.jsxs(`div`, {
							className: `flex flex-wrap items-center gap-3`,
							children: [l.jsx(f, { children: `Save` }), l.jsx(t, {
								tone: `ok`,
								children: `Done`
							})]
						})
					})]
				})
			]
		}),
		l.jsxs(u, {
			id: `plain-css`,
			title: `Use with plain CSS`,
			children: [
				l.jsx(p, { children: l.jsxs(`p`, { children: [
					`Pages with no React and no Tailwind, such as an Astro site or a single HTML file, import `,
					l.jsx(`code`, { children: `plain.css` }),
					`. Everything sits in cascade layers, so the page’s own CSS wins without specificity fights.`
				] }) }),
				l.jsx(n, {
					title: `site.css`,
					language: `css`,
					code: `@import "@skribly/ui/plain.css";`
				}),
				l.jsx(a, {
					label: `Plain HTML`,
					language: `html`,
					code: `<button class="sk-button">Save</button>
<button class="sk-button sk-button--outline">Cancel</button>
<span class="sk-badge sk-badge--ok">Done</span>`,
					children: l.jsxs(`div`, {
						className: `flex flex-wrap items-center gap-3`,
						children: [
							l.jsx(`button`, {
								type: `button`,
								className: `sk-button`,
								children: `Save`
							}),
							l.jsx(`button`, {
								type: `button`,
								className: `sk-button sk-button--outline`,
								children: `Cancel`
							}),
							l.jsx(`span`, {
								className: `sk-badge sk-badge--ok`,
								children: `Done`
							})
						]
					})
				}),
				l.jsx(p, { children: l.jsxs(`p`, { children: [
					`Every class is on the `,
					l.jsx(`a`, {
						href: `/plain-css/`,
						children: `plain CSS`
					}),
					` page.`
				] }) })
			]
		}),
		l.jsxs(u, {
			id: `fonts`,
			title: `Fonts`,
			children: [
				l.jsx(p, { children: l.jsx(`p`, { children: `The library names its fonts in the tokens and loads none, so each app decides where they come from. Inter is the interface face, JetBrains Mono the code face and Bricolage Grotesque the display face. Each stack falls back to system fonts.` }) }),
				l.jsx(n, {
					title: `index.html`,
					language: `html`,
					code: `<link rel="preconnect" href="https://fonts.bunny.net" />
<link rel="stylesheet" href="${c}" />`
				}),
				l.jsxs(`div`, {
					className: `grid gap-3 sm:grid-cols-3`,
					children: [
						l.jsxs(`div`, {
							className: `rounded-xl border border-border bg-surface p-4`,
							children: [l.jsx(`p`, {
								className: `font-sans text-[1.75rem] font-semibold`,
								children: `Aa`
							}), l.jsx(`p`, {
								className: `text-caption text-muted`,
								children: `Inter · --sk-font-sans`
							})]
						}),
						l.jsxs(`div`, {
							className: `rounded-xl border border-border bg-surface p-4`,
							children: [l.jsx(`p`, {
								className: `font-mono text-[1.75rem]`,
								children: `Aa`
							}), l.jsx(`p`, {
								className: `text-caption text-muted`,
								children: `JetBrains Mono · --sk-font-mono`
							})]
						}),
						l.jsxs(`div`, {
							className: `rounded-xl border border-border bg-surface p-4`,
							children: [l.jsx(`p`, {
								className: `font-display text-[1.75rem] font-extrabold`,
								children: `Aa`
							}), l.jsx(`p`, {
								className: `text-caption text-muted`,
								children: `Bricolage Grotesque · --sk-font-display`
							})]
						})
					]
				})
			]
		}),
		l.jsx(u, {
			id: `next`,
			title: `Next steps`,
			children: l.jsxs(`ul`, {
				className: `grid gap-4 md:grid-cols-2`,
				children: [l.jsx(`li`, {
					className: `flex`,
					children: l.jsx(o, {
						to: `/principles/`,
						title: `Read the principles`,
						children: `The six rules that keep every component consistent.`
					})
				}), l.jsx(`li`, {
					className: `flex`,
					children: l.jsx(o, {
						to: `/components/`,
						title: `Browse the components`,
						children: `Live demos, code to copy and accessibility notes.`
					})
				})]
			})
		})
	] });
}
export { m as Start };
