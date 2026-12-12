import { t as e } from "./actions.gallery.CPn8Zcxk.js";
import { t } from "./agents.gallery.CxHQ199E.js";
import { t as n } from "./assistant.gallery.BIeC6h7-.js";
import { t as r } from "./brand.gallery.B-VTjlO-.js";
import { t as i } from "./charts.gallery.48c7T0kn.js";
import { t as a } from "./code.gallery.DYtNDx4b.js";
import { t as o } from "./content.gallery.CmX1-uUF.js";
import { t as s } from "./conversation.gallery.Cv5359uq.js";
import { t as c } from "./data.gallery.Czhcxo0G.js";
import { t as l } from "./feedback.gallery.Ce5WD3mm.js";
import { t as u } from "./forms.gallery.CfHGGJoO.js";
import { t as d } from "./icons.gallery.0cKUgNuc.js";
import { t as f } from "./inbox.gallery.D4uGBNyF.js";
import { n as p } from "./lightbox.gallery.1HLbtWAn.js";
import { t as m } from "./media.gallery.Cb32hITg.js";
import { t as h } from "./navigation.gallery.Dvyy1pzF.js";
import { t as g } from "./onboarding.gallery.BkzHlJV6.js";
import { t as _ } from "./ops.gallery.Du_o7jyg.js";
import { t as v } from "./overlays.gallery.DxvsK0zz.js";
import { t as y } from "./pages.gallery.CI_JMsrx.js";
import { t as b } from "./richtext.gallery.Di2Nby69.js";
import { t as x } from "./search.gallery.DkWM5xAL.js";
import { t as S } from "./shell.gallery.D4xayjfk.js";
import { t as C } from "./surfaces.gallery.CmcNwYIr.js";
import { t as w } from "./theme.gallery.CtRR9IR6.js";
import { t as T } from "./tracker.gallery.B4ppdRvA.js";
import { n as E } from "./route.4Lz1KXm3.js";
import { t as D } from "./slugs.BtHLnVjm.js";
var O = Object.entries(Object.assign({
	"../src/actions/actions.gallery.tsx": e,
	"../src/agents/agents.gallery.tsx": t,
	"../src/assistant/assistant.gallery.tsx": n,
	"../src/brand/brand.gallery.tsx": r,
	"../src/charts/charts.gallery.tsx": i,
	"../src/code/code.gallery.tsx": a,
	"../src/content/content.gallery.tsx": o,
	"../src/conversation/conversation.gallery.tsx": s,
	"../src/data/data.gallery.tsx": c,
	"../src/feedback/feedback.gallery.tsx": l,
	"../src/forms/forms.gallery.tsx": u,
	"../src/icons/icons.gallery.tsx": d,
	"../src/inbox/inbox.gallery.tsx": f,
	"../src/lightbox/lightbox.gallery.tsx": p,
	"../src/media/media.gallery.tsx": m,
	"../src/navigation/navigation.gallery.tsx": h,
	"../src/onboarding/onboarding.gallery.tsx": g,
	"../src/ops/ops.gallery.tsx": _,
	"../src/overlays/overlays.gallery.tsx": v,
	"../src/pages/pages.gallery.tsx": y,
	"../src/richtext/richtext.gallery.tsx": b,
	"../src/search/search.gallery.tsx": x,
	"../src/shell/shell.gallery.tsx": S,
	"../src/surfaces/surfaces.gallery.tsx": C,
	"../src/theme/theme.gallery.tsx": w,
	"../src/tracker/tracker.gallery.tsx": T
})).map(([e, t]) => ({
	folder: e.split(`/`)[2] ?? ``,
	group: t.default
})).toSorted((e, t) => e.group.title.localeCompare(t.group.title));
O.map((e) => e.group);
var k = O.map(({ folder: e, group: t }) => {
	let n = {
		slug: e,
		title: t.title,
		description: t.description,
		pl: t.pl,
		folder: e,
		href: E(`components`, e),
		demos: []
	}, r = D(t);
	for (let [i, a] of t.demos.entries()) {
		let t = r[i] ?? `demo-${i + 1}`;
		n.demos.push({
			slug: t,
			demo: a,
			group: n,
			href: E(`components`, e, t)
		});
	}
	return n;
}), A = k.flatMap((e) => e.demos), j = [...new Set(A.flatMap((e) => e.demo.components))].toSorted((e, t) => e.localeCompare(t)), M = {
	groups: k.length,
	components: j.length,
	demos: A.length
};
function N(e) {
	let t = [];
	e.pl?.title || t.push(`${e.slug}: title`), e.description && !e.pl?.description && t.push(`${e.slug}: description`);
	for (let n of e.demos) n.demo.description && !n.demo.pl?.description && t.push(`${e.slug}/${n.slug}: description`), n.demo.related && !n.demo.pl?.related && t.push(`${e.slug}/${n.slug}: related`), n.demo.accessibility && !n.demo.pl?.accessibility && t.push(`${e.slug}/${n.slug}: accessibility`);
	return t;
}
k.filter((e) => N(e).length === 0);
export { M as t };
