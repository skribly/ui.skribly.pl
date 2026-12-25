import { t } from "./LetterMark.D00ir-ex.js";
import { g as e } from "./useOverflow.B66oVrUV.js";
var n = e(), r = {
	github: {
		letters: `GH`,
		color: `var(--sk-fg)`
	},
	gitlab: {
		letters: `GL`,
		color: `var(--sk-tool-agent)`
	},
	bitbucket: {
		letters: `BB`,
		color: `var(--sk-tool-tracker)`
	},
	gitea: {
		letters: `Gt`,
		color: `var(--sk-muted)`
	},
	azure: {
		letters: `Az`,
		color: `var(--sk-info)`
	}
};
function i({ kind: e, label: i, src: a, color: o, size: s = 28, className: c }) {
	let l = r[e];
	return n.jsx(t, {
		letters: l.letters,
		label: i,
		color: o ?? l.color,
		src: a,
		size: s,
		shape: a ? `circle` : `tile`,
		className: c
	});
}
export { r as n, i as t };
