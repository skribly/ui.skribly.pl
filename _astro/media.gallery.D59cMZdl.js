import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { M as a, _ as o, d as i, f as n, g as r, i as s } from "./useOverflow.B66oVrUV.js";
import { n as c } from "./react-dom.D67QX-DD.js";
import { t as l } from "./Button.BowyvRdH.js";
import { t as u } from "./CopyButton.BHyEzcnW.js";
import { t as d } from "./IconButton.BjJkKtVw.js";
import { t as f } from "./BulkActionBar.DTq_4VtI.js";
import { t as p } from "./EmptyState.HVdyF-0a.js";
import { t as m } from "./Segmented.iRyBeQZG.js";
import { t as h } from "./Spinner.Cij0fbA4.js";
import { t as g } from "./Range.CKNayju2.js";
import { t as _ } from "./Select.BockZKcE.js";
import { n as v } from "./useFormReset.6gptUsZy.js";
import { t as y } from "./Group.Bu8pTxgc.js";
import { r as b } from "./useTextField.Cx9944x6.js";
import { t as k } from "./NumberField.BeRlPz0b.js";
import { t as S } from "./Text.h36NFjvb.js";
import { n as C, r as w } from "./GridList.WnqZ7Zdt.js";
import { t as T } from "./useDragAndDrop.CZDSDwnC.js";
import { c as E } from "./ListBox.DpyfXM7Z.js";
import { t as D } from "./DragHandle.B5b36Ot-.js";
import { t as O } from "./Checkbox.Dzyh568_.js";
import { x } from "./useDrop.rI9qI3Ty.js";
import { t as A } from "./FileTrigger.Cpq3KqZx.js";
import { t as j } from "./ProgressBar.VQHpxQCE.js";
import { t as M } from "./SearchField.CmMFZEGn.js";
import { t as ee } from "./FilterChips.DtaKSNFb.js";
import { t as N } from "./Modal.VcFarLu-.js";
import { t as P } from "./Checkbox._k2HYcSJ.js";
import { t as te } from "./TextField.DSMwerz7.js";
import { t as ne } from "./DropZone.qgzuH79h.js";
var F = t(c(), 1);
function I(e, t, n) {
	return Math.min(Math.max(e, t), Math.max(t, n));
}
function L(e, t, n) {
	let r = t * .8, i = n * .8;
	return e && (r / i > e ? r = i * e : i = r / e), R({
		x: (t - r) / 2,
		y: (n - i) / 2,
		width: r,
		height: i
	});
}
function R(e) {
	return {
		x: Math.round(e.x),
		y: Math.round(e.y),
		width: Math.round(e.width),
		height: Math.round(e.height)
	};
}
function z(e, t, n, r, i, a, o) {
	if (t === `move`) return R({
		...e,
		x: I(e.x + n, 0, a - e.width),
		y: I(e.y + r, 0, o - e.height)
	});
	let s = t.includes(`w`), c = t.includes(`n`), l = s ? e.x + e.width : e.x, u = c ? e.y + e.height : e.y, d = s ? l : a - l, f = c ? u : o - u, p = I(s ? e.width - n : e.width + n, 16, d), m = I(c ? e.height - r : e.height + r, 16, f);
	return i && (m = p / i) > f && (m = f, p = m * i), R({
		x: s ? l - p : l,
		y: c ? u - m : u,
		width: p,
		height: m
	});
}
function B(e, t, n) {
	let [r, i] = F.useState(t);
	return [e === void 0 ? r : e, F.useCallback((t) => {
		e === void 0 && i(t), n?.(t);
	}, [e, n])];
}
var re = `outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid`, V = `outline-none focus-visible:outline-(length:--sk-focus-width) focus-visible:outline-offset-(--sk-focus-offset) focus-visible:outline-focus focus-visible:outline-solid`, H = `bg-sunken bg-[repeating-conic-gradient(var(--sk-hover)_0%_25%,transparent_0%_50%)] bg-size-[16px_16px] bg-center`, U = {
	square: `aspect-square`,
	video: `aspect-video`,
	wide: `aspect-[12/5]`,
	portrait: `aspect-[3/4]`,
	auto: ``
}, W = `flex h-control-md w-full min-w-0 items-center rounded-md border border-border-strong bg-input text-fg transition-colors hover:border-muted has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-offset-(--sk-focus-offset) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted`, G = `h-full min-w-0 flex-1 bg-transparent px-2.5 text-base text-fg tabular-nums outline-none placeholder:text-muted sm:text-body disabled:cursor-not-allowed`, K = r(), q = {
	ok: n(`status.ok`),
	info: n(`status.info`),
	warn: n(`status.warning`),
	danger: n(`status.danger`)
}, ie = {
	ok: `text-ok`,
	info: `text-info`,
	warn: `text-warn`,
	danger: `text-danger`
};
function ae({ notice: e, className: t }) {
	let n = q[e.tone];
	return K.jsxs(`span`, {
		"data-tone": e.tone,
		className: o(`flex min-w-0 items-start gap-1 font-medium`, ie[e.tone], t),
		children: [K.jsx(n, {
			"aria-hidden": !0,
			focusable: `false`,
			className: `mt-px size-3.5 shrink-0`
		}), K.jsx(`span`, {
			className: `min-w-0 wrap-break-word`,
			children: e.label
		})]
	});
}
function oe({ id: e, children: t, className: n }) {
	return K.jsxs(`p`, {
		id: e,
		className: o(`flex items-start gap-1.5 text-caption font-medium wrap-break-word text-danger`, n),
		children: [K.jsx(i, {
			name: `status.error`,
			"aria-hidden": !0,
			focusable: `false`,
			className: `mt-px size-3.5 shrink-0`
		}), K.jsx(`span`, {
			className: `min-w-0`,
			children: t
		})]
	});
}
function J({ label: e, description: t, errorMessage: n, suffix: r, optionalLabel: s, className: c, ...l }) {
	let u = n != null && n !== !1 && n !== ``;
	return K.jsxs(k, {
		...l,
		...u ? { isInvalid: !0 } : {},
		className: o(`group/number flex min-w-0 flex-col gap-1.5`, c),
		children: [
			K.jsxs(a, {
				className: `w-fit text-caption font-medium text-fg`,
				children: [
					K.jsx(`span`, { children: e }),
					s && !l.isRequired ? K.jsxs(K.Fragment, { children: [` `, K.jsx(`span`, {
						className: `font-normal text-muted`,
						children: s
					})] }) : null,
					l.isRequired ? K.jsx(`span`, {
						"aria-hidden": `true`,
						className: `ml-0.5 text-danger`,
						children: `*`
					}) : null
				]
			}),
			K.jsxs(y, {
				className: W,
				children: [K.jsx(b, { className: G }), r ? K.jsx(`span`, {
					"aria-hidden": `true`,
					className: `shrink-0 pe-2.5 text-caption text-muted`,
					children: r
				}) : null]
			}),
			t ? K.jsx(S, {
				slot: `description`,
				className: `text-caption wrap-break-word text-muted`,
				children: t
			}) : null,
			K.jsx(v, {
				className: `flex items-start gap-1.5 text-caption font-medium wrap-break-word text-danger`,
				children: (e) => K.jsxs(K.Fragment, { children: [K.jsx(i, {
					name: `status.error`,
					"aria-hidden": !0,
					focusable: `false`,
					className: `mt-px size-3.5 shrink-0`
				}), K.jsx(`span`, {
					className: `min-w-0`,
					children: u ? n : e.validationErrors.join(` `)
				})] })
			})
		]
	});
}
var se = {
	x: .5,
	y: .5
};
function ce({ src: e, imageWidth: t, imageHeight: n, labels: r, ratios: a, mode: c, defaultMode: u = `crop`, onModeChange: d, ratio: f, defaultRatio: p, onRatioChange: v, crop: y, defaultCrop: b, onCropChange: k, focal: S, defaultFocal: C = se, onFocalChange: w, onApplyCrop: T, onSaveFocal: E, onRotate: D, onFlip: O, previews: x, status: A, isBusy: j = !1, busyLabel: M, container: ee, className: N }) {
	let P = F.useId(), te = F.useId(), ne = F.useRef(null), [z, re] = F.useState({
		width: 0,
		height: 0
	}), V = t ?? z.width, U = n ?? z.height, W = V > 0 && U > 0, [G, q] = B(c, u, d), [ie, ae] = B(f, p ?? a[0]?.id ?? ``, v), oe = a.find((e) => e.id === ie)?.ratio ?? null, [ce, ue] = B(y, b, void 0), [de, Y] = F.useState(`${e} ${V}x${U}`);
	de !== `${e} ${V}x${U}` && (Y(`${e} ${V}x${U}`), y === void 0 && ce !== b && ue(void 0));
	let X = F.useMemo(() => ce ?? (W ? L(oe, V, U) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}), [
		ce,
		W,
		oe,
		V,
		U
	]), rt = F.useCallback((e) => {
		ue(e), k?.(e);
	}, [ue, k]), [Z, it] = B(S, C, w), at = F.useCallback((e) => {
		let t = e.currentTarget;
		re({
			width: t.naturalWidth,
			height: t.naturalHeight
		});
	}, []), ot = F.useCallback((e) => {
		if (e === null) return;
		let t = String(e);
		ae(t);
		let n = a.find((e) => e.id === t)?.ratio ?? null;
		W && rt(L(n, V, U));
	}, [
		ae,
		a,
		W,
		rt,
		V,
		U
	]), Q = F.useCallback((e) => (t) => {
		Number.isNaN(t) || rt(function(e, t, n, r) {
			let i = I(e.width, 16, n), a = I(e.height, 16, r);
			return t && (a = i / t) > r && (a = r, i = a * t), R({
				x: I(e.x, 0, n - i),
				y: I(e.y, 0, r - a),
				width: i,
				height: a
			});
		}({
			...X,
			[e]: t
		}, oe, V, U));
	}, [
		X,
		oe,
		V,
		U,
		rt
	]), $ = F.useMemo(() => Q(`x`), [Q]), st = F.useMemo(() => Q(`y`), [Q]), ct = F.useMemo(() => Q(`width`), [Q]), lt = F.useMemo(() => Q(`height`), [Q]), ut = F.useCallback(() => rt(L(oe, V, U)), [
		rt,
		oe,
		V,
		U
	]), dt = F.useCallback(() => T?.(X), [T, X]), en = F.useCallback(() => E?.(Z), [E, Z]), tn = F.useCallback((e) => it({
		...Z,
		x: e
	}), [it, Z]), nn = F.useCallback((e) => it({
		...Z,
		y: e
	}), [it, Z]), rn = F.useCallback(() => D?.(-90), [D]), an = F.useCallback(() => D?.(90), [D]), on = F.useCallback(() => O?.(`horizontal`), [O]), sn = F.useCallback(() => O?.(`vertical`), [O]), cn = F.useMemo(() => [{
		value: `crop`,
		label: r.crop
	}, {
		value: `focal`,
		label: r.focal
	}], [r.crop, r.focal]), ln = F.useMemo(() => a.map((e) => ({
		id: e.id,
		label: e.label
	})), [a]), un = F.useMemo(() => ({
		style: `percent`,
		maximumFractionDigits: 0
	}), []), dn = M ? { pendingLabel: M } : {}, er = [
		D && r.rotateLeft ? {
			key: `left`,
			label: r.rotateLeft,
			icon: K.jsx(i, {
				name: `action.reset`,
				"aria-hidden": `true`
			}),
			press: rn
		} : null,
		D && r.rotateRight ? {
			key: `right`,
			label: r.rotateRight,
			icon: K.jsx(i, {
				name: `action.retry`,
				"aria-hidden": `true`
			}),
			press: an
		} : null,
		O && r.flipHorizontal ? {
			key: `h`,
			label: r.flipHorizontal,
			icon: K.jsx(i, {
				name: `media.flip-horizontal`,
				"aria-hidden": `true`
			}),
			press: on
		} : null,
		O && r.flipVertical ? {
			key: `v`,
			label: r.flipVertical,
			icon: K.jsx(i, {
				name: `media.flip-vertical`,
				"aria-hidden": `true`
			}),
			press: sn
		} : null
	].filter((e) => e !== null), tr = A?.tone === `danger`, nr = A ? K.jsx(s, {
		tone: A.tone,
		toneLabel: A.toneLabel,
		title: A.message
	}) : null;
	return K.jsx(`div`, {
		className: o(`@container min-w-0`, N),
		children: K.jsxs(`div`, {
			className: `grid min-w-0 overflow-hidden rounded-lg border border-border bg-surface @3xl:grid-cols-[minmax(0,1fr)_20rem]`,
			children: [K.jsx(`section`, {
				"aria-label": r.stage,
				className: `flex min-h-56 min-w-0 items-center justify-center bg-sunken p-3 @md:p-4`,
				children: K.jsxs(`div`, {
					ref: ne,
					className: `relative inline-block max-w-full touch-none select-none`,
					children: [
						K.jsx(`img`, {
							src: e,
							alt: ``,
							draggable: !1,
							onLoad: at,
							className: o(`block max-h-[min(60vh,32rem)] max-w-full`, H, G === `focal` && `cursor-crosshair`)
						}),
						G === `crop` && W ? K.jsx(et, {
							crop: X,
							width: V,
							height: U,
							ratio: oe,
							stage: ne,
							label: r.cropBox,
							...r.cropBoxRole ? { roleLabel: r.cropBoxRole } : {},
							valueText: r.cropValueText ? r.cropValueText(X) : `${X.x}, ${X.y}, ${X.width}×${X.height}`,
							hintId: P,
							onChange: rt
						}) : null,
						G === `focal` ? K.jsx(tt, {
							focal: Z,
							stage: ne,
							onChange: it
						}) : null
					]
				})
			}), K.jsxs(`div`, {
				className: `flex min-w-0 flex-col gap-4 border-t border-border p-4 @3xl:border-t-0 @3xl:border-l`,
				children: [
					K.jsx(`output`, {
						"aria-live": `polite`,
						className: `block empty:hidden`,
						children: A && !tr ? nr : null
					}),
					K.jsx(`div`, {
						role: `alert`,
						className: `empty:hidden`,
						children: tr ? nr : null
					}),
					er.length > 0 ? K.jsxs(`section`, {
						className: `flex flex-col gap-2`,
						children: [r.transform ? K.jsx(`h3`, {
							className: `text-caption font-semibold text-fg`,
							children: r.transform
						}) : null, K.jsx(`div`, {
							className: `grid grid-cols-1 gap-2 @xs:grid-cols-2`,
							children: er.map((e) => K.jsxs(l, {
								variant: `outline`,
								size: `sm`,
								onPress: e.press,
								isPending: j,
								...dn,
								className: `justify-start`,
								children: [e.icon, e.label]
							}, e.key))
						})]
					}) : null,
					K.jsx(m, {
						label: r.modes,
						options: cn,
						value: G,
						onChange: q,
						size: `sm`,
						className: `self-start`
					}),
					G === `crop` ? K.jsxs(`section`, {
						className: `flex flex-col gap-3`,
						children: [
							K.jsx(_, {
								label: r.ratio,
								items: ln,
								value: ie,
								onChange: ot,
								container: ee ?? null
							}),
							K.jsx(`p`, {
								id: P,
								className: `text-caption wrap-break-word text-muted`,
								children: r.cropHint
							}),
							K.jsxs(`div`, {
								className: `grid grid-cols-2 gap-3`,
								children: [
									K.jsx(J, {
										label: r.cropX,
										value: X.x,
										onChange: $,
										minValue: 0,
										maxValue: Math.max(0, V - X.width),
										isDisabled: !W,
										...le(r.pixelUnit)
									}),
									K.jsx(J, {
										label: r.cropY,
										value: X.y,
										onChange: st,
										minValue: 0,
										maxValue: Math.max(0, U - X.height),
										isDisabled: !W,
										...le(r.pixelUnit)
									}),
									K.jsx(J, {
										label: r.cropWidth,
										value: X.width,
										onChange: ct,
										minValue: 16,
										maxValue: V || 16,
										isDisabled: !W,
										...le(r.pixelUnit)
									}),
									K.jsx(J, {
										label: r.cropHeight,
										value: X.height,
										onChange: lt,
										minValue: 16,
										maxValue: U || 16,
										isDisabled: !W,
										...le(r.pixelUnit)
									})
								]
							}),
							K.jsxs(`div`, {
								className: `flex flex-wrap gap-2`,
								children: [T ? K.jsx(l, {
									size: `sm`,
									onPress: dt,
									isDisabled: !W,
									isPending: j,
									...dn,
									children: r.applyCrop
								}) : null, K.jsx(l, {
									size: `sm`,
									variant: `outline`,
									onPress: ut,
									isDisabled: !W || j,
									children: r.resetCrop
								})]
							})
						]
					}) : K.jsxs(`section`, {
						className: `flex flex-col gap-3`,
						children: [
							K.jsx(`p`, {
								id: te,
								className: `text-caption wrap-break-word text-muted`,
								children: r.focalHint
							}),
							K.jsx(g, {
								label: r.focalX,
								value: Z.x,
								onChange: tn,
								minValue: 0,
								maxValue: 1,
								step: .01,
								formatOptions: un
							}),
							K.jsx(g, {
								label: r.focalY,
								value: Z.y,
								onChange: nn,
								minValue: 0,
								maxValue: 1,
								step: .01,
								formatOptions: un
							}),
							x && x.length > 0 ? K.jsxs(`figure`, {
								className: `m-0 flex flex-col gap-2`,
								children: [r.previews ? K.jsx(`figcaption`, {
									className: `text-caption font-semibold text-fg`,
									children: r.previews
								}) : null, K.jsx(`div`, {
									className: `flex flex-wrap items-end gap-3`,
									children: x.map((t) => K.jsx(nt, {
										src: e,
										focal: Z,
										preview: t
									}, t.label))
								})]
							}) : null,
							E ? K.jsx(l, {
								size: `sm`,
								onPress: en,
								isPending: j,
								...dn,
								className: `self-start`,
								children: r.saveFocal
							}) : null
						]
					}),
					j && M ? K.jsx(h, {
						label: M,
						showLabel: !0,
						size: `sm`
					}) : null
				]
			})]
		})
	});
}
function le(e) {
	return e ? { suffix: e } : {};
}
var ue = [
	{
		handle: `nw`,
		place: `-start-3 -top-3 cursor-nwse-resize`
	},
	{
		handle: `ne`,
		place: `-end-3 -top-3 cursor-nesw-resize`
	},
	{
		handle: `sw`,
		place: `-start-3 -bottom-3 cursor-nesw-resize`
	},
	{
		handle: `se`,
		place: `-end-3 -bottom-3 cursor-nwse-resize`
	}
], de = [
	`top`,
	`bottom`,
	`left`,
	`right`
];
function Y(e, t) {
	return `${e / t * 100}%`;
}
function et({ crop: e, width: t, height: n, ratio: r, stage: i, label: a, roleLabel: s, valueText: c, hintId: l, onChange: u }) {
	let d = F.useRef(null), f = F.useCallback((r) => {
		let a = i.current?.getBoundingClientRect();
		a && a.width !== 0 && a.height !== 0 && (r.preventDefault(), r.stopPropagation(), r.currentTarget.setPointerCapture?.(r.pointerId), d.current = {
			handle: r.currentTarget.dataset.handle ?? `move`,
			x: r.clientX,
			y: r.clientY,
			crop: e,
			scaleX: t / a.width,
			scaleY: n / a.height
		});
	}, [
		i,
		e,
		t,
		n
	]), p = F.useCallback((e) => {
		let i = d.current;
		if (!i) return;
		let a = (e.clientX - i.x) * i.scaleX, o = (e.clientY - i.y) * i.scaleY;
		u(z(i.crop, i.handle, a, o, r, t, n));
	}, [
		u,
		r,
		t,
		n
	]), m = F.useCallback((e) => {
		d.current = null, e.currentTarget.releasePointerCapture?.(e.pointerId);
	}, []), h = Math.max(1, Math.round(Math.min(t, n) / 100)), g = F.useCallback((i) => u(z(e, `move`, Number(i.target.value) - e.x, 0, r, t, n)), [
		e,
		r,
		t,
		n,
		u
	]), _ = F.useCallback((i) => {
		let a = {
			ArrowLeft: [-h, 0],
			ArrowRight: [h, 0],
			ArrowUp: [0, -h],
			ArrowDown: [0, h]
		}[i.key];
		if (!a) return;
		i.preventDefault();
		let [o, s] = a;
		i.shiftKey ? u(z(e, `se`, r && o === 0 ? s * r : o, s, r, t, n)) : u(z(e, `move`, o, s, r, t, n));
	}, [
		e,
		r,
		t,
		n,
		h,
		u
	]), v = F.useMemo(() => ({
		left: Y(e.x, t),
		top: Y(e.y, n),
		width: Y(e.width, t),
		height: Y(e.height, n)
	}), [
		e,
		t,
		n
	]), y = F.useMemo(() => {
		let r = Y(e.y, n), i = Y(e.y + e.height, n);
		return [
			{
				left: 0,
				top: 0,
				right: 0,
				height: r
			},
			{
				left: 0,
				top: i,
				right: 0,
				bottom: 0
			},
			{
				left: 0,
				top: r,
				height: Y(e.height, n),
				width: Y(e.x, t)
			},
			{
				left: Y(e.x + e.width, t),
				top: r,
				right: 0,
				height: Y(e.height, n)
			}
		];
	}, [
		e,
		t,
		n
	]);
	return K.jsxs(K.Fragment, { children: [y.map((e, t) => K.jsx(`span`, {
		"aria-hidden": `true`,
		style: e,
		className: `pointer-events-none absolute bg-scrim forced-colors:hidden`
	}, de[t])), K.jsxs(`div`, {
		"data-handle": `move`,
		"data-crop": `${e.x},${e.y},${e.width},${e.height}`,
		style: v,
		onPointerDown: f,
		onPointerMove: p,
		onPointerUp: m,
		onPointerCancel: m,
		className: `absolute cursor-move border-2 border-bg shadow-[0_0_0_1px_var(--sk-fg)] has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid forced-colors:border-[Highlight]`,
		children: [
			K.jsx(`input`, {
				type: `range`,
				"aria-label": a,
				...s ? { "aria-roledescription": s } : {},
				"aria-describedby": l,
				"aria-valuetext": c,
				min: 0,
				max: Math.max(0, t - e.width),
				step: h,
				value: e.x,
				onChange: g,
				onKeyDown: _,
				className: `sr-only`
			}),
			ue.map((e) => K.jsx(`span`, {
				"aria-hidden": `true`,
				"data-handle": e.handle,
				onPointerDown: f,
				onPointerMove: p,
				onPointerUp: m,
				onPointerCancel: m,
				className: o(`absolute grid size-6 place-items-center`, e.place),
				children: K.jsx(`span`, { className: `size-3.5 rounded-sm border-2 border-bg bg-accent shadow-[0_0_0_1px_var(--sk-fg)] forced-colors:bg-[Highlight]` })
			}, e.handle)),
			K.jsx(`span`, {
				"aria-hidden": `true`,
				className: `pointer-events-none absolute start-1 bottom-1 rounded-sm bg-fg px-1.5 py-px text-label text-bg tabular-nums`,
				children: `${e.width}×${e.height}`
			})
		]
	})] });
}
function tt({ focal: e, stage: t, onChange: n }) {
	let r = F.useRef(!1), i = F.useCallback((e) => {
		let r = t.current?.getBoundingClientRect();
		r && r.width !== 0 && r.height !== 0 && n({
			x: Math.round(I((e.clientX - r.left) / r.width, 0, 1) * 100) / 100,
			y: Math.round(I((e.clientY - r.top) / r.height, 0, 1) * 100) / 100
		});
	}, [t, n]), a = F.useCallback((e) => {
		e.preventDefault(), r.current = !0, e.currentTarget.setPointerCapture?.(e.pointerId), i(e);
	}, [i]), o = F.useCallback((e) => {
		r.current && i(e);
	}, [i]), s = F.useCallback((e) => {
		r.current = !1, e.currentTarget.releasePointerCapture?.(e.pointerId);
	}, []), c = F.useMemo(() => ({
		left: `${e.x * 100}%`,
		top: `${e.y * 100}%`
	}), [e]);
	return K.jsx(`span`, {
		"aria-hidden": `true`,
		"data-focal": `${e.x},${e.y}`,
		onPointerDown: a,
		onPointerMove: o,
		onPointerUp: s,
		onPointerCancel: s,
		className: `absolute inset-0 cursor-crosshair`,
		children: K.jsx(`span`, {
			style: c,
			className: `pointer-events-none absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-bg bg-accent/50 shadow-[0_0_0_1px_var(--sk-fg)] forced-colors:border-[Highlight]`,
			children: K.jsx(`span`, { className: `size-1.5 rounded-full bg-bg` })
		})
	});
}
function nt({ src: e, focal: t, preview: n }) {
	let r = F.useMemo(() => ({ aspectRatio: String(n.ratio) }), [n.ratio]), i = F.useMemo(() => ({ objectPosition: `${t.x * 100}% ${t.y * 100}%` }), [t]);
	return K.jsxs(`div`, {
		className: `flex w-20 flex-col gap-1`,
		children: [K.jsx(`span`, {
			style: r,
			className: `block w-full overflow-hidden rounded-sm border border-border`,
			children: K.jsx(`img`, {
				src: e,
				alt: ``,
				style: i,
				className: `block size-full object-cover`
			})
		}), K.jsx(`span`, {
			className: `text-label wrap-break-word text-muted`,
			children: n.label
		})]
	});
}
var X = n(`media.image`), rt = n(`file.image`), Z = n(`file.video`), it = n(`file.audio`), at = n(`file.document`), ot = {
	image: X,
	svg: rt,
	video: Z,
	audio: it,
	pdf: at,
	document: at,
	archive: n(`file.archive`),
	other: n(`file.generic`)
}, Q = n(`media.image-missing`);
function $({ kind: e = `image`, label: t, description: n, state: r = `empty`, aspect: i = `video`, size: a = `md`, action: s, className: c, ...l }) {
	let u = F.useId(), d = r === `error` ? Q : ot[e], f = t !== void 0 && t !== ``, p = s ? { role: `group` } : f ? { role: `img` } : { "aria-hidden": !0 };
	return K.jsxs(`div`, {
		...l,
		...p,
		...f ? { "aria-label": t } : {},
		...f && n ? { "aria-describedby": u } : {},
		...r === `loading` ? { "aria-busy": !0 } : {},
		"data-state": r,
		className: o(`flex w-full min-w-0 flex-col items-center justify-center overflow-hidden rounded-md border text-center`, U[i], a === `md` ? `gap-2 p-3` : `gap-1 p-2`, r === `error` ? `border-danger bg-danger-soft text-danger` : `border-border bg-sunken text-muted`, r === `loading` && `animate-pulse motion-reduce:animate-none in-[.a11y-reduce-motion]:animate-none`, c),
		children: [
			K.jsx(d, {
				"aria-hidden": !0,
				focusable: `false`,
				className: o(`shrink-0`, a === `md` ? `size-8` : `size-5`),
				strokeWidth: 1.5
			}),
			f ? K.jsx(`span`, {
				"aria-hidden": !s || void 0,
				className: o(`max-w-full font-semibold wrap-break-word`, a === `md` ? `text-caption` : `text-label`),
				children: t
			}) : null,
			n ? K.jsx(`span`, {
				id: u,
				"aria-hidden": !s || void 0,
				className: `max-w-full text-caption wrap-break-word`,
				children: n
			}) : null,
			s ? K.jsx(`span`, {
				className: `mt-1 flex flex-wrap justify-center gap-2`,
				children: s
			}) : null
		]
	});
}
var st = [];
function ct({ label: e, description: t, errorMessage: n, value: r, defaultValue: a, onChange: s, maxItems: c, addLabel: l, onAdd: u, replaceLabel: d, itemLabel: f, removeLabel: p, moveEarlierLabel: m, moveLaterLabel: h, movedLabel: g, editLabel: _, onEdit: v, dragLabel: y, name: b, getValue: k, isRequired: S = !1, requiredLabel: D, isDisabled: O = !1, brokenLabel: x, container: A, className: j }) {
	let M = F.useId(), ee = F.useId(), N = F.useId(), P = F.useRef(null), te = F.useRef(null), [ne, I] = F.useState(a ?? st), L = r ?? ne, [R, z] = F.useState(``), B = F.useRef(null), H = n != null && n !== !1 && n !== ``, U = [t ? ee : null, H ? N : null].filter(Boolean).join(` `) || void 0, W = c !== void 0 && L.length >= c, G = c === 1, q = F.useCallback((e) => {
		r === void 0 && I(e), s?.(e);
	}, [r, s]);
	F.useEffect(() => {
		let e = B.current;
		if (e === null) return;
		B.current = null;
		let t = P.current?.querySelectorAll(`[role="row"]`);
		(t && t.length > 0 ? t[Math.min(e, t.length - 1)] : te.current)?.focus();
	});
	let ie = F.useCallback((e) => {
		B.current = e, q(L.filter((t, n) => n !== e));
	}, [q, L]), ae = F.useCallback((e, t) => {
		let n = e + t;
		if (n < 0 || n >= L.length) return;
		let r = function(e, t, n) {
			let r = [...e], [i] = r.splice(t, 1);
			return i && r.splice(n, 0, i), r;
		}(L, e, n);
		q(r);
		let i = L[e];
		i && g && z(g(i, n, L.length));
	}, [
		q,
		L,
		g
	]), J = F.useMemo(() => y && !O ? {
		getItems: (e) => [...e].map((e) => ({ "text/plain": L.find((t) => t.id === e)?.name ?? String(e) })),
		onReorder: (e) => {
			let t = L.filter((t) => e.keys.has(t.id)), n = L.filter((t) => !e.keys.has(t.id)), r = n.findIndex((t) => t.id === e.target.key);
			r < 0 ? r = n.length : e.target.dropPosition === `after` && (r += 1), q([
				...n.slice(0, r),
				...t,
				...n.slice(r)
			]);
		},
		renderDropIndicator: (e) => K.jsx(E, {
			target: e,
			className: `hidden w-1 self-stretch rounded-full data-drop-target:block data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`
		})
	} : {}, [
		y,
		O,
		L,
		q
	]), { dragAndDropHooks: se } = T(J), ce = F.useMemo(() => [
		L,
		O,
		f,
		p,
		m,
		h,
		_,
		v,
		y,
		x,
		ie,
		ae,
		A
	], [
		L,
		O,
		f,
		p,
		m,
		h,
		_,
		v,
		y,
		x,
		ie,
		ae,
		A
	]), le = !W || G && d !== void 0;
	return K.jsxs(`fieldset`, {
		ref: P,
		...U ? { "aria-describedby": U } : {},
		"data-invalid": H || void 0,
		className: o(`m-0 flex min-w-0 flex-col gap-1.5 border-0 p-0`, j),
		children: [
			K.jsxs(`legend`, {
				id: M,
				className: `mb-1.5 w-fit p-0 text-caption font-medium text-fg`,
				children: [K.jsx(`span`, { children: e }), S ? D ? K.jsxs(K.Fragment, { children: [` `, K.jsx(`span`, {
					className: `font-normal text-muted`,
					children: D
				})] }) : K.jsx(`span`, {
					"aria-hidden": `true`,
					className: `ml-0.5 text-danger`,
					children: `*`
				}) : null]
			}),
			t ? K.jsx(`p`, {
				id: ee,
				className: `text-caption wrap-break-word text-muted`,
				children: t
			}) : null,
			K.jsxs(`div`, {
				className: o(`flex min-w-0 flex-wrap items-start gap-3 rounded-lg`, H && `outline-2 outline-offset-4 outline-danger outline-dashed`),
				children: [L.length > 0 ? K.jsx(C, {
					"aria-labelledby": M,
					...U ? { "aria-describedby": U } : {},
					items: L,
					dependencies: ce,
					layout: `grid`,
					...y && !O ? { dragAndDropHooks: se } : {},
					...O ? { disabledBehavior: `selection` } : {},
					className: `flex min-w-0 flex-wrap gap-3 outline-none`,
					children: (e) => {
						let t = L.indexOf(e);
						return K.jsx(w, {
							id: e.id,
							textValue: f(e, t, L.length),
							className: o(`relative w-32 min-w-0 rounded-lg outline-none data-dragging:opacity-50`, re),
							children: K.jsx(lt, {
								file: e,
								index: t,
								count: L.length,
								isDisabled: O,
								removeLabel: p(e, t),
								...m && !G ? { earlierLabel: m(e, t) } : {},
								...h && !G ? { laterLabel: h(e, t) } : {},
								..._ && v ? {
									editLabel: _(e, t),
									onEdit: v
								} : {},
								...y && !O ? { dragLabel: y(e, t) } : {},
								...x === void 0 ? {} : { brokenLabel: x },
								onRemove: ie,
								onShift: ae,
								container: A
							})
						});
					}
				}) : null, le ? K.jsxs(`button`, {
					type: `button`,
					ref: te,
					onClick: u,
					disabled: O,
					...H ? { "aria-invalid": !0 } : {},
					...U ? { "aria-describedby": U } : {},
					className: o(`flex w-32 shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed px-2 text-center text-caption font-medium transition-colors`, L.length > 0 ? `aspect-square` : `min-h-32`, H ? `border-danger text-danger` : `border-border-strong text-muted`, `hover:border-accent hover:bg-accent-soft hover:text-accent-text active:bg-selected disabled:cursor-not-allowed disabled:border-border-strong disabled:bg-transparent disabled:text-muted disabled:opacity-50`, V),
					children: [K.jsx(i, {
						name: `media.image-add`,
						"aria-hidden": `true`,
						className: `size-5`
					}), K.jsx(`span`, {
						className: `wrap-break-word`,
						children: W && d ? d : l
					})]
				}) : null]
			}),
			H ? K.jsx(oe, {
				id: N,
				children: n
			}) : null,
			K.jsx(`output`, {
				"aria-live": `polite`,
				className: `sr-only`,
				children: R
			}),
			b ? L.length > 0 ? L.map((e) => K.jsx(`input`, {
				type: `hidden`,
				name: b,
				value: k ? k(e) : String(e.id)
			}, e.id)) : K.jsx(`input`, {
				type: `hidden`,
				name: b,
				value: ``
			}) : null
		]
	});
}
function lt({ file: e, index: t, count: n, isDisabled: r, removeLabel: a, earlierLabel: s, laterLabel: c, editLabel: l, onEdit: u, dragLabel: f, brokenLabel: p, onRemove: m, onShift: h, container: g }) {
	let [_, v] = F.useState(!1), y = F.useCallback(() => v(!0), []), b = F.useRef(null), k = F.useRef(null), S = F.useRef(null), C = F.useCallback(() => m(t), [m, t]), w = F.useCallback(() => {
		S.current = `earlier`, h(t, -1);
	}, [h, t]), T = F.useCallback(() => {
		S.current = `later`, h(t, 1);
	}, [h, t]);
	F.useEffect(() => {
		let e = S.current;
		if (e === null) return;
		S.current = null;
		let r = t === 0, i = t === n - 1;
		(e === `earlier` ? r ? k : b : i ? b : k).current?.focus();
	}, [t, n]);
	let E = F.useCallback(() => u?.(e), [u, e]), O = g ?? null;
	return K.jsxs(`div`, {
		className: `flex flex-col overflow-hidden rounded-lg border border-border bg-surface`,
		children: [
			K.jsxs(`div`, {
				className: o(`relative aspect-square w-full`, H),
				children: [e.src && !_ ? K.jsx(`img`, {
					src: e.src,
					alt: e.alt ?? ``,
					draggable: !1,
					onError: y,
					className: `block size-full object-cover`
				}) : K.jsx($, {
					kind: e.kind,
					state: _ ? `error` : `empty`,
					label: _ ? p ?? e.kindLabel : e.kindLabel,
					aspect: `auto`,
					size: `sm`,
					className: `size-full rounded-none border-0`
				}), K.jsx(`span`, {
					"aria-hidden": `true`,
					className: `absolute start-1 top-1 min-w-5 rounded-sm border border-transparent bg-fg px-1 text-center text-label font-semibold text-bg tabular-nums`,
					children: t + 1
				})]
			}),
			K.jsx(`p`, {
				className: `truncate border-t border-border px-1.5 pt-1 text-label text-fg`,
				title: e.name,
				children: e.name
			}),
			K.jsxs(`div`, {
				className: `flex flex-wrap items-center justify-center gap-0.5 p-1`,
				children: [
					f ? K.jsx(D, {
						label: f,
						orientation: `horizontal`
					}) : null,
					s ? K.jsx(d, {
						ref: b,
						label: s,
						size: `sm`,
						onPress: w,
						isDisabled: r || t === 0,
						container: O,
						children: K.jsx(i, {
							name: `chevron.left`,
							"aria-hidden": `true`,
							className: `rtl:-scale-x-100`
						})
					}) : null,
					c ? K.jsx(d, {
						ref: k,
						label: c,
						size: `sm`,
						onPress: T,
						isDisabled: r || t === n - 1,
						container: O,
						children: K.jsx(i, {
							name: `chevron.right`,
							"aria-hidden": `true`,
							className: `rtl:-scale-x-100`
						})
					}) : null,
					l ? K.jsx(d, {
						label: l,
						size: `sm`,
						onPress: E,
						isDisabled: r,
						container: O,
						children: K.jsx(i, {
							name: `action.edit`,
							"aria-hidden": `true`
						})
					}) : null,
					K.jsx(d, {
						label: a,
						size: `sm`,
						onPress: C,
						isDisabled: r,
						container: O,
						children: K.jsx(i, {
							name: `action.close`,
							"aria-hidden": `true`
						})
					})
				]
			})
		]
	});
}
function ut({ file: e, layout: t = `card`, aspect: n = `video`, actions: r, selection: i, isSelected: a = !1, isDisabled: s = !1, brokenLabel: c, className: l, ...u }) {
	let [d, f] = F.useState(!1), p = F.useCallback(() => f(!0), []), m = t === `row`, h = function(e) {
		return e === `svg` || e === `pdf` || e === `document`;
	}(e.kind), g = e.src && !d ? K.jsx(`img`, {
		src: e.src,
		alt: e.alt ?? ``,
		loading: `lazy`,
		decoding: `async`,
		draggable: !1,
		onError: p,
		className: o(`block size-full`, h ? `object-contain p-2` : `object-cover`)
	}) : K.jsx($, {
		kind: e.kind,
		state: d ? `error` : `empty`,
		label: d ? c ?? e.kindLabel : e.kindLabel,
		aspect: `auto`,
		size: m ? `sm` : `md`,
		className: o(`size-full rounded-none border-0`, m && `[&>span]:hidden`)
	});
	return K.jsxs(`div`, {
		...u,
		"data-selected": a || void 0,
		"data-disabled": s || void 0,
		"data-layout": t,
		className: o(`group/tile relative flex min-w-0 overflow-hidden rounded-lg border bg-surface text-fg transition-[border-color,box-shadow] duration-(--sk-duration-fast)`, m ? `flex-wrap items-center gap-x-3 gap-y-2 p-2` : `flex-col`, a ? `border-accent shadow-[0_0_0_1px_var(--sk-accent)] forced-colors:border-[Highlight]` : `border-border hover:border-border-strong`, s && `opacity-60`, l),
		children: [
			K.jsxs(`div`, {
				className: o(`relative shrink-0 overflow-hidden`, m ? `size-12 rounded-md border border-border` : o(`w-full border-b border-border`, U[n]), H),
				children: [
					g,
					e.extension && !m ? K.jsx(`span`, {
						className: `absolute end-1.5 top-1.5 rounded-sm border border-transparent bg-fg px-1.5 py-px text-label font-semibold text-bg uppercase`,
						children: e.extension
					}) : null,
					i && !m ? K.jsx(`span`, {
						className: `absolute start-1.5 top-1.5 z-10`,
						children: i
					}) : null
				]
			}),
			i && m ? K.jsx(`span`, {
				className: `order-first shrink-0`,
				children: i
			}) : null,
			K.jsxs(`div`, {
				className: o(`flex min-w-0 flex-1 flex-col gap-0.5`, m ? `basis-40 py-0.5` : `p-2.5`),
				children: [
					K.jsx(`p`, {
						className: `line-clamp-2 text-caption font-medium [overflow-wrap:anywhere] text-fg`,
						children: e.name
					}),
					K.jsxs(`p`, {
						className: `text-label text-muted [overflow-wrap:anywhere]`,
						children: [
							e.extension && m ? e.kindLabel : `${e.kindLabel}${e.details ? ` · ${e.details}` : ``}`,
							e.extension && m ? K.jsx(`span`, {
								className: `uppercase`,
								children: ` (${e.extension})`
							}) : null,
							e.extension && m && e.details ? ` · ${e.details}` : null
						]
					}),
					e.notice ? K.jsx(ae, {
						notice: e.notice,
						className: `text-label`
					}) : null,
					r && !m ? K.jsx(`div`, {
						className: `mt-auto flex flex-wrap items-center gap-1.5 pt-2`,
						children: r
					}) : null
				]
			}),
			r && m ? K.jsx(`div`, {
				className: `ms-auto flex shrink-0 flex-wrap items-center justify-end gap-1.5`,
				children: r
			}) : null
		]
	});
}
var dt = {
	sm: `grid-cols-[repeat(auto-fill,minmax(min(100%,8.5rem),1fr))]`,
	md: `grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))]`
}, en = o(`relative min-w-0 rounded-lg outline-none`, `data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid`, `data-dragging:opacity-50 data-disabled:cursor-not-allowed`), tn = `group/check flex size-7 cursor-default items-center justify-center rounded-md border border-border bg-surface shadow-sm outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`;
function nn({ label: e }) {
	return K.jsx(O, {
		slot: `selection`,
		"aria-label": e,
		className: tn,
		children: K.jsx(`span`, {
			"aria-hidden": `true`,
			className: `grid size-4 place-items-center rounded-sm border border-border-strong bg-input text-accent-fg group-data-hovered/check:border-muted group-data-selected/check:border-accent group-data-selected/check:bg-accent forced-colors:group-data-selected/check:bg-[Highlight]`,
			children: K.jsx(i, {
				name: `action.check`,
				strokeWidth: 3,
				className: `invisible size-3 group-data-selected/check:visible forced-colors:text-[HighlightText]`
			})
		})
	});
}
async function rn(e) {
	return Promise.all(e.filter(x).map((e) => e.getFile()));
}
function an({ "aria-label": e, items: t, view: n = `grid`, tileSize: r = `md`, aspect: i = `video`, selectionMode: a = `none`, selectedKeys: s, defaultSelectedKeys: c, onSelectionChange: l, disabledKeys: u, selectLabel: d, onAction: f, renderActions: p, onMove: m, dragLabel: h, onDropFiles: g, isLoading: _ = !1, loadingLabel: v, emptyState: y, brokenLabel: b, className: k }) {
	let S = n === `grid`, O = F.useMemo(() => new Map(t.map((e) => [e.id, e])), [t]), x = F.useMemo(() => {
		let e = { renderDropIndicator: (e) => K.jsx(E, {
			target: e,
			className: S ? `hidden min-h-24 rounded-lg border-2 border-dashed border-accent bg-accent-soft data-drop-target:block` : `h-0.5 rounded-full outline-none data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`
		}) };
		if (m && (e.getItems = (e) => [...e].map((e) => ({ "text/plain": O.get(e)?.name ?? String(e) })), e.onReorder = (e) => m([...e.keys], {
			key: e.target.key,
			position: e.target.dropPosition === `before` ? `before` : `after`
		})), g) {
			e.acceptedDragTypes = m ? `all` : [`Files`];
			let t = async (e) => {
				let t = await rn(e);
				t.length > 0 && g(t);
			};
			e.onRootDrop = (e) => t(e.items), e.onInsert = (e) => t(e.items);
		}
		return e;
	}, [
		S,
		m,
		g,
		O
	]), { dragAndDropHooks: A } = T(x), j = m || g ? { dragAndDropHooks: A } : {}, M = F.useCallback((e) => l?.(e === `all` ? t.filter((e) => !e.isDisabled).map((e) => e.id) : [...e]), [t, l]), ee = F.useCallback(() => y ? K.jsx(`div`, {
		className: `col-span-full`,
		children: y
	}) : null, [y]), N = F.useMemo(() => {
		let e = new Set(u ?? []);
		for (let n of t) n.isDisabled && e.add(n.id);
		return e;
	}, [u, t]), P = F.useMemo(() => [
		S,
		i,
		d,
		p,
		h,
		b
	], [
		S,
		i,
		d,
		p,
		h,
		b
	]), te = S ? o(`grid gap-3`, dt[r]) : `flex flex-col gap-2`;
	return _ && t.length === 0 ? K.jsx(`output`, {
		"aria-label": v,
		"aria-busy": `true`,
		className: o(te, `min-w-0`, k),
		children: Array.from({ length: S ? 8 : 4 }, (e, t) => K.jsx($, {
			state: `loading`,
			aspect: S ? `video` : `auto`,
			className: S ? void 0 : `h-16`
		}, t))
	}) : K.jsx(C, {
		"aria-label": e,
		..._ ? { "aria-busy": !0 } : {},
		items: t,
		dependencies: P,
		layout: S ? `grid` : `stack`,
		selectionMode: a,
		...s === void 0 ? {} : { selectedKeys: s },
		...c === void 0 ? {} : { defaultSelectedKeys: c },
		...l ? { onSelectionChange: M } : {},
		disabledKeys: N,
		...f ? { onAction: f } : {},
		...j,
		renderEmptyState: ee,
		className: o(te, `min-w-0 outline-none data-empty:block data-drop-target:rounded-lg data-drop-target:outline-2 data-drop-target:outline-offset-4 data-drop-target:outline-accent data-drop-target:outline-dashed`, k),
		children: (e) => K.jsx(w, {
			id: e.id,
			textValue: e.name,
			className: en,
			children: ({ isSelected: t, selectionMode: n, isDisabled: r, allowsDragging: a }) => K.jsx(ut, {
				file: e,
				layout: S ? `card` : `row`,
				aspect: i,
				isSelected: t,
				isDisabled: r,
				...b === void 0 ? {} : { brokenLabel: b },
				className: `h-full`,
				...n !== `none` && d ? { selection: K.jsx(nn, { label: d }) } : {},
				...p || a ? { actions: K.jsxs(K.Fragment, { children: [a && h ? K.jsx(D, {
					label: h(e),
					orientation: S ? `horizontal` : `vertical`
				}) : null, p?.(e)] }) } : {}
			})
		})
	});
}
function on({ title: e, description: t, closeLabel: n, cancelLabel: r, chooseLabel: a, countLabel: c, gridLabel: u, items: d, selectionMode: f = `multiple`, selectLabel: p, onChoose: m, search: h, folders: g, upload: _, isLoading: v = !1, loadingLabel: y, error: b, emptyState: k, brokenLabel: S, trigger: C, isOpen: w, defaultOpen: T, onOpenChange: E, container: D }) {
	let [O, x] = F.useState([]), P = F.useMemo(() => O.map((e) => e.id), [O]), te = F.useCallback((e) => {
		e || x([]), E?.(e);
	}, [E]), ne = F.useCallback((e) => {
		let t = new Set(e);
		x((e) => {
			let n = e.filter((e) => t.has(e.id)), r = d.filter((e) => t.has(e.id) && !n.some((t) => t.id === e.id));
			return [...n, ...r];
		});
	}, [d]), I = F.useCallback((e) => g?.onChange(e[0] ?? g.selected), [g]), L = F.useMemo(() => g ? [g.selected] : [], [g]), R = F.useCallback((e) => _?.onFiles(e ? Array.from(e) : []), [_]), z = F.useCallback((e) => {
		O.length !== 0 && (m(O), e());
	}, [O, m]), B = F.useCallback((e) => K.jsxs(K.Fragment, { children: [
		h || g || _ ? K.jsxs(`div`, {
			className: `flex min-w-0 flex-col gap-3`,
			children: [
				K.jsxs(`div`, {
					className: `flex min-w-0 flex-col gap-2 sm:flex-row sm:items-end`,
					children: [h ? K.jsx(M, {
						"aria-label": h.label,
						value: h.value,
						onChange: h.onChange,
						...h.placeholder === void 0 ? {} : { placeholder: h.placeholder },
						...h.clearLabel === void 0 ? {} : { clearLabel: h.clearLabel },
						isLoading: h.isLoading ?? !1,
						...h.loadingLabel === void 0 ? {} : { loadingLabel: h.loadingLabel },
						className: `min-w-0 flex-1`
					}) : null, _ ? K.jsx(A, {
						onSelect: R,
						allowsMultiple: f === `multiple`,
						..._.acceptedFileTypes ? { acceptedFileTypes: _.acceptedFileTypes } : {},
						children: K.jsxs(l, {
							variant: `outline`,
							children: [K.jsx(i, {
								name: `action.upload`,
								"aria-hidden": `true`
							}), _.buttonLabel]
						})
					}) : null]
				}),
				g ? K.jsx(ee, {
					label: g.label,
					chips: g.chips,
					selected: L,
					onChange: I,
					selectionMode: `single`
				}) : null,
				_?.progress ? K.jsx(j, {
					label: _.progress.label,
					..._.progress.value === void 0 ? { isIndeterminate: !0 } : { value: _.progress.value },
					size: `sm`
				}) : null
			]
		}) : null,
		K.jsx(`div`, {
			role: `alert`,
			className: `empty:hidden`,
			children: b ? K.jsx(s, {
				tone: `danger`,
				toneLabel: b.toneLabel,
				title: b.title,
				...b.action ? { actions: b.action } : {},
				children: b.description
			}) : null
		}),
		K.jsx(an, {
			"aria-label": u,
			items: d,
			tileSize: `sm`,
			aspect: `square`,
			selectionMode: f,
			selectedKeys: P,
			onSelectionChange: ne,
			...p === void 0 ? {} : { selectLabel: p },
			...f === `single` ? { onAction: (t) => {
				let n = d.find((e) => e.id === t);
				n && (m([n]), e());
			} } : {},
			..._ ? { onDropFiles: _.onFiles } : {},
			isLoading: v,
			...y === void 0 ? {} : { loadingLabel: y },
			...k === void 0 ? {} : { emptyState: k },
			...S === void 0 ? {} : { brokenLabel: S }
		})
	] }), [
		h,
		g,
		_,
		R,
		f,
		L,
		I,
		b,
		u,
		d,
		P,
		ne,
		p,
		m,
		v,
		y,
		k,
		S
	]), re = F.useCallback((e) => K.jsxs(K.Fragment, { children: [
		c ? K.jsx(`output`, {
			"aria-live": `polite`,
			className: o(`self-center text-caption text-muted sm:me-auto`, O.length === 0 && `max-sm:hidden`),
			children: c(O.length)
		}) : null,
		K.jsx(l, {
			variant: `outline`,
			slot: `close`,
			children: r
		}),
		K.jsx(sn, {
			isDisabled: O.length === 0,
			close: e,
			onConfirm: z,
			children: a(O.length)
		})
	] }), [
		c,
		O.length,
		r,
		a,
		z
	]);
	return K.jsx(N, {
		title: e,
		...t === void 0 ? {} : { description: t },
		closeLabel: n,
		size: `lg`,
		...C === void 0 ? {} : { trigger: C },
		...w === void 0 ? {} : { isOpen: w },
		...T === void 0 ? {} : { defaultOpen: T },
		onOpenChange: te,
		container: D ?? null,
		footer: re,
		children: B
	});
}
function sn({ isDisabled: e, close: t, onConfirm: n, children: r }) {
	let i = F.useCallback(() => n(t), [n, t]);
	return K.jsx(l, {
		isDisabled: e,
		onPress: i,
		children: r
	});
}
var cn = {}, ln = {};
function un(e) {
	return e == null || e === !1 || e === `` ? {} : {
		isInvalid: !0,
		errorMessage: e
	};
}
function dn({ value: e, onChange: t, labels: n, fitOptions: r, formatOptions: i, errors: a = cn, notes: s = ln, isDisabled: c = !1, container: l, className: u }) {
	let d = F.useCallback((n, r) => t({
		...e,
		[n]: r
	}), [t, e]), f = n.optional, p = F.useCallback((e) => d(`name`, e), [d]), m = F.useCallback((t) => d(`width`, Number.isNaN(t) ? e.width : t), [d, e.width]), h = F.useCallback((e) => d(`height`, Number.isNaN(e) ? null : e), [d]), g = F.useCallback((t) => d(`fit`, t === null ? e.fit : String(t)), [d, e.fit]), v = F.useCallback((t) => d(`format`, t === null ? e.format : String(t)), [d, e.format]), y = F.useCallback((t) => d(`quality`, Number.isNaN(t) ? e.quality : t), [d, e.quality]), b = F.useCallback((e) => d(`maxKb`, Number.isNaN(e) ? null : e), [d]), k = F.useCallback((e) => d(`requireAlt`, e), [d]), S = F.useCallback((e) => d(`seoFilename`, e), [d]), C = F.useCallback((e) => d(`keepTransparency`, e), [d]);
	return K.jsxs(`div`, {
		className: o(`flex min-w-0 flex-col gap-4`, u),
		children: [K.jsxs(`div`, {
			className: `grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4`,
			children: [
				K.jsx(te, {
					label: n.name,
					value: e.name,
					onChange: p,
					isRequired: !0,
					maxLength: 120,
					isDisabled: c,
					...s.name ? { status: s.name } : {},
					...un(a.name),
					className: `sm:col-span-2`
				}),
				K.jsx(J, {
					label: n.width,
					value: e.width,
					onChange: m,
					minValue: 16,
					maxValue: 8e3,
					isRequired: !0,
					isDisabled: c,
					...n.pixelUnit ? { suffix: n.pixelUnit } : {},
					errorMessage: a.width
				}),
				K.jsx(J, {
					label: n.height,
					value: e.height ?? NaN,
					onChange: h,
					minValue: 16,
					maxValue: 8e3,
					optionalLabel: f,
					isDisabled: c,
					...n.pixelUnit ? { suffix: n.pixelUnit } : {},
					description: n.heightHint,
					errorMessage: a.height
				}),
				K.jsx(_, {
					label: n.fit,
					items: r,
					value: e.fit,
					onChange: g,
					isDisabled: c,
					container: l ?? null,
					...s.fit ? { status: s.fit } : {},
					...un(a.fit),
					className: `sm:col-span-2`
				}),
				K.jsx(_, {
					label: n.format,
					items: i,
					value: e.format,
					onChange: v,
					isDisabled: c,
					container: l ?? null,
					...s.format ? { status: s.format } : {},
					...un(a.format)
				}),
				K.jsx(J, {
					label: n.quality,
					value: e.quality,
					onChange: y,
					minValue: 30,
					maxValue: 100,
					isRequired: !0,
					isDisabled: c,
					...n.percentUnit ? { suffix: n.percentUnit } : {},
					description: n.qualityHint,
					errorMessage: a.quality
				}),
				K.jsx(J, {
					label: n.maxKb,
					value: e.maxKb ?? NaN,
					onChange: b,
					minValue: 5,
					maxValue: 2e4,
					optionalLabel: f,
					isDisabled: c,
					...n.kilobyteUnit ? { suffix: n.kilobyteUnit } : {},
					description: n.maxKbHint,
					errorMessage: a.maxKb,
					className: `sm:col-span-2 lg:col-span-1`
				})
			]
		}), K.jsxs(`fieldset`, {
			className: `m-0 flex min-w-0 flex-col gap-2 border-0 p-0`,
			children: [K.jsx(`legend`, {
				className: `mb-1 p-0 text-caption font-medium text-fg`,
				children: n.rules
			}), K.jsxs(`div`, {
				className: `flex flex-wrap gap-x-6 gap-y-2`,
				children: [
					K.jsx(P, {
						isSelected: e.requireAlt,
						onChange: k,
						isDisabled: c,
						...s.requireAlt ? { status: s.requireAlt } : {},
						children: n.requireAlt
					}),
					K.jsx(P, {
						isSelected: e.seoFilename,
						onChange: S,
						isDisabled: c,
						...s.seoFilename ? { status: s.seoFilename } : {},
						children: n.seoFilename
					}),
					K.jsx(P, {
						isSelected: e.keepTransparency,
						onChange: C,
						isDisabled: c,
						...s.keepTransparency ? { status: s.keepTransparency } : {},
						children: n.keepTransparency
					})
				]
			})]
		})]
	});
}
var er = () => `copy`, tr = [];
function nr(e) {
	return new Map(e.map((e) => [e.id, e.status]));
}
var rr = {
	queued: `accent`,
	uploading: `accent`,
	processing: `accent`,
	done: `ok`,
	error: `danger`
};
function ir({ title: e, headingLevel: t = 3, buttonLabel: n, dropLabel: r, description: a, onFiles: s, acceptedFileTypes: c, allowsMultiple: u = !0, maxFileSize: d, rejectedMessage: f, uploads: p = tr, statusLabels: m, listLabel: h, onRetry: g, retryLabel: _, onRemove: v, removeLabel: y, isDisabled: b = !1, size: k = `panel`, container: S, className: C }) {
	let w = F.useId(), T = F.useId(), [E, D] = F.useState([]), [O, j] = F.useState(``), [M, ee] = F.useState(``), N = F.useCallback((e) => {
		let t = e.filter((e) => function(e, t) {
			if (!t || t.length === 0) return !0;
			let n = e.name.toLowerCase();
			return t.some((t) => {
				let r = t.trim().toLowerCase();
				return r.startsWith(`.`) ? n.endsWith(r) : r.endsWith(`/*`) ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
			});
		}(e, c) && (d === void 0 || e.size <= d));
		D(e.filter((e) => !t.includes(e))), t.length > 0 && s(u ? t : t.slice(0, 1));
	}, [
		c,
		d,
		u,
		s
	]), P = F.useCallback((e) => N(e ? Array.from(e) : []), [N]), te = F.useCallback(async (e) => {
		let t = await Promise.all(e.items.filter(x).map((e) => e.getFile()));
		N(t);
	}, [N]), [I, L] = F.useState(() => nr(p));
	if (p.length !== I.size || p.some((e) => I.get(e.id) !== e.status)) {
		let e = [], t = [];
		for (let n of p) I.get(n.id) !== n.status && (n.status === `done` && e.push(`${n.name}: ${m.done}`), n.status === `error` && t.push([`${n.name}: ${m.error}`, n.message].filter(Boolean).join(`. `)));
		L(nr(p)), e.length > 0 && j(e.join(`. `)), t.length > 0 && ee(t.join(`. `));
	}
	let R = F.useMemo(() => E.length > 0 && f ? {
		tone: `warn`,
		label: f(E)
	} : null, [E, f]), z = k === `panel`, B = `h${t}`;
	return K.jsxs(`section`, {
		"aria-labelledby": w,
		className: o(`flex min-w-0 flex-col gap-3`, C),
		children: [
			K.jsx(ne, {
				"aria-label": r,
				isDisabled: b,
				getDropOperation: er,
				onDrop: te,
				className: o(`flex min-w-0 flex-col items-center justify-center rounded-lg border-2 border-dashed border-border-strong bg-sunken text-center transition-colors duration-(--sk-duration-fast)`, z ? `gap-3 px-4 py-8 sm:px-6 sm:py-10` : `gap-2 px-3 py-4`, `data-hovered:border-muted data-drop-target:border-solid data-drop-target:border-accent data-drop-target:bg-accent-soft data-disabled:cursor-not-allowed data-disabled:opacity-60 forced-colors:data-drop-target:border-[Highlight]`, re),
				children: ({ isDropTarget: t }) => K.jsxs(K.Fragment, { children: [
					K.jsx(`span`, {
						"aria-hidden": `true`,
						className: o(`grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text`, z ? `size-12` : `size-9`),
						children: K.jsx(i, {
							name: `sync.upload`,
							className: z ? `size-6` : `size-5`
						})
					}),
					K.jsx(B, {
						id: w,
						className: o(`font-semibold wrap-break-word text-fg`, z ? `text-title` : `text-body`),
						children: e
					}),
					K.jsxs(`div`, {
						className: `flex flex-col items-center gap-2 sm:flex-row sm:gap-3`,
						children: [K.jsx(A, {
							onSelect: P,
							allowsMultiple: u,
							...c ? { acceptedFileTypes: c } : {},
							children: K.jsx(l, {
								isDisabled: b,
								size: z ? `md` : `sm`,
								...a ? { "aria-describedby": T } : {},
								children: n
							})
						}), K.jsx(`span`, {
							className: o(`text-caption wrap-break-word`, t ? `font-semibold text-accent-text` : `text-muted`),
							children: r
						})]
					}),
					a ? K.jsx(`p`, {
						id: T,
						className: `max-w-prose text-caption wrap-break-word text-muted`,
						children: a
					}) : null
				] })
			}),
			R ? K.jsx(`output`, {
				className: `block text-caption`,
				children: K.jsx(ae, { notice: R })
			}) : null,
			p.length > 0 ? K.jsx(`ul`, {
				"aria-label": h,
				className: `flex min-w-0 flex-col divide-y divide-border rounded-md border border-border bg-surface`,
				children: p.map((e) => K.jsx(ar, {
					item: e,
					statusLabel: m[e.status],
					container: S,
					...g && _ ? {
						onRetry: g,
						retryLabel: _(e)
					} : {},
					...v && y ? {
						onRemove: v,
						removeLabel: y(e)
					} : {}
				}, e.id))
			}) : null,
			K.jsx(`output`, {
				"aria-live": `polite`,
				className: `sr-only`,
				children: O
			}),
			K.jsx(`div`, {
				role: `alert`,
				className: `sr-only`,
				children: M
			})
		]
	});
}
function ar({ item: e, statusLabel: t, onRetry: n, retryLabel: r, onRemove: a, removeLabel: o, container: s }) {
	let c = F.useCallback(() => n?.(e.id), [n, e.id]), l = F.useCallback(() => a?.(e.id), [a, e.id]), u = e.status === `done` ? 100 : e.progress ?? 0;
	return K.jsxs(`li`, {
		className: `flex min-w-0 items-start gap-2 px-3 py-2.5`,
		children: [
			K.jsx(j, {
				label: e.name,
				value: u,
				isIndeterminate: e.status === `processing`,
				tone: rr[e.status],
				status: t,
				showValue: e.status === `uploading`,
				size: `sm`,
				...e.message ? { description: e.message } : {},
				className: `min-w-0 flex-1`
			}),
			e.status === `error` && n && r ? K.jsx(d, {
				label: r,
				onPress: c,
				size: `sm`,
				container: s ?? null,
				children: K.jsx(i, {
					name: `action.reset`,
					"aria-hidden": `true`
				})
			}) : null,
			a && o ? K.jsx(d, {
				label: o,
				onPress: l,
				size: `sm`,
				container: s ?? null,
				children: K.jsx(i, {
					name: `action.close`,
					"aria-hidden": `true`
				})
			}) : null
		]
	});
}
var or = e({ default: () => ta });
function sr(e, t, n = !0) {
	let r = `<svg xmlns="http://www.w3.org/2000/svg" data-sk-drawn="sample" viewBox="0 0 320 180"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${e} 70% 72%)"/><stop offset="1" stop-color="hsl(${e + 30} 80% 88%)"/></linearGradient></defs><rect width="320" height="180" fill="url(#s)"/>${n ? `<circle cx="236" cy="56" r="22" fill="hsl(44 95% 66%)"/>` : ``}<path d="M0 132 70 70l46 40 54-58 70 64 34-26 46 42v48H0z" fill="hsl(${t} 34% 42%)"/><path d="M0 150c60-18 120-18 170-6s100 14 150-4v40H0z" fill="hsl(${t + 20} 40% 30%)"/></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(r)}`;
}
var cr = [
	{
		id: `harbour`,
		name: `harbour-at-dawn.webp`,
		kind: `image`,
		kindLabel: `Image`,
		src: sr(205, 150),
		alt: `Hills over a calm bay at dawn`,
		extension: `webp`,
		details: `182 KB · 1920×1080`
	},
	{
		id: `meadow`,
		name: `meadow.webp`,
		kind: `image`,
		kindLabel: `Image`,
		src: sr(190, 95),
		alt: `Green hills under a clear sky`,
		extension: `webp`,
		details: `96 KB · 1600×900`
	},
	{
		id: `ridge`,
		name: `north-ridge-panorama-from-the-upper-hut-in-late-october-final-version-2.webp`,
		kind: `image`,
		kindLabel: `Image`,
		src: sr(260, 20, !1),
		extension: `webp`,
		details: `410 KB · 2400×1000`,
		notice: {
			tone: `warn`,
			label: `No alt text`
		}
	},
	{
		id: `dunes`,
		name: `dunes.avif`,
		kind: `image`,
		kindLabel: `Image`,
		src: sr(30, 35),
		alt: ``,
		extension: `avif`,
		details: `74 KB · 1200×800`,
		notice: {
			tone: `info`,
			label: `Decorative`
		}
	},
	{
		id: `release-notes`,
		name: `release-notes-2026.pdf`,
		kind: `pdf`,
		kindLabel: `PDF`,
		extension: `pdf`,
		details: `320 KB · 4 pages`
	},
	{
		id: `logo`,
		name: `logo.svg`,
		kind: `svg`,
		kindLabel: `Vector`,
		extension: `svg`,
		details: `4 KB`
	},
	{
		id: `intro`,
		name: `intro.mp4`,
		kind: `video`,
		kindLabel: `Video`,
		extension: `mp4`,
		details: `12.4 MB · 0:42`
	},
	{
		id: `jingle`,
		name: `jingle.mp3`,
		kind: `audio`,
		kindLabel: `Audio`,
		extension: `mp3`,
		details: `1.1 MB · 0:18`
	}
], lr = cr.filter((e) => e.kind === `image`);
function ur({ children: e }) {
	let [t, n] = F.useState(null);
	return K.jsx(`div`, {
		ref: n,
		children: e(t)
	});
}
function dr() {
	let [e, t] = F.useState(`error`);
	return K.jsxs(`div`, {
		className: `grid grid-cols-[repeat(auto-fill,minmax(min(100%,9rem),1fr))] gap-3`,
		children: [
			K.jsx($, { label: `No image yet` }),
			K.jsx($, {
				kind: `pdf`,
				label: `PDF`,
				description: `No preview for this file`
			}),
			K.jsx($, {
				kind: `archive`,
				label: `ZIP`,
				aspect: `square`
			}),
			e === `loading` ? K.jsx($, {
				state: `loading`,
				label: `Loading image`
			}) : K.jsx($, {
				state: `error`,
				label: `Image could not load`,
				action: K.jsx(l, {
					size: `sm`,
					variant: `outline`,
					onPress: () => t(`loading`),
					children: `Try again`
				})
			})
		]
	});
}
function ei() {
	let e = [
		cr[0],
		cr[2],
		cr[4],
		{
			id: `broken`,
			name: `missing-thumbnail.jpg`,
			kind: `image`,
			kindLabel: `Image`,
			src: `data:,`,
			details: `1.4 MB`,
			notice: {
				tone: `danger`,
				label: `Thumbnail missing`
			}
		}
	];
	return K.jsxs(`div`, {
		className: `flex flex-col gap-4`,
		children: [K.jsx(`div`, {
			className: `grid grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-3`,
			children: e.map((e) => K.jsx(ut, {
				file: e,
				brokenLabel: `Preview not available`,
				actions: K.jsx(l, {
					size: `sm`,
					variant: `outline`,
					className: `flex-1`,
					"aria-label": `Edit ${e.name}`,
					children: `Edit`
				})
			}, e.id))
		}), K.jsx(ut, {
			file: cr[3],
			layout: `row`,
			isSelected: !0,
			actions: K.jsx(l, {
				size: `sm`,
				variant: `outline`,
				children: `Edit`
			})
		})]
	});
}
function ti() {
	let [e, t] = F.useState(cr), [n, r] = F.useState(`grid`), [a, o] = F.useState(`files`), [s, c] = F.useState([]), [h, g] = F.useState(``), _ = a === `files` ? e : [], v = F.useCallback((e, n) => {
		t((t) => {
			let r = t.filter((t) => e.includes(t.id)), i = t.filter((t) => !e.includes(t.id)), a = i.findIndex((e) => e.id === n.key) + +(n.position === `after`);
			return [
				...i.slice(0, a),
				...r,
				...i.slice(a)
			];
		});
	}, []), y = F.useCallback((e) => K.jsxs(K.Fragment, { children: [K.jsx(d, {
		label: `Edit ${e.name}`,
		size: `sm`,
		variant: `outline`,
		onPress: () => g(e.name),
		children: K.jsx(i, {
			name: `action.edit`,
			"aria-hidden": !0
		})
	}), K.jsx(u, {
		text: `https://example.com/media/${e.name}`,
		label: `Copy link to ${e.name}`,
		copiedLabel: `Link copied`,
		failedLabel: `Copy failed. Select the link in the editor.`,
		iconOnly: !0,
		size: `sm`
	})] }), []);
	return K.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [
			K.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: [K.jsx(m, {
					label: `View`,
					size: `sm`,
					value: n,
					onChange: r,
					options: [{
						value: `grid`,
						label: `Grid`,
						icon: K.jsx(i, {
							name: `layout.grid`,
							"aria-hidden": !0
						})
					}, {
						value: `list`,
						label: `List`,
						icon: K.jsx(i, {
							name: `layout.list`,
							"aria-hidden": !0
						})
					}]
				}), K.jsx(m, {
					label: `Demo state`,
					size: `sm`,
					value: a,
					onChange: o,
					options: [
						{
							value: `files`,
							label: `Files`
						},
						{
							value: `loading`,
							label: `Loading`
						},
						{
							value: `empty`,
							label: `Empty`
						}
					]
				})]
			}),
			K.jsx(f, {
				"aria-label": `Actions for selected files`,
				count: s.length,
				countLabel: (e) => e === 0 ? `No files selected` : `${e} selected`,
				onClear: () => c([]),
				clearLabel: `Clear selection`,
				children: K.jsxs(l, {
					size: `sm`,
					variant: `danger`,
					onPress: () => {
						t((e) => e.filter((e) => !s.includes(e.id))), c([]);
					},
					children: [K.jsx(i, {
						name: `action.delete`,
						"aria-hidden": !0
					}), `Move to trash`]
				})
			}),
			K.jsx(an, {
				"aria-label": `Files in Holidays`,
				items: _,
				view: n,
				selectionMode: `multiple`,
				selectedKeys: s,
				onSelectionChange: c,
				selectLabel: `Select`,
				onAction: (t) => g(e.find((e) => e.id === t)?.name ?? ``),
				renderActions: y,
				onMove: v,
				dragLabel: (e) => `Drag ${e.name}`,
				isLoading: a === `loading`,
				loadingLabel: `Loading files`,
				brokenLabel: `Preview not available`,
				emptyState: K.jsx(p, {
					bordered: !0,
					icon: K.jsx(i, { name: `folder.open` }),
					title: `This folder is empty`,
					description: `Upload files or drop them here.`,
					actions: K.jsx(l, {
						size: `sm`,
						children: `Upload files`
					})
				})
			}),
			K.jsx(`output`, {
				"aria-live": `polite`,
				className: `text-caption text-muted empty:hidden`,
				children: h ? `Opened ${h}` : ``
			})
		]
	});
}
var ni = {
	queued: `Waiting`,
	uploading: `Uploading`,
	processing: `Processing`,
	done: `Uploaded`,
	error: `Failed`
};
function ri() {
	let [e, t] = F.useState([]), n = F.useRef(0);
	F.useEffect(() => {
		if (!e.some((e) => e.status === `uploading` || e.status === `processing` || e.status === `queued`)) return;
		let n = setTimeout(() => {
			t((e) => e.map((e) => {
				if (e.status === `queued`) return {
					...e,
					status: `uploading`,
					progress: 0
				};
				if (e.status === `uploading`) {
					let t = Math.min(100, (e.progress ?? 0) + 20);
					return e.name.includes(`fail`) && t >= 60 ? {
						...e,
						status: `error`,
						progress: t,
						message: `The connection dropped. Try again.`
					} : t >= 100 ? {
						...e,
						status: `processing`,
						progress: t
					} : {
						...e,
						progress: t
					};
				}
				return e.status === `processing` ? {
					...e,
					status: `done`
				} : e;
			}));
		}, 450);
		return () => clearTimeout(n);
	}, [e]);
	let r = (e) => t((t) => [...t, ...e.map((e) => ({
		id: `u${++n.current}`,
		name: e,
		status: `queued`
	}))]);
	return K.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [K.jsx(ir, {
			title: `Upload files`,
			buttonLabel: `Choose files`,
			dropLabel: `or drop files here`,
			description: `JPEG, PNG, WebP, SVG or PDF, up to 20 MB each. Images become WebP with smaller copies.`,
			acceptedFileTypes: [`image/*`, `.pdf`],
			maxFileSize: 2e7,
			rejectedMessage: (e) => `${e.length === 1 ? `This file was` : `These files were`} left out, by type or size: ${e.map((e) => e.name).join(`, `)}`,
			onFiles: (e) => r(e.map((e) => e.name)),
			uploads: e,
			statusLabels: ni,
			listLabel: `Uploads`,
			onRetry: (e) => t((t) => t.map((t) => t.id === e ? {
				...t,
				name: t.name.replace(`fail-`, ``),
				status: `queued`,
				progress: 0
			} : t)),
			retryLabel: (e) => `Retry ${e.name}`,
			onRemove: (e) => t((t) => t.filter((t) => t.id !== e)),
			removeLabel: (e) => `Remove ${e.name}`
		}), K.jsx(`div`, { children: K.jsx(l, {
			size: `sm`,
			variant: `outline`,
			onPress: () => r([`summit.jpg`, `fail-river.png`]),
			children: `Simulate two uploads, one failing`
		}) })]
	});
}
function ii() {
	let [e, t] = F.useState(``), [n, r] = F.useState(`all`);
	return {
		query: e,
		setQuery: t,
		folder: n,
		setFolder: r,
		items: F.useMemo(() => lr.filter((t) => t.name.toLowerCase().includes(e.toLowerCase()) && (n === `all` || (n === `favourites` ? t.id !== `dunes` : t.id === `dunes`))), [e, n])
	};
}
var ai = [
	{
		id: `all`,
		label: `All`,
		count: 4
	},
	{
		id: `favourites`,
		label: `Favourites`,
		count: 3
	},
	{
		id: `backgrounds`,
		label: `Backgrounds`,
		count: 1
	}
];
function oi() {
	let { query: e, setQuery: t, folder: n, setFolder: r, items: a } = ii(), [o, s] = F.useState([]);
	return K.jsx(ur, { children: (c) => K.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [K.jsx(on, {
			container: c,
			trigger: K.jsx(l, { children: `Open the library` }),
			title: `Media library`,
			description: `Choose the images for this page. Choices stay while you search.`,
			closeLabel: `Close`,
			cancelLabel: `Cancel`,
			chooseLabel: (e) => e === 0 ? `Choose` : e === 1 ? `Choose 1 image` : `Choose ${e} images`,
			countLabel: (e) => `${e} chosen`,
			gridLabel: `Images`,
			selectLabel: `Select`,
			items: a,
			onChoose: s,
			search: {
				label: `Search images`,
				placeholder: `Search by name`,
				value: e,
				onChange: t,
				clearLabel: `Clear search`
			},
			folders: {
				label: `Folder`,
				chips: ai,
				selected: n,
				onChange: r
			},
			upload: {
				buttonLabel: `Upload`,
				onFiles: () => void 0,
				acceptedFileTypes: [`image/*`]
			},
			brokenLabel: `Preview not available`,
			emptyState: K.jsx(p, {
				size: `sm`,
				icon: K.jsx(i, { name: `search.no-results` }),
				title: `No images match`,
				description: `Try another name or folder.`
			})
		}), K.jsx(`output`, {
			"aria-live": `polite`,
			className: `text-caption text-muted`,
			children: o.length === 0 ? `Nothing chosen yet.` : `Chosen: ${o.map((e) => e.name).join(`, `)}`
		})]
	}) });
}
function si() {
	let { query: e, setQuery: t, items: n } = ii(), [r, i] = F.useState(lr.slice(0, 3)), [a, o] = F.useState([]), [c, u] = F.useState(null), [d, f] = F.useState(!1), p = d && a.length === 0 ? `Choose a cover image.` : void 0;
	return K.jsx(ur, { children: (m) => K.jsxs(`form`, {
		className: `flex flex-col gap-5`,
		onSubmit: (e) => {
			e.preventDefault(), f(!0);
		},
		children: [
			K.jsx(ct, {
				label: `Cover image`,
				maxItems: 1,
				value: a,
				onChange: o,
				addLabel: `Choose image`,
				replaceLabel: `Replace image`,
				onAdd: () => u(`cover`),
				itemLabel: (e) => `Cover: ${e.name}`,
				removeLabel: (e) => `Remove ${e.name}`,
				isRequired: !0,
				requiredLabel: `required`,
				...p ? { errorMessage: p } : {},
				name: `cover`,
				container: m
			}),
			K.jsx(ct, {
				label: `Gallery`,
				description: `The first image opens the gallery. Drag or use the arrows to change the order.`,
				value: r,
				onChange: i,
				addLabel: `Add images`,
				onAdd: () => u(`gallery`),
				itemLabel: (e, t, n) => `Image ${t + 1} of ${n}: ${e.name}`,
				removeLabel: (e) => `Remove ${e.name}`,
				moveEarlierLabel: (e) => `Move ${e.name} earlier`,
				moveLaterLabel: (e) => `Move ${e.name} later`,
				movedLabel: (e, t, n) => `${e.name} is now ${t + 1} of ${n}`,
				editLabel: (e) => `Edit ${e.name}`,
				onEdit: () => void 0,
				dragLabel: (e) => `Drag ${e.name}`,
				name: `gallery`,
				container: m
			}),
			K.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-3`,
				children: [K.jsx(l, {
					type: `submit`,
					children: `Save page`
				}), d && !p ? K.jsx(s, {
					tone: `ok`,
					toneLabel: `Success`,
					title: `Images saved`,
					className: `flex-1`
				}) : null]
			}),
			K.jsx(on, {
				container: m,
				isOpen: c !== null,
				onOpenChange: (e) => {
					e || u(null);
				},
				title: c === `cover` ? `Choose a cover image` : `Add images to the gallery`,
				closeLabel: `Close`,
				cancelLabel: `Cancel`,
				chooseLabel: (e) => e === 0 ? `Choose` : `Choose ${e}`,
				countLabel: (e) => `${e} chosen`,
				gridLabel: `Images`,
				selectLabel: `Select`,
				selectionMode: c === `cover` ? `single` : `multiple`,
				items: n,
				search: {
					label: `Search images`,
					value: e,
					onChange: t
				},
				onChoose: (e) => {
					c === `cover` ? o(e.slice(0, 1)) : i((t) => [...t, ...e.filter((e) => !t.some((t) => t.id === e.id))]);
				}
			})
		]
	}) });
}
var ci = [
	{
		id: `free`,
		label: `Free`,
		ratio: null
	},
	{
		id: `square`,
		label: `Square 1:1`,
		ratio: 1
	},
	{
		id: `photo`,
		label: `Photo 3:2`,
		ratio: 1.5
	},
	{
		id: `wide`,
		label: `Wide 16:9`,
		ratio: 16 / 9
	},
	{
		id: `hero`,
		label: `Banner 12:5`,
		ratio: 2.4
	},
	{
		id: `portrait`,
		label: `Portrait 3:4`,
		ratio: .75
	}
];
function li() {
	let [e, t] = F.useState(null), [n, r] = F.useState(!1), [i, a] = F.useState(null), o = F.useRef(void 0);
	F.useEffect(() => () => clearTimeout(o.current), []);
	let s = (e) => {
		r(!0), t(null), o.current = setTimeout(() => {
			r(!1), t(e);
		}, 900);
	};
	return K.jsx(`div`, {
		ref: a,
		children: K.jsx(ce, {
			src: cr[0]?.src ?? ``,
			imageWidth: 1920,
			imageHeight: 1080,
			ratios: ci,
			previews: [
				{
					label: `Square`,
					ratio: 1
				},
				{
					label: `Banner`,
					ratio: 2.4
				},
				{
					label: `Portrait`,
					ratio: .75
				}
			],
			labels: {
				stage: `Image preview`,
				modes: `Tool`,
				crop: `Crop`,
				focal: `Focal point`,
				ratio: `Aspect ratio`,
				cropBox: `Crop frame`,
				cropBoxRole: `crop frame`,
				cropValueText: (e) => `From ${e.x}, ${e.y}, ${e.width} by ${e.height} pixels`,
				cropHint: `Drag the frame or its corners. Arrow keys move it, Shift with an arrow key resizes it.`,
				cropX: `Left edge`,
				cropY: `Top edge`,
				cropWidth: `Width`,
				cropHeight: `Height`,
				pixelUnit: `px`,
				applyCrop: `Apply crop`,
				resetCrop: `Reset`,
				focalHint: `Click the part of the image that must stay in every crop, or use the sliders.`,
				focalX: `Across`,
				focalY: `Down`,
				saveFocal: `Save focal point`,
				previews: `How it crops`,
				transform: `Rotate and flip`,
				rotateLeft: `Rotate left`,
				rotateRight: `Rotate right`,
				flipHorizontal: `Flip across`,
				flipVertical: `Flip upside down`
			},
			onApplyCrop: (e) => s({
				tone: `ok`,
				toneLabel: `Success`,
				message: `Cropped to ${e.width}×${e.height}. Smaller copies are being made again.`
			}),
			onSaveFocal: () => s({
				tone: `ok`,
				toneLabel: `Success`,
				message: `Focal point saved.`
			}),
			onRotate: () => s({
				tone: `danger`,
				toneLabel: `Error`,
				message: `The image could not be rotated: the original is read only. Upload a copy to edit it.`
			}),
			onFlip: () => s({
				tone: `warn`,
				toneLabel: `Warning`,
				message: `Flipped. The text in the image now reads backwards.`
			}),
			status: e,
			isBusy: n,
			busyLabel: `Working on the image`,
			container: i
		})
	});
}
var ui = [
	{
		id: `focal`,
		label: `Crop around the focal point`
	},
	{
		id: `cover`,
		label: `Fill and crop the centre`
	},
	{
		id: `contain`,
		label: `Fit inside, no crop`
	}
], di = [
	{
		id: `webp`,
		label: `WebP`
	},
	{
		id: `avif`,
		label: `AVIF`
	},
	{
		id: `jpeg`,
		label: `JPEG`
	},
	{
		id: `png`,
		label: `PNG`
	}
];
function ea() {
	let [e, t] = F.useState({
		name: `Banner`,
		width: 1920,
		height: 800,
		fit: `focal`,
		format: `jpeg`,
		quality: 82,
		maxKb: 300,
		requireAlt: !0,
		seoFilename: !0,
		keepTransparency: !0
	}), [n, r] = F.useState({}), [i, a] = F.useState(!1), o = e.keepTransparency && e.format === `jpeg` ? { keepTransparency: {
		tone: `warn`,
		message: `JPEG has no transparency, so the background turns white.`
	} } : {};
	return K.jsxs(`form`, {
		className: `flex flex-col gap-4`,
		onSubmit: (t) => {
			t.preventDefault();
			let n = {};
			e.name.trim() === `` && (n.name = `Give the preset a name.`), e.width < 16 && (n.width = `Use at least 16 pixels.`), r(n), a(Object.keys(n).length === 0);
		},
		children: [K.jsx(dn, {
			value: e,
			onChange: (e) => {
				t(e), a(!1);
			},
			labels: {
				name: `Name`,
				width: `Width in pixels`,
				height: `Height in pixels`,
				heightHint: `Leave empty to keep the proportions.`,
				fit: `Fit`,
				format: `Format`,
				quality: `Quality in percent`,
				qualityHint: `82 is a good balance.`,
				maxKb: `Largest file in kilobytes`,
				maxKbHint: `Quality drops until the file fits.`,
				rules: `Rules`,
				requireAlt: `Require alt text on upload`,
				seoFilename: `Readable file names`,
				keepTransparency: `Keep transparency`,
				optional: `(optional)`,
				pixelUnit: `px`,
				kilobyteUnit: `KB`,
				percentUnit: `%`
			},
			fitOptions: ui,
			formatOptions: di,
			errors: n,
			notes: o
		}), K.jsxs(`div`, {
			className: `flex flex-wrap items-center gap-3`,
			children: [K.jsx(l, {
				type: `submit`,
				children: `Save preset`
			}), K.jsx(`output`, {
				"aria-live": `polite`,
				className: `contents`,
				children: i ? K.jsx(s, {
					tone: `ok`,
					toneLabel: `Success`,
					title: `Preset saved`,
					className: `flex-1`
				}) : null
			})]
		})]
	});
}
var ta = {
	title: `Media`,
	status: `stable`,
	description: `Files and images: the library grid and its tiles, uploads, a picker dialog, an ordered image field for forms, crop and focal point, and the fields of an image preset. Built to WCAG 2.2 AA as a target: every tile, frame and marker has a keyboard and screen reader path, states are said in words with a glyph, and every layout reflows from 320px.`,
	pl: {
		title: `Media`,
		description: `Pliki i obrazy: siatka biblioteki i jej kafelki, przesyłanie, okno wyboru, uporządkowane pole obrazów do formularzy, kadrowanie i punkt ostrości oraz pola presetu obrazu. Budowane z celem WCAG 2.2 AA: każdy kafelek, ramka i znacznik ma ścieżkę dla klawiatury i czytnika ekranu, stany są wypowiedziane słowami ze znakiem, a każdy układ działa od 320 px.`
	},
	demos: [
		{
			name: `MediaGrid`,
			components: [`MediaGrid`],
			description: `The files of a folder as tiles or as a list, with selection for bulk actions, an action per file, drag to reorder and files dropped from the desktop. Pick it for any library view; use MediaTile alone for one file outside a list.`,
			usage: `<MediaGrid aria-label="Files in Holidays" items={files} view="grid"
  selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected}
  selectLabel="Select" onAction={openEditor}
  renderActions={(file) => <IconButton label={\`Edit \${file.name}\`} …/>}
  onMove={reorder} dragLabel={(file) => \`Drag \${file.name}\`}
  isLoading={loading} loadingLabel="Loading files"
  emptyState={<EmptyState title="This folder is empty" />} />`,
			accessibility: `A React Aria grid with one tab stop. Arrow keys move between tiles in both directions, typing a file name jumps to it, Space or the checkbox selects, Enter runs the action and Tab reaches the buttons inside the focused tile. Checkboxes are read as "Select" plus the file name. Dragging works with the pointer, with Enter on the drag handle and the arrow keys, and with screen readers. Loading is a busy status with skeleton tiles, the empty state says why it is empty, notices such as a missing alt text carry a word and a glyph, and selected tiles get a border as well as a tint. Tiles reflow from one column at 320px.`,
			pl: {
				description: `Pliki folderu jako kafelki albo lista, z zaznaczaniem do akcji zbiorczych, akcją na plik, przeciąganiem do zmiany kolejności i plikami upuszczanymi z pulpitu. Wybierz go dla każdego widoku biblioteki; do jednego pliku poza listą użyj samego MediaTile.`,
				accessibility: `Siatka React Aria z jednym przystankiem w kolejności Tab. Klawisze strzałek przesuwają między kafelkami w obu kierunkach, wpisanie nazwy pliku przeskakuje do niego, Spacja albo pole wyboru zaznacza, Enter uruchamia akcję, a Tab dociera do przycisków wewnątrz kafelka z fokusem. Pola wyboru są odczytywane jako „Select” i nazwa pliku. Przeciąganie działa wskaźnikiem, klawiszem Enter na uchwycie i klawiszami strzałek oraz z czytnikami ekranu. Ładowanie jest statusem zajętości z kafelkami-szkieletami, pusty stan mówi, dlaczego jest pusty, uwagi, takie jak brak tekstu alternatywnego, mają słowo i znak, a zaznaczone kafelki dostają ramkę, nie tylko podbarwienie. Kafelki układają się od jednej kolumny przy 320 px.`
			},
			render: () => K.jsx(ti, {})
		},
		{
			name: `MediaTile`,
			components: [`MediaTile`],
			description: `One file: a thumbnail or the glyph of its kind, the name, the size and a notice. Use it alone in a sidebar or a detail view; MediaGrid uses it for every tile.`,
			usage: `<MediaTile file={{ id: 1, name: 'harbour.webp', kind: 'image', kindLabel: 'Image',
  src, alt: 'Hills over a calm bay', details: '182 KB · 1920×1080',
  notice: { tone: 'warn', label: 'No alt text' } }}
  brokenLabel="Preview not available"
  actions={<Button size="sm" variant="outline">Edit</Button>} />`,
			accessibility: `The thumbnail uses the file alt text, or none for decorative images, so the name is not read twice. A thumbnail that fails to load becomes a named placeholder in the danger tone. Long names wrap onto two lines and stay whole for screen readers. Buttons stay visible instead of appearing on hover, and the selected state is a border and a checked box, not a colour.`,
			pl: {
				description: `Jeden plik: miniatura albo znak jego rodzaju, nazwa, rozmiar i uwaga. Użyj go osobno w panelu bocznym albo widoku szczegółów; MediaGrid używa go dla każdego kafelka.`,
				accessibility: `Miniatura używa tekstu alternatywnego pliku, albo żadnego dla obrazów dekoracyjnych, więc nazwa nie jest odczytywana dwa razy. Miniatura, która się nie załaduje, staje się nazwanym zastępnikiem w tonie niebezpieczeństwa. Długie nazwy zawijają się do dwóch linii i zostają w całości dla czytników ekranu. Przyciski są widoczne zamiast pojawiać się po najechaniu, a stan zaznaczenia to ramka i zaznaczone pole, a nie kolor.`
			},
			render: () => K.jsx(ei, {})
		},
		{
			name: `ImagePlaceholder`,
			components: [`ImagePlaceholder`],
			description: `The box that stands in for a missing, loading or broken image, and for files with no picture. Pick it wherever an image may be absent, so the layout never jumps.`,
			usage: `<ImagePlaceholder kind="pdf" label="PDF" />
<ImagePlaceholder state="loading" label="Loading image" />
<ImagePlaceholder state="error" label="Image could not load"
  action={<Button size="sm" variant="outline" onPress={retry}>Try again</Button>} />`,
			accessibility: `With a label it is an image with that name, and the description is linked to it; without one it is hidden. Loading is marked busy and its pulse stops under reduced motion. The error state shows a broken picture glyph and words, and becomes a group when it holds an action.`,
			pl: {
				description: `Pole, które zastępuje brakujący, ładujący się albo uszkodzony obraz oraz pliki bez obrazu. Wybierz je wszędzie tam, gdzie obrazu może nie być, aby układ nigdy nie skakał.`,
				accessibility: `Z label jest obrazem o tej nazwie, a opis jest z nim powiązany; bez niego jest ukryte. Ładowanie jest oznaczone jako zajęte, a jego pulsowanie zatrzymuje się przy ograniczonym ruchu. Stan błędu pokazuje znak uszkodzonego obrazu i słowa, a gdy zawiera akcję, staje się grupą.`
			},
			render: () => K.jsx(dr, {})
		},
		{
			name: `UploadDropzone`,
			components: [`UploadDropzone`],
			description: `Where files are added: a picker button, a drop area and the list of running uploads with progress and status. Use it on library pages; FileInput in forms keeps files with the form instead.`,
			usage: `<UploadDropzone title="Upload files" buttonLabel="Choose files" dropLabel="or drop files here"
  description="JPEG, PNG or PDF, up to 20 MB each" acceptedFileTypes={['image/*', '.pdf']}
  maxFileSize={20_000_000} rejectedMessage={(files) => \`Left out: \${names(files)}\`}
  onFiles={upload} uploads={uploads} statusLabels={statusLabels}
  onRetry={retry} retryLabel={(item) => \`Retry \${item.name}\`} />`,
			accessibility: `The drop area is a React Aria drop zone: keyboard and screen reader users can drop into it and paste a copied file while it has focus. The picker button is described by the accepted types. Each upload is a named progress bar with its status in words and a glyph. A finished upload is announced politely and a failed one at once, with its reason; progress itself is not announced, so it never talks over the page. Rejected files are listed in a warning that stays, and nothing leaves the list on its own.`,
			pl: {
				description: `Miejsce dodawania plików: przycisk wyboru, obszar upuszczania i lista trwających przesyłań z postępem i statusem. Użyj go na stronach biblioteki; FileInput w formularzach zatrzymuje pliki razem z formularzem.`,
				accessibility: `Obszar upuszczania jest strefą upuszczania React Aria: użytkownicy klawiatury i czytników ekranu mogą upuszczać do niej i wklejać skopiowany plik, gdy ma fokus. Przycisk wyboru jest opisany przez akceptowane typy. Każde przesyłanie jest nazwanym paskiem postępu ze statusem słowami i znakiem. Zakończone przesyłanie jest ogłaszane w trybie polite, a nieudane od razu, z powodem; sam postęp nie jest ogłaszany, więc nigdy nie przekrzykuje strony. Odrzucone pliki są wymienione w ostrzeżeniu, które zostaje, i nic nie znika z listy samo.`
			},
			render: () => K.jsx(ri, {})
		},
		{
			name: `MediaPicker`,
			components: [`MediaPicker`],
			description: `A dialog for choosing one or more files from the library, with search, folders and upload. Use it behind an ImageField or any "choose an image" button.`,
			usage: `<MediaPicker trigger={<Button>Open the library</Button>} title="Media library"
  closeLabel="Close" cancelLabel="Cancel" gridLabel="Images" selectLabel="Select"
  chooseLabel={(n) => \`Choose \${n}\`} countLabel={(n) => \`\${n} chosen\`}
  items={files} onChoose={setChosen}
  search={{ label: 'Search images', value: query, onChange: setQuery }}
  folders={{ label: 'Folder', chips, selected: folder, onChange: setFolder }} />`,
			accessibility: `A modal dialog named by its title: focus moves in and is held there, Escape and the close button leave it, and focus returns to the trigger. On a phone it rises from the bottom as a sheet, with the actions in a footer that never scrolls away. Choices survive a search or a folder change, the count is announced, and the choose button stays disabled until something is chosen. In single mode a click or Enter on a tile chooses it at once, and its checkbox only selects it. A load error is an assertive alert with a way to retry.`,
			pl: {
				description: `Okno wyboru jednego lub kilku plików z biblioteki, z wyszukiwaniem, folderami i przesyłaniem. Użyj go za ImageField albo dowolnym przyciskiem „wybierz obraz”.`,
				accessibility: `Okno dialogowe modalne nazwane swoim tytułem: fokus wchodzi do niego i jest w nim zatrzymany, Escape i przycisk zamknięcia z niego wychodzą, a fokus wraca na element otwierający. Na telefonie wysuwa się od dołu jako arkusz, z akcjami w stopce, która nigdy nie ucieka z widoku. Wybory przetrwają wyszukiwanie albo zmianę folderu, liczba jest ogłaszana, a przycisk wyboru jest wyłączony, dopóki coś nie zostanie wybrane. W trybie pojedynczym kliknięcie albo Enter na kafelku wybiera go od razu, a jego pole wyboru tylko zaznacza. Błąd ładowania jest komunikatem typu assertive z możliwością ponowienia.`
			},
			render: () => K.jsx(oi, {})
		},
		{
			name: `ImageField`,
			components: [`ImageField`],
			description: `A form field holding images from the library in order, such as a cover or a gallery. Pick it whenever a form saves image references; pair it with MediaPicker to add.`,
			usage: "<ImageField label=\"Gallery\" value={images} onChange={setImages}\n  addLabel=\"Add images\" onAdd={openPicker} name=\"gallery\"\n  itemLabel={(file, i, n) => `Image ${i + 1} of ${n}: ${file.name}`}\n  removeLabel={(file) => `Remove ${file.name}`}\n  moveEarlierLabel={(file) => `Move ${file.name} earlier`}\n  moveLaterLabel={(file) => `Move ${file.name} later`}\n  movedLabel={(file, i, n) => `${file.name} is now ${i + 1} of ${n}`}\n  errorMessage={error} />",
			accessibility: `A fieldset named by its label. Each image is a grid row named with its position, and its buttons are reached with Tab. Moving announces the new position and keeps focus on a move button even at the ends; removing moves focus to the next image or the add button. Drag handles add keyboard and screen reader dragging. An error is linked to the add button with aria-describedby and aria-invalid and the list gets a dashed outline, so it shows without colour too. Use requiredLabel so "required" is read.`,
			pl: {
				description: `Pole formularza przechowujące obrazy z biblioteki w kolejności, na przykład okładkę albo galerię. Wybierz je zawsze, gdy formularz zapisuje odwołania do obrazów; do dodawania połącz je z MediaPicker.`,
				accessibility: `Zestaw pól nazwany swoją etykietą. Każdy obraz jest wierszem siatki nazwanym razem z jego pozycją, a jego przyciski osiąga się klawiszem Tab. Przesunięcie ogłasza nową pozycję i zostawia fokus na przycisku przesunięcia nawet na końcach; usunięcie przenosi fokus na następny obraz albo przycisk dodawania. Uchwyty przeciągania dodają przeciąganie z klawiatury i czytnika ekranu. Błąd jest powiązany z przyciskiem dodawania przez aria-describedby i aria-invalid, a lista dostaje przerywany obrys, więc widać go także bez koloru. Użyj requiredLabel, aby odczytywane było „wymagane”.`
			},
			render: () => K.jsx(si, {})
		},
		{
			name: `ImageEditor`,
			components: [`ImageEditor`],
			description: `Crop and focal point for one image, with optional rotate and flip. Use it in a dialog or a side panel when an image has to fit fixed shapes; the app does the actual image work through the callbacks.`,
			usage: `<ImageEditor src={url} imageWidth={1920} imageHeight={1080} ratios={ratios}
  labels={labels} previews={[{ label: 'Square', ratio: 1 }]}
  onApplyCrop={crop} onSaveFocal={saveFocal} onRotate={rotate}
  status={result} isBusy={working} busyLabel="Working on the image" />`,
			accessibility: `The crop frame is one tab stop, a slider that screen readers pass the arrow keys to: arrows move it, Shift and arrows resize it, and its position is read as words from cropValueText. Number boxes set the exact edges and size, and two sliders set the focal point, so nothing needs a pointer. Corners have 24px targets. Outcomes appear in words with a glyph: errors are announced at once and others politely, and they stay until replaced. The tools sit beside the preview when the editor is wide and under it otherwise; frame lines keep a contrasting edge on any image and use the system highlight in forced colours.`,
			pl: {
				description: `Kadrowanie i punkt ostrości dla jednego obrazu, z opcjonalnym obrotem i odbiciem. Użyj go w oknie dialogowym albo panelu bocznym, gdy obraz musi pasować do stałych kształtów; faktyczną pracę na obrazie wykonuje aplikacja przez wywołania zwrotne.`,
				accessibility: `Ramka kadru jest jednym przystankiem w kolejności Tab, suwakiem, któremu czytniki ekranu przekazują klawisze strzałek: strzałki ją przesuwają, Shift ze strzałkami zmienia rozmiar, a jej pozycja jest odczytywana słowami z cropValueText. Pola liczbowe ustawiają dokładne krawędzie i rozmiar, a dwa suwaki ustawiają punkt ostrości, więc nic nie wymaga wskaźnika. Cele w rogach mają 24 px. Wyniki pojawiają się słowami ze znakiem: błędy są ogłaszane od razu, a pozostałe w trybie polite, i zostają do zastąpienia. Narzędzia leżą obok podglądu, gdy edytor jest szeroki, a pod nim w przeciwnym razie; linie ramki zachowują kontrastową krawędź na dowolnym obrazie i używają wyróżnienia systemowego w trybie wymuszonych kolorów.`
			},
			render: () => K.jsx(li, {})
		},
		{
			name: `PresetFields`,
			components: [`PresetFields`],
			description: `The fields of one image preset: name, size, fit, format, quality, weight limit and rules. Use it in the form that creates or edits a preset.`,
			usage: `<PresetFields value={preset} onChange={setPreset} labels={labels}
  fitOptions={fits} formatOptions={formats}
  errors={{ name: 'Give the preset a name.' }}
  notes={{ keepTransparency: { tone: 'warn', message: 'JPEG has no transparency.' } }} />`,
			accessibility: `Every field has a visible label, and optional ones say so in words. Number boxes step with the arrow keys and read the value in the reader locale; units are shown and named in the labels. Errors are linked with aria-describedby and set aria-invalid; notes that do not block, such as the JPEG warning, carry a glyph and words. The grid goes from one column on a phone to four on a wide screen.`,
			pl: {
				description: `Pola jednego presetu obrazu: nazwa, rozmiar, dopasowanie, format, jakość, limit wagi i reguły. Użyj ich w formularzu, który tworzy albo edytuje preset.`,
				accessibility: `Każde pole ma widoczną etykietę, a opcjonalne mówią o tym słowami. Pola liczbowe zmieniają wartość klawiszami strzałek i odczytują ją w ustawieniach regionalnych czytelnika; jednostki są pokazane i nazwane w etykietach. Błędy są powiązane przez aria-describedby i ustawiają aria-invalid; uwagi, które nie blokują, takie jak ostrzeżenie o JPEG, mają znak i słowa. Siatka przechodzi z jednej kolumny na telefonie do czterech na szerokim ekranie.`
			},
			render: () => K.jsx(ea, {})
		}
	]
};
export { or as t };
