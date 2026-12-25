import { t as e } from "./actions.gallery.zlYK7dZh.js";
import { t } from "./agents.gallery.Dj1OWmef.js";
import { t as p } from "./assistant.gallery.BAyO0pqV.js";
import { t as r } from "./brand.gallery.ChgKSt6A.js";
import { t as i } from "./charts.gallery.Cr_ChUI4.js";
import { t as a } from "./code.gallery.25MfKC5m.js";
import { t as o } from "./content.gallery.CXUVXhZg.js";
import { t as s } from "./conversation.gallery.CFBTfYjL.js";
import { t as c } from "./data.gallery.i1g7vigR.js";
import { t as l } from "./feedback.gallery.Cd-QGXwN.js";
import { t as u } from "./forms.gallery.AiWPYFjN.js";
import { t as d } from "./icons.gallery.BHxuyoVs.js";
import { t as f } from "./inbox.gallery.DUX3kVuR.js";
import { n } from "./lightbox.gallery.BiZ9_T9l.js";
import { t as m } from "./media.gallery.D59cMZdl.js";
import { t as h } from "./navigation.gallery.C0ZHo4mT.js";
import { t as g } from "./onboarding.gallery.CRTkCqfC.js";
import { t as _ } from "./ops.gallery.DJGFtJn2.js";
import { t as v } from "./overlays.gallery.D7TzBErs.js";
import { t as y } from "./pages.gallery.BDn6fk8-.js";
import { t as b } from "./richtext.gallery.C2tjhcxF.js";
import { t as x } from "./search.gallery.DttLh0a7.js";
import { t as S } from "./shell.gallery.BAEvf5b_.js";
import { t as C } from "./surfaces.gallery.CwXzGuUt.js";
import { t as w } from "./theme.gallery.idrMFRYe.js";
import { t as T } from "./tracker.gallery.CpaP2cfn.js";
import { n as E } from "./route.BGZRBc4z.js";
import { t as D } from "./slugs.BtHLnVjm.js";
var O = Object.entries(Object.assign({
	"../src/actions/actions.gallery.tsx": e,
	"../src/agents/agents.gallery.tsx": t,
	"../src/assistant/assistant.gallery.tsx": p,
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
	"../src/lightbox/lightbox.gallery.tsx": n,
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
	let p = {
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
		p.demos.push({
			slug: t,
			demo: a,
			group: p,
			href: E(`components`, e, t)
		});
	}
	return p;
}), A = k.flatMap((e) => e.demos), j = [...new Set(A.flatMap((e) => e.demo.components))].toSorted((e, t) => e.localeCompare(t)), M = {
	groups: k.length,
	components: j.length,
	demos: A.length
};
k.filter((e) => function(e) {
	let t = [];
	e.pl?.title || t.push(`${e.slug}: title`), e.description && !e.pl?.description && t.push(`${e.slug}: description`);
	for (let p of e.demos) p.demo.description && !p.demo.pl?.description && t.push(`${e.slug}/${p.slug}: description`), p.demo.related && !p.demo.pl?.related && t.push(`${e.slug}/${p.slug}: related`), p.demo.accessibility && !p.demo.pl?.accessibility && t.push(`${e.slug}/${p.slug}: accessibility`);
	return t;
}(e).length === 0);
export { M as t };
