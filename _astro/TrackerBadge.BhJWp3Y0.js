import { t } from "./LetterMark.D00ir-ex.js";
import { g as e } from "./useOverflow.B66oVrUV.js";
var n = e(), r = {
	skribly: {
		letters: `ST`,
		color: `var(--sk-tool-tracker)`
	},
	jira: {
		letters: `J`,
		color: `var(--sk-info)`
	},
	redmine: {
		letters: `R`,
		color: `var(--sk-muted)`
	},
	github: {
		letters: `GH`,
		color: `var(--sk-fg)`
	},
	gitlab: {
		letters: `GL`,
		color: `var(--sk-tool-agent)`
	},
	linear: {
		letters: `L`,
		color: `var(--sk-tool-skills)`
	}
};
function i({ kind: e, label: i, color: a, size: o = 30, className: s }) {
	let c = r[e];
	return n.jsx(t, {
		letters: c.letters,
		label: i,
		color: a ?? c.color,
		size: o,
		shape: `tile`,
		className: s
	});
}
export { r as n, i as t };
