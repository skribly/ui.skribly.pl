import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _, d, g, y } from "./useOverflow.B66oVrUV.js";
import { t } from "./Avatar.DkjqXV2d.js";
import { t as C } from "./Logo.DNT5XlyU.js";
import { t as x } from "./LinkTabs.BRsgTor4.js";
import { a, t as h } from "./MenuItem.BBC23uUC.js";
import { c, n as v, r, t as m, u } from "./MainContent.Bh9IHj0h.js";
import { a as l, d as o, f, i, n as b, p, r as S, s, t as w, u as T } from "./doc.BrzFd5Td.js";
var E = e(n(), 1), D = g(), O = `inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted outline-none data-hovered:bg-hover data-hovered:text-fg data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`, k = {
	en: {
		labels: {
			rail: `Sections`,
			pin: `Keep the panel open`,
			collapse: `Collapse to the rail`,
			expand: `Expand the panel`,
			filterLabel: (e) => `Filter ${e}`,
			filterPlaceholder: `Filter`,
			noMatches: `No page matches.`,
			currentSection: `holds the open page`,
			back: `All sections`,
			backTo: (e) => `Back to ${e}`,
			close: `Close navigation`
		},
		inDesktop: ` in the desktop app`,
		inPhone: ` on a phone`,
		inCompact: ` compact`,
		skip: `Skip to content`,
		skipNav: `Skip to navigation`,
		menu: `Open navigation`,
		site: `Switch site`,
		sites: [`Main site`, `Documentation`],
		theme: `Theme`,
		account: `Account`,
		content: `Content`,
		lead: `Pages with a chevron open one level further to the side.`,
		tabs: [`All`, `Active`],
		sections: {
			home: `Home`,
			content: `Content`,
			delivery: `Delivery`,
			insights: `Insights`,
			settings: `Settings`
		},
		groups: {
			workspace: `Workspace`,
			delivery: `Build`
		},
		links: {
			projects: `Projects`,
			issues: `Issues`,
			boards: `Boards`,
			labels: `Labels`,
			documents: `Documents`,
			pipelines: `Pipelines`,
			runs: `Runs`,
			schedules: `Schedules`,
			releases: `Releases`,
			changelogs: `Changelogs`,
			environments: `Environments`,
			tags: `Tags`,
			people: `People`,
			overview: `Overview`,
			reports: `Reports`,
			workspace: `Workspace`,
			integrations: `Integrations`,
			languages: `Languages`,
			members: `Members`,
			roles: `Roles`
		},
		fresh: `4 new`
	},
	pl: {
		labels: {
			rail: `Sekcje`,
			pin: `Zostaw panel otwarty`,
			collapse: `Zwiń do paska`,
			expand: `Rozwiń panel`,
			filterLabel: (e) => `Filtruj: ${e}`,
			filterPlaceholder: `Filtruj`,
			noMatches: `Żadna strona nie pasuje.`,
			currentSection: `zawiera otwartą stronę`,
			back: `Wszystkie sekcje`,
			backTo: (e) => `Wróć do: ${e}`,
			close: `Zamknij nawigację`
		},
		inDesktop: ` w aplikacji na komputer`,
		inPhone: ` na telefonie`,
		inCompact: ` zwarty`,
		skip: `Przejdź do treści`,
		skipNav: `Przejdź do nawigacji`,
		menu: `Otwórz nawigację`,
		site: `Zmień witrynę`,
		sites: [`Główna witryna`, `Dokumentacja`],
		theme: `Motyw`,
		account: `Konto`,
		content: `Treść`,
		lead: `Strony ze strzałką otwierają kolejny poziom dalej w bok.`,
		tabs: [`Wszystkie`, `Aktywne`],
		sections: {
			home: `Start`,
			content: `Treści`,
			delivery: `Wdrożenia`,
			insights: `Statystyki`,
			settings: `Ustawienia`
		},
		groups: {
			workspace: `Przestrzeń`,
			delivery: `Budowanie`
		},
		links: {
			projects: `Projekty`,
			issues: `Zgłoszenia`,
			boards: `Tablice`,
			labels: `Etykiety`,
			documents: `Dokumenty`,
			pipelines: `Potoki`,
			runs: `Uruchomienia`,
			schedules: `Harmonogramy`,
			releases: `Wydania`,
			changelogs: `Listy zmian`,
			environments: `Środowiska`,
			tags: `Tagi`,
			people: `Osoby`,
			overview: `Przegląd`,
			reports: `Raporty`,
			workspace: `Przestrzeń`,
			integrations: `Integracje`,
			languages: `Języki`,
			members: `Członkowie`,
			roles: `Role`
		},
		fresh: `4 nowe`
	}
};
function A({ desktop: e, hideLabels: n = !1, docked: g = !1, phone: o = !1, storageKey: f = null, height: i = `min(46rem, calc(100dvh - 7rem))` }) {
	let b = k[E.useContext(l) === `pl` ? `pl` : `en`], p = e ? b.inDesktop : o ? b.inPhone : g ? `` : b.inCompact, S = {
		...b.labels,
		rail: `${b.labels.rail}${p}`
	}, s = function(e) {
		return [
			{
				id: `home`,
				label: e.sections.home,
				icon: D.jsx(d, { name: `nav.home` }),
				href: `/home`
			},
			{
				id: `content`,
				label: e.sections.content,
				icon: D.jsx(d, { name: `file.document` }),
				groups: [{
					label: e.groups.workspace,
					links: [
						{
							href: `/projects`,
							label: e.links.projects,
							icon: D.jsx(d, { name: `vcs.repository` }),
							children: [{
								href: `/projects/boards`,
								label: e.links.boards,
								icon: D.jsx(d, { name: `nav.board` })
							}, {
								href: `/projects/labels`,
								label: e.links.labels,
								icon: D.jsx(d, { name: `vcs.tag` })
							}]
						},
						{
							href: `/issues`,
							label: e.links.issues,
							icon: D.jsx(d, { name: `issue.bug` })
						},
						{
							href: `/documents`,
							label: e.links.documents,
							icon: D.jsx(d, { name: `file.document` })
						}
					]
				}]
			},
			{
				id: `delivery`,
				label: e.sections.delivery,
				icon: D.jsx(d, { name: `ops.deploy` }),
				count: 4,
				countLabel: e.fresh,
				groups: [{
					label: e.groups.delivery,
					links: [
						{
							href: `/pipelines`,
							label: e.links.pipelines,
							icon: D.jsx(d, { name: `vcs.branch` }),
							count: 4,
							countLabel: e.fresh,
							children: [{
								href: `/pipelines/runs`,
								label: e.links.runs,
								icon: D.jsx(d, { name: `action.refresh` })
							}, {
								href: `/pipelines/schedules`,
								label: e.links.schedules,
								icon: D.jsx(d, { name: `time.calendar` })
							}]
						},
						{
							href: `/releases`,
							label: e.links.releases,
							icon: D.jsx(d, { name: `vcs.tag` }),
							children: [
								{
									href: `/releases/changelogs`,
									label: e.links.changelogs,
									icon: D.jsx(d, { name: `layout.list` })
								},
								{
									href: `/releases/environments`,
									label: e.links.environments,
									icon: D.jsx(d, { name: `ops.container` })
								},
								{
									href: `/releases/tags`,
									label: e.links.tags,
									icon: D.jsx(d, { name: `content.hash` })
								}
							]
						},
						{
							href: `/people`,
							label: e.links.people,
							icon: D.jsx(d, { name: `user.team` })
						}
					]
				}]
			},
			{
				id: `insights`,
				label: e.sections.insights,
				icon: D.jsx(d, { name: `nav.analytics` }),
				groups: [{ links: [{
					href: `/overview`,
					label: e.links.overview,
					icon: D.jsx(d, { name: `nav.dashboard` })
				}, {
					href: `/reports`,
					label: e.links.reports,
					icon: D.jsx(d, { name: `nav.reports` })
				}] }]
			},
			{
				id: `settings`,
				label: e.sections.settings,
				icon: D.jsx(d, { name: `nav.settings` }),
				groups: [{ links: [{
					href: `/workspace`,
					label: e.links.workspace,
					icon: D.jsx(d, { name: `nav.web` }),
					children: [{
						href: `/workspace/integrations`,
						label: e.links.integrations,
						icon: D.jsx(d, { name: `ops.integration` })
					}, {
						href: `/workspace/languages`,
						label: e.links.languages,
						icon: D.jsx(d, { name: `nav.languages` })
					}]
				}, {
					href: `/members`,
					label: e.links.members,
					icon: D.jsx(d, { name: `user.team` }),
					children: [{
						href: `/members/roles`,
						label: e.links.roles,
						icon: D.jsx(d, { name: `user.roles` })
					}]
				}] }]
			}
		];
	}(b), [w, T] = E.useState(e ? `/overview` : `/releases/changelogs`), [A, j] = E.useState(null);
	return D.jsx(u, {
		navigate: T,
		children: D.jsx(`div`, {
			ref: j,
			className: _(`relative overflow-hidden rounded-lg border border-border`, o && `w-[24rem] max-w-full`),
			style: { height: i },
			children: D.jsx(c, {
				embedded: !0,
				skipLinkLabel: b.skip,
				skipToNavLabel: b.skipNav,
				sidebar: D.jsx(r, {
					sections: s,
					current: w,
					labels: S,
					storageKey: f,
					defaultDocked: g,
					container: A,
					hideLabels: n,
					desktop: e,
					top: D.jsxs(a, {
						container: A,
						placement: `end top`,
						trigger: D.jsx(y, {
							"aria-label": b.site,
							className: O,
							children: D.jsx(C, {
								size: 28,
								kind: `tracker`
							})
						}),
						children: [D.jsx(h, {
							id: `main`,
							children: b.sites[0]
						}), D.jsx(h, {
							id: `docs`,
							children: b.sites[1]
						})]
					}),
					bottom: D.jsxs(D.Fragment, { children: [D.jsx(y, {
						"aria-label": b.theme,
						className: O,
						children: D.jsx(d, {
							name: `theme.dark`,
							"aria-hidden": !0,
							className: `size-5`
						})
					}), D.jsxs(y, {
						className: O,
						children: [D.jsx(t, {
							name: `Ada Lovelace`,
							size: `sm`,
							decorative: !0
						}), D.jsx(`span`, {
							className: `sr-only`,
							children: b.account
						})]
					})] })
				}),
				topbar: D.jsx(v, { menuLabel: b.menu }),
				children: D.jsxs(m, {
					label: `${b.content}${p}`,
					children: [
						D.jsx(`h2`, {
							className: `text-title font-semibold`,
							children: b.links.changelogs
						}),
						D.jsx(`p`, {
							className: `text-body text-muted`,
							children: b.lead
						}),
						D.jsx(x, {
							label: `${b.links.changelogs}${p}`,
							currentId: `all`,
							className: `mt-4`,
							items: [{
								id: `all`,
								href: `/releases/changelogs`,
								label: b.tabs[0] ?? ``
							}, {
								id: `active`,
								href: `/releases/changelogs`,
								label: b.tabs[1] ?? ``
							}]
						})
					]
				})
			})
		})
	});
}
var j = [
	[`Compact (default)`, `Only the 72 px rail shows and the content has the full width. Pick a section to open its panel.`],
	[`Floating panel`, `A section opens its 240 px panel to the side of the rail, over the content. It opens on a click, Enter, Space or the right arrow, and previews after a 150 ms mouse hover. It closes on a click outside, Esc or a choice of a page.`],
	[`Docked`, `The pin button in the panel header docks the panel beside the content, and it keeps its place. The round button on the edge of the sidebar, or the [ key, folds it back to the rail and docks it again; the content slides along over 180 ms. The choice and the last section are remembered under the storageKey. Flyouts still float.`],
	[`Second level`, `A page with children is a row with a chevron. It opens a 240 px flyout further to the side of the panel, with its top lined up with the row. The flyout starts with a link to the parent page.`],
	[`Third level`, `A row of a flyout may have children too, and they open one more flyout to the side the same way. A fourth level is not supported.`],
	[`Phone drawer`, `Below 48rem the rail becomes one modal drawer behind the menu button. Each level is a screen that slides in from the side, with a back row named by labels.backTo, such as "Back to Delivery". Nothing expands in place.`]
], M = [
	[
		`Home`,
		`nav.home`,
		`The landing page of the app: a summary, what needs attention, shortcuts. A plain link, with no panel.`
	],
	[
		`Content`,
		`file.document`,
		`What the app holds and the user writes or edits: projects, issues, boards, documents, notes.`
	],
	[
		`Delivery`,
		`ops.deploy`,
		`Getting work out: pipelines, runs, releases, environments. Leave it out of apps with no such features.`
	],
	[
		`Marketing`,
		`ai.sparkles`,
		`Reaching people: the newsletter, announcements, search appearance, social posts.`
	],
	[
		`Insights`,
		`nav.analytics`,
		`Reading how things go: overview, traffic, reports, logs.`
	],
	[
		`Settings`,
		`nav.settings`,
		`Configuration of the app or site: general, integrations, members and roles, billing, advanced.`
	]
], N = [
	[
		`Agent (desktop app)`,
		`Home`,
		`Skills, sessions`,
		`None`,
		`None`,
		`Run history, usage`,
		`Models, folders, account`
	],
	[
		`Tracker`,
		`Home`,
		`Projects, issues, boards`,
		`None`,
		`None`,
		`Burndown, velocity, reports`,
		`Workspace, members, labels`
	],
	[
		`Hub`,
		`Home`,
		`Apps, projects`,
		`None`,
		`None`,
		`Activity of the apps`,
		`Account, team, tokens`
	],
	[
		`Id`,
		`Home`,
		`None`,
		`None`,
		`None`,
		`Sign-in activity`,
		`Profile, sign-in, devices`
	]
], P = [
	`home`,
	`content`,
	`delivery`,
	`marketing`,
	`insights`,
	`settings`
], F = [
	[
		`Rail`,
		`Up, Down, Home, End`,
		`Move between the rail buttons. Focus does not wrap.`
	],
	[
		`Rail`,
		`Enter, Space or Right`,
		`Open the panel of the section and move focus to the open page, or to the first link.`
	],
	[
		`Panel or flyout`,
		`Right, Enter or Space on a row with a chevron`,
		`Open its side level and move focus to the first link of that level.`
	],
	[
		`Panel or flyout`,
		`Left or Esc`,
		`Close this level and return focus to the row or the rail button that opened it. Esc on the rail closes a floating panel.`
	],
	[
		`Panel or flyout`,
		`Up, Down, Home, End`,
		`Move between the links inside one level, and from the filter field to the first link.`
	],
	[
		`Panel`,
		`Type in the filter field`,
		`Narrows the links by label and keywords; accents are ignored. An empty result is announced.`
	],
	[
		`Page`,
		`[`,
		`Fold the docked panel to the rail, or dock it again. It works outside text fields; the button on the edge of the sidebar does the same and shows the key in its tooltip. The choice is remembered.`
	],
	[
		`Page`,
		`Tab`,
		`Order: skip links (to the navigation and to the content), the rail buttons, the open level, the content. Each rail button is a Tab stop; the arrow keys are the faster way between them, and the skip link jumps past the rail.`
	]
], I = [
	`Sections are mapped to the six groups, in the standard order, and the groups the app does not need are left out.`,
	`Every icon is a registry name through Icon, in the three tones.`,
	`Labels, the labels prop, aria-labels and countLabel are props in English and Polish, with nothing built into the app shell.`,
	`Counts have a countLabel that reads as words.`,
	`storageKey is set per app, so apps on one domain do not share a choice.`,
	`The Agent passes desktop and a title bar matching its window setting.`,
	`Deeper pages open to the side as children of their parent row: no list expands downward, no group collapses, and there is no fourth level.`,
	`Every parent row has its own page, and labels.backTo is set so the phone drawer names where each back row returns to.`,
	`The app uses AppShell with sections and navigate, or wraps its own layout in AppRouter, and marks the open page with activeHref.`,
	`The Laravel panel follows .docs/how-to/adopt-the-sidebar.md.`
];
function L() {
	return D.jsxs(S, { children: [
		D.jsx(s, {
			eyebrow: `Patterns`,
			title: `Sidebar`,
			lead: `One sidebar for every Skribly app: the Agent desktop app, Tracker, Hub and Id. A narrow rail of sections, a panel of their pages and flyouts that open to the side, never downward, built to WCAG 2.2 AA as a target.`
		}),
		D.jsxs(T, {
			id: `anatomy`,
			title: `Anatomy`,
			children: [
				D.jsxs(p, { children: [D.jsxs(`p`, { children: [
					`The `,
					D.jsx(`code`, { children: `SidebarRail` }),
					` has four parts. The rail is 72 px wide, with an icon and a short label per section. The side panel is 240 px wide and lists the pages of the open section under plain headings. A page with children is a row with a chevron, and its pages open in a flyout, also 240 px wide, further to the side and lined up with the row; a third level opens the same way. Nothing ever expands downward. The site or workspace switcher sits on top of the rail; the theme and the user menu sit at the bottom.`
				] }), D.jsx(`p`, { children: `The demo below is docked and stands on Delivery, Releases, Changelogs, so the path to the open page is highlighted through every level. Point at Releases, or press Enter on it, to see the flyout.` })] }),
				D.jsx(i, {
					label: `Docked: rail, panel and the flyout of Releases`,
					children: D.jsx(A, {
						docked: !0,
						storageKey: `sk-pattern-sidebar`
					})
				}),
				D.jsx(w, {
					language: `tsx`,
					code: `<SidebarRail
  sections={[
    {
      id: 'delivery',
      label: 'Delivery',
      icon: <Icon name="ops.deploy" />,
      groups: [
        {
          label: 'Build',
          links: [
            {
              href: '/releases',
              label: 'Releases',
              children: [
                { href: '/releases/changelogs', label: 'Changelogs' },
                { href: '/releases/environments', label: 'Environments' }
              ]
            }
          ]
        }
      ]
    }
  ]}
  current={pathname}
  labels={labels}
  storageKey="content"
  top={<SiteSwitcher />}
  bottom={
    <>
      <ThemeMenu />
      <UserMenu />
    </>
  }
/>`
				})
			]
		}),
		D.jsxs(T, {
			id: `cascade`,
			title: `The cascade to the side`,
			children: [D.jsx(p, { children: D.jsxs(`ul`, { children: [
				D.jsxs(`li`, { children: [
					`The rail opens the panel at `,
					D.jsx(`code`, { children: `72` }),
					` px from the start edge, a flyout opens at `,
					D.jsx(`code`, { children: `312` }),
					` px, and a third level at `,
					D.jsx(`code`, { children: `552` }),
					` px. Each overlaps the border before it by 1 px.`
				] }),
				D.jsx(`li`, { children: `The top of a flyout is lined up with the top of the row that opened it, and moves up only as far as it needs to stay inside the sidebar. A taller flyout scrolls inside.` }),
				D.jsx(`li`, { children: `Opening a level never moves a row of the level that holds its parent.` }),
				D.jsx(`li`, { children: `Hover intent: with a mouse, a section or a row opens its level after 150 ms of hovering, so a pointer passing over the rows does not flash levels open.` }),
				D.jsx(`li`, { children: `Safe triangle: while a deeper level is open, moving the pointer diagonally towards it does not switch to the rows it crosses on the way. The switch waits about 300 ms and is cancelled once the pointer enters the level.` }),
				D.jsx(`li`, { children: `A floating panel and all flyouts close on a click outside, on Esc, when the pointer leaves the whole sidebar, and on a choice of a page.` })
			] }) }), D.jsx(i, {
				label: `Compact by default: point at Delivery, then at Releases`,
				children: D.jsx(A, {})
			})]
		}),
		D.jsxs(T, {
			id: `phone`,
			title: `On a phone`,
			children: [D.jsx(p, { children: D.jsxs(`p`, { children: [
				`Below 48rem there are no flyouts. The menu button opens one modal drawer whose levels are screens: the sections first, then a section, then the children of a row. A new screen slides in from the side, and every screen but the first starts with a back row that says where it returns to, such as “Back to Delivery”, set by `,
				D.jsx(`code`, { children: `labels.backTo` }),
				`. The drawer opens on the screen of the open page.`
			] }) }), D.jsx(i, {
				label: `A 24 rem frame: open the menu`,
				children: D.jsx(A, {
					phone: !0,
					height: `36rem`
				})
			})]
		}),
		D.jsx(T, {
			id: `states`,
			title: `States`,
			children: D.jsxs(f, {
				label: `Sidebar states`,
				children: [
					D.jsx(`caption`, {
						className: `sr-only`,
						children: `The six states of the sidebar`
					}),
					D.jsx(`thead`, { children: D.jsxs(`tr`, { children: [D.jsx(`th`, {
						scope: `col`,
						children: `State`
					}), D.jsx(`th`, {
						scope: `col`,
						children: `Behaviour`
					})] }) }),
					D.jsx(`tbody`, { children: j.map(([e, n]) => D.jsxs(`tr`, { children: [D.jsx(`th`, {
						scope: `row`,
						children: e
					}), D.jsx(`td`, { children: n })] }, e)) })
				]
			})
		}),
		D.jsxs(T, {
			id: `groups`,
			title: `The six standard groups`,
			children: [
				D.jsx(p, { children: D.jsx(`p`, { children: `Every app uses these groups, in this order, so a person who knows one Skribly app finds the same places in the next. An app leaves out the groups it has no features for; it never renames them or reorders them.` }) }),
				D.jsxs(f, {
					label: `Standard groups`,
					children: [
						D.jsx(`caption`, {
							className: `sr-only`,
							children: `The six groups, their registry icon and what belongs in each`
						}),
						D.jsx(`thead`, { children: D.jsxs(`tr`, { children: [
							D.jsx(`th`, {
								scope: `col`,
								children: `Group`
							}),
							D.jsx(`th`, {
								scope: `col`,
								children: `Icon`
							}),
							D.jsx(`th`, {
								scope: `col`,
								children: `What belongs in it`
							})
						] }) }),
						D.jsx(`tbody`, { children: M.map(([e, n, _]) => D.jsxs(`tr`, { children: [
							D.jsx(`th`, {
								scope: `row`,
								children: e
							}),
							D.jsxs(`td`, {
								className: `whitespace-nowrap`,
								children: [D.jsx(d, {
									name: n,
									tone: `brand`,
									className: `me-2 inline-block align-middle`
								}), D.jsx(`code`, { children: n })]
							}),
							D.jsx(`td`, { children: _ })
						] }, e)) })
					]
				}),
				D.jsxs(o, {
					title: `How each app maps its sections`,
					children: [D.jsx(p, { children: D.jsx(`p`, { children: `An app keeps its own words for pages and features, and places them under the closest group. Where a group does not fit, the rail simply has no such button.` }) }), D.jsxs(f, {
						label: `Mapping of apps to groups`,
						children: [
							D.jsx(`caption`, {
								className: `sr-only`,
								children: `Which pages of each app go under which group`
							}),
							D.jsx(`thead`, { children: D.jsxs(`tr`, { children: [
								D.jsx(`th`, {
									scope: `col`,
									children: `App`
								}),
								D.jsx(`th`, {
									scope: `col`,
									children: `Home`
								}),
								D.jsx(`th`, {
									scope: `col`,
									children: `Content`
								}),
								D.jsx(`th`, {
									scope: `col`,
									children: `Delivery`
								}),
								D.jsx(`th`, {
									scope: `col`,
									children: `Marketing`
								}),
								D.jsx(`th`, {
									scope: `col`,
									children: `Insights`
								}),
								D.jsx(`th`, {
									scope: `col`,
									children: `Settings`
								})
							] }) }),
							D.jsx(`tbody`, { children: N.map(([e, ...n]) => D.jsxs(`tr`, { children: [D.jsx(`th`, {
								scope: `row`,
								children: e
							}), n.map((e, n) => D.jsx(`td`, { children: e }, P[n]))] }, e)) })
						]
					})]
				})
			]
		}),
		D.jsxs(T, {
			id: `icons`,
			title: `Icons`,
			children: [D.jsx(p, { children: D.jsxs(`ul`, { children: [
				D.jsxs(`li`, { children: [
					`Icons come from the registry only: `,
					D.jsx(`code`, { children: `<Icon name="nav.home" />` }),
					`. See `,
					D.jsx(`code`, { children: `.docs/how-to/use-icons.md` }),
					`.`
				] }),
				D.jsxs(`li`, { children: [
					`Three tones, set by the rail itself, so you pass a plain `,
					D.jsx(`code`, { children: `Icon` }),
					`: rail icons are `,
					D.jsx(`code`, { children: `brand` }),
					`, the icon of the current section is `,
					D.jsx(`code`, { children: `duo` }),
					`, panel link icons are `,
					D.jsx(`code`, { children: `mono` }),
					` and the icon of the current link is `,
					D.jsx(`code`, { children: `brand` }),
					`.`
				] }),
				D.jsx(`li`, { children: `The current item also has a filled pill and a heavier label, so it never depends on colour alone.` })
			] }) }), D.jsx(w, {
				language: `tsx`,
				code: `{ id: 'delivery', label: 'Delivery', icon: <Icon name="ops.deploy" /> }
{ href: '/issues', label: 'Issues', icon: <Icon name="nav.inbox" /> }`
			})]
		}),
		D.jsxs(T, {
			id: `counts`,
			title: `Counts and badges`,
			children: [D.jsx(p, { children: D.jsxs(`p`, { children: [
				`Sections and links take a `,
				D.jsx(`code`, { children: `count` }),
				` and a `,
				D.jsx(`code`, { children: `countLabel` }),
				`. A screen reader hears the label as words, for example “Issues, 4 new”, never a bare number. The number is shown as a badge, and it is never the only signal: the words carry the meaning, not the colour.`
			] }) }), D.jsx(w, {
				language: `tsx`,
				code: `{ href: '/issues', label: 'Issues', count: 4, countLabel: '4 new' }`
			})]
		}),
		D.jsxs(T, {
			id: `keyboard`,
			title: `Keyboard and screen reader`,
			children: [D.jsxs(f, {
				label: `Keyboard map`,
				children: [
					D.jsx(`caption`, {
						className: `sr-only`,
						children: `The keyboard map of the sidebar`
					}),
					D.jsx(`thead`, { children: D.jsxs(`tr`, { children: [
						D.jsx(`th`, {
							scope: `col`,
							children: `Where`
						}),
						D.jsx(`th`, {
							scope: `col`,
							children: `Keys`
						}),
						D.jsx(`th`, {
							scope: `col`,
							children: `What happens`
						})
					] }) }),
					D.jsx(`tbody`, { children: F.map(([e, n, _]) => D.jsxs(`tr`, { children: [
						D.jsx(`th`, {
							scope: `row`,
							children: e
						}),
						D.jsx(`td`, { children: n }),
						D.jsx(`td`, { children: _ })
					] }, n)) })
				]
			}), D.jsx(p, { children: D.jsxs(`ul`, { children: [
				D.jsxs(`li`, { children: [
					`The rail is a named navigation of buttons. Each section button has `,
					D.jsx(`code`, { children: `aria-expanded` }),
					` and `,
					D.jsx(`code`, { children: `aria-controls` }),
					` for its panel.`
				] }),
				D.jsxs(`li`, { children: [
					`A row with children is a button with `,
					D.jsx(`code`, { children: `aria-expanded` }),
					`, `,
					D.jsx(`code`, { children: `aria-controls` }),
					` and `,
					D.jsx(`code`, { children: `aria-haspopup` }),
					`; its chevron is decorative. A flyout is a navigation named by its title.`
				] }),
				D.jsxs(`li`, { children: [
					`Only the open page has `,
					D.jsx(`code`, { children: `aria-current="page"` }),
					`; the rows on the way to it take the accent tone and say nothing extra.`
				] }),
				D.jsxs(`li`, { children: [
					`The panel is a navigation named by its title. The open page has `,
					D.jsx(`code`, { children: `aria-current="page"` }),
					`.`
				] }),
				D.jsxs(`li`, { children: [
					`With `,
					D.jsx(`code`, { children: `hideLabels` }),
					` the words under the icons are hidden, and each button shows its label as a tooltip.`
				] }),
				D.jsx(`li`, { children: `Every target is at least 44 px.` })
			] }) })]
		}),
		D.jsx(T, {
			id: `motion`,
			title: `Motion`,
			children: D.jsx(p, { children: D.jsxs(`p`, { children: [
				`A floating panel and every flyout slide 8 px and fade in for 180 ms (`,
				D.jsx(`code`, { children: `--sk-duration-hover` }),
				`), and a phone screen slides in over the same time. Under reduced motion they appear and disappear with no movement.`
			] }) })
		}),
		D.jsxs(T, {
			id: `desktop`,
			title: `In a desktop app`,
			children: [
				D.jsx(p, { children: D.jsxs(`p`, { children: [
					`In an Electron window with a hidden title bar, `,
					D.jsx(`code`, { children: `desktop="mac"` }),
					`, `,
					D.jsx(`code`, { children: `"windows"` }),
					` or `,
					D.jsx(`code`, { children: `"linux"` }),
					` leaves a draggable strip over the rail and the panel: 52 px on macOS, for the traffic lights, and 32 px elsewhere. `,
					D.jsx(`code`, { children: `titleBarHeight` }),
					` sets another height. The grey dots in the demo stand for the traffic lights.`
				] }) }),
				D.jsx(i, {
					label: `desktop="mac" with hideLabels`,
					children: D.jsx(A, {
						desktop: `mac`,
						hideLabels: !0
					})
				}),
				D.jsx(w, {
					language: `tsx`,
					code: `<SidebarRail desktop="mac" hideLabels sections={sections} current={pathname} labels={labels} />
// main process: new BrowserWindow({ titleBarStyle: 'hiddenInset' })`
				})
			]
		}),
		D.jsxs(T, {
			id: `app-shell`,
			title: `In an app: AppShell`,
			children: [D.jsx(p, { children: D.jsxs(`p`, { children: [
				`An app gets this sidebar from `,
				D.jsx(`code`, { children: `AppShell` }),
				` alone: pass `,
				D.jsx(`code`, { children: `sections` }),
				` and `,
				D.jsx(`code`, { children: `labels.rail` }),
				`, and it composes `,
				D.jsx(`code`, { children: `SidebarRail` }),
				` beside a top bar with the menu button for phones, the app switcher, search, Create, notifications, settings and the account. The router plugs in through `,
				D.jsx(`code`, { children: `navigate` }),
				`, so the links move without a page load, and the open page is marked by `,
				D.jsx(`code`, { children: `activeHref` }),
				`, so a page under a link, such as an issue under My issues, marks that link. Without AppShell, wrap the layout in `,
				D.jsx(`code`, { children: `AppRouter` }),
				`; no app imports `,
				D.jsx(`code`, { children: `react-aria-components` }),
				`.`
			] }) }), D.jsx(w, {
				language: `tsx`,
				code: `<AppShell
  labels={{ …barLabels, menu: 'Open navigation', rail: railLabels }}
  sections={sections}
  current={pathname} // a page under a link marks that link
  navigate={router.push} // client navigation for every link
  apps={apps}
  currentAppId="hub" // the rail is remembered under sk-rail-hub
  commands={commands}
  account={account}
>
  <MainContent>…</MainContent>
</AppShell>

// composed by hand: plug the router once around the layout
<AppRouter navigate={router.push}>
  <AppLayout sidebar={<SidebarRail current={activeHref(pathname, sectionHrefs(sections))} … />} topbar={<Topbar menuLabel="Open navigation" />}>…</AppLayout>
</AppRouter>`
			})]
		}),
		D.jsxs(T, {
			id: `do-dont`,
			title: `Do and don’t`,
			children: [
				D.jsx(b, {
					good: D.jsx(`p`, {
						className: `text-body`,
						children: `Releases`
					}),
					goodText: `Keep labels to one word, so they fit under the icon in 72 px.`,
					bad: D.jsx(`p`, {
						className: `text-body`,
						children: `Releases and environments`
					}),
					badText: `Use a long label that wraps or is cut off.`
				}),
				D.jsx(b, {
					good: D.jsx(`p`, {
						className: `text-body`,
						children: `Delivery, Releases, then Changelogs in a flyout to the side`
					}),
					goodText: `Open deeper pages to the side, in a flyout lined up with the row.`,
					bad: D.jsx(`p`, {
						className: `text-body`,
						children: `Releases with Changelogs listed below it`
					}),
					badText: `Expand a list downward under its parent.`
				}),
				D.jsx(b, {
					good: D.jsx(`p`, {
						className: `text-body`,
						children: `Plain headings: Build, Workspace`
					}),
					goodText: `Group links under plain headings that are always shown.`,
					bad: D.jsx(`p`, {
						className: `text-body`,
						children: `A Workspace heading that collapses`
					}),
					badText: `Collapse groups.`
				}),
				D.jsx(b, {
					good: D.jsx(`p`, {
						className: `text-body`,
						children: `Delivery, Releases, Changelogs, then tabs for the rest`
					}),
					goodText: `Stop at three levels, and move anything deeper into tabs in the page header.`,
					bad: D.jsx(`p`, {
						className: `text-body`,
						children: `Delivery, Releases, Changelogs, Entries, Authors`
					}),
					badText: `Nest a fourth level.`
				}),
				D.jsx(b, {
					good: D.jsx(`p`, {
						className: `text-body`,
						children: `A filled pill, a heavier label and aria-current`
					}),
					goodText: `Mark the current item by shape, weight and aria-current.`,
					bad: D.jsx(`p`, {
						className: `text-body`,
						children: `Only a different colour`
					}),
					badText: `Mark the current item with colour alone.`
				}),
				D.jsx(b, {
					good: D.jsx(`p`, {
						className: `text-body`,
						children: `Switcher, theme and user menu`
					}),
					goodText: `Keep the rail for navigation, plus the switcher, the theme and the user menu.`,
					bad: D.jsx(`p`, {
						className: `text-body`,
						children: `A “New release” button in the rail`
					}),
					badText: `Put actions that are not navigation in the rail.`
				})
			]
		}),
		D.jsx(T, {
			id: `adoption`,
			title: `Adoption checklist`,
			children: D.jsx(p, { children: D.jsx(`ul`, {
				className: `list-none ps-0`,
				children: I.map((e) => D.jsxs(`li`, {
					className: `flex gap-2`,
					children: [D.jsx(`span`, {
						"aria-hidden": !0,
						children: `☐`
					}), D.jsx(`span`, { children: e })]
				}, e))
			}) })
		})
	] });
}
export { L as SidebarPattern, A as SidebarPatternDemo };
