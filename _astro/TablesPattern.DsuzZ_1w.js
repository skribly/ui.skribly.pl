import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Table.BIKVYGaU.js";
import { a, f, i, n as o, p, r, s, t as d, u } from "./doc.BrzFd5Td.js";
import { g } from "./useOverflow.B66oVrUV.js";
var l = e(n(), 1), m = g(), h = [
	{
		id: 1,
		name: `Ada Lovelace`,
		role: `Owner`,
		seats: 12,
		email: `ada.lovelace@analytical.example`,
		region: `Europe`
	},
	{
		id: 2,
		name: `Grace Hopper`,
		role: `Editor`,
		seats: 4,
		email: `grace.hopper@navy.example`,
		region: `North America`
	},
	{
		id: 3,
		name: `Alan Turing`,
		role: `Viewer`,
		seats: 1,
		email: `alan.turing@machines.example`,
		region: `Europe`
	},
	{
		id: 4,
		name: `Margaret Hamilton`,
		role: `Editor`,
		seats: 7,
		email: `margaret.hamilton@apollo.example`,
		region: `North America`
	}
], c = [
	{
		id: `name`,
		header: `Name`,
		isRowHeader: !0,
		cell: (e) => e.name
	},
	{
		id: `role`,
		header: `Role`,
		cell: (e) => e.role
	},
	{
		id: `seats`,
		header: `Seats`,
		kind: `numeric`,
		cell: (e) => e.seats
	},
	{
		id: `email`,
		header: `E-mail`,
		priority: `low`,
		truncate: (e) => e.email,
		cell: (e) => e.email
	},
	{
		id: `region`,
		header: `Region`,
		priority: `low`,
		cell: (e) => e.region
	}
], _ = (e) => e.id;
function v() {
	return m.jsx(t, {
		caption: `Members`,
		columns: c,
		rows: h,
		rowKey: _,
		scrollHint: `Swipe to see more`
	});
}
function y() {
	return m.jsx(t, {
		caption: `Members as cards`,
		layout: `cards`,
		columns: c,
		rows: h,
		rowKey: _
	});
}
function b() {
	let e = function() {
		let e = l.useContext(a) === `pl`;
		return {
			columns: e ? `Kolumny` : `Columns`,
			count: (n, t) => e ? `${n} z ${t}` : `${n} of ${t}`
		};
	}();
	return m.jsx(t, {
		caption: `Members with column priority`,
		layout: `priority`,
		phoneLabels: e,
		columns: c,
		rows: h,
		rowKey: _
	});
}
function x() {
	return m.jsx(t, {
		caption: `Members, compact`,
		stickyHeader: !0,
		maxHeight: `9rem`,
		zebra: !0,
		density: `compact`,
		scrollHint: `Swipe to see more`,
		columns: c,
		rows: h,
		rowKey: _
	});
}
var S = [
	[
		`Scroll in a box (default)`,
		`Keeps the table as it is and scrolls it sideways inside its own box, with edge shades and a hint.`,
		`Readers compare cells across columns, or the table has many columns of equal weight.`,
		`The table is two or three short columns: nothing needs to scroll.`
	],
	[
		`Cards`,
		`Each row becomes a labelled card on a phone; every cell shows its column name.`,
		`Rows are read one at a time and have few columns, such as a list of people or orders.`,
		`Readers compare values down a column, or rows have many cells.`
	],
	[
		`Column priority`,
		`Columns marked low hide on a phone behind a Columns button that shows how many are visible.`,
		`A few columns carry the meaning and the rest are extra detail.`,
		`Every column is needed to understand a row, or the hidden ones are the only ones that differ.`
	],
	[
		`DataTable`,
		`A grid for large or interactive data: sorting, selection, resizing, paging and a virtualized body.`,
		`Readers act on rows, or there are more rows than fit in a page.`,
		`The table is read-only and short. Use Table.`
	]
], C = [
	[`Tab`, `Moves to the scroll region, only while the table overflows, and then on to the next control.`],
	[`Arrow keys on the region`, `Scroll the focused region in small steps.`],
	[`Arrow keys in a DataTable`, `Move between cells. This works only in grid mode; a plain table has no cell focus.`],
	[`Home, End, Ctrl+Home`, `In a DataTable: the start or end of a row, and the first cell of the grid.`],
	[`Enter on a sortable header`, `Sorts the column; pressing it again reverses the order.`],
	[`Shift+click on a header`, `Adds the column to a multi sort.`],
	[`Columns button and checkboxes`, `Plain Tab and Space; the button reports whether its list is open.`]
];
function w() {
	return m.jsxs(r, { children: [
		m.jsx(s, {
			eyebrow: `Patterns`,
			title: `Tables`,
			lead: `A table stays a table at every width. Choose one of three phone layouts per table, keep the first column that names the row in view, and use DataTable only when the data or the actions need a grid.`
		}),
		m.jsxs(u, {
			id: `which`,
			title: `Which phone layout`,
			children: [m.jsx(p, { children: m.jsx(`p`, { children: `Simplify first: fewer columns, or two tables, beat any layout. When the data cannot shrink, pick the layout by how the table is read.` }) }), m.jsxs(f, {
				label: `Phone layouts compared`,
				children: [
					m.jsx(`caption`, {
						className: `sr-only`,
						children: `Each layout, what it does, when to use it and when not to`
					}),
					m.jsx(`thead`, { children: m.jsxs(`tr`, { children: [
						m.jsx(`th`, {
							scope: `col`,
							children: `Layout`
						}),
						m.jsx(`th`, {
							scope: `col`,
							children: `What it does`
						}),
						m.jsx(`th`, {
							scope: `col`,
							children: `Use it when`
						}),
						m.jsx(`th`, {
							scope: `col`,
							children: `Do not use it when`
						})
					] }) }),
					m.jsx(`tbody`, { children: S.map(([e, n, t, a]) => m.jsxs(`tr`, { children: [
						m.jsx(`th`, {
							scope: `row`,
							children: e
						}),
						m.jsx(`td`, { children: n }),
						m.jsx(`td`, { children: t }),
						m.jsx(`td`, { children: a })
					] }, e)) })
				]
			})]
		}),
		m.jsx(u, {
			id: `do-dont`,
			title: `Do and do not`,
			children: m.jsxs(`div`, {
				className: `flex flex-col gap-6`,
				children: [
					m.jsx(o, {
						good: m.jsx(d, { code: `<th scope="row">Ada Lovelace</th>` }),
						bad: m.jsx(d, { code: `<td>Ada Lovelace</td>` }),
						goodText: `Make the first column that names the row a row header. It stays in view when the table scrolls and is read with every cell.`,
						badText: `A plain cell gives screen reader users no name for the row, and it scrolls away.`
					}),
					m.jsx(o, {
						good: m.jsx(d, { code: `<th data-sk-priority="low">Region</th>` }),
						bad: m.jsx(d, { code: `<th data-sk-priority="low">Name</th>` }),
						goodText: `Hide only detail that a row can do without.`,
						badText: `Never hide the only column that makes a row meaningful.`
					}),
					m.jsx(o, {
						good: m.jsx(d, { code: `<table role="table">
  <tr role="row">` }),
						bad: m.jsx(d, { code: `table, tr, td { display: block }` }),
						goodText: `If display changes on a table, restore every role: table, rowgroup, row, columnheader, rowheader, cell.`,
						badText: `Changing display alone makes some browsers drop the table semantics.`
					}),
					m.jsx(o, {
						good: m.jsx(d, { code: `<span>Overdue</span> <svg aria-hidden="true">…</svg>` }),
						bad: m.jsx(d, { code: `<td class="text-danger">3</td>` }),
						goodText: `Say it in words, with an icon or text beside the colour.`,
						badText: `Never use colour alone for a state, a sort direction or a selected row.`
					})
				]
			})
		}),
		m.jsxs(u, {
			id: `demos`,
			title: `The layouts live`,
			children: [m.jsx(p, { children: m.jsx(`p`, { children: `Narrow the window to a phone width to see the layouts change.` }) }), m.jsxs(`div`, {
				className: `flex flex-col gap-6`,
				children: [
					m.jsx(i, {
						label: `Scroll in a box`,
						code: `<Table caption="Members" columns={columns} rows={members} rowKey={(m) => m.id} scrollHint="Swipe to see more" />`,
						children: m.jsx(v, {})
					}),
					m.jsx(i, {
						label: `Cards`,
						code: `<Table caption="Members" layout="cards" columns={columns} rows={members} rowKey={(m) => m.id} />`,
						children: m.jsx(y, {})
					}),
					m.jsx(i, {
						label: `Column priority`,
						code: `const columns = [
  { id: 'name', header: 'Name', isRowHeader: true, cell: (m) => m.name },
  { id: 'email', header: 'E-mail', priority: 'low', truncate: (m) => m.email, cell: (m) => m.email }
]

<Table
  caption="Members"
  layout="priority"
  phoneLabels={{ columns: 'Columns', count: (shown, total) => shown + ' of ' + total }}
  columns={columns}
  rows={members}
  rowKey={(m) => m.id}
/>`,
						children: m.jsx(b, {})
					}),
					m.jsx(i, {
						label: `Sticky header, zebra and compact rows`,
						code: `<Table caption="Members" stickyHeader maxHeight="9rem" zebra density="compact" columns={columns} rows={members} rowKey={(m) => m.id} />`,
						children: m.jsx(x, {})
					})
				]
			})]
		}),
		m.jsx(u, {
			id: `anatomy`,
			title: `Anatomy`,
			children: m.jsx(p, { children: m.jsxs(`ul`, { children: [
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Caption.` }), ` Names the table and names the scroll region while it overflows.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Header.` }), ` Column headers; a sortable one holds a button and carries aria-sort.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Row header.` }), ` The first cell of a row, a th, that names the row.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Sticky column.` }), ` The row header stays at the start edge, with a hairline when content scrolls under it.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Edge shades.` }), ` A soft shade on the side that has more content.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Hint.` }), ` A short line above the table until the first scroll.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Scrollbar.` }), ` The native one, themed with scrollbar-color; it is never replaced.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `Columns control.` }), ` The button and checkbox list of column priority, with a count.`] }),
				m.jsxs(`li`, { children: [m.jsx(`strong`, { children: `States.` }), ` Loading with a skeleton, empty with a next step, and an error with a retry.`] })
			] }) })
		}),
		m.jsx(u, {
			id: `keyboard`,
			title: `Keyboard`,
			children: m.jsxs(f, {
				label: `Keyboard map for tables`,
				children: [
					m.jsx(`caption`, {
						className: `sr-only`,
						children: `Each key and what it does`
					}),
					m.jsx(`thead`, { children: m.jsxs(`tr`, { children: [m.jsx(`th`, {
						scope: `col`,
						children: `Key`
					}), m.jsx(`th`, {
						scope: `col`,
						children: `What it does`
					})] }) }),
					m.jsx(`tbody`, { children: C.map(([e, n]) => m.jsxs(`tr`, { children: [m.jsx(`th`, {
						scope: `row`,
						children: e
					}), m.jsx(`td`, { children: n })] }, e)) })
				]
			})
		}),
		m.jsx(u, {
			id: `accessibility`,
			title: `Accessibility notes`,
			children: m.jsxs(p, { children: [m.jsx(`p`, { children: `Built to WCAG 2.2 AA as a target.` }), m.jsxs(`ul`, { children: [
				m.jsx(`li`, { children: `The scroll box is a region with a name only while it overflows, so there is no dead tab stop. The caption names it.` }),
				m.jsx(`li`, { children: `Sortable headers carry aria-sort and a button; the state is shown by an icon and not by colour.` }),
				m.jsx(`li`, { children: `Cards restore the table roles, so a screen reader still hears a table with rows, row headers and cells.` }),
				m.jsx(`li`, { children: `Targets are at least 44 px for the main actions, such as the Columns button and the sort buttons.` }),
				m.jsx(`li`, { children: `Forced colours replace the shades and the hairline with system colours and borders. Reduced motion stops the shade fades.` }),
				m.jsx(`li`, { children: `Print drops the scroll box, the shades and the controls, and shows every column.` }),
				m.jsx(`li`, { children: `Sticky columns, shades and the hairline use logical properties, so the layout mirrors in right-to-left text.` }),
				m.jsx(`li`, { children: `Truncation is visual only. The full text is in the title, but never put essential information in a truncated cell.` }),
				m.jsx(`li`, { children: `A virtualised DataTable reports aria-rowcount and aria-colcount, so assistive technology hears the full size of the data and not the rendered rows.` })
			] })] })
		}),
		m.jsx(u, {
			id: `performance`,
			title: `Performance`,
			children: m.jsx(p, { children: m.jsxs(`ul`, { children: [
				m.jsx(`li`, { children: `Virtualise only past a measured need. A few hundred rows render fine without it.` }),
				m.jsxs(`li`, { children: [
					`With `,
					m.jsx(`code`, { children: `virtualized` }),
					`, a DataTable of 2 000 rows scrolls smoothly: only the visible rows exist.`
				] }),
				m.jsx(`li`, { children: `Rows have a fixed height, so scrolling causes no layout shift and the scroll range is exact.` }),
				m.jsx(`li`, { children: `The edge shades run on the scroll timeline, off the main thread where the browser supports it, and fall back to a small script where it does not.` })
			] }) })
		}),
		m.jsxs(u, {
			id: `plain-css`,
			title: `Plain CSS and the site kit`,
			children: [m.jsx(p, { children: m.jsxs(`p`, { children: [
				`The site-kit script picks up every table of a page: it builds the box, the shades and the hint, and applies the layout named in `,
				m.jsx(`code`, { children: `data-sk-table` }),
				`. Add `,
				m.jsx(`code`, { children: `data-sk-table="off"` }),
				` to leave a table alone.`
			] }) }), m.jsxs(`div`, {
				className: `flex flex-col gap-6`,
				children: [
					m.jsx(d, {
						language: `html`,
						title: `Column priority`,
						code: `<table data-sk-table="priority">
  <caption>Members</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
      <th scope="col" data-sk-priority="low">E-mail</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Ada Lovelace</th>
      <td>Owner</td>
      <td>ada.lovelace@analytical.example</td>
    </tr>
  </tbody>
</table>`
					}),
					m.jsx(d, {
						language: `html`,
						title: `Cards, as the script writes them`,
						code: `<table data-sk-table="cards" role="table">
  <tbody role="rowgroup">
    <tr role="row">
      <th scope="row" role="rowheader" data-label="Name">Ada Lovelace</th>
      <td role="cell" data-label="Role">Owner</td>
    </tr>
  </tbody>
</table>`
					}),
					m.jsx(d, {
						language: `html`,
						title: `Opt-in attributes`,
						code: `<table
  data-sk-zebra
  data-sk-density="compact"
  data-sk-table-sticky-head
  style="--sk-table-height: 12rem"
>
  <th data-numeric>Seats</th>
  <td><span class="sk-table__truncate">A long value</span></td>
</table>`
					})
				]
			})]
		}),
		m.jsx(u, {
			id: `sources`,
			title: `Sources`,
			children: m.jsx(p, { children: m.jsxs(`ul`, { children: [
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html`,
					children: `Roselli, Under-Engineered Responsive Tables`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://inclusive-components.design/data-tables/`,
					children: `Pickering, Inclusive Components: Data Tables`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://www.w3.org/WAI/ARIA/apg/patterns/table/`,
					children: `W3C WAI-ARIA APG: Table pattern`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://www.w3.org/WAI/ARIA/apg/patterns/grid/`,
					children: `W3C WAI-ARIA APG: Grid pattern`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://www.w3.org/WAI/tutorials/tables/`,
					children: `W3C WAI: Tables tutorial`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://www.w3.org/WAI/WCAG22/Understanding/reflow.html`,
					children: `WCAG 2.2: Understanding Reflow`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://design-system.service.gov.uk/components/table/`,
					children: `GOV.UK Design System: Table`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://react-aria.adobe.com/Table`,
					children: `React Aria: Table`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://react-aria.adobe.com/Virtualizer`,
					children: `React Aria: Virtualizer`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll`,
					children: `MDN: scroll()`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors`,
					children: `MDN: forced-colors`
				}) }),
				m.jsx(`li`, { children: m.jsx(`a`, {
					href: `https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values`,
					children: `MDN: logical properties`
				}) })
			] }) })
		})
	] });
}
export { y as TablesCardsDemo, w as TablesPattern, b as TablesPriorityDemo, v as TablesScrollDemo, x as TablesStickyDemo, C as keys, S as layouts };
