import { $a as e, $i as t, $n as n, An as r, Bn as i, Bt as a, Dr as o, Et as s, Fa as c, G as l, Ga as u, Gi as d, Gn as f, Gr as p, Ha as m, Hi as h, Ho as g, Hr as _, Ht as v, Ia as y, In as b, Ji as x, Jo as S, Jt as C, Kn as w, Lr as T, Ma as E, Mr as D, Mt as ee, Na as O, Oa as te, Pa as k, Ps as A, Q as j, Qn as M, Qt as ne, Ra as re, Rn as N, Ro as ie, Rt as ae, Sr as P, Ss as oe, To as se, Ts as ce, Vn as le, W as ue, Wi as F, Wo as de, Xi as fe, Xn as pe, Xo as me, Y as I, Yo as he, Yr as ge, Zn as _e, _ as ve, _a as ye, _r as be, _s as xe, _t as L, ao as Se, ba as Ce, bs as we, co as Te, ct as Ee, d as De, dr as Oe, ds as ke, ei as Ae, fa as je, fi as Me, fn as Ne, ft as R, ga as Pe, gi as z, gr as B, h as Fe, ho as Ie, hs as Le, ht as Re, io as ze, it as Be, ja as Ve, js as V, ks as He, l as Ue, lo as We, ls as Ge, lt as Ke, mo as qe, nn as Je, oa as Ye, oi as Xe, on as H, or as Ze, os as Qe, ot as $e, pa as et, ps as tt, pt as nt, q as U, qa as rt, qn as W, ro as it, si as at, sr as ot, st, ti as G, ts as K, tt as ct, us as lt, vn as ut, vs as dt, wi as ft, wr as pt, ws as mt, xa as ht, xn as q, yr as J, ys as gt, zi as _t } from "./editor-view-B25fZVOj-CugWohfN.js";
import { $ as vt, $t as yt, A as bt, At as xt, B as St, Bt as Ct, C as wt, Cn as Tt, Ct as Et, D as Dt, Dn as Ot, Dt as kt, E as At, En as jt, Et as Mt, F as Nt, Ft as Pt, G as Ft, Gt as It, H as Lt, Ht as Rt, I as zt, It as Bt, J as Vt, Jt as Ht, K as Ut, Kt as Wt, L as Gt, Lt as Kt, M as qt, Mt as Jt, N as Yt, Nt as Xt, O as Zt, Ot as Qt, P as Y, Pt as $t, Q as en, Qt as tn, R as nn, Rt as rn, S as an, Sn as on, St as sn, T as cn, Tn as ln, Tt as un, U as dn, Ut as fn, V as pn, Vt as mn, W as hn, Wt as gn, X as _n, Xt as vn, Y as yn, Yt as bn, Z as xn, Zt as Sn, _ as Cn, _n as wn, _t as Tn, a as En, an as Dn, at as On, b as kn, bn as An, bt as jn, c as Mn, cn as X, ct as Nn, d as Pn, dn as Fn, dt as In, en as Ln, et as Rn, f as zn, fn as Bn, ft as Vn, g as Hn, gn as Un, gt as Wn, h as Gn, hn as Kn, ht as qn, i as Jn, in as Yn, it as Xn, j as Zn, jt as Qn, k as $n, kt as er, l as tr, ln as nr, lt as rr, m as ir, mn as ar, mt as or, n as sr, nn as cr, nt as lr, o as ur, on as dr, ot as fr, p as pr, pn as mr, pt as hr, q as gr, qt as _r, r as vr, rn as Z, rt as yr, s as Q, sn as br, st as xr, t as Sr, tn as Cr, tt as wr, u as Tr, un as Er, ut as Dr, v as Or, vn as kr, vt as Ar, w as jr, wn as Mr, wt as Nr, x as Pr, xn as Fr, xt as Ir, y as Lr, yn as Rr, yt as zr, z as Br, zt as Vr } from "./standalone-Cmf_PGXY-CKUFb_on.js";
import { t as Hr } from "./document-unload-guard-DpQ0XVmt-B_lDsPGr.js";
import { D as $, S as Ur, a as Wr, f as Gr, l as Kr, p as qr, u as Jr, w as Yr, x as Xr } from "./inspector-layout-Btt2PqcF-B71w1UdR.js";
import { $ as Zr, B as Qr, E as $r, G as ei, I as ti, K as ni, R as ri, Y as ii, a as ai, g as oi, j as si, nt as ci, o as li, q as ui, s as di, v as fi } from "./editor-runtime-DDZ3MGhN-DfQG4jg3.js";
// ../packages/print-studio/dist/es/designer-shell-BQ6qzRdt.js
var pi = {
	get data() {
		return J("designer.types.data");
	},
	get edit() {
		return J("designer.types.edit");
	},
	get export() {
		return J("designer.types.export");
	},
	get file() {
		return J("designer.types.file");
	},
	get help() {
		return J("designer.types.help");
	},
	get layout() {
		return J("designer.types.layout");
	},
	get page() {
		return J("designer.types.page");
	},
	get view() {
		return J("designer.types.view");
	}
};
function mi(e) {
	let t = e.store(), n = O(() => [{
		exact: !1,
		run: () => t.view.setSpacePanning(!0),
		shortcut: "Space"
	}, ...e.commands.list().map((t) => ({
		preventDefault: t.preventDefault,
		run: (n) => {
			e.commands.dispatch(t.id, n);
		},
		shortcut: t.shortcut ?? []
	}))]), { space: r } = mr(n, { filter: i });
	function i(n) {
		if (t.tutorial.phase === "running") return !1;
		let r = n.target, i = e.root?.();
		return i && (!(r instanceof Node) || !i.contains(r)) ? !1 : !(r instanceof HTMLElement && ([
			"INPUT",
			"SELECT",
			"TEXTAREA"
		].includes(r.tagName) || r.isContentEditable || r.closest("[contenteditable]:not([contenteditable=\"false\"])") !== null) || Array.from((i ?? document).querySelectorAll("[data-dialog-host]")).some((e) => e.getClientRects().length > 0));
	}
	G(r, (e) => {
		e || t.view.setSpacePanning(!1);
	}, { flush: "sync" }), at(() => t.view.setSpacePanning(!1));
}
var hi = 200;
function gi(e, t, n, r) {
	var i = -1, a = yt, o = !0, s = e.length, c = [], l = t.length;
	if (!s) return c;
	n && (t = cr(t, Sn(n))), r ? (a = Ct, o = !1) : t.length >= hi && (a = fn, o = !1, t = new gn(t));
	e: for (; ++i < s;) {
		var u = e[i], d = n == null ? u : n(u);
		if (u = r || u !== 0 ? u : 0, o && d === d) {
			for (var f = l; f--;) if (t[f] === d) continue e;
			c.push(u);
		} else a(t, d, r) || c.push(u);
	}
	return c;
}
var _i = tn(function(e, t) {
	return mn(e) ? gi(e, Ht(t, 1, mn, !0)) : [];
}), vi = 0;
function yi(e) {
	var t = ++vi;
	return vn(e) + t;
}
function bi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function xi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? bi(Object(n), !0).forEach(function(t) {
			xr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : bi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Si = {
	tag: "svg",
	attrs: {
		fill: "none",
		viewBox: "0 0 24 24",
		width: "1em",
		height: "1em"
	},
	children: [{
		tag: "path",
		attrs: {
			id: "caret-right-small",
			fill: "props.strokeColor1",
			d: "M14.9999 12L9.49988 6.5L9.49988 17.5L14.9999 12Z"
		}
	}]
}, Ci = h({
	name: "CaretRightSmallIcon",
	props: {
		size: { type: String },
		onClick: { type: Function },
		fillColor: { type: [Array, String] },
		strokeColor: { type: [Array, String] },
		strokeWidth: { type: Number }
	},
	setup(e, t) {
		var { attrs: n } = t, r = Le, i = (r ? r() : `${S()?.uid ?? "unknown"}`).replace(/[^a-zA-Z0-9_]/g, ""), a = O(() => e.size), o = O(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), s = O(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[1] ?? e.strokeColor[0] : e.strokeColor : "currentColor"), c = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), l = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[1] ?? e.fillColor[0] : e.fillColor : "transparent"), u = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), { className: d, style: f } = On(a), p = O(() => [
			"t-icon",
			"t-icon-caret-right-small",
			d.value
		]), m = O(() => xi(xi({ fill: "none" }, f.value), n.style)), h = O(() => ({
			class: p.value,
			style: m.value,
			onClick: (t) => e.onClick?.call(e, { e: t }),
			strokeColor1: o.value,
			strokeColor2: s.value,
			fillColor1: c.value,
			fillColor2: l.value,
			strokeWidth: e.strokeWidth || 2,
			filledColor: u.value,
			iconId: "caret-right-small",
			overlapMaskInstanceId: i
		}));
		return () => fr(Si, h.value);
	}
});
function wi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ti(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? wi(Object(n), !0).forEach(function(t) {
			xr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : wi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Ei = {
	tag: "svg",
	attrs: {
		fill: "none",
		viewBox: "0 0 24 24",
		width: "1em",
		height: "1em"
	},
	children: [{
		tag: "defs",
		attrs: {},
		children: [{
			tag: "mask",
			attrs: {
				id: "props.overlapMaskId_fill1",
				maskUnits: "userSpaceOnUse",
				maskContentUnits: "userSpaceOnUse",
				"mask-type": "luminance",
				x: "0",
				y: "0",
				width: "24",
				height: "24"
			},
			children: [
				{
					tag: "rect",
					attrs: {
						x: "0",
						y: "0",
						width: "24",
						height: "24",
						fill: "#fff"
					}
				},
				{
					tag: "path",
					attrs: {
						stroke: "#000",
						d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
						strokeLinecap: "square",
						strokeWidth: "props.strokeWidth",
						fill: "none"
					}
				},
				{
					tag: "path",
					attrs: {
						stroke: "#000",
						d: "M16.5 9L10.5 15L7.5 12",
						strokeLinecap: "square",
						strokeWidth: "props.strokeWidth",
						fill: "none"
					}
				}
			]
		}]
	}, {
		tag: "g",
		attrs: { id: "check-circle" },
		children: [
			{
				tag: "path",
				attrs: {
					id: "fill1",
					fill: "props.fillColor1",
					d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
					mask: "props.overlapMaskUrl_fill1"
				}
			},
			{
				tag: "path",
				attrs: {
					id: "stroke1",
					stroke: "props.strokeColor1",
					d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
					strokeLinecap: "square",
					strokeWidth: "props.strokeWidth"
				}
			},
			{
				tag: "path",
				attrs: {
					id: "stroke2",
					stroke: "props.strokeColor2",
					d: "M16.5 9L10.5 15L7.5 12",
					strokeLinecap: "square",
					strokeWidth: "props.strokeWidth"
				}
			}
		]
	}]
}, Di = h({
	name: "CheckCircleIcon",
	props: {
		size: { type: String },
		onClick: { type: Function },
		fillColor: { type: [Array, String] },
		strokeColor: { type: [Array, String] },
		strokeWidth: { type: Number }
	},
	setup(e, t) {
		var { attrs: n } = t, r = Le, i = (r ? r() : `${S()?.uid ?? "unknown"}`).replace(/[^a-zA-Z0-9_]/g, ""), a = O(() => e.size), o = O(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), s = O(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[1] ?? e.strokeColor[0] : e.strokeColor : "currentColor"), c = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), l = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[1] ?? e.fillColor[0] : e.fillColor : "transparent"), u = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), { className: d, style: f } = On(a), p = O(() => [
			"t-icon",
			"t-icon-check-circle",
			d.value
		]), m = O(() => Ti(Ti({ fill: "none" }, f.value), n.style)), h = O(() => ({
			class: p.value,
			style: m.value,
			onClick: (t) => e.onClick?.call(e, { e: t }),
			strokeColor1: o.value,
			strokeColor2: s.value,
			fillColor1: c.value,
			fillColor2: l.value,
			strokeWidth: e.strokeWidth || 2,
			filledColor: u.value,
			iconId: "check-circle",
			overlapMaskInstanceId: i
		}));
		return () => fr(Ei, h.value);
	}
});
function Oi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ki(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Oi(Object(n), !0).forEach(function(t) {
			xr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Oi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Ai = {
	tag: "svg",
	attrs: {
		fill: "none",
		viewBox: "0 0 24 24",
		width: "1em",
		height: "1em"
	},
	children: [{
		tag: "defs",
		attrs: {},
		children: [{
			tag: "mask",
			attrs: {
				id: "props.overlapMaskId_fill1",
				maskUnits: "userSpaceOnUse",
				maskContentUnits: "userSpaceOnUse",
				"mask-type": "luminance",
				x: "0",
				y: "0",
				width: "24",
				height: "24"
			},
			children: [
				{
					tag: "rect",
					attrs: {
						x: "0",
						y: "0",
						width: "24",
						height: "24",
						fill: "#fff"
					}
				},
				{
					tag: "path",
					attrs: {
						stroke: "#000",
						d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
						strokeLinecap: "square",
						strokeWidth: "props.strokeWidth",
						fill: "none"
					}
				},
				{
					tag: "path",
					attrs: {
						stroke: "#000",
						d: "M12 16.5L12 11M12 7.5L11.9961 7.5L11.9961 7.49609L12 7.49609L12 7.5Z",
						strokeLinecap: "square",
						strokeWidth: "props.strokeWidth",
						fill: "none"
					}
				}
			]
		}]
	}, {
		tag: "g",
		attrs: { id: "info-circle" },
		children: [
			{
				tag: "path",
				attrs: {
					id: "fill1",
					fill: "props.fillColor1",
					d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
					mask: "props.overlapMaskUrl_fill1"
				}
			},
			{
				tag: "path",
				attrs: {
					id: "stroke1",
					stroke: "props.strokeColor1",
					d: "M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z",
					strokeLinecap: "square",
					strokeWidth: "props.strokeWidth"
				}
			},
			{
				tag: "path",
				attrs: {
					id: "stroke2",
					stroke: "props.strokeColor2",
					d: "M12 16.5L12 11M12 7.5L11.9961 7.5L11.9961 7.49609L12 7.49609L12 7.5Z",
					strokeLinecap: "square",
					strokeWidth: "props.strokeWidth"
				}
			}
		]
	}]
}, ji = h({
	name: "InfoCircleIcon",
	props: {
		size: { type: String },
		onClick: { type: Function },
		fillColor: { type: [Array, String] },
		strokeColor: { type: [Array, String] },
		strokeWidth: { type: Number }
	},
	setup(e, t) {
		var { attrs: n } = t, r = Le, i = (r ? r() : `${S()?.uid ?? "unknown"}`).replace(/[^a-zA-Z0-9_]/g, ""), a = O(() => e.size), o = O(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), s = O(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[1] ?? e.strokeColor[0] : e.strokeColor : "currentColor"), c = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), l = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[1] ?? e.fillColor[0] : e.fillColor : "transparent"), u = O(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), { className: d, style: f } = On(a), p = O(() => [
			"t-icon",
			"t-icon-info-circle",
			d.value
		]), m = O(() => ki(ki({ fill: "none" }, f.value), n.style)), h = O(() => ({
			class: p.value,
			style: m.value,
			onClick: (t) => e.onClick?.call(e, { e: t }),
			strokeColor1: o.value,
			strokeColor2: s.value,
			fillColor1: c.value,
			fillColor2: l.value,
			strokeWidth: e.strokeWidth || 2,
			filledColor: u.value,
			iconId: "info-circle",
			overlapMaskInstanceId: i
		}));
		return () => fr(Ai, h.value);
	}
}), Mi = {
	closeBtn: {
		type: [
			String,
			Boolean,
			Function
		],
		default: void 0
	},
	content: { type: [String, Function] },
	duration: {
		type: Number,
		default: 3e3
	},
	icon: {
		type: [Boolean, Function],
		default: !0
	},
	theme: {
		type: String,
		default: "info",
		validator: function(e) {
			return !e || [
				"info",
				"success",
				"warning",
				"error",
				"question",
				"loading"
			].includes(e);
		}
	},
	onClose: Function,
	onCloseBtnClick: Function,
	onDurationEnd: Function
}, Ni = "32px", Pi = [
	"info",
	"success",
	"warning",
	"error",
	"question",
	"loading"
], Fi = Object.keys({
	center: {
		left: "50%",
		top: "50%",
		transform: "translateX(-50%) translateY(-50%)"
	},
	left: {
		left: Ni,
		top: "50%",
		transform: "translateY(-50%)"
	},
	bottom: {
		bottom: Ni,
		left: "50%",
		transform: "translateX(-50%)"
	},
	right: {
		right: Ni,
		top: "50%",
		transform: "translateY(-50%)"
	},
	top: {
		top: Ni,
		left: "50%",
		transform: "translateX(-50%)"
	},
	"top-left": {
		left: Ni,
		top: Ni
	},
	"top-right": {
		right: Ni,
		top: Ni
	},
	"bottom-left": {
		left: Ni,
		bottom: Ni
	},
	"bottom-right": {
		right: Ni,
		bottom: Ni
	}
}), Ii = {
	duration: 200,
	easing: "linear"
};
function Li(e, t) {
	for (var n = Object.keys(t), r = 0; r < n.length; r += 1) {
		var i = n[r];
		e.style[i] = t[i];
	}
}
function Ri(e, t, n) {
	return Fi.includes(e) ? [
		"top-left",
		"left",
		"bottom-left"
	].includes(e) ? [{
		opacity: 0,
		marginLeft: `-${t}px`
	}, {
		opacity: 1,
		marginLeft: "0"
	}] : [
		"top-right",
		"right",
		"bottom-right"
	].includes(e) ? [{
		opacity: 0,
		marginRight: `-${t}px`
	}, {
		opacity: 1,
		marginRight: "0"
	}] : ["top", "center"].includes(e) ? [{
		opacity: 0,
		marginTop: `-${n}px`
	}, {
		opacity: 1,
		marginTop: "0"
	}] : ["bottom"].includes(e) ? [{
		opacity: 0,
		transform: `translate3d(0, ${n}px, 0)`
	}, {
		opacity: 1,
		transform: "translate3d(0, 0, 0)"
	}] : null : null;
}
function zi(e, t) {
	return Fi.includes(e) ? [
		"bottom-left",
		"bottom",
		"bottom-right"
	].includes(e) ? [{
		opacity: 1,
		marginTop: "0px"
	}, {
		opacity: 0,
		marginTop: `${t}px`
	}] : [{
		opacity: 1,
		marginTop: "0px"
	}, {
		opacity: 0,
		marginTop: `-${t}px`
	}] : null;
}
function Bi(e, t) {
	var n;
	if (e) {
		var r = Ri(t, e?.offsetWidth || 0, e?.offsetHeight || 0);
		r && (Li(e, r[r.length - 1]), (n = e.animate) == null || n.call(e, r, Ii));
	}
}
function Vi(e, t, n) {
	if (e) {
		var r = zi(t, e.offsetHeight || 0);
		if (!r) n();
		else {
			Li(e, r[r.length - 1]);
			var i = e.animate && e.animate(r, Ii);
			i ? i.onfinish = function() {
				e.style.display = "none", n();
			} : (e.style.display = "none", n());
		}
	}
}
function Hi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ui(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Hi(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Hi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Wi = h({
	name: "TMessage",
	props: Ui(Ui({}, Mi), {}, {
		placement: String,
		className: String
	}),
	setup: function(e, t) {
		var n = t.slots, r = t.expose, i = Ar("message"), a = qn({
			InfoCircleFilledIcon: xn,
			CheckCircleFilledIcon: yr,
			ErrorCircleFilledIcon: vt,
			HelpCircleFilledIcon: en,
			CloseIcon: Rn
		}), o = a.InfoCircleFilledIcon, s = a.CheckCircleFilledIcon, c = a.ErrorCircleFilledIcon, l = a.HelpCircleFilledIcon, u = a.CloseIcon, d = Ar(), f = sn(), p = In(), m = F(null), h = F(null), g = O(function() {
			var t = {};
			return Pi.forEach(function(n) {
				return t[`${d.value}-is-${n}`] = e.theme === n;
			}), [
				i.value,
				t,
				Z({}, `${d.value}-is-closable`, e.closeBtn || n.closeBtn),
				e.className
			];
		}), _ = function(t) {
			var n, r;
			(n = e.onClose) == null || n.call(e, {
				trigger: "close-click",
				e: t
			}), (r = e.onCloseBtnClick) == null || r.call(e, { e: t });
		}, v = function() {
			e.duration && clearTimeout(h.value);
		}, y = function() {
			e.duration && (h.value = Number(setTimeout(function() {
				v(), Vi(m.value, e.placement, function() {
					var t, n;
					(t = e.onClose) == null || t.call(e, { trigger: "duration-end" }), (n = e.onDurationEnd) == null || n.call(e);
				});
			}, e.duration)));
		}, b = function() {
			var e = q(u, null, null);
			return q("span", {
				class: `${i.value}__close`,
				onClick: _
			}, [f("closeBtn", e)]);
		}, x = function() {
			if (e.icon !== !1) {
				if (Ln(e.icon)) return e.icon(N);
				if (n.icon) return n.icon(null);
				var t = {
					info: o,
					success: s,
					warning: c,
					error: c,
					question: l,
					loading: rr
				}[e.theme];
				return q(t, null, null);
			}
		};
		return je(function() {
			e.duration && y();
		}), qe(function() {
			Bi(m.value, e.placement);
		}), r({ close: _ }), function() {
			return q("div", {
				ref: m,
				class: g.value,
				onMouseenter: v,
				onMouseleave: y
			}, [
				x(),
				p("content", "default"),
				b()
			]);
		};
	}
}), Gi = {
	default: { type: Function },
	destroyOnHide: {
		type: Boolean,
		default: !0
	},
	disabled: Boolean,
	draggable: {
		type: Boolean,
		default: !0
	},
	label: { type: [String, Function] },
	lazy: Boolean,
	panel: { type: [String, Function] },
	removable: Boolean,
	value: { type: [String, Number] },
	onRemove: Function
}, Ki = h({
	name: "TTabPanel",
	props: Gi,
	setup: function(e) {
		var t = Ar("tab-panel"), n = Dr().STATUS, r = In();
		hr();
		var i = Oe("tabs"), a = O(function() {
			return e.value === i.value.value;
		}), o = F(!e.lazy || a.value);
		G(a, function() {
			a.value ? o.value ||= !0 : e.destroyOnHide && (o.value = !1);
		}, { immediate: !0 });
		var s = O(function() {
			return [t.value, Z({}, n.value.hidden, !a.value)];
		});
		return function() {
			return o.value ? q("div", {
				key: e.value,
				class: s.value
			}, [r("default", "panel")]) : null;
		};
	}
}), qi = {
	action: { type: [String, Function] },
	addable: Boolean,
	disabled: Boolean,
	dragSort: Boolean,
	list: { type: Array },
	placement: {
		type: String,
		default: "top",
		validator: function(e) {
			return !e || [
				"left",
				"top",
				"bottom",
				"right"
			].includes(e);
		}
	},
	scrollPosition: {
		type: String,
		default: "auto",
		validator: function(e) {
			return !e || [
				"auto",
				"start",
				"center",
				"end"
			].includes(e);
		}
	},
	size: {
		type: String,
		default: "medium",
		validator: function(e) {
			return !e || ["medium", "large"].includes(e);
		}
	},
	theme: {
		type: String,
		default: "normal",
		validator: function(e) {
			return !e || ["normal", "card"].includes(e);
		}
	},
	value: {
		type: [String, Number],
		default: void 0
	},
	modelValue: {
		type: [String, Number],
		default: void 0
	},
	defaultValue: { type: [String, Number] },
	onAdd: Function,
	onChange: Function,
	onDragSort: Function,
	onRemove: Function
}, Ji = h({
	name: "TTabNavItem",
	props: {
		index: Number,
		active: { type: Boolean },
		theme: qi.theme,
		size: qi.size,
		placement: qi.placement,
		label: { type: null },
		disabled: Gi.disabled,
		removable: Gi.removable,
		value: Gi.value,
		draggable: Gi.draggable,
		onClick: Function,
		onTabRemove: Function,
		onTabPanelRemove: Function
	},
	setup: function(e) {
		var t = F();
		Ir(t);
		var n = Ar("tabs__nav-item"), r = qn({ CloseIcon: Rn }).CloseIcon, i = Ar(), a = Dr(), o = a.STATUS, s = a.SIZE, c = function(t) {
			var n, r = t.e;
			r && r.stopPropagation(), e.onTabRemove({
				e: r,
				value: e.value,
				index: e.index
			}), (n = e.onTabPanelRemove) == null || n.call(e, {
				e: r,
				value: e.value
			});
		}, l = function(t) {
			e.disabled || e.onClick(t);
		}, u = O(function() {
			return Z(Z(Z(Z(Z(Z(Z(Z({}, n.value, !0), `${i.value}-tabs__nav--card`, e.theme === "card"), o.value.disabled, e.disabled), o.value.active, e.active), `${i.value}-is-left`, e.placement === "left"), `${i.value}-is-right`, e.placement === "right"), s.value.medium, e.size === "medium"), s.value.large, e.size === "large");
		}), d = function() {
			return e.removable && !e.disabled ? q("span", {
				onClick: function(e) {
					return c({ e });
				},
				class: "remove-btn"
			}, [q(r, null, null)]) : null;
		}, f = function() {
			return q("div", {
				class: u.value,
				onClick: l,
				ref: t,
				draggable: e.draggable
			}, [q("span", { class: `${n.value}-text-wrapper` }, [e.label]), d()]);
		}, p = function() {
			return q("div", {
				class: u.value,
				onClick: l,
				draggable: e.draggable
			}, [q("div", {
				class: [`${n.value}-wrapper`, Z(Z({}, o.value.disabled, e.disabled), o.value.active, e.active)],
				ref: t
			}, [q("span", { class: `${n.value}-text-wrapper` }, [e.label])]), d()]);
		};
		return function() {
			return e.theme === "card" ? f() : p();
		};
	}
}), Yi = h({
	props: {
		navs: { type: Array },
		placement: qi.placement,
		value: qi.value
	},
	setup: function(e) {
		var t = Ar("tabs"), n = Ar(), r = F(), i = O(function() {
			return [`${t.value}__bar`, `${n.value}-is-${e.placement}`];
		}), a = F(null), o = function() {
			for (var t = ["left", "right"].includes(e.placement.toLowerCase()) ? ["height", "top"] : ["width", "left"], n = xt(t, 2), r = n[0], i = n[1], a = 0, o = 0; o < e.navs.length; o++) {
				var s;
				if (e.navs[o].props.value === e.value) break;
				if ((s = e.navs[o]) != null && s.el) {
					var c = getComputedStyle(e.navs[o].el)[r];
					a += parseFloat(c);
				}
			}
			return e.navs[o] ? Z(Z({}, i, `${a}px`), r, e.navs[o].el ? getComputedStyle(e.navs[o].el)[r] : "0px") : {};
		}, s = function() {
			return a.value = o();
		};
		return qe(function() {
			me(function() {
				s();
			});
		}), G([
			function() {
				return e.navs;
			},
			function() {
				return e.value;
			},
			function() {
				return e.placement;
			}
		], function() {
			me(function() {
				s();
			});
		}), jn(r, Rt(function() {
			s();
		}, 35)), function() {
			return q("div", {
				class: i.value,
				style: a.value,
				ref: r
			}, null);
		};
	}
}), Xi = function(e) {
	return e?.offsetWidth || 0;
}, Zi = function(e) {
	return e?.offsetLeft || 0;
};
function Qi(e, t, n) {
	var r = e.navsContainer, i = e.activeTab, a = e.rightOperations, o = e.leftOperations, s = Xi(i), c = Xi(r), l = Zi(i), u = Xi(a), d = Xi(o);
	if (n === "auto") {
		if (l - d < t) return l - d;
		if (l + s > t + c - u) return l + s - c + u;
	} else if (n === "start") return l - d;
	else if (n === "center") return l + (s - c) / 2;
	else if (n === "end") return l + s - c + u;
	return t;
}
function $i(e, t, n) {
	var r = e.navsContainer, i = e.activeTab, a = Xi(r), o = Xi(i), s = Math.abs(a - o);
	return n === "next" ? t + s : t - s;
}
function ea(e) {
	var t = e.navsWrap, n = e.navsContainer, r = e.rightOperations, i = e.toRightBtn, a = Xi(t), o = Xi(n), s = Xi(r), c = Xi(i);
	return a - o + s - c;
}
function ta(e, t) {
	return Math.max(0, Math.min(e, t));
}
function na(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ra(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? na(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : na(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var ia = h({
	name: "TTabNav",
	resizeObserver: null,
	props: {
		theme: qi.theme,
		panels: {
			type: Array,
			default: function() {
				return [];
			}
		},
		action: [
			String,
			Object,
			Array,
			Boolean
		],
		value: qi.value,
		placement: qi.placement,
		scrollPosition: qi.scrollPosition,
		size: qi.size,
		disabled: qi.disabled,
		addable: qi.addable,
		onChange: qi.onChange,
		onAdd: qi.onAdd,
		onRemove: qi.onRemove,
		dragSort: qi.dragSort,
		onDragSort: qi.onDragSort
	},
	setup: function(e) {
		var t = Ar("tabs"), n = qn({
			ChevronLeftIcon: lr,
			ChevronRightIcon: wr,
			AddIcon: Xn
		}), r = n.ChevronLeftIcon, i = n.ChevronRightIcon, a = n.AddIcon, o = Ar(), s = Dr().SIZE, c = F(0), l = F(), u = F(), d = F(), f = F(), p = F(), m = F(), h = F(0), g = O(function() {
			var t;
			return ["top", "bottom"].includes(e == null || (t = e.placement) == null ? void 0 : t.toLowerCase());
		}), _ = function() {
			return {
				navsContainer: l.value,
				navsWrap: u.value,
				leftOperations: d.value,
				rightOperations: f.value,
				toRightBtn: p.value,
				activeTab: m.value
			};
		}, v = O(function() {
			return ["left", "right"].includes(e.placement.toLowerCase());
		}), y = O(function() {
			return c.value > 1;
		}), b = O(function() {
			return c.value < h.value - 1;
		}), x = O(function() {
			return v.value ? {} : { transform: `translate3d(${-c.value}px, 0, 0)` };
		}), S = O(function() {
			return e.addable ? { "min-height": "48px" } : null;
		}), C = O(function() {
			return Z(Z(Z({}, `${t.value}__btn`, !0), s.value.medium, e.size === "medium"), s.value.large, e.size === "large");
		}), w = O(function() {
			return ra(Z({}, `${t.value}__btn--left`, !0), C.value);
		}), T = O(function() {
			return ra(Z({}, `${t.value}__btn--right`, !0), C.value);
		}), E = O(function() {
			return ra(Z({}, `${t.value}__add-btn`, !0), C.value);
		}), D = O(function() {
			return Z(Z(Z(Z({}, `${t.value}__nav-container`, !0), `${t.value}__nav--card`, e.theme === "card"), `${o.value}-is-${e.placement}`, !0), `${o.value}-is-addable`, e.addable);
		}), ee = O(function() {
			return Z(Z({}, `${t.value}__nav-scroll`, !0), `${o.value}-is-scrollable`, y.value || b.value);
		}), te = O(function() {
			return [
				`${t.value}__nav-wrap`,
				`${o.value}-is-smooth`,
				Z({}, `${o.value}-is-vertical`, v.value)
			];
		}), k = function(e) {
			c.value = ta(e, h.value);
		}, A = function(e) {
			k($i(_(), c.value, e));
		}, j = function(e) {
			if (y.value || b.value) {
				e.preventDefault();
				var t = e.deltaX, n = e.deltaY;
				k(Math.abs(t) > Math.abs(n) ? c.value + t : c.value + n);
			}
		}, M = function() {
			setTimeout(function() {
				k(Qi(_(), c.value, e.scrollPosition));
			}, 0);
		}, ne = function() {
			me(function() {
				h.value = ea(_()), h.value - c.value <= 0 && k(h.value);
			});
		};
		G([function() {
			return e.placement;
		}, function() {
			return e.panels;
		}], ne), G([function() {
			return e.scrollPosition;
		}], M), zr(Rt(ne), l.value);
		var re = function(t) {
			var n;
			(n = e.onAdd) == null || n.call(e, { e: t });
		}, ie = function(t, n) {
			var r = n.value;
			if (n.disabled || e.value === r) return !1;
			e.onChange(r);
		}, ae = function(t) {
			var n = t.e, r = t.value, i = t.index;
			e.onRemove({
				e: n,
				value: r,
				index: i
			});
		}, P = function(t) {
			t != null && t.$el && t?.value === e.value && m.value !== t.$el && (m.value = t.$el, M());
		}, oe = or(e).setNavsWrap;
		qe(function() {
			oe(u.value), ne(), M();
		});
		var se = function() {
			return e.panels.map(function(t, n) {
				var r, i = t != null && (r = t.children) != null && r.label ? t.children.label() : Ln(t.label) ? t.label(N) : t.label || `选项卡${n + 1}`, a = e.dragSort;
				return a && t.draggable === !1 && (a = t.draggable), q(Ji, {
					ref: P,
					draggable: a,
					key: t.value,
					index: n,
					theme: e.theme,
					size: e.size,
					placement: e.placement,
					label: i,
					active: t.value === e.value,
					disabled: e.disabled || t.disabled,
					removable: t.removable,
					value: t.value,
					onClick: function(e) {
						return ie(e, t);
					},
					onTabRemove: ae,
					onTabPanelRemove: t.onRemove
				}, null);
			});
		}, ce = function() {
			return [q("div", {
				ref: d,
				class: [`${t.value}__operations`, `${t.value}__operations--left`]
			}, [q(Kr, {
				name: "fade",
				mode: "out-in",
				appear: !0
			}, { default: function() {
				return [y.value ? q("div", {
					class: w.value,
					onClick: function() {
						return A("prev");
					}
				}, [q(r, null, null)]) : null];
			} })]), q("div", {
				ref: f,
				class: [`${t.value}__operations`, `${t.value}__operations--right`]
			}, [
				q(Kr, {
					name: "fade",
					mode: "out-in",
					appear: !0
				}, { default: function() {
					return [b.value ? q("div", {
						ref: p,
						class: T.value,
						onClick: function() {
							return A("next");
						}
					}, [q(i, null, null)]) : null];
				} }),
				e.addable ? q("div", {
					class: E.value,
					onClick: re
				}, [q(a, null, null)]) : null,
				g.value && e.action
			])];
		}, le = function() {
			var t = se();
			return q("div", { class: D.value }, [q("div", {
				class: ee.value,
				onWheel: j
			}, [q("div", {
				ref: u,
				class: te.value,
				style: x.value
			}, [e.theme !== "card" && q(Yi, {
				placement: e.placement,
				value: e.value,
				navs: t
			}, null), t])])]);
		};
		return function() {
			return q("div", {
				ref: l,
				class: [`${t.value}__nav`],
				style: S.value
			}, [ce(), le()]);
		};
	}
}), aa = h({
	name: "TTabs",
	props: qi,
	setup: function(e) {
		var t = Ar("tabs"), n = Ar(), r = sn(), i = c(e), a = i.value, o = i.modelValue, s = i.onChange, l = Et(a, o, e.defaultValue ?? "", s), u = xt(l, 2), d = u[0], f = u[1];
		_e("tabs", { value: d });
		var p = function(t) {
			var n;
			(n = e.onAdd) == null || n.call(e, { e: t.e });
		}, m = function(e) {
			f(e);
		}, h = function(t) {
			var n, r = t.e, i = t.value, a = t.index;
			(n = e.onRemove) == null || n.call(e, {
				value: i,
				index: a,
				e: r
			});
		}, g = function() {
			var e = r("default");
			if (!e) return [];
			var t = function(e) {
				return e.map(function(e) {
					return e.children && Cr(e.children) ? t(e.children) : e;
				}).flat().filter(function(e) {
					return e.type.name === "TTabPanel";
				});
			};
			return t(e);
		}, _ = function() {
			var t, i = ((t = e.list) != null && t.length ? e.list : g()) || [], a = r("action"), o = i.map(function(e) {
				var t = e;
				return e.props && Object.keys(e.props).forEach(function(n) {
					t[n] = e.props[n];
				}), t;
			}), s = {
				theme: e.theme,
				value: d.value,
				size: e.size,
				disabled: e.disabled,
				placement: e.placement,
				scrollPosition: e.scrollPosition,
				addable: e.addable,
				panels: o,
				dragSort: e.dragSort,
				action: a
			};
			return q("div", { class: Z(Z({}, `${n.value}-tabs__header`, !0), `${n.value}-is-${e.placement}`, !0) }, [q(ia, Se(s, {
				onDragSort: e.onDragSort,
				onChange: m,
				onAdd: p,
				onRemove: h
			}), null)]);
		}, v = function() {
			var t, r = g();
			if ((t = e.list) != null && t.length) return e.list.map(function(e) {
				return q(Ki, Se(e, { onRemove: h }), null);
			});
			if (r && r.length) return q("div", { class: [`${n.value}-tabs__content`] }, [r]);
		};
		return function() {
			return q("div", { class: [t.value] }, [e.placement === "bottom" ? [v(), _()] : [_(), v()]]);
		};
	}
}), oa = er(aa), sa = er(Ki), ca = "__tdesign_tree-node__", la = /*#__PURE__*/ function() {
	function e(t) {
		un(this, e), Z(this, ca, void 0), this[ca] = t;
	}
	return Mt(e, [
		{
			key: "value",
			get: function() {
				return this[ca].value;
			}
		},
		{
			key: "label",
			get: function() {
				return this[ca].label;
			}
		},
		{
			key: "data",
			get: function() {
				return this[ca].data;
			}
		},
		{
			key: "actived",
			get: function() {
				return this[ca].actived;
			}
		},
		{
			key: "expanded",
			get: function() {
				return this[ca].expanded;
			}
		},
		{
			key: "checked",
			get: function() {
				return this[ca].checked;
			}
		},
		{
			key: "indeterminate",
			get: function() {
				return this[ca].indeterminate;
			}
		},
		{
			key: "loading",
			get: function() {
				return this[ca].loading;
			}
		},
		{
			key: "disabled",
			get: function() {
				return this[ca].isDisabled();
			}
		},
		{
			key: "level",
			get: function() {
				return this.getLevel();
			}
		},
		{
			key: "getLevel",
			value: function() {
				return this[ca].getLevel();
			}
		},
		{
			key: "getIndex",
			value: function() {
				return this[ca].getIndex();
			}
		},
		{
			key: "isFirst",
			value: function() {
				return this[ca].isFirst();
			}
		},
		{
			key: "isLast",
			value: function() {
				return this[ca].isLast();
			}
		},
		{
			key: "isLeaf",
			value: function() {
				return this[ca].isLeaf();
			}
		},
		{
			key: "insertBefore",
			value: function(e) {
				return this[ca].insertBefore(e);
			}
		},
		{
			key: "insertAfter",
			value: function(e) {
				return this[ca].insertAfter(e);
			}
		},
		{
			key: "appendData",
			value: function(e) {
				return this[ca].append(e);
			}
		},
		{
			key: "getPath",
			value: function() {
				return this[ca].getPath().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getParent",
			value: function() {
				return this[ca].parent?.getModel();
			}
		},
		{
			key: "getParents",
			value: function() {
				return this[ca].getParents().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getRoot",
			value: function() {
				return this[ca].getRoot()?.getModel();
			}
		},
		{
			key: "getSiblings",
			value: function() {
				return this[ca].getSiblings().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getChildren",
			value: function(e) {
				var t = this[ca], n = !1, r = t.children;
				if (Array.isArray(r)) {
					if (r.length > 0) {
						if (e) {
							var i = t.walk();
							i.shift(), n = i.map(function(e) {
								return e.getModel();
							});
						} else n = r.map(function(e) {
							return e.getModel();
						});
					} else n = !1;
				} else rn(r) && (n = r);
				return n;
			}
		},
		{
			key: "remove",
			value: function(e) {
				var t = this[ca];
				if ($t(e)) t.remove();
				else {
					var n = t.tree.getNode(e);
					n ? n.getParents().map(function(e) {
						return e.value;
					}).indexOf(t.value) < 0 ? kt.warnOnce("Tree", `\`${e}\` is not a childNode of current node`) : n.remove() : kt.warnOnce("Tree", `\`${e}\` is not exist`);
				}
			}
		},
		{
			key: "setData",
			value: function(e) {
				var t = this[ca], n = [
					"value",
					"label",
					"disabled"
				], r = Xt(e, ["children"].concat(n)), i = t.tree.config.keys;
				n.forEach(function(t) {
					var n = bn(e, i?.[t] || t);
					$t(n) || (r[t] = n);
				}), Object.assign(t.data, r), Object.assign(t, r), t.update();
			}
		}
	]);
}();
function ua(e) {
	return new la(e);
}
function da(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function fa(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? da(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : da(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var pa = Object.prototype.hasOwnProperty, ma = {
	expandMutex: null,
	activable: null,
	checkable: null,
	draggable: null,
	loading: !1
}, ha = Object.keys(ma), ga = [].concat(ha, [
	"actived",
	"expanded",
	"checked"
]), _a = "__tdesign_id__", va = /*#__PURE__*/ function() {
	function e(t, n, r) {
		var i = this;
		un(this, e), Z(this, "tree", void 0), Z(this, _a, void 0), Z(this, "value", void 0), Z(this, "label", void 0), Z(this, "data", void 0), Z(this, "parent", void 0), Z(this, "children", void 0), Z(this, "model", void 0), Z(this, "vmIsLeaf", void 0), Z(this, "vmIsFirst", void 0), Z(this, "vmIsLast", void 0), Z(this, "vmIsRest", void 0), Z(this, "vmIsLocked", void 0), Z(this, "expanded", void 0), Z(this, "expandMutex", void 0), Z(this, "actived", void 0), Z(this, "activable", void 0), Z(this, "checkable", void 0), Z(this, "vmCheckable", void 0), Z(this, "checked", void 0), Z(this, "indeterminate", void 0), Z(this, "disabled", void 0), Z(this, "disableManually", void 0), Z(this, "draggable", void 0), Z(this, "visible", void 0), Z(this, "level", void 0), Z(this, "loading", void 0), this.data = n, this.tree = t;
		var a = t.config || {}, o = a.prefix || "t", s = a.keys || {}, c = s.children || "children", l = s.label || "label", u = s.value || "value";
		this.model = null, this.children = null, this.level = 0, this.vmCheckable = !1, this.vmIsLeaf = !1, this.vmIsFirst = !1, this.vmIsLast = !1, this.vmIsRest = !1, this.vmIsLocked = !1, this.visible = !1, this.actived = !1, this.checked = !1, this.indeterminate = !1, this.loading = !1, this.expanded = a.expandAll, this.activable = null, this.checkable = null, this.expandMutex = null, this.draggable = null, this.disableManually = null, this[_a] = yi(o), this.value = Bt(bn(n, u)) ? this[_a] : bn(n, u);
		var d = t.nodeMap, f = t.privateMap;
		d.get(this.value) && kt.warn("Tree", `Dulplicate value: ${this.value}`), d.set(this.value, this), f.set(this[_a], this), this.label = bn(n, l) || "";
		var p = n[c];
		p === !0 && (this.children = p), this.parent = r && r instanceof e ? r : null, ga.forEach(function(e) {
			n[e] !== void 0 && (i[e] = n[e]);
		}), this.initActived(), this.initExpanded(), Array.isArray(p) ? this.append(p) : p === !0 && !a.lazy && this.loadChildren(), this.isLeaf() && (this.expanded = !1, this.tree.expandedMap.delete(this.value)), this.initChecked(), this.updateChecked(), this.update(), t.reflow(this);
	}
	return Mt(e, [
		{
			key: "initChecked",
			value: function() {
				var e = this.tree, t = this.value, n = this.parent, r = e.checkedMap, i = e.config.checkStrictly;
				this.checked && r.set(t, !0), !i && n != null && n.checked && !this.isDisabled() && r.set(t, !0);
			}
		},
		{
			key: "initExpanded",
			value: function() {
				var e = this.tree, t = this.expanded, n = e.config;
				Kt(n.expandLevel) && this.getLevel() < n.expandLevel && (e.expandedMap.set(this.value, !0), t = !0), this.children === !0 && n.lazy && (t = !1), t ? e.expandedMap.set(this.value, !0) : e.expandedMap.delete(this.value), this.expanded = t;
			}
		},
		{
			key: "initActived",
			value: function() {
				var e = this.tree;
				this.actived && this.isActivable() && e.activedMap.set(this.value, !0);
			}
		},
		{
			key: "append",
			value: function(t) {
				var n = this, r = [];
				if (Array.isArray(t) ? r.push.apply(r, Dn(t)) : r.push(t), !(r.length <= 0)) {
					var i = this.isLeaf();
					Array.isArray(this.children) || (this.children = []);
					var a = this.children, o = this.tree;
					r.forEach(function(t) {
						var r = null;
						t instanceof e ? (r = t, r.appendTo(n.tree, n)) : (r = new e(n.tree, t, n), a.push(r));
					}), i && o.config.expandAll && !this.isLeaf() && (o.expandedMap.set(this.value, !0), this.expanded = !0), o.reflow(this), this.updateRelated();
				}
			}
		},
		{
			key: "appendTo",
			value: function(t, n, r) {
				var i = this, a = n, o = -1;
				if (Kt(r) && (o = r), (a?.getParents() || []).some(function(e) {
					return e === i;
				})) throw Error("无法将父节点插入到子节点");
				if (a === this) throw Error("无法将节点插入到本节点");
				if (Array.isArray(a?.children)) {
					var s = a?.children[o];
					if (s && s === this) return;
				}
				var c = null;
				if (a instanceof e ? (Array.isArray(a?.children) || (a.children = []), c = n.children) : c = t.children, !Array.isArray(c)) throw Error("无法插入到目标位置，可插入的节点列表不存在");
				var l = c.length, u = this.getIndex();
				if (this.remove(), Kt(r)) {
					var d = r;
					a === this.parent && c.length < l && u <= d && --d, c.splice(d, 0, this);
				} else c.push(this);
				this.parent = a, this.walk().forEach(function(e) {
					var n = e;
					n.tree = t, t.nodeMap.set(n.value, n), t.privateMap.set(n[_a], n), n.expanded && t.expandedMap.set(n.value, !0);
				}), (a?.walk() || t.children.map(function(e) {
					return e.walk();
				}).flat()).forEach(function(e) {
					e.update(), e.updateChecked();
				}), t.reflow();
			}
		},
		{
			key: "insert",
			value: function(t, n) {
				var r = this.tree, i = this.parent, a = this.getSiblings(), o = null;
				t instanceof e ? (o = t, o.appendTo(r, i, n)) : t && (o = new e(r, t, i), Kt(n) && a.splice(n, 0, o), a.forEach(function(e) {
					e.update();
				})), r.reflow();
			}
		},
		{
			key: "insertBefore",
			value: function(e) {
				var t = this.getIndex();
				this.insert(e, t);
			}
		},
		{
			key: "insertAfter",
			value: function(e) {
				var t = this.getIndex();
				this.insert(e, t + 1);
			}
		},
		{
			key: "remove",
			value: function() {
				var e = this.tree, t = this.walk(), n = this.getSiblings(), r = this.getIndex();
				Array.isArray(n) && n.splice(r, 1), t.forEach(function(e) {
					e.clean();
				}), n.forEach(function(e) {
					e.update();
				}), this.updateParents(), e.reflow();
			}
		},
		{
			key: "clean",
			value: function() {
				var e = this.tree, t = this.value;
				e.activedMap.delete(t), e.checkedMap.delete(t), e.expandedMap.delete(t), e.nodeMap.delete(t), e.filterMap.delete(t), e.privateMap.delete(this[_a]);
			}
		},
		{
			key: "loadChildren",
			value: function() {
				var e = Vt(/*#__PURE__*/ yn.mark(function e() {
					var t, n;
					return yn.wrap(function(e) {
						for (;;) switch (e.prev = e.next) {
							case 0:
								if (t = bn(this, "tree.config") || {}, this.children !== !0 || this.loading || !Ln(t.load)) {
									e.next = 2;
									break;
								}
								return this.loading = !0, this.update(), n = [], e.next = 1, t.load(this);
							case 1: n = e.sent, this.tree.emit("load", {
								node: this,
								data: n
							}), this.loading = !1, Array.isArray(n) && n.length > 0 ? this.append(n) : this.children = !1, this.update();
							case 2:
							case "end": return e.stop();
						}
					}, e, this);
				}));
				function t() {
					return e.apply(this, arguments);
				}
				return t;
			}()
		},
		{
			key: "set",
			value: function(e) {
				var t = this, n = this.tree;
				Object.keys(e).forEach(function(n) {
					(pa.call(ma, n) || n === "label") && (t[n] = e[n]), n === "disabled" && t.setDisabled(e[n]);
				}), n.updated(this);
			}
		},
		{
			key: "getParent",
			value: function() {
				return this.parent;
			}
		},
		{
			key: "getParents",
			value: function() {
				for (var e = [], t = this.parent; t;) e.push(t), t = t.parent;
				return e;
			}
		},
		{
			key: "getSiblings",
			value: function() {
				var e = this.parent, t = this.tree, n = [];
				return e ? Array.isArray(e.children) && (n = e.children) : t && (n = t.children), n;
			}
		},
		{
			key: "getChildren",
			value: function(e) {
				var t = !1, n = this.children;
				if (Array.isArray(n)) {
					if (n.length > 0) {
						if (e) {
							var r = this.walk();
							r.shift(), t = r.map(function(e) {
								return e.getModel();
							});
						} else t = n.map(function(e) {
							return e.getModel();
						});
					} else t = !1;
				} else rn(n) && (t = n);
				return t;
			}
		},
		{
			key: "getRoot",
			value: function() {
				var e = this.getParents();
				return e[e.length - 1] || null;
			}
		},
		{
			key: "getIndex",
			value: function() {
				return this.getSiblings().indexOf(this);
			}
		},
		{
			key: "getPath",
			value: function() {
				var e = this.getParents();
				return e.unshift(this), e.reverse();
			}
		},
		{
			key: "getLevel",
			value: function() {
				return this.getParents().length;
			}
		},
		{
			key: "isRest",
			value: function() {
				var e = this.tree, t = e.config, n = e.filterMap, r = e.hasFilter, i = !1;
				if (r) {
					var a = this.getModel();
					i = t.filter(a);
				}
				return i ? n.set(this.value, !0) : n.get(this.value) && n.delete(this.value), i;
			}
		},
		{
			key: "isVisible",
			value: function() {
				var e = this.tree, t = e.nodeMap, n = e.hasFilter, r = e.config.allowFoldNodeOnFilter, i = !0;
				if (!t.get(this.value)) return !1;
				if (n && !r) return i = this.vmIsLocked || this.vmIsRest, i;
				var a = !0, o = this.getParents();
				return o.length > 0 && (a = o.every(function(e) {
					return e.expanded;
				})), i = n ? a && (this.vmIsRest || this.vmIsLocked) : a, i;
			}
		},
		{
			key: "isDisabledState",
			value: function() {
				var e = this.tree, t = this.parent, n = e.config, r = n.checkStrictly, i = n.disabled, a = n.disableCheck, o = n.keys, s = o === void 0 ? {} : o;
				if (i || !r && t != null && t.isDisabled() && !this.vmIsRest) return !0;
				if (typeof this.disableManually == "boolean") return this.disableManually;
				var c = s.disabled || "disabled", l = bn(this.data, c);
				if (typeof l == "boolean") return l;
				if (a === !0) return !0;
				if (typeof a == "function") {
					var u = a(this.getModel());
					if (typeof u == "boolean") return u;
				}
				return !1;
			}
		},
		{
			key: "isDisabled",
			value: function() {
				var e = this.tree, t = e.hasFilter, n = e.config.allowFoldNodeOnFilter;
				return t && !n && this.vmIsLocked && !this.vmIsRest ? !0 : this.isDisabledState();
			}
		},
		{
			key: "isDraggable",
			value: function() {
				var e = !!bn(this, "tree.config.draggable");
				return typeof this.draggable == "boolean" && (e = this.draggable), e;
			}
		},
		{
			key: "isExpandMutex",
			value: function() {
				var e = !!bn(this, "tree.config.expandMutex");
				return typeof this.expandMutex == "boolean" && (e = this.expandMutex), e;
			}
		},
		{
			key: "isActivable",
			value: function() {
				var e = !!bn(this, "tree.config.activable");
				return typeof this.activable == "boolean" && (e = this.activable), e;
			}
		},
		{
			key: "isCheckable",
			value: function() {
				var e = !!bn(this, "tree.config.checkable");
				return typeof this.checkable == "boolean" && (e = this.checkable), e;
			}
		},
		{
			key: "isActived",
			value: function(e) {
				var t = this.tree, n = this.value, r = e || t.activedMap;
				return !!(t.nodeMap.get(n) && r.get(n));
			}
		},
		{
			key: "isExpanded",
			value: function(e) {
				var t = this.tree, n = this.value, r = this.vmIsLocked, i = t.hasFilter, a = t.config.allowFoldNodeOnFilter;
				if (i && !a && r) return !0;
				var o = e || t.expandedMap;
				return !!(t.nodeMap.get(n) && o.get(n));
			}
		},
		{
			key: "isChecked",
			value: function(e) {
				var t = this.children, n = this.tree, r = this.value, i = n.config, a = i.checkStrictly, o = i.valueMode, s = i.checkAllAffectedBy;
				if (!n.nodeMap.get(r) || !this.isCheckable()) return !1;
				var c = e || n.checkedMap;
				if (a) return !!c.get(r);
				var l = !1, u = s === "all" && Array.isArray(t) && !this.isDisabled();
				if (c.get(r) && (this.isLeaf() || o !== "onlyLeaf" && !u)) return !0;
				if (Array.isArray(t) && t.length > 0) {
					var d = s === "all" ? t : t.filter(function(e) {
						return !e.isDisabled();
					});
					l = d.length > 0 && d.every(function(e) {
						return e.isChecked(c);
					});
				} else {
					var f = this.getParents();
					l = !this.isDisabled() && f.some(function(e) {
						return c.get(e.value);
					});
				}
				return l;
			}
		},
		{
			key: "isIndeterminate",
			value: function() {
				var e = this.children, t = this.tree, n = this.value, r = t.config, i = r.checkStrictly, a = r.checkAllAffectedBy;
				if (!t.nodeMap.get(n) || !this.isCheckable() || i || !Array.isArray(e)) return !1;
				var o = null;
				return e.some(function(e) {
					return a !== "all" && e.isDisabled() ? !1 : !!(e.isIndeterminate() || (Pt(o) && (o = e.isChecked()), o !== e.isChecked()));
				});
			}
		},
		{
			key: "isFirst",
			value: function() {
				return this.getSiblings()[0] === this;
			}
		},
		{
			key: "isLast",
			value: function() {
				var e = this.getSiblings();
				return e[e.length - 1] === this;
			}
		},
		{
			key: "isLeaf",
			value: function() {
				var e = !1;
				return e = Array.isArray(this.children) ? this.children.length <= 0 : !this.children, e;
			}
		},
		{
			key: "lock",
			value: function(e) {
				this.vmIsLocked = e, this.expanded = this.isExpanded(), this.visible = this.isVisible();
			}
		},
		{
			key: "afterExpanded",
			value: function() {
				this.update(), this.expanded && this.children === !0 && this.loadChildren(), this.updateChildren();
			}
		},
		{
			key: "toggleExpanded",
			value: function(e) {
				return this.setExpanded(!this.isExpanded(), e);
			}
		},
		{
			key: "setExpanded",
			value: function(e, t) {
				var n = this.tree, r = n.config, i = fa({ directly: !1 }, t), a = n.expandedMap;
				if (i.directly || (a = new Map(n.expandedMap)), e) {
					var o = [];
					o.push(this), r.expandParent && this.getParents().forEach(function(e) {
						o.push(e);
					}), o.forEach(function(e) {
						var t = !1;
						if (e.parent) t = e.parent.isExpandMutex();
						else {
							var r;
							t = n == null || (r = n.config) == null ? void 0 : r.expandMutex;
						}
						t && e.getSiblings().forEach(function(e) {
							a.delete(e.value), e.update(), e.updateChildren();
						}), a.set(e.value, !0), e.update(), e.updateChildren();
					});
				} else a.delete(this.value);
				return i.directly && this.afterExpanded(), n.getExpanded(a);
			}
		},
		{
			key: "toggleActived",
			value: function(e) {
				return this.setActived(!this.isActived(), e);
			}
		},
		{
			key: "setActived",
			value: function(e, t) {
				var n = this.tree, r = fa({
					isAction: !0,
					directly: !1
				}, t), i = n.config || {}, a = n.activedMap;
				if (r.directly || (a = new Map(n.activedMap)), r.isAction && this.isDisabledState()) return n.getActived(a);
				if (this.isActivable()) {
					if (e) {
						var o = Array.from(a.keys());
						i.activeMultiple || a.clear(), o.forEach(function(e) {
							n.getNode(e)?.update();
						}), a.set(this.value, !0);
					} else a.delete(this.value);
				}
				return this.update(), n.getActived(a);
			}
		},
		{
			key: "hasEnableUnCheckedChild",
			value: function() {
				var e = this.children;
				if (!Array.isArray(e) || e.length <= 0) return !1;
				var t = !1;
				return e.some(function(e) {
					return e.isDisabledState() || e.isChecked() ? !1 : e.isIndeterminate() ? e.hasEnableUnCheckedChild() ? (t = !0, !0) : !1 : (t = !0, !0);
				}), t;
			}
		},
		{
			key: "toggleChecked",
			value: function(e) {
				if (this.isIndeterminate()) {
					var t = this.hasEnableUnCheckedChild();
					return this.setChecked(t, e);
				}
				return this.setChecked(!this.isChecked(), e);
			}
		},
		{
			key: "setChecked",
			value: function(e, t) {
				var n = this.tree, r = n.config || {}, i = fa({
					isAction: !0,
					directly: !1
				}, t), a = n.checkedMap;
				return i.directly || (a = new Map(n.checkedMap)), !this.isCheckable() || i.isAction && this.isDisabledState() || e === this.isChecked() && (!this.isIndeterminate() || this.hasEnableUnCheckedChild()) || (e ? a.set(this.value, !0) : a.delete(this.value), r.checkStrictly ? i.directly && this.updateChecked() : (this.spreadChildrenChecked(e, a, i), this.spreadParentChecked(e, a, i), i.directly && n.getRelatedNodes([this.value], { reverse: !0 }).forEach(function(e) {
					e.updateChecked();
				}))), n.getChecked(a);
			}
		},
		{
			key: "spreadParentChecked",
			value: function(e, t, n) {
				var r = fa({
					isAction: !0,
					directly: !1
				}, n);
				if (this.isCheckable()) {
					var i = this.children;
					Array.isArray(i) && i.length > 0 && t.delete(this.value);
					var a = this.parent;
					a && a.spreadParentChecked(e, t, r);
				}
			}
		},
		{
			key: "spreadChildrenChecked",
			value: function(e, t, n) {
				var r = fa({
					isAction: !0,
					directly: !1
				}, n);
				if (this.isCheckable() && !(r.isAction && this.isDisabledState())) {
					var i = this.children;
					Array.isArray(i) && (i.length <= 0 || (t.delete(this.value), i.forEach(function(n) {
						r.isAction && n.isDisabledState() || (e ? t.set(n.value, !0) : t.delete(n.value), n.spreadChildrenChecked(e, t, r));
					})));
				}
			}
		},
		{
			key: "setDisabled",
			value: function(e) {
				var t, n = this;
				(this.tree.config.checkStrictly || (t = this.parent) == null || !t.isDisabled()) && (this.disableManually = e, this.tree.config.checkStrictly || this.getParents().forEach(function(e) {
					return n.tree.checkedMap.delete(e.value);
				}), this.update(), this.updateChildren(), this.updateParents());
			}
		},
		{
			key: "update",
			value: function() {
				this.level = this.getLevel(), this.vmIsFirst = this.isFirst(), this.vmIsLast = this.isLast(), this.vmIsLeaf = this.isLeaf(), this.vmCheckable = this.isCheckable(), this.vmIsRest = this.isRest(), this.actived = this.isActived(), this.expanded = this.isExpanded(), this.visible = this.isVisible(), this.disabled = this.isDisabled(), this.tree.updated(this);
			}
		},
		{
			key: "updateChecked",
			value: function() {
				var e = this.tree, t = this.value, n = e.checkedMap;
				this.checked = this.isChecked(), this.indeterminate = this.isIndeterminate(), this.checked && n.set(t, !0), e.updated(this);
			}
		},
		{
			key: "updateChildren",
			value: function() {
				var e = this;
				this.spreadChildren(function(t) {
					t !== e && (t.update(), t.updateChecked());
				});
			}
		},
		{
			key: "updateParents",
			value: function() {
				var e = this;
				this.spreadParents(function(t) {
					t !== e && (t.update(), t.updateChecked());
				});
			}
		},
		{
			key: "updateRelated",
			value: function() {
				this.tree.getRelatedNodes([this.value]).forEach(function(e) {
					e.update(), e.updateChecked();
				});
			}
		},
		{
			key: "walk",
			value: function() {
				var e = [];
				return this.spreadChildren(function(t) {
					e.push(t);
				}), e;
			}
		},
		{
			key: "spreadChildren",
			value: function(e) {
				e(this);
				var t = this.children;
				Array.isArray(t) && t.length > 0 && t.forEach(function(t) {
					t?.spreadChildren(e);
				});
			}
		},
		{
			key: "spreadParents",
			value: function(e) {
				e(this);
				var t = this.parent;
				t && t?.spreadParents(e);
			}
		},
		{
			key: "getModel",
			value: function() {
				var e = this.model;
				return e || (e = ua(this), this.model = e), e;
			}
		}
	]);
}();
function ya(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ba(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ya(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ya(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function xa(e) {
	var t = Promise.resolve();
	return t.then(e), t;
}
function Sa(e) {
	return Vr(e) || Kt(e) || typeof e == "bigint";
}
var Ca = /*#__PURE__*/ function() {
	function e(t) {
		un(this, e), Z(this, "children", void 0), Z(this, "nodes", void 0), Z(this, "nodeMap", void 0), Z(this, "privateMap", void 0), Z(this, "config", void 0), Z(this, "activedMap", void 0), Z(this, "updatedMap", void 0), Z(this, "checkedMap", void 0), Z(this, "expandedMap", void 0), Z(this, "filterMap", void 0), Z(this, "hasFilter", void 0), Z(this, "emitter", void 0), Z(this, "updateTick", void 0), Z(this, "shouldReflow", void 0), Z(this, "prevFilter", void 0);
		var n = ba({
			prefix: "t",
			keys: {},
			expandAll: !1,
			expandLevel: 0,
			expandMutex: !1,
			expandParent: !1,
			activable: !1,
			activeMultiple: !1,
			checkable: !1,
			checkStrictly: !1,
			checkAllAffectedBy: "onlyEnabled",
			disabled: !1,
			disableCheck: !1,
			draggable: !1,
			load: null,
			lazy: !1,
			valueMode: "onlyLeaf",
			filter: null,
			allowFoldNodeOnFilter: !1,
			onLoad: null,
			onReflow: null,
			onUpdate: null
		}, t);
		this.config = n, this.nodes = [], this.children = [], this.nodeMap = /* @__PURE__ */ new Map(), this.privateMap = /* @__PURE__ */ new Map(), this.activedMap = /* @__PURE__ */ new Map(), this.expandedMap = /* @__PURE__ */ new Map(), this.checkedMap = /* @__PURE__ */ new Map(), this.updatedMap = /* @__PURE__ */ new Map(), this.filterMap = /* @__PURE__ */ new Map(), this.prevFilter = null, this.updateTick = null, this.shouldReflow = !1, this.hasFilter = Ln(n.filter), this.emitter = di();
	}
	return Mt(e, [
		{
			key: "setConfig",
			value: function(e) {
				var t = this, n = this.config, r = e.checkAllAffectedBy !== void 0 && e.checkAllAffectedBy !== n.checkAllAffectedBy, i = !1;
				Object.keys(e).forEach(function(t) {
					var r = e[t];
					r !== n[t] && (i = !0, n[t] = r);
				}), this.hasFilter = Ln(n.filter), i && (r && !n.checkStrictly && (this.nodeMap.forEach(function(e) {
					!e.isLeaf() && !e.isDisabled() && t.checkedMap.delete(e.value);
				}), this.nodeMap.forEach(function(e) {
					return e.updateChecked();
				})), this.refreshState());
			}
		},
		{
			key: "getChildren",
			value: function() {
				return this.children;
			}
		},
		{
			key: "getNode",
			value: function(e) {
				var t = null;
				return Sa(e) ? t = this.nodeMap.get(e) : e instanceof va && (t = this.nodeMap.get(e.value)), t ||= null, t;
			}
		},
		{
			key: "getIndex",
			value: function(e) {
				return this.nodes.indexOf(e);
			}
		},
		{
			key: "getParent",
			value: function(e) {
				var t = null, n = this.getNode(e);
				return n && (t = n.getParent()), t;
			}
		},
		{
			key: "getParents",
			value: function(e) {
				var t = this.getNode(e), n = [];
				return t && (n = t.getParents()), n;
			}
		},
		{
			key: "getNodeIndex",
			value: function(e) {
				var t = this.getNode(e), n = -1;
				return t && (n = t.getIndex()), n;
			}
		},
		{
			key: "getNodes",
			value: function(e, t) {
				var n = [], r = "";
				if (Sa(e) ? r = e : e instanceof va && (r = e.value), !r && r !== 0 && typeof r != "bigint") n = this.nodes.slice(0);
				else {
					var i = this.getNode(r);
					i && (n = i.walk());
				}
				if (t) {
					var a = ba({
						filter: null,
						level: 1e400
					}, t);
					Kt(a.level) && a.level !== 1e400 && (n = n.filter(function(e) {
						return e.level <= a.level;
					})), Ln(a.filter) && (n = n.filter(function(e) {
						var t = e.getModel();
						return a.filter(t);
					})), _r(a.props) && (n = n.filter(function(e) {
						return Object.keys(a.props).every(function(t) {
							return e[t] === a.props[t];
						});
					}));
				}
				return n;
			}
		},
		{
			key: "append",
			value: function(e) {
				var t = this;
				e.forEach(function(e) {
					var n = new va(t, e);
					t.children.push(n);
				}), this.reflow();
			}
		},
		{
			key: "reload",
			value: function(e) {
				this.removeAll(), this.append(e);
			}
		},
		{
			key: "parseNodeData",
			value: function(e, t) {
				var n = "", r = null, i = null;
				return Sa(e) ? (n = e, r = this.getNode(n), i = t) : e instanceof va && t ? (r = e, i = t) : i = e, {
					node: r,
					data: i
				};
			}
		},
		{
			key: "appendNodes",
			value: function(e, t) {
				var n = this.parseNodeData(e, t);
				n.data && (n.node ? (n.data instanceof va ? n.data.appendTo(this, n.node) : Cr(n.data) ? n.node.append(n.data) : n.node.append([n.data]), n.node.updateRelated()) : n.data instanceof va ? n.data.appendTo(this) : Array.isArray(n.data) ? this.append(n.data) : this.append([n.data]));
			}
		},
		{
			key: "insertBefore",
			value: function(e, t) {
				var n = this.getNode(e);
				n && n.insertBefore(t);
			}
		},
		{
			key: "insertAfter",
			value: function(e, t) {
				var n = this.getNode(e);
				n && n.insertAfter(t);
			}
		},
		{
			key: "refreshNodes",
			value: function() {
				var e = this.children, t = this.nodes;
				t.length = 0, e.forEach(function(e) {
					var n = e.walk();
					Array.prototype.push.apply(t, n);
				});
			}
		},
		{
			key: "reflow",
			value: function(e) {
				this.shouldReflow = !0, this.updated(e);
			}
		},
		{
			key: "updated",
			value: function(e) {
				var t = this, n = this.updatedMap;
				e ? n.set(e[_a], "changed") : this.getNodes().forEach(function(e) {
					n.set(e[_a], "changed");
				}), this.updateTick ||= xa(function() {
					t.updateTick = null, t.shouldReflow && (t.refreshNodes(), t.emit("reflow")), t.lockFilterPathNodes();
					var e = `t${(/* @__PURE__ */ new Date()).getTime()}`, r = Array.from(n.keys()).map(function(r) {
						return n.set(r, e), t.privateMap.get(r);
					});
					t.emit("update", {
						nodes: r,
						map: n
					}), t.shouldReflow = !1, n.clear();
				});
			}
		},
		{
			key: "getActived",
			value: function(e) {
				var t = e || this.activedMap;
				return Array.from(t.keys());
			}
		},
		{
			key: "getActivedNodes",
			value: function(e) {
				var t = this.getNodes(e);
				return t = t.filter(function(e) {
					return e.isActived();
				}), t;
			}
		},
		{
			key: "replaceActived",
			value: function(e) {
				this.resetActived(), this.setActived(e);
			}
		},
		{
			key: "setActived",
			value: function(e) {
				var t = this, n = this.config.activeMultiple, r = e.slice(0);
				n || (r.length = 1), r.forEach(function(e) {
					t.activedMap.set(e, !0);
					var n = t.getNode(e);
					n && n.update();
				});
			}
		},
		{
			key: "resetActived",
			value: function() {
				var e = this.getActived();
				this.activedMap.clear(), this.getRelatedNodes(e).forEach(function(e) {
					e.update();
				});
			}
		},
		{
			key: "getExpanded",
			value: function(e) {
				var t = e || this.expandedMap;
				return Array.from(t.keys());
			}
		},
		{
			key: "replaceExpanded",
			value: function(e) {
				var t = this.getExpanded(), n = _i(e, t), r = _i(t, e);
				this.setExpandedDirectly(r, !1), this.updateExpanded(r), this.setExpanded(n);
			}
		},
		{
			key: "setExpanded",
			value: function(e) {
				this.setExpandedDirectly(e), this.updateExpanded(e);
			}
		},
		{
			key: "setExpandedDirectly",
			value: function(e) {
				var t = this, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
				e.forEach(function(e) {
					var r = t.getNode(e);
					!(r != null && r.isLeaf()) && n ? t.expandedMap.set(e, !0) : t.expandedMap.delete(e), r?.afterExpanded();
				});
			}
		},
		{
			key: "resetExpanded",
			value: function() {
				var e = this.getExpanded();
				this.expandedMap.clear(), this.updateExpanded(e);
			}
		},
		{
			key: "updateExpanded",
			value: function(e) {
				this.getRelatedNodes(e, { withParents: !1 }).forEach(function(e) {
					e.update();
				});
			}
		},
		{
			key: "getChecked",
			value: function(e) {
				var t = this.nodeMap, n = this.config, r = n.valueMode, i = n.checkStrictly, a = [], o = e || this.checkedMap;
				return t.forEach(function(e) {
					e.isChecked(o) && (r === "parentFirst" && !i ? !e.isDisabled() && e.parent && e.parent.isChecked(o) || a.push(e.value) : r === "onlyLeaf" && !i ? e.isLeaf() && a.push(e.value) : a.push(e.value));
				}), a;
			}
		},
		{
			key: "getCheckedNodes",
			value: function(e) {
				var t = this.getNodes(e);
				return t = t.filter(function(e) {
					return e.isChecked();
				}), t;
			}
		},
		{
			key: "replaceChecked",
			value: function(e) {
				this.resetChecked(), this.setChecked(e);
			}
		},
		{
			key: "setChecked",
			value: function(e) {
				var t = this, n = this.config, r = n.checkStrictly;
				if (n.checkable && (e.forEach(function(e) {
					var n = t.getNode(e);
					n && (r ? (t.checkedMap.set(e, !0), n.updateChecked()) : n.walk().forEach(function(e) {
						e !== n && e.isDisabled() || t.checkedMap.set(e.value, !0);
					}));
				}), !r)) {
					var i = this.getChecked();
					this.getRelatedNodes(i).forEach(function(e) {
						e.updateChecked();
					});
				}
			}
		},
		{
			key: "resetChecked",
			value: function() {
				var e = this.getChecked(), t = this.getRelatedNodes(e);
				this.checkedMap.clear(), t.forEach(function(e) {
					e.updateChecked();
				});
			}
		},
		{
			key: "refreshState",
			value: function() {
				this.nodeMap.forEach(function(e) {
					e.update();
				});
			}
		},
		{
			key: "updateAll",
			value: function() {
				this.nodeMap.forEach(function(e) {
					e.update(), e.updateChecked();
				});
			}
		},
		{
			key: "remove",
			value: function(e) {
				var t = this.getNode(e);
				t && t.remove();
			}
		},
		{
			key: "removeAll",
			value: function() {
				this.expandedMap.clear(), this.checkedMap.clear(), this.activedMap.clear(), this.filterMap.clear(), this.nodeMap.clear(), this.privateMap.clear(), this.updatedMap.clear(), this.nodes = [], this.children = [], this.reflow();
			}
		},
		{
			key: "getRelatedNodes",
			value: function(e, t) {
				var n = this, r = ba({
					reverse: !1,
					withParents: !0
				}, t), i = /* @__PURE__ */ new Map();
				e.forEach(function(e) {
					if (!i.get(e)) {
						var t = n.getNode(e);
						if (t) {
							var a = t.getParents().reverse(), o = t.walk(), s = [];
							s = r.withParents ? a.concat(o) : o, s.forEach(function(e) {
								i.set(e.value, e);
							});
						}
					}
				});
				var a = Array.from(i.values());
				return r.reverse && (a = a.reverse()), a;
			}
		},
		{
			key: "emit",
			value: function(e, t) {
				var n = this.config, r = this.emitter, i = n[It(`on-${e}`)];
				Ln(i) && i(t), r.emit(e, t);
			}
		},
		{
			key: "lockFilterPathNodes",
			value: function() {
				var e = this.config, t = this.getNodes();
				this.prevFilter && t.forEach(function(e) {
					e.vmIsLocked && e.lock(!1);
				});
				var n = e.filter;
				n && Ln(n) && (this.prevFilter = e.filter, t.reverse().forEach(function(e) {
					var t = e.getParent();
					t && (e.vmIsRest || e.vmIsLocked) && (t.vmIsLocked || t.lock(!0));
				}));
			}
		}
	]);
}(), wa = {
	name: "TTreeNode",
	inject: { onDrag: { default: void 0 } }
};
function Ta(e) {
	return er(e);
}
function Ea(e) {
	return N;
}
function Da(e) {
	return e.$slots;
}
function Oa(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "value", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "defaultValue", i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : "onChange";
	!(arguments.length > 5 && arguments[5] !== void 0) || arguments[5];
	var a = t.modelValue;
	return n === "value" ? Et(t[n], a, e[r], t[i], n) : Vn(t[n], e[r], t[i], n);
}
var ka = /* @__PURE__ */ function(e) {
	return e[e.Before = -1] = "Before", e[e.Inside = 0] = "Inside", e[e.After = 1] = "After", e;
}(ka || {});
function Aa(e) {
	var t = e.treeItemRef, n = We({
		isDragOver: !1,
		isDragging: !1,
		dropPosition: 0
	}), r = function(e) {
		var r, i = t.value;
		if (i) {
			var a = i == null || (r = i.getBoundingClientRect) == null ? void 0 : r.call(i), o = window.scrollY + a.top, s = e.pageY, c = a.height / 4, l = s - o;
			n.dropPosition = l < c ? -1 : l < a.height - c ? 0 : 1;
		}
	}, i = function(t, r) {
		var i, a, o, s, c, l = e.node, d = e.treeScope.drag;
		if (d) switch (t) {
			case "dragStart":
				n.isDragging = !0, n.dropPosition = 0, (i = d.handleDragStart) == null || i.call(d, {
					node: l,
					dragEvent: r
				});
				break;
			case "dragEnd":
				n.isDragging = !1, n.isDragOver = !1, n.dropPosition = 0, u.cancel(), (a = d.handleDragEnd) == null || a.call(d, {
					node: l,
					dragEvent: r
				});
				break;
			case "dragOver":
				n.isDragOver = !0, u(r), (o = d.handleDragOver) == null || o.call(d, {
					node: l,
					dragEvent: r
				});
				break;
			case "dragLeave":
				n.isDragOver = !1, n.dropPosition = 0, u.cancel(), (s = d.handleDragLeave) == null || s.call(d, {
					node: l,
					dragEvent: r
				});
				break;
			case "drop": (c = d.handleDrop) == null || c.call(d, {
				node: l,
				dropPosition: n.dropPosition,
				dragEvent: r
			}), n.isDragOver = !1, u.cancel();
		}
	}, a = function(t) {
		if (e.node.isDraggable()) {
			t.stopPropagation(), i("dragStart", t);
			try {
				var n;
				(n = t.dataTransfer) == null || n.setData("text/plain", "");
			} catch {}
		}
	}, o = function(t) {
		e.node.isDraggable() && (t.stopPropagation(), i("dragEnd", t));
	}, s = function(t) {
		e.node.isDraggable() && (t.stopPropagation(), t.preventDefault(), i("dragOver", t));
	}, c = function(t) {
		e.node.isDraggable() && (t.stopPropagation(), i("dragLeave", t));
	}, l = function(t) {
		e.node.isDraggable() && (t.stopPropagation(), t.preventDefault(), i("drop", t));
	}, u = Qn(function(e) {
		r(e);
	});
	return {
		dragStates: n,
		handleDragStart: a,
		handleDragEnd: o,
		handleDragOver: s,
		handleDragLeave: c,
		handleDrop: l
	};
}
function ja(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ma(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ja(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ja(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Na(e, t, n) {
	var r = It(`on-${n}`);
	n.replace(/^on/, "").toLowerCase();
	var i = [...arguments].slice(3);
	typeof e[r] == "function" && e[r].apply(e, i);
}
function Pa(e, t) {
	for (var n = [], r = e; r && r.parentNode && (n.push(r), r !== t);) r = r.parentNode;
	return n;
}
function Fa(e, t, n) {
	return Pa(t, n).map(function(t) {
		return {
			name: e,
			value: t?.getAttribute(e) || "",
			el: t
		};
	}).filter(function(e) {
		return e.value;
	});
}
function Ia(e, t, n) {
	return Fa(e, t, n).pop() || null;
}
function La(e, t, n) {
	return Pa(t, n).some(function(t) {
		return t.classList.contains(e);
	});
}
function Ra(e, t) {
	var n = null, r = null, i = Ma({}, t);
	return typeof e == "function" ? r = e(i.createElement, i.node?.getModel()) : typeof e == "string" && (r = e), (typeof r == "string" || r) && (n = r), n;
}
function za(e) {
	return [
		"string",
		"number",
		"bigint"
	].includes(Yn(e));
}
function Ba(e, t) {
	var n = null, r = null;
	return za(t) ? r = t : t && za(t.value) && (r = t.value), n = e.getNode(r), n;
}
function Va(e) {
	var t = e.props, n = e.context, r = e.scope, i = e.store, a = null, o = {
		handleDragStart: function(e) {
			var r = e.dragEvent, i = e.node;
			a = i, Na(t, n, "drag-start", {
				node: i.getModel(),
				e: r
			});
		},
		handleDragEnd: function(e) {
			var r = e.dragEvent, i = e.node;
			a = i, Na(t, n, "drag-end", {
				node: i.getModel(),
				e: r
			});
		},
		handleDragOver: function(e) {
			var r = e.dragEvent;
			Na(t, n, "drag-over", {
				node: e.node.getModel(),
				e: r
			});
		},
		handleDragLeave: function(e) {
			var r = e.dragEvent;
			Na(t, n, "drag-leave", {
				node: e.node.getModel(),
				e: r
			});
		},
		handleDrop: function(e) {
			var r = e.dragEvent, o = e.node, s = e.dropPosition;
			if (!(o.value === a.value || o.getParents().some(function(e) {
				return e.value === a.value;
			}))) {
				var c = {
					dropNode: o.getModel(),
					dragNode: a.getModel(),
					dropPosition: s,
					e: r
				};
				t.allowDrop?.call(t, c) !== !1 && (i.getNodes().some(function(e) {
					return e.value === o.value && (s === ka.Inside ? a.appendTo(i, e) : s === ka.Before ? o.insertBefore(a) : o.insertAfter(a), !0);
				}), Na(t, n, "drop", c));
			}
		}
	};
	return r.drag = o, { drag: o };
}
function Ha(e) {
	var t = e, n = t.store, r = Ar("tree").value, i = xt(e.vmValue, 2), a = i[0], o = i[1], s = xt(e.vmActived, 2), c = s[0], l = s[1], u = xt(e.vmExpanded, 2), d = u[0], f = u[1], p = function(e, i) {
		var a = Ba(n, e), o = t.mouseEvent, s = {
			node: a.getModel(),
			e: o,
			trigger: "setItem"
		};
		if (o) {
			s.trigger = "node-click";
			var c = o.target, l = o.currentTarget;
			La(`${r}__icon`, c, l) && (s.trigger = "icon-click");
		}
		var u = a.setExpanded(i, { directly: !0 });
		return f(u, s), s.trigger !== "setItem" && n.replaceExpanded(d.value || []), u;
	}, m = function(e) {
		var t = Ba(n, e);
		if (t.children) return p(t, !t.isExpanded());
	}, h = function(e, r) {
		var i = Ba(n, e), a = t.mouseEvent, o = {
			node: i.getModel(),
			e: a,
			trigger: "setItem"
		};
		a && (o.trigger = "node-click");
		var s = i.setActived(r, {
			isAction: o.trigger === "node-click",
			directly: !0
		});
		return l(s, o), o.trigger !== "setItem" && n.replaceActived(c.value || []), s;
	}, g = function(e) {
		var t = Ba(n, e);
		return h(t, !t.isActived());
	}, _ = function(e, t, r) {
		var i = Ba(n, e), s = r?.e, c = {
			node: i.getModel(),
			e: s,
			trigger: "setItem"
		};
		s && (c.trigger = "node-click");
		var l = i.setChecked(t, {
			isAction: c.trigger === "node-click",
			directly: !0
		});
		return o(l, c), c.trigger !== "setItem" && n.replaceChecked(a.value || []), l;
	};
	return {
		setExpanded: p,
		toggleExpanded: m,
		setActived: h,
		toggleActived: g,
		setChecked: _,
		toggleChecked: function(e, t) {
			var r = Ba(n, e);
			return r.isIndeterminate() ? _(r, r.hasEnableUnCheckedChild(), t) : _(r, !r.isChecked(), t);
		}
	};
}
function Ua(e, t) {
	var n = c(e), r = F(null), i = e.treeScope, a = i.store.privateMap.get(e.itemKey);
	return { state: {
		stateId: e.stateId,
		props: e,
		context: t,
		treeScope: i,
		refProps: n,
		node: a,
		treeItemRef: r
	} };
}
function Wa(e) {
	var t = e.context, n = Ar().value, r = function(n, r) {
		var i = e.node, a = {
			event: new Event("change"),
			node: i
		};
		t.emit("change", a, r);
	}, i = !1;
	return {
		handleChange: r,
		handleClick: function(r) {
			var a, o, s = e.node, c = e.treeScope.treeProps, l = (c === void 0 ? {} : c).expandOnClickNode, u = r.target, d = s.children && l && (u.className === `${n}-checkbox__input` || u.tagName.toLowerCase() === "input");
			if (!(i || d)) {
				i = !0, setTimeout(function() {
					i = !1;
				}), l && s.children && ((a = u.className) == null || (o = a.indexOf) == null ? void 0 : o.call(a, `${n}-tree__label`)) !== -1 && r.preventDefault();
				var f = {
					mouseEvent: r,
					event: r,
					node: s,
					path: s.getPath()
				};
				t.emit("click", f);
			}
		}
	};
}
function Ga(e) {
	var t = Ar().value, n = Ar("tree").value, r = function(e) {
		var t = qn({ CaretRightSmallIcon: Ci }).CaretRightSmallIcon;
		return q(t, null, null);
	}, i = function(e) {
		e.preventDefault();
	};
	return { renderIcon: function(a) {
		var o = e.node, s = e.treeScope, c = s.scopedSlots, l = (s?.treeProps || {}).icon, u = !1, d = null;
		return l === !0 ? c != null && c.icon ? d = c.icon({ node: o?.getModel() }) : o.vmIsLeaf ? d = "" : (u = !0, d = r(a), o.loading && o.expanded && (d = q(rr, null, null))) : l && (d = Ra(l, {
			createElement: a,
			node: o
		})), q("span", {
			class: [
				`${n}__icon`,
				`${t}-folder-icon`,
				u ? `${n}__icon--default` : ""
			],
			trigger: "expand",
			ignore: "active",
			onmousedown: i
		}, [d]);
	} };
}
function Ka(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !ct(e);
}
function qa(e) {
	var t = Ar().value, n = Ar("tree").value, r = Wa(e).handleChange;
	return { renderLabel: function(i) {
		var a = e.node, o = e.treeScope, s = o.scopedSlots, c = o.treeProps, l = c === void 0 ? {} : c, u = l.label, d = l.expandOnClickNode, f = l?.checkProps || {}, p = null;
		p = u === !0 ? s != null && s.label ? s.label({ node: a?.getModel() }) : a.label || "" : Ra(u, {
			createElement: i,
			node: a
		});
		var m = [`${n}__label`, Z({}, `${t}-is-active`, a.isActivable() ? a.actived : !1)], h = O(function() {
			var e = Array.isArray(a.children) && a.children?.length > 0, t = rn(a.children) && a.children;
			return d && (e || t);
		});
		if (a.vmCheckable) {
			var g = !1;
			a.vmIsLocked && !a.vmIsRest && (g = !0), a.isDisabled() && (g = !0);
			var _ = function() {
				return p;
			}();
			p = q(Ft, Se({
				class: m,
				checked: a.checked,
				indeterminate: a.indeterminate,
				name: String(a.value),
				onChange: r,
				stopLabelTrigger: h.value
			}, f, {
				disabled: g,
				title: a.label
			}), Ka(p) ? p : { default: function() {
				return [_];
			} });
		} else {
			var v = q("span", { style: "position: relative" }, [p]);
			p = a.isActivable() ? q("span", {
				key: "1",
				ref: "label",
				class: m,
				title: a.label
			}, [v]) : q("span", {
				key: "2",
				class: m,
				title: a.label
			}, [v]);
		}
		return p;
	} };
}
function Ja(e) {
	var t = Ar("tree").value;
	return { renderLine: function(n) {
		var r = e.node, i = e.treeScope, a = i.scopedSlots, o = i?.treeProps || {}, s = o.line, c = !!o.icon, l = null;
		if (s === !0) {
			if (a != null && a.line) l = a.line({ node: r?.getModel() });
			else if (r.parent && r.tree) {
				var u = r.vmIsLeaf, d = r.vmIsFirst, f = r.level, p = [];
				p.push(`${t}__line`), (u || !c) && p.push(`${t}__line--leaf`), d && c && p.push(`${t}__line--first`);
				var m = [], h = r.getParents();
				h.pop(), h.forEach(function(e, t) {
					e.vmIsLast || m.push(`calc(-${t + 1} * var(--space)) 0 var(--color)`);
				});
				var g = {
					"--level": f ? String(f) : void 0,
					"box-shadow": m.join(",")
				};
				l = q("span", {
					class: p,
					style: g
				}, null);
			}
		} else l = Ra(s, {
			createElement: n,
			node: r
		});
		return l;
	} };
}
function Ya(e) {
	var t = Ar("tree").value;
	return { renderOperations: function(n) {
		var r = e.node, i = e.treeScope, a = i.scopedSlots, o = (i?.treeProps || {}).operations, s = null;
		return s = a != null && a.operations ? a.operations({ node: r?.getModel() }) : Ra(o, {
			createElement: n,
			node: r
		}), s &&= q("span", {
			class: `${t}__operations`,
			ignore: "active,expand"
		}, [s]), s;
	} };
}
function Xa(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Za(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Xa(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xa(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Qa(e) {
	var t = e.treeScope, n = e.treeItemRef, r = t.virtualConfig, i = t.treeContentRef, a = t.scrollProps, o = Ar().value, s = Ar("tree").value, c = Wa(e).handleClick, l = Ga(e).renderIcon, u = qa(e).renderLabel, d = Ja(e).renderLine, f = Ya(e).renderOperations, p = Aa(e), m = p.dragStates, h = p.handleDragStart, g = p.handleDragEnd, _ = p.handleDragOver, v = p.handleDragLeave, y = p.handleDrop, b = Tn(i, n, We(Za({}, a?.value))), x = b.hasLazyLoadHolder, S = b.tRowHeight;
	function C() {
		var t = e.node;
		if (r?.isVirtualScroll.value) var i = setTimeout(function() {
			r.handleRowMounted({
				ref: n,
				data: t
			}), clearTimeout(i);
		}, 100);
	}
	qe(function() {
		C();
	}), Ce(function() {
		C();
	});
	var w = function() {
		return `--level: ${e.node.level};`;
	}, T = function() {
		var t = e.node, n = m.isDragOver, r = m.isDragging, i = m.dropPosition, a = [];
		return a.push(`${s}__item`), a.push(Z(Z(Z({}, `${s}__item--open`, t.expanded), `${o}-is-active`, t.isActivable() ? t.actived : !1), `${o}-is-disabled`, t.isDisabled())), a.push(Z({}, `${s}__item--draggable`, !t.isDisabled() && t.isDraggable())), t.visible ? a.push(`${s}__item--visible`) : a.push(`${s}__item--hidden`), t.vmIsLocked && a.push(`${s}__item--locked`), t.vmIsRest && a.push(`${s}__item--matched`), a.push(Z(Z(Z(Z({}, `${s}__item--dragging`, r), `${s}__item--tip-top`, n && i < 0), `${s}__item--tip-bottom`, n && i > 0), `${s}__item--tip-highlight`, !r && n && i === 0)), a;
	}, E = function(e) {
		var t = [], n = l(e), r = d(e);
		r && t.push(r), n && t.push(n);
		var i = u(e);
		i && t.push(i);
		var a = f(e);
		return a && t.push(a), t;
	};
	return {
		hasLazyLoadHolder: x,
		tRowHeight: S,
		renderItemNode: function(t) {
			var n = e.node, r = e.props;
			if (!n) return null;
			var i = n.level, a = n.value, o = w(), s = T(), l = e;
			return l.stateId = r.stateId, q("div", {
				ref: "treeItemRef",
				class: s,
				"data-value": a,
				"data-level": i,
				style: o,
				onClick: function(e) {
					return c(e);
				},
				draggable: !n.isDisabled() && n.isDraggable(),
				onDragstart: function(e) {
					return h(e);
				},
				onDragend: function(e) {
					return g(e);
				},
				onDragover: function(e) {
					return _(e);
				},
				onDragleave: function(e) {
					return v(e);
				},
				onDrop: function(e) {
					return y(e);
				}
			}, [x.value ? [q("div", null, null)] : E(t)]);
		}
	};
}
function $a(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function eo(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $a(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $a(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var to = h(eo(eo({ props: {
	stateId: { type: String },
	itemKey: { type: String },
	rowIndex: { type: Number },
	treeScope: { type: Object }
} }, wa), {}, {
	setup: function(e, t) {
		var n = Ua(e, t).state, r = n.treeItemRef;
		return F(), {
			treeItemRef: r,
			renderItemNode: Qa(n).renderItemNode
		};
	},
	render: function(e) {
		var t = Ea(e);
		return typeof this.renderItemNode == "function" ? this.renderItemNode(t) : null;
	}
}));
function no(e) {
	var t = e, n = t.props, r = t.context, i = Ha(e), a = i.toggleExpanded, o = i.toggleActived, s = i.toggleChecked;
	return {
		handleChange: function(e, t) {
			var r = n.disabled, i = e.node;
			i && !r && !i.disabled && i.isCheckable() && s(i, t);
		},
		handleClick: function(e) {
			var i = e.mouseEvent, s = e.event, c = e.node;
			if (c && i) {
				t.mouseEvent = i;
				var l = n.expandOnClickNode, u = !n.disabled && !c.disabled && c.isActivable(), d = !1;
				["trigger", "ignore"].forEach(function(e) {
					var t = Ia(e, s.target, s.currentTarget)?.value || "";
					t.indexOf("expand") >= 0 && (e === "trigger" ? (l = !0, d = !0) : e === "ignore" && (l = !1)), t.indexOf("active") >= 0 && e === "ignore" && (u = !1);
				}), l && (a(c), d) || (u && o(c), Na(n, r, "click", {
					node: c.getModel(),
					e: i
				}), t.mouseEvent = null);
			}
		}
	};
}
function ro(e) {
	var t = e.store, n = e.scope, r = e.allNodes, i = e.nodes, a = e.virtualConfig, o = no(e), s = o.handleClick, c = o.handleChange, l = F(!1), u = /* @__PURE__ */ new Map(), d = function() {
		r.value = t.getNodes();
	}, f = function() {
		if (!a?.isVirtualScroll.value) {
			var e = [], n = !1;
			r.value.forEach(function(t) {
				t.visible && (n = !0, u.set(t.value, t.value)), u.has(t.value) && e.push(t);
			}), u.forEach(function(e) {
				t.getNode(e) || u.delete(e);
			}), i.value = e, l.value = !n;
		}
	}, p = function() {
		if (a?.isVirtualScroll.value) {
			var e = a.visibleData.value;
			i.value = e, l.value = e.length <= 0;
		}
	}, m = function(e, t, r, i) {
		var a = t.VIRTUAL_SCROLL_INDEX || r, o = t[_a];
		return q(to, {
			key: o,
			rowIndex: a,
			stateId: i,
			itemKey: o,
			treeScope: n,
			onClick: s,
			onChange: c
		}, null);
	};
	return G(r, f), G(a.visibleData, p), d(), f(), p(), t.emitter.on("update", d), {
		nodesEmpty: l,
		renderTreeNodes: function(e) {
			var t = `render-${(/* @__PURE__ */ new Date()).getTime()}`;
			return i.value.map(function(n, r) {
				return m(e, n, r, t);
			});
		}
	};
}
function io(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ao(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? io(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : io(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function oo(e) {
	var t = e, n = t.props, r = t.context, i = t.allNodes, a = t.nodes, o = t.scope, s = t.treeContentRef, c = t.isScrolling, l = O(function() {
		return ao({ rowHeight: 34 }, n.scroll);
	});
	o.scrollProps = l;
	var u = O(function() {
		return {
			data: i.value.filter(function(e) {
				return e.visible;
			}),
			scroll: l.value,
			preventResizeRefresh: !0
		};
	}), d = Nr(s, u);
	o.virtualConfig = d, t.virtualConfig = d, qe(function() {
		d?.isVirtualScroll.value && d.handleScroll();
	});
	var f = function(e) {
		var t;
		(t = n.onScroll) == null || t.call(n, { e }), r.emit("scroll", { e });
	}, p = null, m = function() {
		c.value = !0, p &&= (clearTimeout(p), null), p = setTimeout(function() {
			p = null, c.value = !1;
		}, 100);
	}, h = 0;
	return {
		treeContentRef: s,
		onInnerVirtualScroll: function(e) {
			m();
			var t = d?.isVirtualScroll.value, n = (e.target || e.srcElement).scrollTop;
			h === n ? h = 0 : t && (d.handleScroll(), a.value = d.visibleData.value), h = n, f(e);
		},
		virtualConfig: d,
		scrollToElement: function(e) {
			var t = e.index;
			if (!t && t !== 0) {
				if (e.key == null) {
					kt.error("Tree", "scrollToElement: one of `index` or `key` must exist.");
					return;
				}
				if (t = i.value?.findIndex(function(t) {
					return [bn(t.data, "key"), bn(t.data, n.keys?.value || "value")].includes(e.key);
				}), t < 0) {
					kt.error("Tree", `${e.key} does not exist in data, check \`key\` or \`data\` please.`);
					return;
				}
			}
			d.scrollToElement(ao(ao({}, e), {}, { index: t - 1 }));
		}
	};
}
function so(e, t) {
	var n = F(), r = F([]), i = F([]), a = F(!1), o = c(e), s = Oa(e, o, "value", "defaultValue", "onChange", "change"), l = Oa(e, o, "actived", "defaultActived", "onActive", "active"), u = Oa(e, o, "expanded", "defaultExpanded", "onExpand", "expand");
	function d(e) {
		f.store = e, f.scope.store = e, i.value = e.getNodes();
	}
	var f = {
		props: e,
		context: t,
		store: null,
		treeContentRef: n,
		nodes: r,
		allNodes: i,
		isScrolling: a,
		mouseEvent: null,
		virtualConfig: null,
		scope: {
			store: null,
			treeContentRef: n,
			treeProps: e,
			scopedSlots: {},
			virtualConfig: null
		},
		setStore: d,
		refProps: o,
		vmValue: s,
		vmActived: l,
		vmExpanded: u
	};
	return { state: f };
}
function co(e) {
	var t = e.props, n = e.context, r = e.refProps, i = t.valueMode, a = t.filter, o = t.keys, s = new Ca({
		valueMode: i,
		checkAllAffectedBy: t.checkAllAffectedBy,
		filter: a
	}), c = e.vmValue[0], l = e.vmActived[0], u = e.vmExpanded[0], d = function() {
		var e = Jt(t, [
			"expandAll",
			"expandLevel",
			"expandMutex",
			"expandParent",
			"activable",
			"activeMultiple",
			"disabled",
			"disableCheck",
			"checkable",
			"draggable",
			"checkStrictly",
			"checkAllAffectedBy",
			"load",
			"lazy",
			"valueMode",
			"filter",
			"allowFoldNodeOnFilter"
		]);
		s.setConfig(e);
	}, f = function() {
		var e = t.expandParent;
		if (Array.isArray(u.value)) {
			var n = /* @__PURE__ */ new Map();
			u.value.forEach(function(t) {
				if (n.set(t, !0), e) {
					var r = s.getNode(t);
					r && r.getModel().getParents().forEach(function(e) {
						n.set(e.value, !0);
					});
				}
			});
			var r = Array.from(n.keys());
			s.setExpanded(r);
		}
	}, p = !1, m = null, h = function() {
		if (t.allowFoldNodeOnFilter && p) {
			if (p = !1, t.filter) {
				m ||= s.getExpanded();
				var e = [];
				s.getNodes().forEach(function(t) {
					t.vmIsLocked && e.push(t.value);
				}), s.setExpanded(e);
			} else m &&= (s.replaceExpanded(m), null);
		}
	}, g = function(e, n) {
		t.allowFoldNodeOnFilter && (p = e !== n);
	}, _ = function(e) {
		var r = { node: e.node.getModel() };
		Array.isArray(c.value) && c.value.length > 0 && s.replaceChecked(c.value), Array.isArray(u.value) && u.value.length > 0 && s.replaceExpanded(u.value), Array.isArray(l.value) && l.value.length > 0 && s.replaceActived(l.value), t != null && t.onLoad && t?.onLoad(r), n.emit("load", r);
	}, v = function(e) {
		s.reload(e || []), s.refreshNodes(), Array.isArray(c.value) && s.setChecked(c.value), f(), Array.isArray(l.value) && s.setActived(l.value), s.refreshState();
	};
	function y() {
		s.setConfig({ keys: o }), d(), s.append(t.data || []), s.refreshNodes(), Array.isArray(c.value) && s.setChecked(c.value), f(), Array.isArray(l.value) && s.setActived(l.value), s.emitter.on("load", _), s.emitter.on("update", h);
	}
	return y(), e.setStore(s), G(function() {
		return Dn(c.value || []);
	}, function(e) {
		s.replaceChecked(e);
	}), G(function() {
		return Dn(u.value || []);
	}, function(e) {
		s.replaceExpanded(e);
	}), G(function() {
		return Dn(l.value || []);
	}, function(e) {
		s.replaceActived(e);
	}), G(r.filter, function(e, t) {
		g(e, t);
	}), G(r.keys, function(e) {
		s.setConfig({ keys: e });
	}), G(r.expandAll, function(e) {
		if (e) {
			var t = s.getNodes().filter(function(e) {
				return Array.isArray(e.children) && e.children.length;
			}).map(function(e) {
				return e.value;
			});
			s.setExpanded(t);
		} else s.replaceExpanded(m), m = null;
	}), {
		store: s,
		rebuild: v,
		checkFilterExpand: g,
		updateStoreConfig: d,
		updateExpanded: f,
		expandFilterPath: h
	};
}
function lo(e) {
	return e && (isNaN(Number(e)) ? e : `${e}px`);
}
function uo(e) {
	var t = e.props, n = Ar("tree").value, r = Ar().value, i = e.virtualConfig, a = e.isScrolling, o = e.refProps, s = o.height, c = o.maxHeight;
	return {
		treeClasses: O(function() {
			var e = [n], o = t.disabled, s = t.hover, c = t.transition, l = t.checkable, u = t.draggable, d = t.expandOnClickNode, f = t.scroll;
			return o && e.push(`${r}-is-disabled`), s && e.push(`${n}--hoverable`), l && e.push(`${n}--checkable`), u && e.push(`${n}--draggable`), c && e.push(`${n}--transition`), d && e.push(`${n}--block-node`), i?.isVirtualScroll.value ? (e.push(`${n}__vscroll`), a.value && e.push(`${n}--scrolling`)) : f && f.type === "lazy" && e.push(`${n}__lazyload`), e;
		}),
		treeContentStyles: O(function() {
			return {
				height: lo(s.value),
				maxHeight: lo(c.value),
				overflowY: lo(s.value) || lo(c.value) ? "auto" : void 0
			};
		}),
		scrollStyles: O(function() {
			var e = `translateY(${i?.isVirtualScroll.value ? i?.translateY.value : 0}px)`;
			return {
				transform: e,
				"-ms-transform": e,
				"-moz-transform": e,
				"-webkit-transform": e
			};
		}),
		cursorStyles: O(function() {
			var e = `translate(0, ${i?.isVirtualScroll.value ? i?.translateY.value : 0}px)`;
			return {
				transform: e,
				"-ms-transform": e,
				"-moz-transform": e,
				"-webkit-transform": e
			};
		})
	};
}
var fo = {
	activable: Boolean,
	activeMultiple: Boolean,
	actived: {
		type: Array,
		default: void 0
	},
	defaultActived: { type: Array },
	allowDrop: { type: Function },
	allowFoldNodeOnFilter: Boolean,
	checkAllAffectedBy: {
		type: String,
		default: "all",
		validator: function(e) {
			return !e || ["all", "onlyEnabled"].includes(e);
		}
	},
	checkProps: { type: Object },
	checkStrictly: Boolean,
	checkable: Boolean,
	data: {
		type: Array,
		default: function() {
			return [];
		}
	},
	disableCheck: {
		type: [Boolean, Function],
		default: !1
	},
	disabled: Boolean,
	draggable: Boolean,
	empty: {
		type: [String, Function],
		default: ""
	},
	expandAll: Boolean,
	expandLevel: {
		type: Number,
		default: 0
	},
	expandMutex: Boolean,
	expandOnClickNode: Boolean,
	expandParent: Boolean,
	expanded: {
		type: Array,
		default: void 0
	},
	defaultExpanded: {
		type: Array,
		default: function() {
			return [];
		}
	},
	filter: { type: Function },
	height: { type: [String, Number] },
	hover: Boolean,
	icon: {
		type: [Boolean, Function],
		default: !0
	},
	keys: { type: Object },
	label: {
		type: [
			String,
			Boolean,
			Function
		],
		default: !0
	},
	lazy: {
		type: Boolean,
		default: !0
	},
	line: {
		type: [Boolean, Function],
		default: !1
	},
	load: { type: Function },
	maxHeight: { type: [String, Number] },
	operations: { type: Function },
	scroll: { type: Object },
	transition: {
		type: Boolean,
		default: !0
	},
	value: {
		type: Array,
		default: void 0
	},
	modelValue: {
		type: Array,
		default: void 0
	},
	defaultValue: {
		type: Array,
		default: function() {
			return [];
		}
	},
	valueMode: {
		type: String,
		default: "onlyLeaf",
		validator: function(e) {
			return !e || [
				"onlyLeaf",
				"parentFirst",
				"all"
			].includes(e);
		}
	},
	onActive: Function,
	onChange: Function,
	onClick: Function,
	onDragEnd: Function,
	onDragLeave: Function,
	onDragOver: Function,
	onDragStart: Function,
	onDrop: Function,
	onExpand: Function,
	onLoad: Function,
	onScroll: Function
};
function po(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function mo(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? po(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : po(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ho(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !ct(e);
}
var go = Ta(h({
	name: "TTree",
	model: {
		prop: "value",
		event: "change"
	},
	props: fo,
	setup: function(e, t) {
		var n = Qt("tree"), r = n.t, i = n.global, a = Ar(), o = Ar("tree"), s = sn(), c = Wn().keepExpand, l = so(e, t).state, u = l.treeContentRef, d = l.isScrolling, f = co(l), p = f.store, m = f.updateStoreConfig, h = f.rebuild;
		Va(l);
		var g = Ha(l), _ = g.setActived, v = g.setExpanded, y = g.setChecked, b = oo(l), x = b.onInnerVirtualScroll, S = b.virtualConfig, C = b.scrollToElement, w = ro(l), T = w.renderTreeNodes, E = w.nodesEmpty, D = uo(l);
		return {
			t: r,
			global: i,
			classPrefix: a,
			componentName: o,
			state: l,
			store: p,
			treeClasses: D.treeClasses,
			treeContentRef: u,
			renderTNodeJSX: s,
			keepExpand: c,
			rebuild: h,
			updateStoreConfig: m,
			setActived: _,
			setExpanded: v,
			setChecked: y,
			renderTreeNodes: T,
			nodesEmpty: E,
			isScrolling: d,
			onInnerVirtualScroll: x,
			treeContentStyles: D.treeContentStyles,
			scrollStyles: D.scrollStyles,
			cursorStyles: D.cursorStyles,
			virtualConfig: S,
			scrollToElement: C,
			scrollTo: C
		};
	},
	watch: { data: function(e) {
		this.rebuild(e);
	} },
	methods: {
		refresh: function() {
			this.store.refreshState();
		},
		setItem: function(e, t) {
			var n = this, r = this.store.getNode(e), i = t, a = Object.keys(i);
			r && i && ([
				"expanded",
				"actived",
				"checked"
			].forEach(function(e) {
				if (a.includes(e)) {
					var t = i[e];
					delete i[e];
					var o = n[`set${Wt(e)}`];
					Ln(o) && o.call(n, r, t);
				}
			}), r.set(i));
		},
		getItem: function(e) {
			return this.store.getNode(e)?.getModel();
		},
		getItems: function(e) {
			return this.store.getNodes(e).map(function(e) {
				return e.getModel();
			});
		},
		appendTo: function(e, t) {
			var n = this.store, r = [];
			r = Array.isArray(t) ? t : [t], r.forEach(function(t) {
				var r = Ba(n, t?.value ?? "");
				r ? n.appendNodes(e, r) : n.appendNodes(e, t);
			});
		},
		insertBefore: function(e, t) {
			var n = this.store, r = Ba(n, t?.value ?? "");
			r ? n.insertBefore(e, r) : n.insertBefore(e, t);
		},
		insertAfter: function(e, t) {
			var n = this.store, r = Ba(n, t?.value ?? "");
			r ? n.insertAfter(e, r) : n.insertAfter(e, t);
		},
		remove: function(e) {
			return this.store.remove(e);
		},
		getIndex: function(e) {
			return this.store.getNodeIndex(e);
		},
		getParent: function(e) {
			return this.store.getParent(e)?.getModel();
		},
		getParents: function(e) {
			return this.store.getParents(e).map(function(e) {
				return e.getModel();
			});
		},
		getPath: function(e) {
			var t = this.store.getNode(e), n = [];
			return t && (n = t.getPath().map(function(e) {
				return e.getModel();
			})), n;
		},
		getTreeData: function(e) {
			var t = [];
			if (e != null) {
				var n = this.store.getNode(e);
				if (!n) return [];
				t = n.walk();
			} else t = this.store.getNodes();
			var r = /* @__PURE__ */ new Map(), i = [];
			return t.forEach(function(e) {
				var t = e.value, n = mo(mo({}, e.data), {}, { value: t });
				n.children !== !0 && delete n.children, r.set(t, n);
				var a = e.getParent();
				if (!a) i.push(n);
				else {
					var o = r.get(a.value);
					o ? (Array.isArray(o.children) || (o.children = []), o.children.push(n)) : i.push(n);
				}
			}), i;
		}
	},
	render: function(e) {
		var t = this.state, n = this.treeClasses, r = this.updateStoreConfig, i = this.renderTreeNodes, a = this.nodesEmpty, o = this.isScrolling, s = this.virtualConfig, c = this.treeContentStyles, l = this.scrollStyles, u = this.cursorStyles, d = Ea(e), f = t.scope, p = t.allNodes, m = t.refProps;
		f.scopedSlots = Da(this), r();
		var h = i(d), g = this.componentName, _ = s.isVirtualScroll.value, v = null;
		if (a) {
			var y = !this.empty && !this.$slots.empty ? this.t(this.global.empty) : this.renderTNodeJSX("empty");
			v = q("div", { class: `${g}__empty` }, [y]);
		} else h.length <= 0 && (v = q("div", null, null));
		var b = this.$props.transition, x = null;
		x = !b || !this.keepExpand || _ && o ? q("div", {
			class: `${g}__list`,
			style: l
		}, [h]) : q(qr, {
			tag: "div",
			class: `${g}__list`,
			"enter-active-class": `${g}__item--enter-active`,
			"leave-active-class": `${g}__item--leave-active`,
			style: l
		}, ho(h) ? h : { default: function() {
			return [h];
		} });
		var S = {
			width: "1px",
			height: "1px",
			opacity: 0,
			pointerEvents: "none",
			position: "absolute",
			left: 0,
			top: `${(p.value?.filter(function(e) {
				return e.visible;
			}).length ?? 0) * (m.scroll.value?.rowHeight ?? 34)}px`
		}, C = q("div", { style: S }, null);
		return q("div", {
			class: n,
			ref: "treeContentRef",
			onScroll: this.onInnerVirtualScroll,
			style: c
		}, [
			_ && q("div", {
				class: `${g}__vscroll-cursor`,
				style: u
			}, null),
			v || x,
			_ && C
		]);
	}
})), _o = er(Wi), vo = {
	closeBtn: {
		type: [
			String,
			Boolean,
			Function
		],
		default: void 0
	},
	content: { type: [String, Function] },
	default: { type: [String, Function] },
	duration: {
		type: Number,
		default: 3e3
	},
	footer: { type: [String, Function] },
	icon: {
		type: [Boolean, Function],
		default: !0
	},
	theme: {
		type: String,
		default: "info",
		validator: function(e) {
			return !e || [
				"info",
				"success",
				"warning",
				"error"
			].includes(e);
		}
	},
	title: { type: [String, Function] },
	onClose: Function,
	onCloseBtnClick: Function,
	onDurationEnd: Function
}, yo = "16px", bo = Object.keys({
	"top-left": {
		left: yo,
		top: yo
	},
	"top-right": {
		right: yo,
		top: yo
	},
	"bottom-right": {
		right: yo,
		bottom: yo
	},
	"bottom-left": {
		left: yo,
		bottom: yo
	}
}), xo = {
	duration: 200,
	easing: "linear"
}, So = function(e, t, n) {
	if (!bo.includes(e)) return null;
	if (e === "top-right") return [{
		opacity: 0,
		transform: `translateX(${t}px)`
	}, {
		opacity: 1,
		transform: "translateX(0px)"
	}];
	if (e === "bottom-right") return [{
		opacity: 0,
		transform: `translateX(${t}px)`,
		marginBottom: `-${n}px`
	}, {
		opacity: 1,
		transform: "translateX(0px)"
	}];
	if (e === "top-left") return [{
		opacity: 0,
		transform: `translateX(-${t}px)`
	}, {
		opacity: 1,
		transform: "translateX(0px)"
	}];
	if (e === "bottom-left") return [{
		opacity: 0,
		transform: `translateX(-${t}px)`,
		marginBottom: `-${n}px`
	}, {
		opacity: 1,
		transform: "translateX(0px)"
	}];
}, Co = function(e, t, n) {
	if (!bo.includes(e)) return null;
	if (e === "top-right") return [{
		opacity: 1,
		transform: "translateX(0px)"
	}, {
		opacity: 0,
		transform: `translateX(${t}px)`,
		marginBottom: `-${n}px`
	}];
	if (e === "bottom-right") return [{
		opacity: 1,
		transform: "translateX(0px)"
	}, {
		opacity: 0,
		transform: `translateX(${t}px)`
	}];
	if (e === "top-left") return [{
		opacity: 1,
		transform: "translateX(0px)"
	}, {
		opacity: 0,
		transform: `translateX(-${t}px)`,
		marginBottom: `-${n}px`
	}];
	if (e === "bottom-left") return [{
		opacity: 1,
		transform: "translateX(0px)"
	}, {
		opacity: 0,
		transform: `translateX(-${t}px)`
	}];
}, wo = function(e, t) {
	if (e) {
		var n = e?.offsetHeight || 0, r = So(t, e?.offsetWidth || 0, n);
		r && e.animate && e.animate(r, xo);
	}
}, To = function(e, t, n) {
	if (e) {
		var r = e?.offsetHeight || 0, i = Co(t, e?.offsetWidth || 0, r);
		if (!i) return n();
		var a = e.animate && e.animate(i, xo);
		a ? a.onfinish = function() {
			n();
		} : (e.style.display = "none", n());
	}
};
function Eo(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Do(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Eo(Object(n), !0).forEach(function(t) {
			Z(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Eo(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Oo = h({
	name: "TNotification",
	props: Do(Do({}, vo), {}, {
		placement: String,
		className: String
	}),
	setup: function(e, t) {
		var n = t.slots, r = t.expose, i = Ar("notification"), a = Qt("classPrefix").classPrefix, o = qn({
			InfoCircleFilledIcon: xn,
			CheckCircleFilledIcon: yr,
			CloseIcon: Rn
		}), s = o.InfoCircleFilledIcon, c = o.CheckCircleFilledIcon, l = o.CloseIcon, u = sn(), d = In(), f = F(null), p = F(null), m = function(t) {
			To(p.value, e.placement, function() {
				var n;
				(n = e.onCloseBtnClick) == null || n.call(e, { e: t });
			});
		}, h = function() {
			To(p.value, e.placement, function() {
				var t;
				(t = e.onClose) == null || t.call(e);
			});
		}, g = function() {
			var t;
			if (e.icon === !1) return null;
			if (Ln(e.icon)) t = e.icon(N);
			else if (n.icon) t = n.icon(null);
			else if (e.theme) {
				var r = e.theme === "success" ? q(c, { class: `${a.value}-is-${e.theme}` }, null) : q(s, { class: `${a.value}-is-${e.theme}` }, null);
				t = q("div", { class: `${a.value}-notification__icon` }, [r]);
			}
			return t;
		}, _ = function() {
			var e = q(l, null, null);
			return q("span", {
				class: `${a.value}-message__close`,
				onClick: m
			}, [u("closeBtn", e)]);
		}, v = function() {
			return q("div", { class: `${i.value}__content` }, [d("default", "content")]);
		}, y = function() {
			e.duration && clearTimeout(f.value);
		}, b = function() {
			e.duration && (f.value = Number(setTimeout(function() {
				y(), To(p.value, e.placement, function() {
					var t;
					(t = e.onDurationEnd) == null || t.call(e);
				});
			}, e.duration)));
		};
		return je(function() {
			e.duration && b();
		}), qe(function() {
			wo(p.value, e.placement);
		}), r({ close: h }), function() {
			return q("div", {
				ref: p,
				class: [i.value, e.className],
				onMouseenter: y,
				onMouseleave: b
			}, [g(), q("div", { class: `${i.value}__main` }, [
				q("div", { class: `${i.value}__title__wrap` }, [q("span", { class: `${i.value}__title` }, [u("title")]), _()]),
				v(),
				u("footer")
			])]);
		};
	}
}), ko = er(Oo), Ao = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAACXBIWXMAAAsSAAALEgHS3X78AAAgAElEQVR4nO19e5RdVZ3mt8+tBPKCYB7KM0El5IGCQBJA28RHa7coMr26p1evxRJwzagjOqOjzFozthLtWb3aGbGxhdHli6CZxnHUBkRnemyxgquXkBdoihAqNqmSkIJKghSpFBJSZ88f+/Xbj/O85967q1LfSuWexz7v/e3v9+29zz6Mc46phKXX7b0EwHIAl8i/hXJ+We/OagYBDAMYIn+PAhga3bLy0d6dUnWw2Amy9Lq9GwGovw2dP2Lc96M7YJ3c+RgEWfoB9I9uWdnfyYO1iygJsvS6vTdAEOJaAKe3v8f4rnF6oS1CjQG4B4Ismxs5nQYRDUGkUtyARkgRxzWd3KhFGkWWzbEoS88JItViE9ryEDOEmBqoRJphAJt6rSo9IcjS6/YuBPAx+deGWswQY+qiNFnGANwG4LbRLSuf79z5hNF1gkjFuA29JMYMr5pBY16+1I7GAHys24rSNYJIj7EZ3Q6lMjeZYUl7yMnUtYlTasNhADd0y6N0nCAynNoM4L3t7anCeXpJZ8jQPQQyeWXClNrgXgiidDTs6ihBll6391oIcnSnVopnzjSz/xmgem5nubNtHmsMgiT3VDqlKmfQCYJI1bgNwPXt763E+VUiRsb6GY4UozC/FiWoS5bChHdB+JPG1aRxgsiuIJsBXNz+3grOrRQxAstnQrA2kJFZg4vzMjYLTlY+rsGvINSk0a4sjRJEGvF70I3Wb+5NZG+bQwied5xIGlF7ApadIVkwsxapQ9b+GiXKGIBrmzTwjRFEVt/e2cjOcjNtUTqem84ihL525qWrdW5TFmVjncB9IkSyiZOX8QsI1nYohxubqg5uhCBLr9u7CcAtbe8IQDlyFKiGk84nBXP24SqOS5yS5zdlkZXhwkTwtyHECRImK/PnEKV9knx2dMvKTUWJCo/SLkGWXrd3Mxox4wpFJtpdX4IYHimyluecw3TkRRYy855LCnlTmEsEuS6PLLlEKasmxeZ9dMvKG4oS5R6hHYJ0jRx6VUZGziWGmza0LOscTiZWZKFM2BQiRpgstYjSQ5LUJkizYZVCFfXwyRFWDO7P6+1cRQmfQ66Rn6YIG3GxxqzKyuyKINlkySZKHTXpXLhViyDNGnKFpsih/gvMu6Qg8/72Jc5tWiPDH+j8zILLNTmK5usSpT5Jahn3ygSRVbk/r3qgYuQRJJBhi8jBQ0QIkMINuUL3Qy1jzvx0AjXhPLDMS+cTxMrsTKVxpi1VcQnXcZK8pWoVcCWCyEbAfjTSzkFRVz2yyOFOp3b6IJFA5gOGHiio3cq5juhQtdYq4Ce4k4aGUlQZPDJkhF+umnSGJGMANlZpTCxNENl9pB+NtJC7KKsefhjkZ3iAEkJl+mxiZBMmbPZrXEd0KCxpSdKQueYI1lyxMCm0OrAAUQKk8dWkUZL8CoIkpbql9JVJJHEbOkKODGTlNVqgF5GDcxjVIASg5KAEArKJY+KrwDlNFWIEkNliLjMsF5mVuyW6VBCT+U1a+34xcEkOxiVJ1M70NkRNOAfXAqKUiu4PZv/uYnd9GBdD5OUbshJYd6GMgsheuf9QZofVUU89VKZff+E8fOeT5+v8rLmhtuLW1sF1CG3nHjJnm7w07rHdtKH0Xhr3mAF4tysrTQ7GJ05g34FxAMC+A+M4OnECu/b9Ds8ceQkjR16EpRIAgMQu4RVh3JorRtXDTZOtLO0pSaFK/qsyvYALCSJDqyE07jsUKhCE5DSqHh99zxJ89D2vnCFImwQJiqP8HX/xBB4ZfB6PDP4OD/7qEEaee0muoaRJrDCLaQIlehlYAoCBWeEYIVpWeAZkk6S+H1leFGqVIcg9aPtlpzzk5Y4QQWjIZJZvufl8rF0xf4YgOWiHIC6eee73ePDRQ/jeA09h5MjvCTES8st8ouSpiWXa1fZFJGnLj9w7umXltXkJcgnSuSpdiqynUhReyQU8BQCcNifBA59fhflzWjMEyUtTMUHhNgAeGfwdvnn/k9i173knwxuSGKK4hEikmjihGNAQSQpDrdyq36Rg481Fe+8avCelAiph8l6YOIEP3/5k109rBsAbVpyB2//jZbjj45fiDRecBp5OioKLT8q/FOApOJk2lSUpOE/BQZepkiSFKrU4yHKxMmPaRSHFN+etzCSIbC1fVrT37sINr8QydQ+27T2K2+8b6cmZzUAR5XJ87M9WYN4cZhMlFWThXBBCEyU1hClNkmAI7s+WxDKZ14MIhlidN+YUJUOskP+Q4ZUqicA5OE/xnf90IdZeuMCsgn1PZ0Ks8gnq5TngNweO4q8278a+p46J8IolImSyjDpZpkKyzFDMqSmzar0UaodamYY9S0HaHNCt06B17aZUUW0ZN315EEdfnOzh+c3gtecswB2fWIdLV5yuwysdYkllsZRE+cmQkliK4hUvGdOVcDpEnveQR5ApgLDKvDAxiZv+7okendMMFObP6cPtn1iHq698lQ6lTNiV6pBLkMEmCS34rF+wmqFWIXnKEUTGYxGrB+DHHCQwkjd3294x3H7PU90/tRl4+A9/vhoXnDMvrBwZJNHLAj0jTM8HHsj39VUk5EVCCrKp7hGigZTnL//DMLbvHev12Zz0mD+nD3fcvB7z5yRQtVoWKSySGCJwy7Bb7jCA2sSg2OQusAgi2z0iq7mqA2PqbvrSAI5OnOjt6cwA8+fMwuc/fJkkwKSvHHpeqYisAoZNGitYyFQR1A2zlkkOaLgKckPRHqYGTInzwsQkbvrS7t6ezgwAAG+4cBH+4OIlJMRylcMNvxwF0eE0VZQQ2lKTG+iMS5DcZveYkf1aLMe2x5/H7T+caUSMAR//izVAahPBUg5Qf5ERahHjzj3yENTjicUBTZCpYc6rwlQN3v7DJ7H98ed6ezozwKsWzcXVV50ja7VUuJVKEvg+xHplwSNCHRUpZI1l1qmCbCzaMmZkDzJgcNOtj8z4kQjwb669MGDUXcIYRRHr4KhImXaR2tioJihBIguv8jJ8MRl8iP5aN31xZ90TmkFDeNWiubjg3AW2BwGt2iUk4K5auO0foXYRgjbDrATQtVc9Cq8Cmb10/s97FyCMbXuO4ODhF6ttNIPGcfUbzzPGHNSPBAy78ibcMeq0hT2IttpENgJGQTbW3VPXYPW74Qj2wSmBs5ecirMWz2nuvGZQC5euWux7Dt0wKPvY0e4lVnuIyvhMr7craYqIUYo4G4EpQxBGpigZsi6UOb8G61YtauysZlAfF5y7UL67o6p7FTlIrZXsfOqbdThVvqTgbMSCAHAIcklju+0GcobmL8L61TMEiQUXnHs6FClsz8FJaAXbkAfNegEr6pHmEgBI5FhXPa7erZnhrcEB6H7cEMysWzdDkGhw6aoltueAVBGLGKSKVyx0fhlJG0JbPuSSBMDyunvoKIIv6OclloadUZLY+zh7yZwZ/xERzlw8l/gOuzrXhFaOwuSEWdV8SCksTzDVwiuNHPK4IZicX7fqFR08nxlUxVmL50FU79JqWpcQEooMOszK2mtZH1IqUcQKEkKVppGAT1m/eoYg0cEiQyo5kfrrPXWo6EPqYfkUIkh2zZQHHp5Zt/qMJk9oBm3izMXzQMlhFASmNsvqc1WAgiGsaiAmgpQ36ky/ahvaLryfGf8RH161eJ7xFTqEUr9UFTLCrsw8EEA97ixPMKXf/2DOT/aNWrdqRj2ihTbb9FfNkhpJzuVk9vdgwkpTW1mWFY2LNW2watn8Xp/CDILwvYTd3V2lAQAWMO4U9dvHsjCtCOIPLmYwoyDx4ZnD404NllQLtczL72R9Rzy5j+lBkNybxXDa3D6sPG9Bt85mBiVx8NA4mQtV7doNhj46z5IpTpCMG8dgyfO6lQu7eE4zKA9Z2eLVOpplvqfIalF30vCsddUwJQnCg11JsrFu1QxB4gTN5JyIB3OS5BnwzmIKESSvxHAWc5tAM/4jTuza80z5xN3nBoBqn2DrPfK6FyhZ1eQQfXlOm9PCyvPm9+r+Wvif9+3CAw/9izgX6xt/ZpxZxtwGUbszJs8STlLSLph3ClYsX4QFc2dj47rzceaSqei/YnhiURGk6g0JdTHwVWbdqnjGobj3Z49h7/7DYsb50AzzvosBp7cyfXvSZYnbJgD0bx8COMetm/8Z79l4IT5x45swb+7sRq+nXex8vIKC9AhTKMQiKNGlQA04tm5lHOHV+LGXHHKIkc0ZJQdLANaSv+aPsRZYkoCpaZY4f3JZIqbd7X/UP4gP3HJvLy8/iBGrFitOxEuQUoLidm2H0yWBR2PQtw8cEBP0q0lORvZIIQmgPxmgM3+L/CUescx25m9w+Dnc3x/XgN75BHF7ZJcbuSZr87qIlyAA8lkSqg7kVhWvaP+IowV9++4DhBwyA2vVMN/JCJIiaTnkCJHG+QOziYIEO/fE83GhXY8/A9dfGXBncdXcXqFjawEi8iB54GRKmXCny4Ey6Jz6jzjUAwCe2H8Y6iOWzPlgTHA5YKlNfqdMV0npvUllfQCLKqTZN3SEzInzZ/o6s8YgAOzM775R2jwiIUiZrsw0nWvMQw2GHOtXxmPQlYLY5Ah9UYl+SlkQhblm3YO5L3YbEQfQgqrRYxEFDIPDz0F3HQldkvV2aO8QCUEclPEfOS/JaIMeiYLsGHhaG3JLOSxyUDUBVIgEAF5tlgWbEEw1uiGBCUMTgKVYcX487+Pv3DPiEEDdG3Kt6tLot9PB5b1CmFgNI06CAMhuECQ9O3VmsI05ONf+o/l3aKpj++4Dtkqozx975GBOqBXINFlVvMqPMdGZjzH5XrfmDsOKZXG8UTk+cVyEe4nKflRFVCfFkLJwE34GkaWS9ZkUMUEUQv7DfPnUSyuXxdT+IRQERiHAbLKQsMuYd0qMLB+ilnGAM4ARVeUAY4kZ/IAxXLrmzI5faxnsIurBAipivonuFA6M6UJAe5OAbwmiJkemAEGQ7z+ssZIMeWLyHzsGDhLDTVRCP3xTg2WrRmJlAJOX7EoKrskBN+ICYwwcCVactxBnLo6jRm/r9mHYJjuklBnwCAXYF90sIiBIjRgopwWdSxWJy3/YiiDCANVY6IRVFjkoMdzMQ3wH44IkarGOQqWygOMv/nhVh6+0PHY+LqubraiRqEQorKxMniKUSxtPtYZCbtMH9R9OYmd0jGjaPwYOwislGSOLnEzgkSMnLCOkYjSTOSHZimVn4N1vfk13LrgAI4fHMXLomJzLOn+5VpMFJOyytzPk6QziIwiAEEvs9o/8BsL1kagHQBTEi68Ts4yGVlYtlvg1ZAjAquEB3Ey2YO5sbPrQVU1fVm1s3T4EK1N7ymmT26/BYu4lSriFQzOIlCAKiggh/wGngdAsXBeR/9g+8DT0Q/P+nJBJ5/NwiWpv7MPl0IK5s/GZD16BC86Loz8aAPx462/k6as2IViEsGvwzHJNDjiLNTjsRsVmWNJjD9KO/3AbCM1IF7EoyA5FDgBhhoCYdThp5W+F8IFWaa84byFu+cB6XHBeHPcCEH2vBoePQHSPAcz1UQWFoy7ww0mdDkBOgUES1UYEJp2gtP8It5yrdOtWLqxDvcaxfeBg+MEGiOI/6NCDDVwVKTAWzO3DpauWYOOlZ+HqNy1v5BqaxNYdQ7BDKcd/0AxP24WCJCDKUlSQtMGRuAgCINt/kHWu/9DVvTwa9QCUgiAQVolzvmbDa3HNxtdI7tNSUUHOON3OfHBccN5CzJ8zq7mT7wBEeOUUCpbvSPQ9YnSdBadw6XB3lAgJouD6D0c5LP9hsk1MDYTbafsHfdAyZLhmw6tx2aqlwdZ+njGTpYw8b2UEsMIrwDSIgsH0PgasGrvAPQtHVFUNenlS9dCkV32abrtHOMyKpYFQq4cF+8FctvqV3TmZCPDd/7MbRiUDJGCkXYiyoJT/6IxBB2KqxSrjP3LGR4qtg6Jo/wCyYufLTyJyACS8cjpgMmuZWM6IOS/2H2pfIbRPlHgIAqDYfzAdS0wJ/0Fqp9z3Gi5f/arun1SP8OOtgzg6cRzadFvdbmiXfhV2ITvE8vxHAQna5EhkBFEI+Q8y7/kPsX59VP6DGPQATiYF+dr3H4EVPlndawCvqtftsKk8ivIYwfCK1oLloRpjekSQpv2HmI/WfwSeycniP7buGMIzh8c1CeyGQOcdmMjCKyAWBZlm/kO8Xpsl//ykCq+++5PHYKlBgBx+fzMn1OpReAXEQhAAxaoS8B88Tv+xPViDZXCyhFdbdwyJ0RM9Q+4qCSUB4BGKhldqPYDq4VV1REQQBbfrCIPX/gEQRYnRfxzMXX95JC8udRpfvOthRzUcX6EMu/IkIMuhVIVCEaFE63kQ1QnUA4KU8B9ZrWRUOZxlV0TiP57YfxhHj71ElvgP5WTwH9/9yQCeOTRuh0xaPZx2EGtewu2HFer1m4nmlKT3ClLGr08h/1EcXk1//zE+cRxf/8EuK+NTpTDq0SLhV2jMMBJeWWFUidqrhjjSe4IAyGQJ7aAY8h8yTVT+Y7eq3s0w6CdBePXFu36J8YmXJRlaoIPXBdXDUwnkmHOY9ZVQjzGREEShov+Q81H5j91h/6EaPNeumd4KsmvPiGg1t4w2Hb0lXz3sWizXnCt0J7wCuk6QzviP1cvmNXFybcP4D1Ib4+CyaRxijU8cx823/lQrhw6XmAqdXM/hhF1Q7+sr0Fotuqw74RXQawVpy39A+49YQizhP7Iv6sLl8Qzc1gl89itbZWjltpqrjoiJIYqnHm4Nl2k89Mx55cbB+oyJIMQq4T9kutAAcauXzcOCuXH02hfDi4ZKPYHLp3F49d2fDODB7b8FJQUdYd436Sbcss24gmvOxTJfPRw0G2HFQBCFHP9BRcTzH3GoBwBsy/AfCmunqUHftWcEX/z2Q1bG94y5HImeETVhhCz+pyAQUA/AV4+GGeGgiwTpUPtHJAb9if2HMX7suJjJCAGmYw3WvuEjuPnWnzpewzXltFEwARJbObwQK1M9kKMezYdXQC8VpBH/EY+CGP8RLuEuPH8R5kf2CbR2MT5xHB/63I8xPnHCIUMotKKNhcwPv0hVLguRByhWjw6ISY9DrHb9x9x4/Yf+E/PTLbwS5LifmHI/VApPh6p1HRWJRD2AnhNEYRr6D6emdzoRRCnHvuHfBcihqndbPjkSaszJOx6khsq0exTVXHVePYCuDdpwkvgPbSwBK2QAw+UXTQ+C7Bs+QsKqAAlcw52QaR1atfx0tGqYfkRI11wp1XHPqLMmvTfxyTTzH9vU5w3c0Er+aP9R9T2xyLBrzwhuvvWnnuewaqmSBPR7iuIbKC4hnHDKUg+iINYvRRn1aIY4PQzgy/gPQZL4/Uf2G4RCPaZ++8fXv78L3/j+I06Jn0eODFVBRmgV9B9M/qvqPZpDBDks5D/IB3Iy/McVkagHADzxpHyDMNjqC6xdc1ZvT7ANjE8cx81f+Kn4Kq0u+UU/qnxytHSIZVf7MrOOLLP6bAHIzvzdUw+gKwTpjP9YvzoO/3Fw9CiePnQUXslHSsmp2oK+dccwPveVB3HUqakSJb5LgAA5rGlGlIRZf7a/yFMPmvE7rx5ALxSkIf8Ri4KY0Uvs8EDVxly4fOq1f4wcGsdnv7JVqobK/CqDM/ghlhtWycyfUCLQPljQGd6ybgDEl7JEFKE7LuplCrbHs9EscXoUYjXjP+L4QKcawd2tngSABGunUO3VyKFxfO37u/DjB/cBsIkB2I17fi1UyyZP4qqHY8xDvgMwvxnv02gwb6IjiOTzB1PXf2x3PpAjYmxDkqnQvUQTY6tDDLhhkepH5ZAlkZ+4VsRJjKJYoRUC+6TfYawVWtFSsvlmvQ4T5CTwH6PjoJ3r7NqZBGvXxPv++dYdw7i/fx+27vitWKCJoUhArsXqFkIzfktuqwoH2m0EgPJiHKQggXnUjEN8x51DfamX6e8tqkLRIUWQByrqCKRvA91VkOnqPwDYoZWYv/D8V2D+3NlRNX/sG34O9/cPon/HMEYOTcjTph+0SWR04/ShglQJixyMbB/qpBjqVgLtz3zfQQehppk9JdOwSRPkQqhPXD30IMSaTu0fB60Y285AcfS/Gp84jp17RtC/fRg79zyDkUNmlEMkKvMqTwCEhgA13oJpMukv9eouI2Fwzi0/wTgDpxzQBT+X0yl0QcPpfqVsJNzemJN11kk0Q5IIGgqr+Y/Vy+L4ei1AGwhpKAKdAS/vcng1cngcI6Pj2LlnBAcPHcPOPQcxcvgYrIyS9IHG9vb4uNQTJDYxlLEWiQFmMrr4FjucNG4GlaETU89T3i+zEye0EszhWmpSUSvG6QtTlCyQ+4R1zHZJ0kGCTO/+V6L9YxwmlFAPwpTKDAw794zaJSaYd2c41ys9cFI4jBwaF8eUGBk9ioOHjuHoxHEMDj1HD2JKbeoRVPYmlQia2MoHUGLo6zHbmwxLvwLFZXqVeVUhN2mW6/2zHHIoLwJy/BSatFxRT83LPlqM3LuGSdI9BWnKf6yOxX843z+34mzxQD72hQdJuELTOTvjdEIRIjANGbKENk6ocyUhDTXGMOdmaodkZk8AQHkRsS+uiG/F/MxcgvwmPVgC8JQEWoQMSAGegCsf4ZEjEWEXGMBScxw+6SgFI5lf7TuRvl4VCiDHcO9RPZJ0OcRqz3+cs2Q2zl58ahSmd5v6QKfKRLQRDLQaNEAQkKSgd0U9aEIMOg2A6Xl7SwOXAPKXEkLWHDGqIGRbzlTWFCGNKc2Z1D8S/nAOBpGxxdmoMJmSKzWk8JTD9hy0AOFwwzuyD8MGrShWe2JDJOlxQ+EUbv/YHVAQqSJWazJ5yDpDWplSRSlOPM24Cb1UCEHNLE1r9uRPk2MyWhIncrlez8FZAsa5zNhynczkKv+KUzDnKErvhBybCU6BgdPCgat9kUJEpVHlonUfGYBJywfp8C5JZMhGroEn4IwXkKQ6OkSQDvmP2No/ksRWD0tNaKMaJQpgMgC5RpZ4JPGIw1SYlX1uhnehYzkhi8z1jIlSmNHtNJlIaGfEQ2d6izDqcFZGB+yQS52kCqvs89UNjjIdJw2KmiwpzfukIAiRxGJIdRXpjoJMR/9hhUySAPo30OIMWKGKnWnVYjtTGlLYy4K9MCy46mGvY+rYItIC5+RcGH0OdpjLyekgldvrBSb84hYR3MOHBmRI9DTX1bmKKOYect2lhQNJS0Yfic0FnqBNTljoYojVjP+IwYBsk583MC/4KPVIAvOkrYGUjOKZZXSNYCqjUS8if+nTtkpuHVeQNCqs4yTuV0lIbRoDROdARxE0MVIwDjCeit2khECp2Sflmd45JYkkB4e9zIDcv1Tdw5YIw5IWgBZYwsFZC6KgaAGJOqQ8KJNBe6aKVEMPGwqnsP8YGDEPUqsGAqGWTRBmKYj8DT48rlLB9h/2en9TQhKqHpzJBjYTPnHOTeQjczfn5DmAg/NJ4TF4CjWKJdIUl61+JdauXoqzlszDWYvnY8XyMzBvzmz7NLl9ypTLXhkXusQMfOl7T+B7/QeBtCXEQhE0IeGj6z0sslSTlA4QpDP+48rI/IfdBwkwfZBIiKVDCXu4TasWRtf0BMBADDFdkbeBXE/3y+wUnKdgstHNVAbI7SQZWJoCSMHTFAvm9eGtl52Nt649BxvXnmsERm0C5PqiJrFr72Hw9ISp8JBd6jlPwFhqqaNRkZgVZJr5j737j2hSmH5KJISioZXu4KdIQWu3TBzOWPYD5J6C5N1QUYIyt/jUZFGqLdotAHXrOYTzFQRhnIOnkzh78an48L++CNdseI1O28sId/zFlzE4fAQsmQXekmLBIVvoqXOX19gAejuqyRRs/7AbCEFCJxpahUItQxBGvAgxBcHjaadQqiSUrc5qA00uEXIJjjAAk7LU5WL/XH2IaBKcp1gwp4X/fMOleO+GV3dVHYqw6/FRID0BLr0VZwlYmoKzVPqjRFY7y7+gL6uGHjUUVvQfkagHAGwbGCHm3DXgigSJQxa3qjIQagEw3kQiK1gPQh1bJZX3VsYaHJyUtHqxnE6BNAVPJ/H2tWfirz9yBebPmRUNMRQGh47I8CoBTxkYmwRasnpc/ZEKDWPe66NhgnTIf0TS/+roxHHs3f+cGKBA1cLTll4r89MwS/qQELEya3TsVcVQ2YGRApMRcqgwSjbOpWKe80mpHJP4m4+sxbUbzo9KNSh27jkI8BPgqRwEmwuPxHTVtPvXHjmATitIU/5jTRwKIrq3Uy9BFcT2GIyqifvpMRqS6XCNOwTJlRIHzKTR+UKEW1zfX9kdhE9Ch7M8BXiKBXNb+JsPr8fb1p4dJTEUdj12EGjNFsrBW9JHCd+kFaR9Tljo3agmU7L9Q4VXAPUgdujkDJCmlEWToyU3y2g81LelypN2S0vZQVARRVsRmY6rTJUCfBKf//AVeNu6yMmx56Csdk41ITiXyshE7hE5iTfKkR40FFbzH1fG5D92j1jkMKoAUO9BlcJuPJTjSQW7nQC6dgzmGOVA1YND9MpVJWoiOwSatFwSAzzF52+6DG9fd3YM5U8udg4cIEoh843yGx1kdoME6Yz/iOX9j6MTx7F36Ahp/6A+wmR45pHEEEOHVJlGnXm8KDaZIfWArOmZhKr6VB0fOedAKkjyJxvPwZ+8ZXnUyqGwc+ApmO71QFZ+a9eUu+icgjTkP9Ysj+MNwu27D5qSX4dHgAip5IylCuodbmLine7bdtcTsi35CSPgT7R6JLI6V7YLcNMrmMt4nWMS5yw+FZ9+/yX1bkYPsPOxA2CtU8SMm2Ws+9csejOqSUn/cdrcBKuWzY9C/rcN0PDKHtqHvqZqqwMx7YHwyzLp1Nf4MpIBVz04zJuBckMdusrYHSK0+vT7X4cFc+Oryg1hcGgURqXJr7r24DU0Q5quNxROWf8xMAK4mdl5YIyQxLzrbXdgpMQxr6zS/cp9IzStEMoRHOr1Vtrzl8v7rFrMeZpi/Qx6POUAABkUSURBVOpX4A/XnWX6HEaOXbsPBAsi5hZElmJT1CdKQwQp6z84nSHTGe0fkfS/0u0f1vA4lBTMenCWSqjQSr+r7pKDvPij4NVgZc274RWtAJHdSTi0cihz/vE/X9nAXekedj52AExXeLQs/8dYYj+TwkqOamTpjII01f4RiYII/2GUIzu8gnlooESRO1LVvlnkCLWsAwjeJ5dU4NCvrMp2Dw7xdiBPZXUon8TZS07F+jVLoghby2LnnoMwI8rT0DVQIWJNt4/uj2pS1n/MS7A6Rv/h1j654RXN7FaDISGVRTAaZsFsS6AHcbbgKi6zl1neQ9ZecY73v/s1Ne5A77Bv6BCOTpwQBl2/MCWVRH9OWik1JYYKOdsjSlcbCnP9h0obtf8AaJxrfAZgvVLLSIZmNinsoUnDHsQ2lwUP2OIE1zzhTNVYiW7rojvJCfzZW5dVvPre4on9h0R4lSRiTC86imNi3tzM7oXgz1ZBAwRpyH9wmzzR9b+yXp2lmZo0FurwCggZx+zRzJn8R5f5k9ng/u1VIyzojnwprlyzqCM1V9sfGZSHJeevIj45HzymytSqrcYqeMS92rp9SBOD0Y+A0g/zuIUOmqnBAjqhIG35D1VXH0//q23af7iqYTI5c6VcqwUNjUjmYf4v89YjsK0Crd4NhFfSg0C1e8i/d65rZijUo+Mv4q//9m7804O/xtHxF6EKCjPgHC3VE/v63I6a2mjL8ClpAUkfWNIHtGaBJbPAWrPJK7eOUS/0HxXUOIDujmpS0X/EYEBs/6F+3RILzjIJmp56D7ovK7NTclR7mPo+Alo1uK7FEvNXXLS40j6zcNPNX8a2XU+YjKqrsSk5sqqyaUaWAy4oT5EkgghM/Ip3zltiHcz+aSUI04WRS4xm0LWGwqnqP/buP4IQKezWc4ccgQHjTAmq/4OtHmXJkbVO7oNzc1tlS7rwIClWn7+wkbaPp0eOwLyYxWGPLOKSgyoGyH1xuv8zBmaNEu8QzfrGutlHuMaqGYMOcpU10bT/kO0fkfgPANg28IycopnaUQGrFCM1Kp6n8MOiYnIw+4/OWruW948O6MykSeccV160qO4t8HDHf/8I3r7hDXKOhDokO1klepAccMhBezUrJUpEmKqH/yF71+0fyM+GbXKkWQVpyH9cGYn/2E7fHgTxH5QIVhhFc66cDIZXLinoBoHp3IdMwiq9SKm0DGN5ijXnn1bmkkth5QXn4vb/9mFd9qkojpyNVW/gnt6OX+8HADzx5DM4+OwYBp98VnRGtJTALVQJyapkehrB1kD3RjWZ8u0f6peQwOruDtgP0RDCD6+Uerjbu/spe6aUHLKqN6XqzLFg7qyyO+s4Lnv9+dYvODB+7CX8/KFB9G/7DbZu2w8VLlr5hUM2eMqNFNqPpDLRlYbCoP9w08plV0XkP7apARqy/AfUrx1O2OEVSDpAF2lF3UkqP/RAGMvMujWvjue+hjB/3il499teh3e/7XUYOfQCPvvl/4ddjz+rB62zIw/ZS4C+i27dL0aWuapU7ca24UHa9B+qJHD9RyT9r4A6/sM1CCDzTniViSoP0Nm3WsbpLwAOnD4vHgUpwplLTsNXP/en+MxNbxVfE+OTuieAfmkqlZ0waTTSga7JbZr0ivD8h3mC08p/WMtB8jwNrxyiUWRyxFGtHHDrPncwBukg3r1xFb56yzWYL0mi3oI0I0CSd9FJmO53fK2P5giSdx6W/xCJ9QMMtX9EAOv12qr+Q/+673sUPaymlGX64ILli/CZD70ZSCfB0xNyFBbZdSZNSaFLSCJDMI02ONKwgvhnYvyHuggnPYMm0JpIyAE07T/gpctEcFV1crijKz62//nK+4gFG9Yux9VvfrUgRkrIofuYiXYebuUvBj9iQWA+Hx0KsdyaBu6t1v6D1AtOO/+R6UnaQYXtdQs3w9j4iTaP21v82z+9FEhPQIyLNUnI4oRaoNMK9SWkJkFqHJBKISizjf+4arr5D4Dk55L+w0NZQjgVAYyR28zw0MChkvuJE2cuWYA3X36uIEeq/MikDLlCYRYJ49tAMwpS0X94G0vmx/KC1MPR+Y8KUNGsOk/ZSv3Lx47g6LGXmzlGj3DZqldpcvB0kvgRadw5JUUgaqmBBkOs8v6Dw2V8XP2v4vIfNUAIzEifpm/cN9jQAXqDFcsXgRPP4YdXtOIHMD6kPjrgQer4j3jCKyDDf7hhUVf8Rw2/oc7RIrfo2/SNH+2b0ipy6eqzRGiVntDKoXstW1W8bnVvVz1IB/xHRAY903/QriNZ/sNtJW/bf5SBsw/LL8ljJUJFjk5M4hNf+mUDx+whlGKAtomkDjGaO1wCYLitPbTrP2S6WEKsh3cfzPYf3vsccj1gyNJN/6G5QI0HdBUvDfnUe9z/+NAIPnnbP9c7XgwgbSBc1VqJFTDdS9yCuDaGEwBD7e4l23+QdVn+g/PIwqus98/lfPD9j1j8R8AfWe9ti67j//tnQ/jk3/4CR48db+KgXQWn77uogbnVC2LE0zaEoYYIouD6D0c5LP/B9fpYwiuA+I9AaOXG+OX6X9FlVVAtvT90qase5l15ljB8/5+exLtu+gF+8NO9Fc+rx+A0nALKK0WtdpGqBKnKTvek3IsR81etiYMg1tej1CcNAMsvMG16A/5Dh1lksRdeNug/sh4Hc2a0+qnXVcUYU0+PTuDmWx/Am993J+784U48/exY++fUQQzuH4W+OOv9F/lf4H602RYy1Afg0dqbl/EfhS9ICf8Rwxix4gOdgO8/EpsMWf5DhWOe/0hk6owQrAHk9z1yfBQD6CutB0bH8V+/shV/dcfPcM7SeVj3+nNw9tLTsO6S5eAcWPnaM7Fg3qmNnGc7GD/2UrcP+Wgf2g6xyhhQ2rLJLfLE5D8eLvQfZHnP/EdWQ6taFy6MbJDhi+RrrVwS5sCzL+DAP+4WjXCbfy6rUSft41hvLAL6K1bqOySydfvCC87GW9/0evy7G6+ucoGZ2DHw2/AK6/m4q9oqgIaS0S0r6yuIBU6mwg2EVlq5LCr/sXtETGT6DzK8aBT+g95Y5ix3QlpLyZ3ttDAaIw89rQZToCOYqKF31CALdOgeBjVM6BP7DuB/fOvH2PFoMw2Ug/sPmXOn1dml7lfl5zE2umXlo6odZGtx+hIxUGYDIamfdkq7WPzH3v2yK0ZZ/2FWonv+IyeMIi3KujZHzdNu4drkwn5eTpsOs8jgjlDijm2VmG30tQnCnHXmYlx+yYqa12tj18BThoT6+E71dp5SV8OjgGko7G9qrxYyX5CSKsPj6WKS/f5Hhv+goyx6/kOlMzV1nfEfihDqWJIUKe2fRP/UGL2yDxNSi1j+82LWJLOuWy20SaKWLVgwB+/94/W48+8+1uY1CgzuH8XRieNSrZxPH1CV5zDz7d3ffsC8k94P4JZKm5cx6DTMcjfmHFetaW6kjXah/YcVNtVt//DTZaL2M6RqQtSCjKgIzrFm2Vxsuv61SCU50lSRJNXLeCpUR73WKn7kLwmHVRuELUAc5kesX/naszF/7qntN9MR7BwYJmRQPaoTW+kAo+Ltox+QBBndsrJ/6XV7xwBUjHdyWQLqNUIdFGMaoGH77mccpaCEgPntmf8Ih1fivjp9kbR6TOLKNafjijWv0IOc6MFOYA98ojJ+1jQQmJf/ecucc2wCP/rZABDwOYooVgWKej6WT6mEsdEtK/sBuy/WPfVPP2TQg6tBGwhj8h8vTByHFX/rm0zf/6jiP2DWq/Rt+Y/Afp3czGGHVJxPRhPCtoPB/c9icOgw1JCkenhSShiQZ+A+G7qoHDQXKEH6s9O3Y9DJIk0OoSSxPDyretc1oNYykHkU+A+zfaP+g9zn0Hi8VD2QTjY6YFyvcPd9O8BYC4z1yV9CDjkkqf2NEKAJ/wEQgoxuWbkZQHNNqTk9eAFgzfJ5jR2qXWxT4ZVjQFkg5GKEHMXjX6ntMlD6GYY9nC5sXPVIxQtF5y6ejXOWzCl7kCgxfuwl/OiBx6RyKGL0ganBremA2cgosKqRZUxyAYDf3b1cmFXKoOdtzqPyH7SDIgvdcOvmo4T/cBSoNMqkD5hz3WmPdv+exJUXxXOP6+Jrd/9CkqEPjPWJb4WQTyBYJj3zgzoUhffY4oBLkM3lT72ICE5J6mwXj/94Di8cO2H5Dbc0Yl7Gl9Dm3fUf7rU37T9ClR7290CQpnhjgwNW9wIjo2P4+x/tkqRoyU8iJIIoukEzFF4Bxn+wqrd9M52xCCKd+3DN60F+F3dY1SGxEESMv8ugGwd1KOUogVUq+ZLu97/qlP8AUWku/6nqWdugXzXFCbLpS/eDyY/psGSWJMosQZREfWwnYNaR1A2vhlXtlULojcJNdS7GIF85AOCi5fNw2twufaK9AA8PKP8BWESgw/JTEtCW5eBDcEOxDNQWE6JKtNs3bfBLU5y75FScs3Ru3YP0HHfftw07HzsoCdEnvzolSaE/uNNyyNF2eLXJXeARpHGzHkAs6gEA2waehZZpLdm09gqENM4NZrDJ5XmSKshKnxHKeh0UxZ9SkTe+buqqx+D+Z3HrN/vl59eoeiii9GmiMPn1KWb1eKgVXlnmXCHrnfTbzGSR18ip2s3AVZF0UNw79BxemHgZfhgVqBUh8h2s3tX8MA+p+ffPuTPNiYpwOaCz8CJXTVGCDO5/Fh/81N1grVlgrVlaQVSYxdSXbql6WF+fqh1e3RZamEeQ8ipSsdU0FgUR1bv2xycZIQkjZGGEQEwRxYITWtaX+UJY7R+AURNZeHKe4qJXx3GPq2Bw/7P44H+5G+MvplI1ZgtitISSaKPekl+9VTVZqpe1qx4Wcu/7GKoQZHTLyucBNNPLzEFM/uPxod8B2le4cSxVCtIFHDBhlaMkttLkoLnKLA3dg5eJTx2sOX9qEWTnwDA++Km7Mf77VHzVtjVbEmO2VBGlHoocpIGQ/FmVIuXv88dknveQpSDKi9Su0crCVavjadl9+LFDprFJG/JEPgCiHrRzIu096lUtuhUUZWPgZhkz1fzH1+7+BT7wqf+F8d9zsNYpkhyCIPpT0CrUIkqi+2OFvEf5ezoc8h4KRUX5DQB+XvZIWWBg4LJ0jSW8evrQMRw8NCFuMtwvqwb8SK5sKyJwWCGZl65zYGDgsrv3VCHIzt3D2HTbTzBy+BhY3ylCIRJFDjKdzAKUWVehFUhorL0HQfaMixvyVuYSRPTyffxeAO/NvdIgGMC4509iUZBtA6Mwb8mplll1o1WLrPIh9oMwf7BLrMLwqsNE4eJ83vi6Zr6H3in0PzSIv79vB3Y+9rQgRd8pRiVafdqcG3LI8Eq3fSj/Ib+fDvLV3Grqca/b7uGi0AzwEy/eyPrm7EdeV3gGgEuJ041knK4EAFy0fC5Om9uKYoCGbY8dMnFr4oZZTI9GSBug3EY/v5ZKXStd7qATHCFtN8J/LGjke+hNYnD/KO772a/R/9C/YOTQUWm2TzGhU9JnVEL6DZscfaYGy1L7UEFFj5x5w8dQoB5ACYIc/r8feH7J1d++EYz9MJzCEECEUlnVviwa9QCAh/ccBiN9ekxtlqrRImTxzGDInMsdVw6v6jKG+X+M4Y2ve0XN/TWHnbt/i6PjL2Hv/lHs2P0Untg/ivGJl8197jtVTCezjCLIVnL7t88nR9Iiz6W90CrLmFt74AXFOVt4OQOAJVd/504wXA/A6doup+Uyrke2UL+yf5D1eqf7Sij5YlA66awj/Yusj6OQX9X9W16L9T0PsQAmBHINOYM25cwQhhp2O71be6L2Cf0bbv9g1g+5w7n336/OVd1KOMw3+8SAzjw9AUyeAOcngMnj4JMvy+Uv62mkJ2RfrRPkvnL7eWUd30PGuVu9oFvy1svKDWmuGWnLMCrS8kmhyKPIAdru0fJDq3IEuWt0y8obci5Mo3R9K5988eOsb+4lAL84NyFjsrqRWfXzjEuj7r1QJcMXxsC5Kr2pLpFMz6VCMUkUZoipDu3t3/EItHbKVo5QD1G1jU0OX0GkOUfet88RXlYJJHSlDZWcgcvz5kkClibgrA8ssXuFIUnA0xZYmgJJH8QnllNCjlSmTr0jF0NViNJWbFN4iNo+6fOSPqHeIOqhidLSxABTXUuocpAeD859KEmOX6FCE0ZpBQGAJVffdQlY8nNwnJ6pIHo6Jb9KBWSv09SogTuwgD+vSjdbPbijHsGCjngDq/Oh7rVLyZFRr05VIqGNiW5re556AP4DtE4yB9yZJB+KoSqSpgA/od8FEUohFSV9WaaZNGmsL8XS59WOeWHWPdfTqtCjhRDtsu4RQnRpt1TGJYdbSJUjxxiAjVWGuiokCOCRZCOQPCDm7F6lhiAq09rvSnNCFvVwuX5IzvceaIil+xhJgqkHmTtgGpV5ehNp24bTRcFTCdOVOkgYp8+WSUvPgfxWDq/oPQbJwCTMUgWO/OqS/iyZmp48QdbJNw3d747TbivMP2wh6DZepjXhJ2OmkBHPgIZZZJwt0iHReyaF5Mi9r28pqrXy9lSVIACw5Opv3wCwb1kE0T+UJIYcRjGoiqgHPUnSuCQx2wIgHoeqR8Y1UC+iH5L4DSsJCQM0OezaLGa1i5TxHvT43glm33QLGT4EJJMrL6LeKOSTNnE8f0cUmPYKdo9XCsyZpPfdFCLGh5BqdO/lp8SQxirAxLPJD6ucc7FxY16DYOaV1SEIACy5+q5NAPuMWVImzHJUhDxg7pKBhmRBYw4SZgH+QzU3UJx8Yh5eqKYK5iFo30HJoLoxaFLRUqyOemQuDKCEioRC1HQSwRBWq3YxMbLyh6kIybgmK9Qyv/aAdG7IqlSDhLDkfnujyZQnx2dHt6zclLUyD7UJAoAtufrbdwJ4n5jNC7NAHkYKq+QjD4s7pPEygdpPGf8BOA+JTtvvloOQwQuhPFl3QytFwk6pR+ACPRUBKEkyvZ17b+W+dB5gdP8VQMnCFXncwkJleiDUCm7dY1oIWSa/FjlK11gFL60dggCAIUkozAJsFVG/xGTn+RQnVLOJF/IdwbMnGZqWQgANscRqqiahmNcOqaySrWPqoZCjIh5JSEGkQlmq1qQw8/YdmC1E7vUFPmPn3GPTUzrx1puQSu2ze+QA2iMIoEjyrs23gCWfyVQR15NYyuCHWwBIiQc7jVipT4CO/Oeemd2zk9xk60E4xPBCsBxyyP1WVw83XRmEMnEWSSghxLTnC4v8W7vIaouiimvd1wAxrO2A8P1sPqyy9l6GIEC+igBgi9915/WMJd8EEFARk/HzSQLvl3vbBaatUwks0w8rVPJDK4hbdZv7EOV+u6Me7nXRWZrp1SJXfWHPQxYsGbutJiGBa6Hlkpe5ncLEejakSCtUjYxjC9Qy5MEjNEQQAGCL/+gbG1hr1g9B2kn8kguASxI3jVt964ZXeh3Is6Tr3MxZUNpTgpQp4WiaIDmA7IfqpquKHJIA5l6BQVd6yOXe9taumlISFpz0Cysabqm3LwPrvf0EFyiMAbi2alVuHtolCOAUmYve8ZVLkr653wLw+uxQS00DdhWuetChdHQ5Q7Ak9E6MnhoPyLVLkKyaEhpWOeTQV+6Qw13k3a52kEUS8svp/VFkCZCk4wiFWlwucUmh0tW6f7+C6F/V0Pdu5NHKEgQopyIAcMYf/NUZfQvOvRVg7ytHklAsHYiTVUOWQxK9L+90YNJZ5ECBGviEyCdH4DZ0RD0oQiShE1QpuJM09Mw7dF6gBZVaEHpGeaTIXQEAdyHnrcB20ARBgGDxCbb4nV97L2ud8k2Anx4MkSxy0Gkanqnl5Ld2NSRVD7cEs9chtI6GaNZVd1M9KDLuQx5Zeo6y9yqU3sMYhGq0MfB6PjpKEABYeOVfntF3xmu+ycDeYwaQU/+5fsNdR5aDlHzO8oKzJs8hVMozK01QNaQCtUeO3BVtoOA+tGXAm4KrIDW28XEvSnZZbweVCALUIwkAtugdX93A+k75JgM7L6wmIXWR0/S3EjnI6XgZOsM/BEOxkmGVu8g9h44iJpWoi1L3aBiCGP2dPReBJgkC5JMEEGHX9aw1+wscXLyhGAyhspYBgZkyZx2YdEOq8DK/mtLZH53vGTlcTCWylL43YxA+Y3PnzsVHZYIAtUhCp9nCK/9yYd/py/89S/o+aojiGm/qN+hy2OuLzzYwr0y7dVrWcm/wsdrkKFzZRfSKOG1dvxqz6rZOh1Mh1CII0DZJ9PTid37terRmfRrAeXpNFlkoyp53sMaETnMrTTYxvJmMNN4JlDvPGbgYBrCp24rholMEATJzU3h60R/esYH1zXkfY8k1WlUAQgS1SZ3zpYeT2+eRwt0kmMlnyNEBjEF8n2NztzxGEWoTBGibJO68nl78R19/H1hrA2PJNQBOz2sMrAr/cwRZpAguKEhftO0MAlCkuKeT1bV10RZBgFokCS3LTLPoHV/dwFqz3wyWbGDAxaj8Jd6Cw5QihbO8MO/PkCMHYwAehfgOYH8sSpGFtgkClCIJUCrnFadd9PbbL2at2cuQtC4GkuVgWMbAlgPsvIxt8vdYuLIKMUonOhkwDGCI/D0KYKjpriCdxv8HNHNZw2cJn7EAAAAASUVORK5CYII=";
function jo(e) {
	return e.composedPath().some((e) => e instanceof Element && e.hasAttribute("data-menu-keep-open"));
}
var Mo = {
	key: 0,
	class: "my-1 h-px bg-edge"
}, No = ["aria-label"], Po = [
	"data-checked",
	"data-command",
	"disabled",
	"aria-pressed",
	"onClick"
], Fo = [
	"data-command",
	"title",
	"disabled",
	"onClick"
], Io = { class: "flex-1" }, Lo = {
	key: 3,
	class: "group/menu relative"
}, Ro = {
	class: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-ink hover:bg-menu-hover hover:text-menu-foreground",
	"aria-haspopup": "true"
}, zo = { class: "flex-1" }, Bo = { class: "invisible absolute left-full top-0 z-10 min-w-48 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)] group-hover/menu:visible group-has-[:focus-visible]/menu:visible" }, Vo = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "menu-items",
	props: { items: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = X(), r = t;
		function i(e) {
			return e.disabled ? "cursor-not-allowed text-(--td-text-color-disabled)" : e.danger ? "text-danger hover:bg-menu-danger-hover hover:text-menu-danger-ink" : "text-ink hover:bg-menu-hover hover:text-menu-foreground";
		}
		function o(e) {
			e.disabled || r("select", e);
		}
		return (t, r) => {
			let s = lt("menu-items", !0);
			return W(!0), P(L, null, U(e.items, (e, t) => (W(), P(L, { key: t }, [e.type === "divider" ? (W(), P("div", Mo)) : e.type === "segment" ? (W(), P("div", {
				key: 1,
				class: R(["flex items-center gap-2 px-2 py-2 whitespace-nowrap", T(n)("menu-items__segment")]),
				"data-menu-keep-open": ""
			}, [
				q(Y, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				a("span", null, H(e.label), 1),
				a("div", {
					class: R(["inline-flex ml-auto p-0.5 border border-edge bg-panel-2 rounded", T(n)("menu-items__segments")]),
					role: "group",
					"aria-label": e.label
				}, [(W(!0), P(L, null, U(e.items, (e) => (W(), P("button", {
					key: e.commandId,
					"data-component": "menu-items__option",
					"data-checked": e.checked,
					type: "button",
					"data-command": e.commandId,
					disabled: e.disabled,
					"aria-pressed": e.checked,
					class: R(["rounded-xs border border-transparent text-ink-dim disabled:text-ink-disabled [padding:3px_7px] focus-visible:[outline:2px_solid_var(--color-accent)] focus-visible:[outline-offset:2px] hover:bg-panel-3 hover:text-ink", [T(n)("menu-items__option"), { [T(n)("menu-items__option--checked")]: e.checked }]]),
					onClick: (t) => o(e)
				}, H(e.label), 11, Po))), 128))], 10, No)
			], 2)) : e.type === "item" ? (W(), P("button", {
				key: 2,
				"data-component": "menu-items__item",
				"data-command": e.commandId,
				class: R(["flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs", [T(n)("menu-items__item"), i(e)]]),
				title: e.help,
				disabled: e.disabled,
				onClick: (t) => o(e)
			}, [
				q(Y, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				a("span", Io, H(e.label), 1),
				e.checked === void 0 ? e.shortcut ? (W(), P("span", {
					key: 1,
					"data-component": "menu-items__shortcut",
					class: R(["text-caption text-ink-muted", T(n)("menu-items__shortcut")])
				}, H(e.shortcut), 3)) : B("", !0) : (W(), P("span", {
					key: 0,
					"data-component": "menu-items__check",
					class: R(["text-caption text-accent", T(n)("menu-items__check")])
				}, H(e.checked ? T(J)("designer.menuBar.checkedIndicator") : ""), 3))
			], 10, Fo)) : (W(), P("div", Lo, [a("button", Ro, [
				q(Y, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				a("span", zo, H(e.label), 1),
				r[0] ||= a("span", { "aria-hidden": "true" }, "›", -1)
			]), a("div", Bo, [q(s, {
				items: e.items,
				onSelect: o
			}, null, 8, ["items"])])]))], 64))), 128);
		};
	}
}), [["__scopeId", "data-v-da6042b1"]]), Ho = ["aria-label", "aria-expanded"], Uo = ["aria-label"], Wo = [
	"data-command",
	"aria-checked",
	"disabled",
	"onClick"
], Go = { class: "flex-1" }, Ko = /* @__PURE__ */ h({
	__name: "theme-selector",
	setup(e) {
		let t = Q(), n = F(), r = F(), i = F(), o = F(!1), { isTop: s, zIndex: c } = Xr(o), l = O(() => Er.flatMap(({ mode: e }) => {
			let n = t.commands.get(Fn(e));
			return n ? [Un(n, (e, ...n) => {
				t.commands.dispatch(e, ...n);
			})] : [];
		})), u = O(() => l.value.find((e) => e.checked)), d = O(() => J("designer.theme.groupLabel")), f = O(() => u.value ? `${d.value}: ${u.value.label}` : d.value);
		function p() {
			o.value = !1;
		}
		function m() {
			p(), r.value?.focus();
		}
		async function h(e = "first") {
			o.value = !0, await me(), _(e);
		}
		function g() {
			o.value ? m() : h();
		}
		function _(e) {
			let t = i.value?.querySelectorAll("[role=\"menuitemradio\"]:not(:disabled)");
			if (!t?.length) return;
			let n = [...t].findIndex((e) => e === document.activeElement);
			switch (e) {
				case "first":
					t[0].focus();
					break;
				case "last":
					t[t.length - 1].focus();
					break;
				case "next":
					t[(n + 1) % t.length].focus();
					break;
				case "previous": t[(Math.max(n, 0) - 1 + t.length) % t.length].focus();
			}
		}
		function v(e) {
			e.disabled || (m(), e.action());
		}
		function y(e) {
			e.stopPropagation();
		}
		function b(e) {
			e.relatedTarget instanceof Node && n.value?.contains(e.relatedTarget) || p();
		}
		function x(e) {
			n.value && !e.composedPath().includes(n.value) && p();
		}
		return mr([
			{
				run: () => void h("first"),
				shortcut: "ArrowDown"
			},
			{
				run: () => void h("last"),
				shortcut: "ArrowUp"
			},
			{
				preventDefault: !1,
				run: y,
				shortcut: "Space"
			}
		], { target: r }), mr([
			{
				run: () => _("next"),
				shortcut: "ArrowDown"
			},
			{
				run: () => _("previous"),
				shortcut: "ArrowUp"
			},
			{
				run: () => _("first"),
				shortcut: "Home"
			},
			{
				run: () => _("last"),
				shortcut: "End"
			},
			{
				preventDefault: !1,
				run: y,
				shortcut: "Space"
			}
		], { target: i }), mr([{
			run: m,
			shortcut: "Escape"
		}], {
			enabled: () => o.value && s.value,
			target: () => document
		}), Fr(window, "click", x, { capture: !0 }), (e, t) => l.value.length ? (W(), P("div", {
			key: 0,
			ref_key: "root",
			ref: n,
			class: "relative shrink-0",
			onFocusout: b
		}, [a("button", {
			ref_key: "trigger",
			ref: r,
			type: "button",
			class: "flex h-7 items-center gap-1.5 rounded-sm border border-edge px-2 text-xs text-ink-dim hover:bg-edge hover:text-ink focus-visible:outline-2 focus-visible:outline-accent",
			"aria-label": f.value,
			"aria-expanded": o.value,
			"aria-haspopup": "menu",
			onClick: g
		}, [
			q(Y, {
				name: u.value?.icon ?? "palette",
				class: "h-4 w-4"
			}, null, 8, ["name"]),
			a("span", null, H(u.value?.label ?? d.value), 1),
			q(Y, {
				name: "chevron-down",
				class: "h-3 w-3"
			})
		], 8, Ho), o.value ? (W(), P("div", {
			key: 0,
			ref_key: "menu",
			ref: i,
			role: "menu",
			"aria-label": d.value,
			style: K({ zIndex: T(c) }),
			class: "absolute right-0 top-full mt-1 min-w-32 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]"
		}, [(W(!0), P(L, null, U(l.value, (e) => (W(), P("button", {
			key: e.commandId,
			type: "button",
			role: "menuitemradio",
			tabindex: "-1",
			"data-command": e.commandId,
			"aria-checked": e.checked ?? !1,
			class: R([{ "bg-menu-selected text-menu-selected-ink": e.checked }, "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-ink enabled:hover:bg-menu-hover enabled:hover:text-menu-foreground focus-visible:bg-menu-hover focus-visible:text-menu-foreground disabled:cursor-not-allowed disabled:text-ink-disabled"]),
			disabled: e.disabled,
			onClick: (t) => v(e)
		}, [
			q(Y, {
				name: e.icon ?? "palette",
				class: "h-4 w-4"
			}, null, 8, ["name"]),
			a("span", Go, H(e.label), 1),
			e.checked ? (W(), V(Y, {
				key: 0,
				name: "check",
				class: "h-3.5 w-3.5"
			})) : B("", !0)
		], 10, Wo))), 128))], 12, Uo)) : B("", !0)], 544)) : B("", !0);
	}
}), qo = { class: "relative flex h-9 shrink-0 items-center gap-1 border-b border-edge bg-app px-2" }, Jo = ["src", "alt"], Yo = {
	key: 1,
	class: "mr-2 shrink-0 select-none text-xs font-semibold tracking-wide text-ink"
}, Xo = { class: "flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-hidden" }, Zo = [
	"data-menu-label",
	"data-active",
	"onClick",
	"onMouseenter"
], Qo = ["title"], $o = "Print Studio", es = /* @__PURE__ */ h({
	__name: "menu-bar",
	props: { menus: {} },
	setup(e) {
		let t = e, n = O(() => J("designer.menuBar.brandName") !== $o), r = Q().store(), i = F([]), o = F(null), { isTop: s, zIndex: c } = Xr(() => o.value !== null), l = F([]), u = F({
			left: "0px",
			top: "0px"
		});
		function d() {
			o.value = null;
		}
		function f(e, t) {
			l.value[e] = t;
		}
		function p(e) {
			let t = l.value[e];
			if (!t) return;
			let n = t.getBoundingClientRect();
			u.value = {
				left: `${Math.round(n.left)}px`,
				top: `${Math.round(n.bottom) + 4}px`
			};
		}
		function m(e) {
			o.value === e ? o.value = null : (o.value = e, p(e));
		}
		function h(e) {
			o.value !== null && o.value !== e && (o.value = e, p(e));
		}
		function g(e) {
			e.disabled || (e.keepOpen || (o.value = null), e.action());
		}
		function _(e) {
			if (jo(e)) return;
			let t = e.composedPath();
			i.value.some((e) => t.includes(e)) || d();
		}
		return At("menu", (e) => {
			let n = t.menus.findIndex((t) => t.label === e);
			o.value = n < 0 ? null : n, n >= 0 && p(n);
		}), mr([{
			run: d,
			shortcut: "Escape"
		}], {
			enabled: () => o.value !== null && s.value,
			target: () => document
		}), Fr(window, "click", _, { capture: !0 }), (t, s) => (W(), P("div", qo, [
			n.value ? (W(), P("span", Yo, H(T(J)("designer.menuBar.brandName")), 1)) : (W(), P("img", {
				key: 0,
				"data-brand-logo": "",
				src: T(Ao),
				alt: T(J)("app.app.logoAccessibleLabel"),
				class: "mr-2 h-5.5 w-5.5 shrink-0 self-center rounded-sm"
			}, null, 8, Jo)),
			a("div", Xo, [(W(!0), P(L, null, U(e.menus, (e, t) => (W(), P("div", {
				key: e.label,
				ref_for: !0,
				ref_key: "menuGroupEls",
				ref: i,
				class: "relative shrink-0"
			}, [a("button", {
				ref_for: !0,
				ref: (e) => f(t, e),
				"data-menu-label": e.label,
				"data-active": o.value === t,
				class: R(["flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs", o.value === t ? "bg-menu-hover text-menu-foreground" : "text-ink-dim hover:bg-menu-hover hover:text-menu-foreground"]),
				onClick: (e) => m(t),
				onMouseenter: (e) => h(t)
			}, [q(Y, {
				name: e.icon ?? "dots",
				class: "h-3.5 w-3.5 shrink-0"
			}, null, 8, ["name"]), z(" " + H(e.label), 1)], 42, Zo), o.value === t ? (W(), P("div", {
				key: 0,
				class: "fixed min-w-48 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]",
				style: K({
					...u.value,
					zIndex: T(c)
				})
			}, [q(Vo, {
				items: e.items,
				onSelect: g
			}, null, 8, ["items"])], 4)) : B("", !0)]))), 128))]),
			a("span", {
				class: "max-w-48 shrink truncate select-none text-compact text-ink-dim/60",
				title: T(r).document.data.name
			}, H(T(r).document.data.name), 9, Qo),
			q(Ko, { class: "ml-2" })
		]));
	}
}), ts = [
	"data-measuring",
	"inert",
	"aria-hidden"
], ns = [
	"data-measuring",
	"inert",
	"aria-hidden"
], rs = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "overflow-row",
	props: {
		items: {},
		moreLabel: {}
	},
	setup(e) {
		let t = X(), n = e, r = F(), o = F(), s = ie(/* @__PURE__ */ new Map()), c = ie(/* @__PURE__ */ new Map()), l = F({}), u = F(0), d = F(0), f = F(!1), p, { popupProps: m } = zt({ onVisibleChange: v }, "popupProps", f), h = O(() => [
			r.value,
			o.value,
			...c.values()
		].filter((e) => !!e)), g = O(() => {
			let e = n.items.map((e) => l.value[e.key]);
			if (e.some((e) => e === void 0)) return n.items.length;
			if (e.reduce((e, t) => e + t, 0) + Math.max(0, e.length - 1) * 8 <= u.value) return e.length;
			let t = d.value, r = 0;
			for (let n of e) {
				if (t += n + 8, t > u.value) break;
				r++;
			}
			return r;
		});
		function _(e, t) {
			t instanceof HTMLElement ? c.set(e, t) : c.delete(e);
		}
		function v(e) {
			f.value = e;
		}
		function y(e, t) {
			t instanceof HTMLElement ? s.set(e, t) : s.delete(e);
		}
		function b() {
			let e = r.value?.clientWidth ?? 0, t = o.value?.getBoundingClientRect().width ?? 0, n = { ...l.value }, i = !1;
			for (let [e, t] of c) {
				let r = t.getBoundingClientRect().width;
				r > 0 && r !== n[e] && (n[e] = r, i = !0);
			}
			u.value !== e && (u.value = e), d.value !== t && (d.value = t), i && (l.value = n);
		}
		function x() {
			p === void 0 && (p = requestAnimationFrame(() => {
				p = void 0, b();
			}));
		}
		return G(g, (e) => {
			e === n.items.length && (f.value = !1);
		}), Mr(h, x), Pe(() => {
			p !== void 0 && cancelAnimationFrame(p);
		}), (n, c) => {
			let l = Nn, u = gr;
			return W(), P("div", {
				ref_key: "root",
				ref: r,
				"data-component": "overflow-row",
				class: R(T(t)("overflow-row"))
			}, [(W(!0), P(L, null, U(e.items, (e, o) => (W(), V(ze, {
				key: e.key,
				to: T(s).get(e.key) ?? r.value ?? "body",
				disabled: o < g.value || !T(s).has(e.key)
			}, [a("div", {
				ref_for: !0,
				ref: (t) => _(e.key, t),
				"data-component": "overflow-row__item",
				"data-measuring": o >= g.value && !T(s).has(e.key),
				class: R([T(t)("overflow-row__item"), { [T(t)("overflow-row__item--measuring")]: o >= g.value && !T(s).has(e.key) }]),
				inert: o >= g.value && !T(s).has(e.key),
				"aria-hidden": o >= g.value && !T(s).has(e.key) || void 0
			}, [i(n.$slots, "default", { item: e }, void 0, !0)], 10, ts)], 8, ["to", "disabled"]))), 128)), a("div", {
				ref_key: "trigger",
				ref: o,
				"data-component": "overflow-row__trigger",
				"data-measuring": g.value === e.items.length,
				class: R([T(t)("overflow-row__trigger"), { [T(t)("overflow-row__trigger--measuring")]: g.value === e.items.length }]),
				inert: g.value === e.items.length,
				"aria-hidden": g.value === e.items.length || void 0
			}, [q(u, Se(T(m), {
				visible: f.value,
				"destroy-on-close": !1,
				trigger: "click",
				placement: "bottom-left"
			}), {
				content: I(() => [a("div", {
					"data-component": "overflow-row__popup",
					class: R(["flex flex-col items-start gap-3 overflow-auto p-2", T(t)("overflow-row__popup")])
				}, [(W(!0), P(L, null, U(e.items, (e) => (W(), P("div", {
					key: e.key,
					ref_for: !0,
					ref: (t) => y(e.key, t),
					"data-component": "overflow-row__host",
					class: R(T(t)("overflow-row__host"))
				}, null, 2))), 128))], 2)]),
				default: I(() => [q(l, {
					variant: "outline",
					"aria-label": e.moreLabel
				}, {
					default: I(() => [z(H(e.moreLabel), 1)]),
					_: 1
				}, 8, ["aria-label"])]),
				_: 1
			}, 16, ["visible"])], 10, ns)], 2);
		};
	}
}), [["__scopeId", "data-v-86838d03"]]), is = /* @__PURE__ */ h({
	__name: "check-toggle",
	props: /*@__PURE__*/ be({ label: {} }, {
		modelValue: { type: Boolean },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = d(e, "modelValue");
		return (n, r) => {
			let i = Ft;
			return W(), V(i, {
				modelValue: t.value,
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e
			}, {
				default: I(() => [z(H(e.label), 1)]),
				_: 1
			}, 8, ["modelValue"]);
		};
	}
}), as = [
	"data-type",
	"data-has-presets",
	"data-disabled",
	"data-tool-option",
	"inert"
], os = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "tool-option-field",
	props: {
		defaults: { type: Boolean },
		field: {},
		node: {},
		nodes: {}
	},
	setup(e) {
		let t = X(), n = e, i = Q(), a = i.store(), o = { labelWidth: 0 }, s = !1, c = Cn(() => n.field, () => n.defaults ? [n.node] : n.nodes, () => n.defaults ? `defaults:${n.node.type}` : JSON.stringify(n.nodes.map(({ id: e }) => e))), u = O(() => [n.node, ...n.nodes].some((e) => e.locked || n.field.disabledIf?.(e.props))), d = O(() => n.nodes.some((e) => !Ot(ee(e, n.field), ee(n.node, n.field)))), f = O({
			get() {
				return { value: d.value ? void 0 : ee(n.node, n.field) };
			},
			set(e) {
				if (u.value || l(n.field, e.value)) return;
				let t = c.prepare(e.value);
				if (t?.length) {
					if (n.defaults) a.element.updateToolProps(n.node.type, t[0].patch.props ?? r(n.node.props, n.field.key, e.value));
					else {
						s = !0;
						for (let { node: e, patch: r } of t) n.field.value ? a.element.update(e.id, r, { transient: !0 }) : r.props && a.element.updateProps(e.id, r.props, { transient: !0 });
					}
				}
			}
		}), p = O(() => {
			let e = n.field;
			return e.type === "select" && e.toolLabel === "tooltip" && !!e.options?.some((e) => e.value === f.value.value);
		}), m = O(() => {
			let e = n.field.type === "image" ? {
				...n.field,
				controlProps: {
					...n.field.controlProps,
					compact: !0
				}
			} : n.field;
			return Or(e, h, n.node, i.elements, {
				error: c.error.value,
				mixed: d.value,
				nodes: n.nodes,
				onNumberInput: c.readNumberInput
			}).map((e) => Object.assign({}, e, { props: {
				...e.props,
				"aria-label": n.field.type === "select" ? void 0 : n.field.label,
				disabled: u.value || (e.props && "disabled" in e.props ? e.props.disabled : !1)
			} }));
		});
		function h() {
			c.finish(), s &&= (a.history.commit(), !1);
		}
		return Pe(h), (n, r) => (W(), P("div", {
			"data-component": "tool-option-field",
			"data-type": e.field.type,
			"data-has-presets": !!e.field.numberPresets?.length,
			"data-disabled": u.value,
			class: R(["flex shrink-0 items-center gap-2", [T(t)("tool-option-field"), {
				[T(t)("tool-option-field--image")]: e.field.type === "image",
				[T(t)("tool-option-field--disabled")]: u.value
			}]]),
			"data-tool-option": e.field.key,
			inert: u.value
		}, [e.field.toolLabel !== "hidden" && !p.value ? (W(), P("span", {
			key: 0,
			class: R(["text-compact text-ink-dim", T(t)("tool-option-field__label")])
		}, H(e.field.label), 3)) : B("", !0), q(tr, {
			content: e.field.label,
			disabled: !p.value || u.value
		}, {
			default: I(() => [y((W(), V(kn, {
				key: T(c).revision.value,
				modelValue: f.value,
				"onUpdate:modelValue": r[0] ||= (e) => f.value = e,
				"data-part": "tool-option-field__control",
				class: R(T(t)("tool-option-field__control")),
				schema: m.value,
				"form-props": o
			}, null, 8, [
				"modelValue",
				"class",
				"schema"
			])), [[T(Yt), e.field.type === "select" ? { "aria-label": e.field.label } : {}]])]),
			_: 1
		}, 8, ["content", "disabled"])], 10, as));
	}
}), [["__scopeId", "data-v-f733b434"]]), ss = ["title"], cs = { class: "flex min-w-0 flex-1 items-center gap-2" }, ls = { class: "w-60 max-w-[calc(100vw-32px)] whitespace-normal" }, us = { class: "flex w-60 max-w-[calc(100vw-32px)] flex-col gap-3 p-2" }, ds = /* @__PURE__ */ h({
	__name: "options-bar",
	setup(e) {
		let t = X(), n = { labelWidth: 36 }, r = Q(), i = r.store(), { commands: o } = r, { popupProps: s } = zt(), { popupProps: c } = zt(), l = j("snapToGrid"), u = j("snapToGuides"), d = j("snapToMargins"), f = j("snapToElements"), p = j("guidesLocked"), m = j("previewWithData"), h = j("clickToCreate"), g = O({
			get() {
				return { gridSize: i.view.settings.gridSize };
			},
			set(e) {
				i.view.updateSettings({ gridSize: Number(e.gridSize) || 1 });
			}
		}), _ = O(() => [{
			field: "gridSize",
			label: J("designer.optionsBar.gridLabel"),
			props: {
				compact: !0,
				max: 50,
				min: 1,
				suffix: J("designer.optionsBar.distanceUnit"),
				theme: "normal"
			},
			type: "validatedNumber"
		}]), v = O(() => o.get(`tool.use.${i.view.activeTool}`) ? ui(i.view.activeTool, r.elements) : void 0), y = O(() => {
			if (v.value?.kind === "element") return v.value.elementType;
			if (v.value?.kind === "select" && i.selection.sameType) return i.selection.primary?.type;
		}), b = Gt(() => y.value), x = O(() => !y.value || !i.selection.sameType || i.selection.primary?.type !== y.value ? [] : i.selection.nodes.map((e) => Ee(i.document.data, e, r.elements))), S = O(() => {
			if (x.value.length) return x.value[0];
			let e = b.value;
			return e ? ft(e.type, { props: i.element.getToolProps(e.type) }, r.elements) : void 0;
		}), C = O(() => {
			let e = b.value, t = S.value;
			if (!e || !t) return [];
			let n = (x.value.length ? E(e.inspectorSections, i.document.data, t, r.elements) : e.inspectorSections).flatMap((e) => e.fields);
			return (e.toolOptions ?? n.filter((e) => [
				"boolean",
				"color",
				"number",
				"select"
			].includes(e.type)).slice(0, 3).map((e) => e.key)).flatMap((e) => {
				let r = n.find((t) => t.key === e);
				return !r || x.value.length > 1 && !r.batchEditable || ![t, ...x.value].every((e) => r.showIf?.(e.props) ?? !0) ? [] : [r];
			});
		}), w = O(() => b.value ? J(x.value.length ? "designer.optionsBar.selectionContext" : "designer.optionsBar.creationContext", {
			count: x.value.length,
			name: b.value.label
		}) : v.value?.kind === "select" && !i.selection.isEmpty ? J("designer.controlPanel.selectionSummary", { count: i.selection.nodes.length }) : v.value?.label ?? ""), D = O(() => x.value.length ? x.value.map((e) => e.id).join(",") : i.view.activeTool), ee = O({
			get() {
				return { zoom: Math.round(i.view.zoom * 100) };
			},
			set(e) {
				if (typeof e.zoom == "number") {
					let t = e.zoom / 100, n = ii(i).getStageController();
					n?.zoomTo ? n.zoomTo(t) : i.view.setZoom(t);
				}
			}
		}), te = O(() => [{
			field: "zoom",
			label: J("designer.optionsBar.zoomLabel"),
			props: {
				compact: !0,
				max: 800,
				min: 5,
				suffix: "%",
				theme: "normal"
			},
			type: "validatedNumber"
		}]), k = O(() => [{
			"aria-label": J("designer.optionsBar.undoTitle"),
			disabled: !i.history.canUndo,
			id: "undo",
			onClick: function() {
				A("edit.undo");
			},
			shape: "square",
			slots: { icon: () => [N(Y, {
				class: "h-4 w-4",
				name: "undo"
			})] },
			title: J("designer.optionsBar.undoTitle"),
			variant: "outline"
		}, {
			"aria-label": J("designer.optionsBar.redoTitle"),
			disabled: !i.history.canRedo,
			id: "redo",
			onClick: function() {
				A("edit.redo");
			},
			shape: "square",
			slots: { icon: () => [N(Y, {
				class: "h-4 w-4",
				name: "redo"
			})] },
			title: J("designer.optionsBar.redoTitle"),
			variant: "outline"
		}]);
		function A(e) {
			o.dispatch(e);
		}
		function j(e) {
			return O({
				get: function() {
					return i.view.settings[e];
				},
				set: function(t) {
					i.view.updateSettings({ [e]: t });
				}
			});
		}
		return (e, r) => {
			let o = gr;
			return W(), P("div", {
				"data-test-part": "options-bar",
				class: R(["flex h-10 min-w-0 shrink-0 items-center gap-2 border-b border-edge bg-panel pl-3 pr-2", T(t)("options-bar")])
			}, [
				a("span", {
					"data-test-part": "options-bar__context",
					class: R(["max-w-44 shrink truncate text-compact text-ink-dim min-w-0", T(t)("options-bar__context")]),
					title: w.value
				}, H(w.value), 11, ss),
				a("div", cs, [S.value && C.value.length ? (W(), V(rs, {
					key: D.value,
					class: "flex-1",
					items: C.value,
					"more-label": T(J)("designer.optionsBar.morePropertiesLabel")
				}, {
					default: I(({ item: e }) => [q(os, {
						defaults: x.value.length === 0,
						field: e,
						node: S.value,
						nodes: x.value
					}, null, 8, [
						"defaults",
						"field",
						"node",
						"nodes"
					])]),
					_: 1
				}, 8, ["items", "more-label"])) : v.value?.kind === "hand" ? (W(), V(kn, {
					key: 1,
					modelValue: ee.value,
					"onUpdate:modelValue": r[0] ||= (e) => ee.value = e,
					class: "!w-48 shrink-0",
					schema: te.value,
					"form-props": n
				}, null, 8, ["modelValue", "schema"])) : B("", !0)]),
				a("div", { class: R(["flex shrink-0 items-center gap-2", T(t)("options-bar__actions")]) }, [
					v.value?.kind === "select" && !T(i).selection.isEmpty ? (W(), V(o, Se({ key: 0 }, T(s), {
						trigger: "click",
						placement: "bottom-left"
					}), {
						content: I(() => [a("div", ls, [
							q(Dt, { title: T(J)("designer.controlPanel.alignObjectsSection") }, {
								default: I(() => [q(bt)]),
								_: 1
							}, 8, ["title"]),
							q(Dt, { title: T(J)("designer.controlPanel.distributeObjectsSection") }, {
								default: I(() => [q(bt, { kind: "distribute" })]),
								_: 1
							}, 8, ["title"]),
							q(Dt, { title: T(J)("designer.controlPanel.distributeSpacingSection") }, {
								default: I(() => [q(bt, { kind: "spacing" })]),
								_: 1
							}, 8, ["title"]),
							q(Dt, { title: T(J)("designer.controlPanel.alignToSection") }, {
								default: I(() => [q($n)]),
								_: 1
							}, 8, ["title"])
						])]),
						default: I(() => [q(Zn, {
							icon: "align-left",
							label: T(J)("designer.optionsBar.moreAlignLabel")
						}, null, 8, ["label"])]),
						_: 1
					}, 16)) : B("", !0),
					q(o, Se(T(c), {
						trigger: "click",
						placement: "bottom-right"
					}), {
						content: I(() => [a("div", us, [
							q(is, {
								modelValue: T(l),
								"onUpdate:modelValue": r[1] ||= (e) => mt(l) ? l.value = e : null,
								label: T(J)("designer.optionsBar.snapToGridLabel")
							}, null, 8, ["modelValue", "label"]),
							q(is, {
								modelValue: T(u),
								"onUpdate:modelValue": r[2] ||= (e) => mt(u) ? u.value = e : null,
								label: T(J)("designer.optionsBar.snapToGuidesLabel")
							}, null, 8, ["modelValue", "label"]),
							q(is, {
								modelValue: T(f),
								"onUpdate:modelValue": r[3] ||= (e) => mt(f) ? f.value = e : null,
								label: T(J)("designer.optionsBar.snapToElementsLabel")
							}, null, 8, ["modelValue", "label"]),
							q(is, {
								modelValue: T(d),
								"onUpdate:modelValue": r[4] ||= (e) => mt(d) ? d.value = e : null,
								label: T(J)("designer.optionsBar.snapToMarginsLabel")
							}, null, 8, ["modelValue", "label"]),
							q(is, {
								modelValue: T(p),
								"onUpdate:modelValue": r[5] ||= (e) => mt(p) ? p.value = e : null,
								label: T(J)("designer.optionsBar.lockGuidesLabel")
							}, null, 8, ["modelValue", "label"]),
							q(kn, {
								modelValue: g.value,
								"onUpdate:modelValue": r[6] ||= (e) => g.value = e,
								class: "shrink-0",
								schema: _.value,
								"form-props": n
							}, null, 8, ["modelValue", "schema"])
						])]),
						default: I(() => [q(Zn, {
							icon: "sliders",
							label: T(J)("designer.optionsBar.assistLabel")
						}, null, 8, ["label"])]),
						_: 1
					}, 16),
					q(is, {
						modelValue: T(m),
						"onUpdate:modelValue": r[7] ||= (e) => mt(m) ? m.value = e : null,
						label: T(J)("designer.optionsBar.dataPreviewLabel"),
						title: T(J)("designer.optionsBar.dataPreviewHint")
					}, null, 8, [
						"modelValue",
						"label",
						"title"
					]),
					v.value?.kind === "element" ? (W(), V(is, {
						key: 1,
						modelValue: T(h),
						"onUpdate:modelValue": r[8] ||= (e) => mt(h) ? h.value = e : null,
						label: T(J)("designer.optionsBar.continuousPlacementLabel")
					}, null, 8, ["modelValue", "label"])) : B("", !0)
				], 2),
				q(T(jr), {
					class: "ml-2 shrink-0",
					actions: k.value,
					wrap: !1
				}, null, 8, ["actions"])
			], 2);
		};
	}
}), fs = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	"aria-hidden": "true",
	focusable: "false"
}, ps = ["d"], ms = /* @__PURE__ */ h({
	__name: "tool-icon",
	props: { name: {} },
	setup(e) {
		let t = e, n = {
			barcode: "M3 4h1v16H3zm3 0h2v16H6zm4 0h1v16h-1zm3 0h3v16h-3zm5 0h1v16h-1zm3 0h1v16h-1z",
			ellipse: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z",
			hand: "M8 11V5.5a1 1 0 0 1 2 0V10h.75V3.5a1 1 0 0 1 2 0V10h.75V4.5a1 1 0 0 1 2 0V11h.75V7a1 1 0 0 1 2 0v7c0 4-2.25 6.5-6 6.5H11c-2 0-3.25-1.25-4.5-3L3 12.5a1.2 1.2 0 0 1 1.8-1.6l2.45 2.6H8z",
			image: "M3 4h18v16H3zm1.5 1.5v13h15v-13zM6 16l4-5 3 3 2-2 3 4zm10-9a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z",
			line: "M4 19 19 4l1 1L5 20z",
			qrcode: "M3 3h7v7H3zm1.5 1.5v4h4v-4zM5.5 5.5h2v2h-2zM14 3h7v7h-7zm1.5 1.5v4h4v-4zm1 1h2v2h-2zM3 14h7v7H3zm1.5 1.5v4h4v-4zm1 1h2v2h-2zM12 12h4v2h-2v3h-2zm5 0h4v5h-2v-3h-2zm-2 4h2v3h4v2h-6zm-3 3h2v2h-2z",
			rect: "M3 4h18v16H3zm1.5 1.5v13h15v-13z",
			select: "M7 2 3.5 5.5H6V10H1.5L4 7.5 3 6.5 0 10.5l3 4 1-1L1.5 11H6v4.5H3.5L7 19l3.5-3.5H8V11h4.5L10 13.5l1 1 3-4-3-4-1 1 2.5 2.5H8V5.5h2.5zM15 13v9l2.5-2.5 2 3 1.5-1-2-3H23z",
			table: "M3 4h18v16H3zm1.5 1.5V9h15V5.5zm0 5v3h4v-3zm5.5 0v3h4v-3zm5.5 0v3h4v-3zm-11 4.5v3.5h4V15zm5.5 0v3.5h4V15zm5.5 0v3.5h4V15z",
			text: "M4 4h16v5h-1.5l-.75-3.5h-4.5V19l2.75.5V21H8v-1.5l2.75-.5V5.5h-4.5L5.5 9H4z"
		}, r = O(() => n[t.name]);
		return (t, n) => r.value ? (W(), P("svg", fs, [a("path", {
			d: r.value,
			"fill-rule": "evenodd"
		}, null, 8, ps)])) : (W(), V(Y, {
			key: 1,
			name: e.name
		}, null, 8, ["name"]));
	}
}), hs = { class: "flex w-11 shrink-0 flex-nowrap flex-col items-center gap-0.5 overflow-hidden border-r border-edge bg-panel py-1.5" }, gs = [
	"data-active",
	"data-tutorial",
	"title",
	"aria-label",
	"aria-pressed",
	"onClick"
], _s = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "tool-bar",
	setup(e) {
		let t = X(), n = Q(), r = n.store(), { commands: i } = n, a = nn((e) => {
			let t = ti(e), n = t.flatMap((e) => {
				let t = i.get(`tool.use.${e.id}`);
				return t ? [{
					command: t,
					tool: e
				}] : [];
			}), r = new Set(t.map((e) => e.id)), a = new Set(n.map(({ command: e }) => e.id)), o = i.list().flatMap((e) => e.tool && !a.has(e.id) && (e.tool.kind !== "element" || r.has(e.tool.id)) ? [{
				command: e,
				tool: e.tool
			}] : []);
			return [...n, ...o];
		});
		return (e, n) => (W(), P("aside", hs, [(W(!0), P(L, null, U(T(a), ({ command: e, tool: n }) => (W(), P("button", {
			key: e.id,
			"data-component": "tool-bar__tool",
			"data-active": T(r).view.activeTool === n.id,
			"data-tutorial": `tool-${n.id}`,
			type: "button",
			class: R(["flex items-center justify-center rounded-xs bg-transparent text-ink cursor-pointer [flex:0_0_auto] w-8 h-8 p-0 [border:1px_solid_transparent] focus-visible:[outline:1px_solid_var(--color-ink-dim)] focus-visible:[outline-offset:1px] hover:bg-edge hover:text-ink", [T(t)("tool-bar__tool"), { [T(t)("tool-bar__tool--active")]: T(r).view.activeTool === n.id }]]),
			title: n.label,
			"aria-label": n.label,
			"aria-pressed": T(r).view.activeTool === n.id,
			onClick: (t) => T(i).dispatch(e.id)
		}, [q(ms, {
			"data-component": "tool-bar__icon",
			name: n.icon,
			class: R(T(t)("tool-bar__icon"))
		}, null, 8, ["name", "class"])], 10, gs))), 128))]));
	}
}), [["__scopeId", "data-v-6b90763d"]]), vs = /* @__PURE__ */ h({
	__name: "apply-template-dialog",
	setup(e) {
		let t = Q(), n = t.store(), r = F({
			endPage: 1,
			startPage: 1,
			templateId: j
		}), i = F(!1), a = O(() => n.page.list.length), o = O(() => {
			let e = d();
			return n.page.list.filter((t, n) => n >= e.from && n <= e.to);
		}), s = O(() => [{
			label: J("designer.templateBanner.noTemplateLabel"),
			value: ge
		}, ...n.template.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), c = O(() => o.value.filter((e) => n.template.effectiveTemplate(e) && e.templateId !== r.value.templateId).length), l = O(() => [
			{
				field: "startPage",
				label: J("designer.applyTemplateDialog.startPageLabel"),
				props: {
					integer: !0,
					max: a.value,
					min: 1,
					step: 1,
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "endPage",
				label: J("designer.applyTemplateDialog.endPageLabel"),
				props: {
					integer: !0,
					max: a.value,
					min: 1,
					step: 1,
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "templateId",
				label: J("designer.applyTemplateDialog.templateLabel"),
				props: { options: s.value },
				type: "select"
			}
		]), u = O(() => {
			let e = c.value > 0;
			return [{
				id: "cancel",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: J("designer.applyTemplateDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			}, {
				id: "apply",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "check"
				})] },
				text: e ? J("designer.applyTemplateDialog.confirmOverwriteButton", { count: c.value }) : J("designer.applyTemplateDialog.applyButton"),
				theme: e ? "danger" : "primary",
				variant: "base"
			}];
		});
		function d() {
			let e = Math.max(1, a.value), t = f(Number(r.value.startPage) || 1, e), n = f(Number(r.value.endPage) || 1, e);
			return {
				from: Math.min(t, n) - 1,
				to: Math.max(t, n) - 1
			};
		}
		function f(e, t) {
			return Math.min(t, Math.max(1, Math.trunc(e)));
		}
		function p(e) {
			e.id === "cancel" ? n.ui.closeDialog() : e.id === "apply" && m();
		}
		function m() {
			let e = o.value.length;
			if (e === 0) {
				n.ui.toast(J("designer.applyTemplateDialog.emptySelectionHint"));
				return;
			}
			if (c.value > 0 && !i.value) {
				i.value = !0;
				return;
			}
			let a = o.value.map((e) => e.id);
			t.commands.invoke("template.apply", a, String(r.value.templateId)), n.ui.toast(J("designer.applyTemplateDialog.appliedMessage", { count: e }), "success"), n.ui.closeDialog();
		}
		return At("values", (e) => {
			e && n.ui.activeDialog.name === "apply-template" && (r.value = {
				...r.value,
				...e
			});
		}), G(() => n.ui.activeDialog.name, (e) => {
			if (e !== "apply-template") return;
			let t = n.ui.activeDialog.pageId, o = t ? n.page.getIndex(t) : n.page.activeIndex, s = o >= 0 ? o + 1 : 1, c = n.ui.activeDialog.applyTemplateTemplateId;
			r.value = {
				endPage: c ? a.value : s,
				startPage: s,
				templateId: c ?? "template-blank"
			}, i.value = !1;
		}, { immediate: !0 }), G(r, () => {
			i.value = !1;
		}, { deep: !0 }), (e, t) => (W(), V(T(cn), {
			key: T(n).ui.restoreRevision,
			visible: T(n).ui.activeDialog.name === "apply-template",
			title: T(J)("designer.applyTemplateDialog.dialogTitle"),
			width: 320,
			onClose: t[1] ||= (e) => T(n).ui.closeDialog()
		}, {
			footer: I(() => [q(T(jr), {
				actions: u.value,
				onClick: p
			}, null, 8, ["actions"])]),
			default: I(() => [q(kn, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: l.value
			}, null, 8, ["modelValue", "schema"]), c.value > 0 ? (W(), P("p", {
				key: 0,
				class: R(["px-3 pt-1 text-compact leading-5", i.value ? "font-medium text-danger" : "text-danger/90"])
			}, H(i.value ? T(J)("designer.applyTemplateDialog.overwriteArmedHint") : T(J)("designer.applyTemplateDialog.overwriteWarning", { count: c.value })), 3)) : B("", !0)]),
			_: 1
		}, 8, ["visible", "title"]));
	}
}), ys = /* @__PURE__ */ h({
	__name: "canvas-color-dialog",
	setup(e) {
		let t = Q(), n = t.store(), r = F({ color: ci }), i = O(() => [{
			field: "color",
			help: J("designer.canvasColorDialog.backgroundHint"),
			label: J("designer.canvasColorDialog.colorLabel"),
			type: "colorField"
		}]);
		function a() {
			let e = String(r.value.color ?? "").trim();
			e === "" || t.commands.invoke("canvas.setBackground", "custom", e), n.ui.closeDialog();
		}
		return G(() => n.ui.activeDialog.name, (e) => {
			if (e !== "canvas-color") return;
			if (n.view.canvasBackgroundPreset === "custom") {
				r.value.color = n.view.customCanvasColor;
				return;
			}
			let t = n.view.canvasBackground;
			r.value.color = t.startsWith("var(") ? ci : t;
		}, { immediate: !0 }), (e, t) => (W(), V(T(cn), {
			visible: T(n).ui.activeDialog.name === "canvas-color",
			title: T(J)("designer.canvasColorDialog.dialogTitle"),
			width: 300,
			"confirm-on-enter": !0,
			onClose: t[1] ||= (e) => T(n).ui.closeDialog(),
			onConfirm: a
		}, {
			default: I(() => [q(kn, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: i.value
			}, null, 8, ["modelValue", "schema"])]),
			_: 1
		}, 8, ["visible", "title"]));
	}
}), bs = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "schema-tree-editor",
	props: { fields: {} },
	emits: ["change", "update:fields"],
	setup(e, { emit: t }) {
		let n = X(), r = e, i = t, { onVisibleChange: o, popupProps: s } = zt({}, "popup"), c = O(() => gt.map((e) => ({
			label: J(`designer.schemaTreeEditor.${e}Type`),
			value: e
		}))), l = O(() => {
			let e = /* @__PURE__ */ new Map();
			function t(n, r = "") {
				n.forEach((n, i) => {
					let a = r ? `${r}.${i}` : String(i);
					e.set(a, n), t(n.children ?? [], a);
				});
			}
			return t(r.fields), e;
		}), u = O((e) => {
			let t = d(r.fields);
			return e && Ot(e, t) ? e : t;
		});
		function d(e, t = "") {
			return e.map((e, n) => {
				let r = t ? `${t}.${n}` : String(n);
				return {
					children: e.children?.length ? d(e.children, r) : void 0,
					value: r
				};
			});
		}
		function f(e) {
			i("update:fields", e), i("change");
		}
		function p(e, t) {
			let n = m(r.fields), i = e.split(".").map(Number), a = n;
			for (let [e, n] of i.entries()) {
				let r = a[n];
				if (!r) return;
				e === i.length - 1 ? t(r, a, n) : a = r.children ?? [];
			}
			f(n);
		}
		function h(e, t, n) {
			p(e, (e) => {
				e[t] = n;
			});
		}
		function g(e, t) {
			p(e, (e) => {
				e.type = t, tt(t) ? e.children ??= [{
					name: "name",
					type: "string"
				}] : delete e.children;
			});
		}
		function _(e) {
			let t = e.length + 1;
			for (; e.some((e) => e.name === `field${t}`);) t += 1;
			e.push({
				name: `field${t}`,
				type: "string"
			});
		}
		function v(e) {
			p(e, (e) => {
				e.children ??= [], _(e.children);
			});
		}
		function y(e) {
			p(e, (e, t, n) => {
				t.splice(n, 1);
			});
		}
		function b() {
			let e = m(r.fields);
			_(e), f(e);
		}
		return (e, t) => {
			let r = Ut, i = hn, d = Nn, f = go;
			return W(), P("div", {
				"data-component": "schema-tree-editor",
				class: R(["flex min-w-0 flex-col gap-2", T(n)("schema-tree-editor")])
			}, [a("div", { class: R(["overflow-x-auto", T(n)("schema-tree-editor__scroll")]) }, [q(f, {
				data: u.value,
				"expand-on-click-node": !1,
				transition: !1,
				"expand-all": "",
				line: ""
			}, {
				label: I(({ node: e }) => [a("div", {
					class: R(["grid items-center gap-2 py-2 [grid-template-columns:minmax(100px,_1fr)_minmax(90px,_1fr)_90px]", T(n)("schema-tree-editor__node")]),
					onClick: t[0] ||= $(() => {}, ["stop"])
				}, [
					q(r, {
						"model-value": l.value.get(String(e.value))?.name,
						"aria-label": T(J)("designer.schemaTreeEditor.fieldNamePlaceholder"),
						placeholder: T(J)("designer.schemaTreeEditor.fieldNamePlaceholder"),
						spellcheck: !1,
						onChange: (t) => h(String(e.value), "name", t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"placeholder",
						"onChange"
					]),
					q(r, {
						"model-value": l.value.get(String(e.value))?.label,
						"aria-label": T(J)("designer.schemaTreeEditor.displayNamePlaceholder"),
						placeholder: T(J)("designer.schemaTreeEditor.displayNamePlaceholder"),
						onChange: (t) => h(String(e.value), "label", t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"placeholder",
						"onChange"
					]),
					q(i, {
						"model-value": l.value.get(String(e.value))?.type,
						"aria-label": T(J)("designer.schemaTreeEditor.fieldTypeTitle"),
						"popup-props": T(s),
						options: c.value,
						onPopupVisibleChange: T(o),
						onChange: (t) => g(String(e.value), t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"popup-props",
						"options",
						"onPopupVisibleChange",
						"onChange"
					])
				], 2)]),
				operations: I(({ node: e }) => [a("div", {
					class: R(["flex items-center justify-end w-16 ml-2", T(n)("schema-tree-editor__actions")]),
					onClick: t[1] ||= $(() => {}, ["stop"])
				}, [l.value.get(String(e.value))?.type === "object" || l.value.get(String(e.value))?.type === "array" ? (W(), V(d, {
					key: 0,
					variant: "text",
					shape: "square",
					title: T(J)(l.value.get(String(e.value))?.type === "array" ? "designer.schemaTreeEditor.addItemFieldTitle" : "designer.schemaTreeEditor.addChildFieldTitle"),
					"aria-label": T(J)(l.value.get(String(e.value))?.type === "array" ? "designer.schemaTreeEditor.addItemFieldTitle" : "designer.schemaTreeEditor.addChildFieldTitle"),
					onClick: (t) => v(String(e.value))
				}, {
					default: I(() => [q(Y, {
						name: "plus",
						class: "h-3.5 w-3.5"
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])) : B("", !0), q(d, {
					variant: "text",
					theme: "danger",
					shape: "square",
					title: T(J)("designer.schemaTreeEditor.deleteFieldTitle"),
					"aria-label": T(J)("designer.schemaTreeEditor.deleteFieldTitle"),
					onClick: (t) => y(String(e.value))
				}, {
					default: I(() => [q(Y, {
						name: "trash",
						class: "h-3.5 w-3.5"
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])], 2)]),
				_: 1
			}, 8, ["data"])], 2), q(d, {
				variant: "outline",
				block: "",
				onClick: b
			}, {
				icon: I(() => [q(Y, {
					name: "plus",
					class: "h-3.5 w-3.5"
				})]),
				default: I(() => [z(" " + H(T(J)("designer.schemaTreeEditor.addFieldButton")), 1)]),
				_: 1
			})], 2);
		};
	}
}), [["__scopeId", "data-v-5ab69f8e"]]), xs = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "dialog-tabs",
	setup(e) {
		let t = X();
		return (e, n) => {
			let r = oa;
			return W(), V(r, {
				"data-component": "dialog-tabs",
				class: R(["flex flex-col", T(t)("dialog-tabs")])
			}, {
				default: I(() => [i(e.$slots, "default", {}, void 0, !0)]),
				_: 3
			}, 8, ["class"]);
		};
	}
}), [["__scopeId", "data-v-898d5b3e"]]), Ss = {
	class: "flex flex-col items-center justify-center gap-2 px-3 py-8 text-center text-xs text-ink-dim",
	role: "status"
}, Cs = /* @__PURE__ */ h({
	__name: "empty-state",
	props: {
		icon: {},
		message: {}
	},
	setup(e) {
		return (t, n) => (W(), P("div", Ss, [q(Y, {
			name: e.icon,
			class: "h-8 w-8 opacity-50"
		}, null, 8, ["name"]), a("span", null, H(e.message), 1)]));
	}
});
function ws(e) {
	let t = F(""), n = F(""), r = F(""), i = F(""), a = O(() => {
		let n = e.source(), r;
		if (t.value.trim()) try {
			r = JSON.parse(t.value);
		} catch {
			return J("designer.dataSourceDialog.previewInvalidHint");
		}
		else r = n ? M(n) : {};
		return JSON.stringify({ [n?.key.trim() || "data"]: r }, null, 2);
	});
	function o() {
		n.value = "", r.value = "", i.value = "";
	}
	function s(e) {
		t.value = e === void 0 ? "" : JSON.stringify(e, null, 2), o();
	}
	function c() {
		o();
		let e = t.value.trim();
		if (!e) return n.value = "designer.dataSourceDialog.emptySampleMessage", null;
		try {
			return { value: JSON.parse(e) };
		} catch (e) {
			return n.value = "designer.dataSourceDialog.jsonParseFailedMessage", r.value = e instanceof Error ? e.message : "", null;
		}
	}
	function l(e) {
		let n = c();
		n && (e && (t.value = JSON.stringify(n.value, null, 2)), i.value = "designer.dataSourceDialog.sampleValidHint");
	}
	function u() {
		let t = e.source();
		t && (s(M(t)), i.value = "designer.dataSourceDialog.sampleGeneratedHint");
	}
	return {
		clearSampleFeedback: o,
		generateSample: u,
		parseSample: c,
		previewJson: a,
		resetSample: s,
		sampleErrorDetail: r,
		sampleErrorKey: n,
		sampleFeedback: i,
		sampleJson: t,
		validateSample: l
	};
}
var Ts = { class: "text-xs text-ink" }, Es = { class: "flex w-60 shrink-0 flex-col border-r border-edge bg-panel-2" }, Ds = { class: "space-y-3 border-b border-edge p-3" }, Os = { class: "flex items-center justify-between gap-2" }, ks = { class: "text-xs font-medium text-ink" }, As = { class: "min-h-0 flex-1 overflow-y-auto p-2" }, js = { class: "flex w-full min-w-0 items-center gap-1.5 text-xs" }, Ms = { class: "min-w-0 flex-1 truncate" }, Ns = { class: "shrink-0 rounded bg-accent/10 px-1 text-caption" }, Ps = { class: "flex w-full min-w-0 items-center gap-2 pl-5 text-caption text-ink-dim" }, Fs = { class: "min-w-0 flex-1 truncate font-mono" }, Is = { class: "shrink-0" }, Ls = ["aria-pressed", "onClick"], Rs = { class: "flex w-full items-center gap-1.5 text-xs" }, zs = { class: "truncate" }, Bs = ["title"], Vs = { class: "flex w-full min-w-0 items-center gap-2 pl-5 text-caption text-ink-dim" }, Hs = ["title"], Us = { class: "shrink-0" }, Ws = {
	key: 0,
	class: "shrink-0 text-accent/80"
}, Gs = {
	key: 0,
	class: "flex min-w-0 flex-1 flex-col"
}, Ks = { class: "flex items-center gap-2 px-3 pt-3 pb-2" }, qs = { class: "min-w-0 flex-1" }, Js = { class: "mb-1 text-caption text-ink-dim" }, Ys = { class: "truncate text-base font-semibold text-ink" }, Xs = {
	key: 0,
	class: "px-3 pb-2"
}, Zs = { role: "status" }, Qs = { "data-dialog-tab": "" }, $s = { class: "flex h-full flex-col gap-4 overflow-y-auto px-3 py-3" }, ec = { class: "flex items-start gap-2" }, tc = { class: "rounded-md border border-accent/30 bg-accent/5 p-3" }, nc = { class: "flex items-start gap-2" }, rc = { class: "min-w-0 flex-1" }, ic = { class: "text-xs font-medium text-ink" }, ac = { class: "mt-1 text-xs leading-relaxed text-ink-dim" }, oc = { "data-dialog-tab": "" }, sc = { class: "h-full overflow-y-auto" }, cc = { "data-dialog-tab": "" }, lc = { class: "h-full overflow-y-auto" }, uc = { class: "mb-2 flex flex-wrap items-center gap-2" }, dc = {
	key: 0,
	class: "mt-2 text-xs text-accent",
	"aria-live": "polite"
}, fc = { "data-dialog-tab": "" }, pc = { class: "h-full overflow-y-auto text-xs" }, mc = { class: "px-3 py-2 leading-relaxed text-ink-dim" }, hc = { class: "overflow-auto rounded-md border border-edge bg-panel-2 p-3 text-compact leading-relaxed text-ink" }, gc = {
	key: 1,
	class: "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 px-12 text-center text-xs text-ink-dim"
}, _c = { class: "rounded-2xl bg-accent/10 p-5 text-accent" }, vc = { class: "text-lg font-semibold text-ink" }, yc = { class: "max-w-85 leading-relaxed" }, bc = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "data-source-dialog",
	setup(e) {
		let t = X(), n = {
			maxRows: 12,
			minRows: 6
		}, r = Q(), i = r.store(), o = O(() => i.dataSource.list), s = F("basic"), c = F(null), l = F(null), { clearSampleFeedback: u, generateSample: d, parseSample: f, previewJson: p, resetSample: h, sampleErrorDetail: g, sampleErrorKey: _, sampleFeedback: v, sampleJson: y, validateSample: b } = ws({ source: () => l.value }), x = F(!0), S = F(!1), C = F(!1), w = F(""), E = F(null), D = F(!1), ee = F(""), k = F(null), A = F(null), j = O(() => {
			let e = ee.value.trim().toLocaleLowerCase();
			return o.value.filter((t) => `${t.label} ${t.key} ${t.description ?? ""}`.toLocaleLowerCase().includes(e));
		}), M = O(() => i.dataSource.get(c.value ?? "")), ne = O(() => {
			let e = l.value;
			return JSON.stringify([e && {
				...e,
				description: e.description || void 0
			}, y.value]);
		}), re = O(() => l.value !== null && ne.value !== w.value), ie = O(() => l.value !== null && tt(l.value.type)), ae = O({
			get() {
				return l.value?.schema ?? [];
			},
			set(e) {
				l.value && ie.value && (l.value.schema = e);
			}
		}), oe = O(() => {
			if (l.value) return {
				...l.value,
				key: l.value.key.trim() || "data"
			};
		}), se = O(() => {
			if (c.value === null) return {
				messageKey: "designer.dataSourceDialog.newDraftHint",
				theme: "info"
			};
			if (re.value) return {
				messageKey: "designer.dataSourceDialog.unsavedHint",
				theme: "warning"
			};
			if (S.value) return {
				messageKey: "designer.dataSourceDialog.savedHint",
				theme: "success"
			};
		}), ce = O(() => {
			let e = l.value?.key?.trim() ?? "";
			return e ? te(e) ? e !== c.value && i.dataSource.has(e) ? "designer.dataSourceDialog.duplicateKeyError" : "" : "designer.dataSourceDialog.invalidKeyError" : "designer.dataSourceDialog.keyRequiredError";
		}), le = O({
			get() {
				return {
					description: l.value?.description,
					key: l.value?.key,
					label: l.value?.label,
					type: l.value?.type
				};
			},
			set(e) {
				if (!l.value) return;
				l.value.key = String(e.key ?? ""), l.value.label = String(e.label ?? ""), l.value.description = String(e.description ?? "");
				let t = gt.find((t) => t === e.type);
				t && (l.value.type = t);
			}
		}), ue = O(() => gt.map((e) => ({
			label: J(`designer.schemaTreeEditor.${e}Type`),
			value: e
		}))), de = O(() => [
			{
				field: "type",
				label: J("designer.dataSourceDialog.typeLabel"),
				props: { options: ue.value },
				type: "select"
			},
			{
				field: "key",
				itemProps: { tips: C.value && ce.value ? J(ce.value, { sourceKey: l.value?.key.trim() }) : "" },
				label: J("designer.dataSourceDialog.keyLabel"),
				props: {
					onBlur: () => {
						C.value = !0;
					},
					placeholder: J("designer.dataSourceDialog.keyPlaceholder"),
					spellcheck: !1
				},
				status: C.value && ce.value ? "error" : void 0,
				type: "input"
			},
			{
				field: "label",
				label: J("designer.dataSourceDialog.nameLabel"),
				props: { placeholder: J("designer.dataSourceDialog.namePlaceholder") },
				type: "input"
			},
			{
				field: "description",
				label: J("designer.dataSourceDialog.descriptionLabel"),
				props: { placeholder: J("designer.dataSourceDialog.descriptionPlaceholder") },
				type: "input"
			}
		]), fe = O(() => {
			let e = [{
				id: "close",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: J("designer.dataSourceDialog.closeButton"),
				theme: "default",
				variant: "outline"
			}];
			return l.value && e.push({
				disabled: c.value !== null && !re.value,
				id: "save",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: c.value === null ? "plus" : "check"
				})] },
				text: J(c.value === null ? "designer.dataSourceDialog.createButton" : "designer.dataSourceDialog.saveButton"),
				theme: "primary"
			}), e;
		});
		function pe(e) {
			re.value ? k.value = e : e();
		}
		function me(e) {
			let t = k.value;
			k.value = null, (!e || ke()) && t?.();
		}
		function he() {
			pe(() => i.ui.closeDialog());
		}
		function ge() {
			return !re.value || (he(), !1);
		}
		function _e(e) {
			c.value !== e && pe(() => xe(e));
		}
		function ve() {
			pe(Se);
		}
		function ye() {
			pe(() => {
				let e = M.value;
				if (!e) return;
				let t = 1, n = `${e.key}_copy`;
				for (; i.dataSource.has(n);) n = `${e.key}_copy${t++}`;
				Se(), l.value = JSON.parse(JSON.stringify(e)), l.value.key = n, l.value.label = J("designer.dataSourceDialog.copyName", { sourceName: e.label || e.key }), h(e.sampleData);
			});
		}
		function be() {
			let e = c.value;
			e === null ? Se() : xe(e), D.value = !1;
		}
		function xe(e) {
			let t = i.dataSource.get(e);
			t && (x.value = !0, S.value = !1, s.value = "basic", c.value = e, l.value = JSON.parse(JSON.stringify(t)), h(t.sampleData), C.value = !1, w.value = ne.value);
		}
		function Se() {
			x.value = !0, S.value = !1, s.value = "basic", c.value = null, l.value = {
				description: "",
				key: "",
				label: "",
				schema: [{
					name: "field1",
					type: "string"
				}],
				type: "object"
			}, h(), C.value = !1, w.value = ne.value;
		}
		function Ce(e, t) {
			t ? A.value = e : e();
		}
		function we() {
			let e = A.value;
			A.value = null, e?.();
		}
		function Te() {
			let e = f();
			if (!l.value || !e) return;
			let t = $e(e.value);
			Ce(() => Ee(t), !!l.value.schema?.length || t.type !== l.value.type);
		}
		function Ee(e) {
			l.value && (Object.assign(l.value, e), s.value = ie.value ? "schema" : "basic", i.ui.toast(J("designer.dataSourceDialog.schemaGeneratedMessage"), "success"));
		}
		function De() {
			let e = f();
			e && Ee($e(e.value));
		}
		function Oe() {
			Ce(d, !!y.value.trim());
		}
		function ke() {
			if (!l.value) return !1;
			if (c.value !== null && !re.value) return !0;
			if (C.value = !0, ce.value) return s.value = "basic", !1;
			let e;
			if (y.value.trim()) {
				let t = f();
				if (!t) return _.value = "designer.dataSourceDialog.invalidSampleMessage", s.value = "sample", !1;
				e = t.value;
			}
			let t = {
				description: l.value.description?.trim() || void 0,
				key: l.value.key.trim(),
				label: l.value.label.trim() || l.value.key.trim(),
				sampleData: e,
				type: l.value.type
			};
			ie.value && l.value.schema && (t.schema = m(l.value.schema));
			let n = c.value === null;
			return r.commands.invoke("dataSource.upsert", t, c.value ?? t.key), c.value = t.key, l.value = m(t), w.value = ne.value, S.value = !0, i.ui.toast(J(n ? "designer.dataSourceDialog.sourceCreatedMessage" : "designer.dataSourceDialog.sourceSavedMessage", { sourceName: t.label }), "success"), !0;
		}
		function Ae() {
			E.value && (r.commands.invoke("dataSource.remove", E.value.key), E.value = null, c.value = null, l.value = null, y.value = "", o.value.length > 0 && xe(o.value[0].key), i.ui.toast(J("designer.dataSourceDialog.sourceDeletedMessage"), "success"));
		}
		function je(e) {
			e.id === "close" ? he() : e.id === "save" && ke();
		}
		return At("dataSource", (e) => {
			e && i.ui.activeDialog.name === "datasource" && (Se(), l.value = m(e.draft), y.value = e.sampleJson, s.value = e.tab, e.saved && (c.value = e.draft.key, w.value = ne.value, S.value = !0), A.value = e.replacement ? De : null);
		}), G(() => se.value?.messageKey, () => {
			x.value = !0;
		}), G(re, (e) => {
			e && (S.value = !1);
		}), G(() => i.ui.activeDialog.name, (e) => {
			E.value = null, D.value = !1, k.value = null, A.value = null, e === "datasource" && (c.value = null, ee.value = "", l.value = null, y.value = "", _.value = "", o.value.length > 0 && xe(o.value[0].key));
		}, { immediate: !0 }), (e, r) => {
			let d = Nn, f = Ut, m = Br, h = sa, S = pn;
			return W(), P(L, null, [
				(W(), V(T(cn), {
					key: T(i).ui.restoreRevision,
					visible: T(i).ui.activeDialog.name === "datasource",
					title: T(J)("designer.dataSourceDialog.dialogTitle"),
					width: 960,
					height: 660,
					"body-padding": !1,
					"before-close": ge,
					onClose: he
				}, {
					header: I(() => [q(Y, {
						name: "database",
						class: "h-4 w-4 text-accent"
					}), a("span", Ts, H(T(J)("designer.dataSourceDialog.dialogTitle")), 1)]),
					footer: I(() => [q(T(jr), {
						actions: fe.value,
						onClick: je
					}, null, 8, ["actions"])]),
					default: I(() => [a("div", { class: R(["flex min-h-0 flex-1", T(t)("data-source-manager")]) }, [a("div", Es, [a("div", Ds, [a("div", Os, [a("span", ks, H(T(J)("designer.dataSourceDialog.sourceCount", { count: o.value.length })), 1), q(d, {
						variant: l.value && c.value === null ? "base" : "outline",
						onClick: ve
					}, {
						icon: I(() => [q(Y, {
							name: "plus",
							class: "h-3.5 w-3.5"
						})]),
						default: I(() => [z(" " + H(T(J)("designer.dataSourceDialog.createSourceButton")), 1)]),
						_: 1
					}, 8, ["variant"])]), q(f, {
						modelValue: ee.value,
						"onUpdate:modelValue": r[0] ||= (e) => ee.value = e,
						clearable: "",
						"aria-label": T(J)("designer.dataSourceDialog.searchPlaceholder"),
						placeholder: T(J)("designer.dataSourceDialog.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), a("div", As, [
						l.value && c.value === null ? (W(), P("div", {
							key: 0,
							"data-test-part": "data-source-manager__draft",
							class: R(["mb-1 flex w-full flex-col items-start gap-0.5 rounded-md border border-dashed border-accent/50 bg-accent/10 px-2 py-2 text-left text-accent", T(t)("data-source-manager__draft")])
						}, [a("span", js, [
							q(Y, {
								name: "database",
								class: "h-3.5 w-3.5 shrink-0"
							}),
							a("span", Ms, H(l.value.label || l.value.key || T(J)("designer.dataSourceDialog.untitledSource")), 1),
							a("span", Ns, H(T(J)("designer.dataSourceDialog.draftBadge")), 1)
						]), a("span", Ps, [a("span", Fs, H(l.value.key || "—"), 1), a("span", Is, H(T(J)(`designer.fieldTree.${l.value.type}`)), 1)])], 2)) : B("", !0),
						(W(!0), P(L, null, U(j.value, (e) => (W(), P("button", {
							key: e.key,
							"data-component": "data-source-manager__source",
							type: "button",
							class: R(["mb-1 flex w-full flex-col items-start gap-0.5 rounded-md border px-2 py-2 text-left focus-visible:[outline:2px_solid_var(--color-accent)] focus-visible:[outline-offset:-2px]", [T(t)("data-source-manager__source"), c.value === e.key ? "border-accent/40 bg-accent/10 text-accent" : "border-transparent text-ink hover:bg-panel-3"]]),
							"aria-pressed": c.value === e.key,
							onClick: (t) => _e(e.key)
						}, [a("span", Rs, [
							q(Y, {
								name: "database",
								class: "h-3.5 w-3.5 shrink-0"
							}),
							a("span", zs, H(e.label || e.key), 1),
							c.value === e.key && re.value ? (W(), P("span", {
								key: 0,
								class: "ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-accent",
								title: T(J)("designer.dataSourceDialog.unsavedHint")
							}, null, 8, Bs)) : B("", !0)
						]), a("span", Vs, [
							a("span", {
								class: "min-w-0 flex-1 truncate font-mono",
								title: e.key
							}, H(e.key), 9, Hs),
							a("span", Us, H(T(J)(`designer.fieldTree.${e.type}`)), 1),
							e.type === "object" && T(br)(e) ? (W(), P("span", Ws, H(T(J)("designer.dataSourceDialog.containsArrayBadge")), 1)) : B("", !0)
						])], 10, Ls))), 128)),
						o.value.length === 0 && !l.value ? (W(), V(Cs, {
							key: 1,
							icon: "database",
							message: T(J)("designer.dataSourceDialog.noSourcesMessage")
						}, null, 8, ["message"])) : o.value.length > 0 && j.value.length === 0 ? (W(), V(Cs, {
							key: 2,
							icon: "database",
							message: T(J)("designer.dataSourceDialog.noSearchResults")
						}, null, 8, ["message"])) : B("", !0)
					])]), l.value ? (W(), P("div", Gs, [
						a("div", Ks, [
							a("div", qs, [a("div", Js, H(T(J)(c.value === null ? "designer.dataSourceDialog.createSourceTitle" : "designer.dataSourceDialog.editSourceTitle")), 1), a("div", Ys, H(l.value.label || l.value.key || T(J)(c.value === null ? "designer.dataSourceDialog.createSourceTitle" : "designer.dataSourceDialog.untitledSource")), 1)]),
							q(d, {
								disabled: !re.value,
								variant: "text",
								onClick: r[1] ||= (e) => D.value = !0
							}, {
								default: I(() => [z(H(T(J)("designer.dataSourceDialog.resetButton")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							M.value ? (W(), V(d, {
								key: 0,
								variant: "outline",
								onClick: ye
							}, {
								icon: I(() => [q(Y, {
									name: "copy",
									class: "h-3.5 w-3.5"
								})]),
								default: I(() => [z(" " + H(T(J)("designer.dataSourceDialog.duplicateButton")), 1)]),
								_: 1
							})) : B("", !0),
							M.value ? (W(), V(d, {
								key: 1,
								theme: "danger",
								variant: "text",
								shape: "square",
								"aria-label": T(J)("designer.dataSourceDialog.deleteSourceLabel", { sourceName: M.value.label || M.value.key }),
								title: T(J)("designer.dataSourceDialog.deleteSourceLabel", { sourceName: M.value.label || M.value.key }),
								onClick: r[2] ||= (e) => E.value = M.value
							}, {
								icon: I(() => [q(Y, {
									name: "trash",
									class: "h-3.5 w-3.5"
								})]),
								_: 1
							}, 8, ["aria-label", "title"])) : B("", !0)
						]),
						x.value && se.value ? (W(), P("div", Xs, [q(m, { theme: se.value.theme }, {
							operation: I(() => [q(d, {
								"aria-label": T(J)("designer.dataSourceDialog.dismissStatusButton"),
								shape: "square",
								size: "small",
								variant: "text",
								onClick: r[3] ||= (e) => x.value = !1
							}, {
								icon: I(() => [q(Y, { name: "close" })]),
								_: 1
							}, 8, ["aria-label"])]),
							default: I(() => [a("span", Zs, H(T(J)(se.value.messageKey)), 1)]),
							_: 1
						}, 8, ["theme"])])) : B("", !0),
						q(xs, {
							modelValue: s.value,
							"onUpdate:modelValue": r[11] ||= (e) => s.value = e,
							class: "min-h-0 flex-1"
						}, {
							default: I(() => [
								q(h, {
									value: "basic",
									label: T(J)("designer.dataSourceDialog.basicInfoTab")
								}, {
									label: I(() => [a("span", Qs, H(T(J)("designer.dataSourceDialog.basicInfoTab")), 1)]),
									default: I(() => [a("div", $s, [
										q(Zt, { class: "shrink-0" }, {
											default: I(() => [z(H(T(J)("designer.dataSourceDialog.basicInfoHint")), 1)]),
											_: 1
										}),
										a("div", ec, [q(kn, {
											modelValue: le.value,
											"onUpdate:modelValue": r[4] ||= (e) => le.value = e,
											class: "min-w-0 flex-1",
											schema: de.value
										}, null, 8, ["modelValue", "schema"]), ie.value ? (W(), V(d, {
											key: 0,
											class: "mt-1 shrink-0",
											variant: "outline",
											size: "small",
											onClick: r[5] ||= (e) => s.value = "schema"
										}, {
											default: I(() => [z(H(T(J)("designer.dataSourceDialog.editSchemaButton")), 1)]),
											_: 1
										})) : B("", !0)]),
										a("div", tc, [a("div", nc, [q(Y, {
											name: "file",
											class: "mt-0.5 h-4 w-4 shrink-0 text-accent"
										}), a("div", rc, [
											a("div", ic, H(T(J)("designer.dataSourceDialog.sampleEntryTitle")), 1),
											a("p", ac, H(T(J)("designer.dataSourceDialog.sampleDataPurpose")), 1),
											q(d, {
												class: "mt-2",
												variant: "outline",
												size: "small",
												onClick: r[6] ||= (e) => s.value = "sample"
											}, {
												default: I(() => [z(H(T(J)("designer.dataSourceDialog.pasteSampleButton")), 1)]),
												_: 1
											})
										])])])
									])]),
									_: 1
								}, 8, ["label"]),
								ie.value ? (W(), V(h, {
									key: 0,
									value: "schema",
									label: T(J)("designer.dataSourceDialog.schemaTab")
								}, {
									label: I(() => [a("span", oc, H(T(J)("designer.dataSourceDialog.schemaTab")), 1)]),
									default: I(() => [a("div", sc, [q(Dt, { title: T(J)("designer.dataSourceDialog.schemaLabel") }, {
										default: I(() => [q(bs, {
											fields: ae.value,
											"onUpdate:fields": r[7] ||= (e) => ae.value = e
										}, null, 8, ["fields"])]),
										_: 1
									}, 8, ["title"])])]),
									_: 1
								}, 8, ["label"])) : B("", !0),
								q(h, {
									value: "sample",
									label: T(J)("designer.dataSourceDialog.sampleTab")
								}, {
									label: I(() => [a("span", cc, H(T(J)("designer.dataSourceDialog.sampleTab")), 1)]),
									default: I(() => [a("div", lc, [q(Dt, { title: T(J)("designer.dataSourceDialog.sampleDataLabel") }, {
										default: I(() => [
											q(Zt, { class: "mb-2" }, {
												default: I(() => [z(H(T(J)("designer.dataSourceDialog.sampleDataPurpose")), 1)]),
												_: 1
											}),
											a("div", uc, [
												q(d, {
													variant: "outline",
													onClick: r[8] ||= (e) => T(b)(!1)
												}, {
													default: I(() => [z(H(T(J)("designer.dataSourceDialog.validateButton")), 1)]),
													_: 1
												}),
												q(d, {
													variant: "outline",
													onClick: r[9] ||= (e) => T(b)(!0)
												}, {
													default: I(() => [z(H(T(J)("designer.dataSourceDialog.formatButton")), 1)]),
													_: 1
												}),
												q(d, {
													variant: "text",
													onClick: Oe
												}, {
													default: I(() => [z(H(T(J)("designer.dataSourceDialog.generateSampleButton")), 1)]),
													_: 1
												}),
												q(d, {
													variant: "outline",
													onClick: Te
												}, {
													icon: I(() => [q(Y, {
														name: "table",
														class: "h-3.5 w-3.5"
													})]),
													default: I(() => [z(" " + H(T(J)("designer.dataSourceDialog.generateSchemaButton")), 1)]),
													_: 1
												})
											]),
											q(wt, {
												"label-width": 0,
												tips: T(_) ? T(J)(T(_), { errorMessage: T(g) || T(J)("designer.dataSourceDialog.invalidFormatMessage") }) : ""
											}, {
												default: I(() => [q(S, {
													modelValue: T(y),
													"onUpdate:modelValue": r[10] ||= (e) => mt(y) ? y.value = e : null,
													status: T(_) ? "error" : void 0,
													"aria-label": T(J)("designer.dataSourceDialog.sampleDataLabel"),
													autosize: n,
													placeholder: T(J)("designer.dataSourceDialog.sampleDataPlaceholder"),
													spellcheck: !1,
													onChange: T(u)
												}, null, 8, [
													"modelValue",
													"status",
													"aria-label",
													"placeholder",
													"onChange"
												])]),
												_: 1
											}, 8, ["tips"]),
											T(v) ? (W(), P("p", dc, H(T(J)(T(v))), 1)) : B("", !0)
										]),
										_: 1
									}, 8, ["title"])])]),
									_: 1
								}, 8, ["label"]),
								q(h, {
									value: "preview",
									label: T(J)("designer.dataSourceDialog.previewTab")
								}, {
									label: I(() => [a("span", fc, H(T(J)("designer.dataSourceDialog.previewTab")), 1)]),
									default: I(() => [a("div", pc, [
										a("p", mc, H(T(J)("designer.dataSourceDialog.previewHint")), 1),
										q(Dt, { title: T(J)("designer.dataSourceDialog.bindingPathsLabel") }, {
											default: I(() => [l.value.type !== "object" || ae.value.length ? (W(), V(an, {
												key: c.value ?? "new",
												source: oe.value,
												compact: ""
											}, null, 8, ["source"])) : (W(), V(Zt, { key: 1 }, {
												default: I(() => [z(H(T(J)("designer.dataSourceDialog.noFieldsHint")), 1)]),
												_: 1
											}))]),
											_: 1
										}, 8, ["title"]),
										q(Dt, { title: T(J)("designer.dataSourceDialog.inputPreviewLabel") }, {
											default: I(() => [a("pre", hc, H(T(p)), 1)]),
											_: 1
										}, 8, ["title"])
									])]),
									_: 1
								}, 8, ["label"])
							]),
							_: 1
						}, 8, ["modelValue"])
					])) : (W(), P("div", gc, [
						a("div", _c, [q(Y, {
							name: "database",
							class: "h-8 w-8"
						})]),
						a("div", vc, H(T(J)("designer.dataSourceDialog.welcomeTitle")), 1),
						a("p", yc, H(T(J)("designer.dataSourceDialog.welcomeHint")), 1),
						q(d, { onClick: ve }, {
							icon: I(() => [q(Y, {
								name: "plus",
								class: "h-3.5 w-3.5"
							})]),
							default: I(() => [z(" " + H(T(J)("designer.dataSourceDialog.createSourceTitle")), 1)]),
							_: 1
						})
					]))], 2)]),
					_: 1
				}, 8, ["visible", "title"])),
				D.value ? (W(), V(T(cn), {
					key: 0,
					visible: !0,
					title: T(J)("designer.dataSourceDialog.resetButton"),
					width: 400,
					onConfirm: be,
					onCancel: r[12] ||= (e) => D.value = !1,
					onClose: r[13] ||= (e) => D.value = !1
				}, {
					default: I(() => [z(H(T(J)("designer.dataSourceDialog.resetMessage")), 1)]),
					_: 1
				}, 8, ["title"])) : B("", !0),
				k.value ? (W(), V(T(cn), {
					key: 1,
					visible: !0,
					title: T(J)("designer.dataSourceDialog.unsavedTitle"),
					width: 440,
					onClose: r[17] ||= (e) => k.value = null
				}, {
					footer: I(() => [
						q(d, {
							variant: "text",
							onClick: r[14] ||= (e) => k.value = null
						}, {
							default: I(() => [z(H(T(J)("designer.dataSourceDialog.keepEditingButton")), 1)]),
							_: 1
						}),
						q(d, {
							variant: "outline",
							onClick: r[15] ||= (e) => me(!1)
						}, {
							default: I(() => [z(H(T(J)("designer.dataSourceDialog.discardButton")), 1)]),
							_: 1
						}),
						q(d, { onClick: r[16] ||= (e) => me(!0) }, {
							default: I(() => [z(H(T(J)("designer.dataSourceDialog.saveContinueButton")), 1)]),
							_: 1
						})
					]),
					default: I(() => [z(H(T(J)("designer.dataSourceDialog.unsavedMessage")) + " ", 1)]),
					_: 1
				}, 8, ["title"])) : B("", !0),
				A.value ? (W(), V(T(cn), {
					key: 2,
					visible: !0,
					title: T(J)("designer.dataSourceDialog.replaceTitle"),
					width: 400,
					onConfirm: we,
					onCancel: r[18] ||= (e) => A.value = null,
					onClose: r[19] ||= (e) => A.value = null
				}, {
					default: I(() => [z(H(T(J)("designer.dataSourceDialog.replaceMessage")), 1)]),
					_: 1
				}, 8, ["title"])) : B("", !0),
				E.value ? (W(), V(T(cn), {
					key: 3,
					visible: !0,
					title: T(J)("designer.dataSourceDialog.deleteConfirmTitle"),
					width: 380,
					"confirm-btn": {
						content: T(J)("designer.dataSourceDialog.deleteButton"),
						theme: "danger"
					},
					onConfirm: Ae,
					onClose: r[20] ||= (e) => E.value = null,
					onCancel: r[21] ||= (e) => E.value = null
				}, {
					default: I(() => [z(H(T(J)("designer.dataSourceDialog.deleteConfirmMessage", { sourceName: E.value.label || E.value.key })), 1)]),
					_: 1
				}, 8, ["title", "confirm-btn"])) : B("", !0)
			], 64);
		};
	}
}), [["__scopeId", "data-v-570a94a3"]]), xc = /* @__PURE__ */ h({
	__name: "dialog-session-host",
	props: { name: {} },
	setup(e) {
		let t = e, n = Q().store();
		return (e, r) => (W(!0), P(L, null, U(T(n).ui.dialogSessions(t.name), (t) => i(e.$slots, "default", { session: t }, void 0, void 0, t.id)), 128));
	}
});
function Sc(e, t) {
	let n = Q().store().ui, r = O(() => t()?.dialog ?? n.activeDialog), i = O(() => t()?.id ?? n.dialogSessionId), a = O(() => {
		let t = n.activeDialog.name;
		return t !== null && (typeof e == "string" ? t === e : e.includes(t)) && i.value === n.dialogSessionId;
	});
	function o() {
		a.value && n.dialogs.cancel(i.value);
	}
	function s(e) {
		a.value && n.dialogs.confirm(i.value, e);
	}
	return {
		cancel: o,
		confirm: s,
		dialog: r,
		isActive: a,
		sessionId: i
	};
}
var Cc = "__basic__";
function wc(e) {
	return e.tab ?? e.title;
}
function Tc(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = wc(n), r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	return [...t].map(([e, t]) => ({
		name: e,
		sections: t
	}));
}
var Ec = ["data-preview-layout"], Dc = { class: "flex items-center gap-2" }, Oc = {
	key: 0,
	"aria-hidden": "true",
	class: "w-2 h-2 rounded-full bg-success"
}, kc = {
	"data-part": "settings-workspace__preview-actions",
	class: "flex min-w-0 flex-wrap items-center gap-2"
}, Ac = {
	key: 0,
	class: "tabular-nums whitespace-nowrap"
}, jc = [
	"data-fit",
	"data-preview-mode",
	"data-highlight"
], Mc = ["innerHTML"], Nc = ["innerHTML"], Pc = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "element-settings-preview-pane",
	props: {
		cardsLayout: { type: Boolean },
		highlight: {},
		node: {}
	},
	setup(e) {
		let t = e, n = X(), r = Q(), i = r.store(), o = Gt(() => t.node.type), s = F("sample"), c = F(!0), l = F(), u = F({
			height: 0,
			width: 0
		}), d = F(1), f = F(100), p = F(), m = O(() => {
			let e = [
				50,
				80,
				100,
				125
			];
			e.includes(f.value) || (e.push(f.value), e.sort((e, t) => e - t));
			let n = e.map((e) => ({
				label: `${Math.round(e)}%`,
				value: e
			}));
			return t.cardsLayout && n.unshift({
				label: J("designer.elementWorkspace.fitPreview"),
				value: "fit"
			}), n;
		}), h = O({
			get: () => t.cardsLayout && c.value ? "fit" : f.value,
			set(e) {
				c.value = e === "fit", typeof e == "number" && (f.value = e);
			}
		}), g = O(() => {
			let e = new fe(), n = we(t.node, {
				...Me(nt(i.document.data)),
				elements: r.elements
			}, e), a = it(i.document.data).find((e) => e.elements.some((e) => e.id === n.id)), c = "";
			if (a && n.visible && o.value) {
				let t = {
					document: i.document.data,
					node: n,
					onWarning: (t) => e.add(t),
					page: a,
					props: n.props
				};
				c = o.value.settingsDialog?.preview?.(t, s.value) ?? o.value.toHtml(t);
			}
			return {
				height: n.height,
				html: c,
				warnings: e.list(),
				width: n.width
			};
		});
		function _() {
			let e = l.value;
			if (!t.cardsLayout || !e) return;
			let n = getComputedStyle(e), r = e.clientWidth - parseFloat(n.paddingLeft) - parseFloat(n.paddingRight), i = e.clientHeight - parseFloat(n.paddingTop) - parseFloat(n.paddingBottom), a = t.node.rotation * Math.PI / 180, o = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), c = g.value.width * de, f = g.value.height * de, p = {
				height: c * s + f * o,
				width: c * o + f * s
			};
			u.value = p, d.value = Math.min(1, Math.max(0, r) / (p.width || 1), Math.max(0, i) / (p.height || 1));
		}
		async function v(e) {
			let n = En(e, t.cardsLayout && c.value ? d.value : f.value / 100), r = e.currentTarget, i = p.value;
			if (n === void 0 || !(r instanceof HTMLElement) || !i) return;
			e.preventDefault();
			let a = Math.round(n * 1e4) / 100;
			if (!c.value && a === f.value) return;
			let o = Number(i.style.zoom), s = {
				x: e.clientX,
				y: e.clientY
			}, l = i.getBoundingClientRect();
			if (c.value = !1, f.value = a, await me(), i !== p.value || f.value !== a || !o) return;
			let u = ur(s, l, i.getBoundingClientRect(), f.value / 100 / o);
			r.scrollBy(u.x, u.y);
		}
		return Mr(l, _, { box: "border-box" }), G([
			() => t.node.rotation,
			() => g.value.width,
			() => g.value.height,
			c
		], _, { flush: "post" }), (t, r) => {
			let i = Lt, _ = dn;
			return W(), P("aside", {
				"data-component": "settings-workspace__preview",
				"data-preview-layout": e.cardsLayout ? "cards" : void 0,
				class: R(["border-l border-edge flex flex-col min-w-0 min-h-0", T(n)("settings-workspace__preview")])
			}, [
				a("div", {
					"data-component": "settings-workspace__toolbar",
					class: R(["flex items-center justify-between gap-2 border-b border-edge min-h-14 [padding:10px_16px]", T(n)("settings-workspace__toolbar")])
				}, [a("strong", Dc, [e.cardsLayout ? (W(), P("span", Oc)) : B("", !0), z(" " + H(T(J)("designer.elementWorkspace.preview")), 1)]), a("div", kc, [e.cardsLayout && T(o)?.settingsDialog?.preview ? (W(), V(_, {
					key: 0,
					modelValue: s.value,
					"onUpdate:modelValue": r[0] ||= (e) => s.value = e,
					"aria-label": T(J)("designer.elementWorkspace.previewMode"),
					"data-part": "settings-workspace__preview-mode",
					size: "medium",
					variant: "primary-filled"
				}, {
					default: I(() => [q(i, { value: "sample" }, {
						default: I(() => [z(H(T(J)("designer.elementWorkspace.sample")), 1)]),
						_: 1
					}), q(i, { value: "wireframe" }, {
						default: I(() => [z(H(T(J)("designer.elementWorkspace.wireframe")), 1)]),
						_: 1
					})]),
					_: 1
				}, 8, ["modelValue", "aria-label"])) : B("", !0), q(T(Nt), {
					modelValue: h.value,
					"onUpdate:modelValue": r[1] ||= (e) => h.value = e,
					"auto-width": e.cardsLayout,
					size: "medium",
					options: m.value,
					"aria-label": T(J)(e.cardsLayout ? "designer.elementWorkspace.zoom" : "designer.elementWorkspace.preview")
				}, null, 8, [
					"modelValue",
					"auto-width",
					"options",
					"aria-label"
				])])], 2),
				a("p", {
					class: R(["text-ink-dim flex flex-wrap justify-between gap-x-3 px-4 py-2", T(n)("settings-workspace__hint")]),
					"data-part": "settings-workspace__preview-hint"
				}, [a("span", null, H(T(J)(e.cardsLayout ? "designer.elementWorkspace.cardsPreviewHint" : "designer.elementWorkspace.previewHint")), 1), e.cardsLayout ? (W(), P("span", Ac, H(T(J)("designer.elementWorkspace.dimensions", {
					height: Number(g.value.height.toFixed(2)),
					width: Number(g.value.width.toFixed(2))
				})), 1)) : B("", !0)], 2),
				a("div", {
					ref_key: "previewCanvas",
					ref: l,
					"data-component": "settings-workspace__canvas",
					"data-fit": e.cardsLayout && c.value,
					"data-preview-mode": e.cardsLayout ? s.value : void 0,
					"data-highlight": e.highlight,
					class: R(["flex-1 min-h-0 overflow-auto p-6 bg-(--td-bg-color-secondarycontainer)", T(n)("settings-workspace__canvas")]),
					onWheel: v
				}, [e.cardsLayout ? (W(), P("div", {
					key: 0,
					class: "relative grid place-items-center min-w-0 min-h-0",
					style: K({
						height: `${u.value.height * (c.value ? d.value : f.value / 100)}px`,
						width: `${u.value.width * (c.value ? d.value : f.value / 100)}px`
					})
				}, [a("div", {
					ref_key: "previewPaper",
					ref: p,
					"data-test-part": "settings-workspace__paper",
					class: R(["absolute bg-paper text-paper-ink [box-shadow:0_2px_12px_var(--color-shadow-soft)]", T(n)("settings-workspace__paper")]),
					style: K({
						width: `${g.value.width * T(de)}px`,
						height: `${g.value.height * T(de)}px`,
						opacity: s.value === "sample" ? e.node.opacity : 1,
						transform: `rotate(${e.node.rotation}deg)`,
						zoom: c.value ? d.value : f.value / 100
					}),
					innerHTML: g.value.html
				}, null, 14, Mc)], 4)) : (W(), P("div", {
					key: 1,
					ref_key: "previewPaper",
					ref: p,
					"data-test-part": "settings-workspace__paper",
					class: R(["bg-paper text-paper-ink [box-shadow:0_2px_12px_var(--color-shadow-soft)]", T(n)("settings-workspace__paper")]),
					style: K({
						width: `${g.value.width * T(de)}px`,
						minHeight: `${g.value.height * T(de)}px`,
						zoom: f.value / 100
					}),
					innerHTML: g.value.html
				}, null, 14, Nc))], 42, jc),
				g.value.warnings.length ? (W(), P("ul", {
					key: 0,
					"data-test-part": "settings-workspace__warnings",
					class: R(["max-h-35 overflow-auto text-compact [padding:12px_20px] [color:var(--td-warning-color)]", T(n)("settings-workspace__warnings")]),
					role: "status"
				}, [(W(!0), P(L, null, U(g.value.warnings, (e) => (W(), P("li", { key: e }, H(e), 1))), 128))], 2)) : B("", !0)
			], 10, Ec);
		};
	}
}), [["__scopeId", "data-v-9be58f1e"]]);
function Fc(e, t, n, r) {
	let i = [], a = /* @__PURE__ */ new Set(), o = r.trim().toLocaleLowerCase().split(/\s+/), s = (e) => o.every((t) => e.toLocaleLowerCase().includes(t));
	for (let r of e) for (let e of r.fields) {
		let o = Lr(e, t, n, s);
		if (o) {
			a.add(r);
			for (let { label: t, path: n } of o) i.push({
				destination: {
					fieldKey: e.key,
					path: n
				},
				label: `${r.title} › ${t}`,
				section: r
			});
		}
	}
	return {
		delegated: a,
		entries: i
	};
}
var Ic = ["data-layout"], Lc = {
	"data-component": "settings-workspace__actions",
	class: "flex items-center gap-3 min-w-0"
}, Rc = { class: "flex flex-1 min-w-0 items-center gap-2 px-3 h-(--td-comp-size-xl) border border-edge bg-panel-2 rounded-(--td-radius-default) focus-within:border-(--color-focus-border)" }, zc = ["placeholder", "aria-label"], Bc = { class: "flex h-(--td-comp-size-xl) shrink-0 items-center gap-1 border border-edge rounded-(--td-radius-default) bg-panel-2 px-1" }, Vc = ["aria-label"], Hc = [
	"data-settings-group",
	"data-active",
	"aria-current",
	"onClick"
], Uc = {
	class: "mt-auto grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 border-t border-edge p-3 text-ink-dim [font:var(--td-font-body-medium)]",
	"data-part": "settings-workspace__tip"
}, Wc = {
	"data-part": "settings-workspace__tip-icon",
	class: "flex h-(--td-line-height-body-medium) items-center text-brand-ink"
}, Gc = [
	"data-active",
	"data-settings-group",
	"aria-current"
], Kc = [
	"data-active",
	"data-settings-group",
	"aria-current",
	"onClick"
], qc = ["aria-label"], Jc = ["data-active", "aria-current"], Yc = [
	"data-active",
	"data-settings-section",
	"aria-current",
	"onClick"
], Xc = ["aria-label"], Zc = ["aria-label"], Qc = ["aria-label"], $c = {
	key: 1,
	"aria-hidden": "true"
}, el = { "aria-current": "page" }, tl = ["aria-label"], nl = { class: "min-w-0 truncate text-sm font-semibold text-ink" }, rl = ["data-page-transition"], il = {
	key: 0,
	class: "flex flex-col items-start gap-1 mb-2"
}, al = ["onClick"], ol = { "data-part": "settings-workspace__header-fields" }, sl = {
	key: 0,
	"data-part": "settings-workspace__choices"
}, cl = { class: "flex flex-wrap items-center gap-2" }, ll = ["data-page-transition"], ul = "__overview__", dl = "flex items-center justify-between rounded-[var(--td-radius-default)] p-3 text-left text-ink-dim", fl = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "element-settings-workspace",
	props: /*@__PURE__*/ be({
		basicTab: {},
		node: {},
		sections: {},
		toolbarTarget: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = X(), n = e, r = d(e, "modelValue"), o = Q(), c = o.store(), l = Gt(() => n.node.type), u = F(), f = zn(u, oe), { direction: p, frames: m } = f, h = F(""), g = O(() => l.value?.settingsDialog?.groups ?? []), _ = O(() => !!g.value.length), v = O(() => {
			let e = [...n.sections], t = g.value[0];
			if (t) {
				let n = e.findIndex((e) => e.workspace?.id === "info");
				n < 0 && (e.unshift({
					fields: [],
					title: J("designer.elementWorkspace.info"),
					workspace: {
						group: t.id,
						id: "info"
					}
				}), n = 0), e.splice(n + 1, 0, {
					fields: [],
					title: J("designer.elementWorkspace.transform"),
					workspace: {
						group: t.id,
						id: "transform",
						keywords: [J("designer.elementWorkspace.transformKeywords")],
						region: e[n].workspace?.region
					}
				});
			}
			return e;
		}), b = O(() => {
			let e = g.value.find((e) => e.id === r.value || e.label === r.value);
			return e ? e.id : n.sections.find((e) => e.tab === r.value)?.workspace?.group ?? g.value[0]?.id;
		}), x = F(), S = F(), C = O(() => m.value.length ? void 0 : x.value ?? S.value), w = O(() => h.value.trim() ? Fc(n.sections, n.node, o.elements, h.value.trim()) : void 0), E = O(() => w.value?.entries ?? []), D = F(""), ee = O(() => Tc(n.sections)), te = O(() => n.basicTab ?? J("designer.elementDialog.basicTab")), A = O(() => {
			let e = r.value === "__basic__" ? n.basicTab : r.value;
			return ee.value.find((t) => t.name === e);
		}), j = O(() => {
			let e = A.value?.sections ?? [];
			return r.value === "__basic__" && (!D.value || D.value === ul) ? ul : e.some((e) => e.title === D.value) ? D.value : e[0]?.title;
		}), M = O(() => {
			let e = h.value.trim().toLocaleLowerCase();
			if (_.value) {
				if (!e) return v.value.filter((e) => e.workspace?.group === b.value);
				let t = e.split(/\s+/);
				return v.value.filter((e) => {
					let n = [
						g.value.find((t) => t.id === e.workspace?.group)?.label,
						e.tab,
						e.title,
						...e.workspace?.keywords ?? [],
						...e.fields.map((e) => e.label)
					].join(" ").toLocaleLowerCase();
					return t.every((e) => n.includes(e));
				});
			}
			return e ? n.sections.filter((t) => `${t.tab ?? ""} ${t.title} ${t.fields.map((e) => e.label).join(" ")}`.toLocaleLowerCase().includes(e)) : A.value?.sections.filter((e) => e.title === j.value) ?? [];
		});
		function ne(e) {
			e.currentTarget instanceof HTMLElement && e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || (S.value = void 0);
		}
		function re(e) {
			let t = n.node.id, r = c.template.editingTemplate?.id, i = c.scope.active?.id;
			o.commands.invoke(`edit.${e}`), r && c.template.enterEdit(r), i && c.scope.activate(i), c.element.find(t) && c.selection.set([t]);
		}
		function N(e) {
			f.reset(), h.value = "", r.value = e, D.value = "", _.value && u.value && (u.value.scrollTop = 0);
		}
		function ie(e) {
			f.reset(), h.value = "", D.value = e;
		}
		function ae(e) {
			if (_.value && e.workspace) {
				N(e.workspace.group);
				return;
			}
			let t = wc(e);
			N(t === n.basicTab ? Cc : t), ie(e.title);
		}
		async function oe(e) {
			let t = v.value.find((t) => t.workspace?.id === e);
			if (!t || !_.value) return;
			ae(t), await me();
			let n = Array.from(u.value?.querySelectorAll("[data-card]") ?? []).find((t) => t.dataset.card === e);
			n?.focus({ preventScroll: !0 }), n?.scrollIntoView({
				block: "start",
				inline: "nearest"
			});
		}
		async function se(e) {
			ae(e.section), await me(), f.destination.value = e.destination;
		}
		return G([
			b,
			h,
			() => m.value.length
		], () => {
			x.value = void 0, S.value = void 0;
		}), G(() => n.node.id, () => {
			f.selection.value = void 0, f.reset();
		}), G(h, (e) => {
			e && f.reset();
		}), At("section", (e) => {
			f.reset(), D.value = e ?? "";
		}), (o, d) => {
			let v = Nn, D = Ut;
			return W(), P("div", {
				"data-component": "settings-workspace",
				class: R(["grid flex-1 min-h-0 [grid-template-columns:140px_150px_minmax(320px,_1fr)_minmax(200px,_0.35fr)]", T(t)("settings-workspace")]),
				"data-layout": _.value ? "cards" : void 0
			}, [
				_.value ? (W(), V(ze, {
					key: 0,
					to: e.toolbarTarget ?? "body",
					disabled: !e.toolbarTarget
				}, [a("div", Lc, [a("div", Rc, [q(Y, {
					name: "search",
					class: "h-4 w-4 text-ink-muted shrink-0"
				}), y(a("input", {
					"onUpdate:modelValue": d[0] ||= (e) => h.value = e,
					type: "search",
					class: "flex-1 min-w-0 outline-none placeholder:text-ink-placeholder",
					placeholder: T(J)("designer.elementWorkspace.search"),
					"aria-label": T(J)("designer.elementWorkspace.search")
				}, null, 8, zc), [[Ur, h.value]])]), a("div", Bc, [(W(), P(L, null, U(["undo", "redo"], (e) => q(v, {
					key: e,
					size: "medium",
					variant: "text",
					"aria-label": T(J)(`designer.elementWorkspace.${e}`),
					title: T(J)(`designer.elementWorkspace.${e}`),
					disabled: e === "undo" ? !T(c).history.canUndo : !T(c).history.canRedo,
					onClick: (t) => re(e)
				}, {
					icon: I(() => [q(Y, { name: e }, null, 8, ["name"])]),
					_: 2
				}, 1032, [
					"aria-label",
					"title",
					"disabled",
					"onClick"
				])), 64))])])], 8, ["to", "disabled"])) : B("", !0),
				a("aside", {
					"data-component": "settings-workspace__navigation",
					class: R(["flex flex-col gap-2 border-r border-edge overflow-y-auto", T(t)("settings-workspace__navigation")]),
					"aria-label": T(J)("designer.elementDialog.defaultTitle")
				}, [_.value ? (W(), P(L, { key: 0 }, [(W(!0), P(L, null, U(g.value, (e) => (W(), P("button", {
					key: e.id,
					type: "button",
					"data-component": "settings-workspace__navigation-button",
					"data-settings-group": e.label,
					"data-active": b.value === e.id && !h.value.trim(),
					"aria-current": b.value === e.id && !h.value.trim() ? "page" : void 0,
					class: R([dl, T(t)("settings-workspace__navigation-button")]),
					onClick: (t) => N(e.id)
				}, [q(Y, {
					name: e.icon,
					class: "w-4 h-4 shrink-0"
				}, null, 8, ["name"]), z(" " + H(e.label), 1)], 10, Hc))), 128)), a("p", Uc, [a("span", Wc, [q(Y, {
					name: "info",
					class: "size-4"
				})]), a("span", null, H(T(J)("designer.elementWorkspace.highlightHint")), 1)])], 64)) : (W(), P(L, { key: 1 }, [a("button", {
					"data-component": "settings-workspace__navigation-button",
					"data-active": r.value === T("__basic__") && !h.value,
					"data-settings-group": te.value,
					class: R([T(t)("settings-workspace__navigation-button"), [dl, { [T(t)("settings-workspace__navigation-button--active")]: r.value === T("__basic__") && !h.value }]]),
					"aria-current": r.value === T("__basic__") && !h.value ? "page" : void 0,
					type: "button",
					onClick: d[1] ||= (e) => N(T("__basic__"))
				}, H(te.value), 11, Gc), (W(!0), P(L, null, U(ee.value.filter((e) => !n.basicTab || e.name !== te.value), (e) => (W(), P("button", {
					key: e.name,
					"data-component": "settings-workspace__navigation-button",
					"data-active": r.value === e.name && !h.value,
					"data-settings-group": e.name,
					class: R([T(t)("settings-workspace__navigation-button"), [dl, { [T(t)("settings-workspace__navigation-button--active")]: r.value === e.name && !h.value }]]),
					"aria-current": r.value === e.name && !h.value ? "page" : void 0,
					type: "button",
					onClick: (t) => N(e.name)
				}, H(e.name), 11, Kc))), 128))], 64))], 10, Vc),
				_.value ? B("", !0) : (W(), P("nav", {
					key: 1,
					"data-component": "settings-workspace__secondary",
					class: R(["bg-(--td-bg-color-secondarycontainer) flex flex-col gap-2 border-r border-edge overflow-y-auto", T(t)("settings-workspace__secondary")]),
					"aria-label": T(J)("designer.elementWorkspace.categories")
				}, [r.value === T("__basic__") ? (W(), P("button", {
					key: 0,
					"data-component": "settings-workspace__navigation-button",
					"data-active": j.value === ul && !h.value,
					class: R([T(t)("settings-workspace__navigation-button"), [dl, { [T(t)("settings-workspace__navigation-button--active")]: j.value === ul && !h.value }]]),
					"aria-current": j.value === ul && !h.value ? "page" : void 0,
					type: "button",
					onClick: d[2] ||= (e) => ie(ul)
				}, H(T(J)("designer.elementDialog.basicTab")), 11, Jc)) : B("", !0), (W(!0), P(L, null, U(A.value?.sections ?? [], (e) => (W(), P("button", {
					key: e.title,
					"data-component": "settings-workspace__navigation-button",
					"data-active": j.value === e.title && !h.value,
					"data-settings-section": e.title,
					class: R([T(t)("settings-workspace__navigation-button"), [dl, { [T(t)("settings-workspace__navigation-button--active")]: j.value === e.title && !h.value }]]),
					"aria-current": j.value === e.title && !h.value ? "page" : void 0,
					type: "button",
					onClick: (t) => ie(e.title)
				}, H(e.title), 11, Yc))), 128))], 10, qc)),
				a("main", { class: R(["flex flex-col min-w-0 min-h-0", T(t)("settings-workspace__editor")]) }, [
					_.value ? B("", !0) : (W(), P("div", {
						key: 0,
						"data-component": "settings-workspace__toolbar",
						class: R(["flex items-center justify-between gap-2 border-b border-edge min-h-14 [padding:10px_16px]", T(t)("settings-workspace__toolbar")])
					}, [q(D, {
						modelValue: h.value,
						"onUpdate:modelValue": d[3] ||= (e) => h.value = e,
						clearable: "",
						placeholder: T(J)("designer.elementWorkspace.search"),
						"aria-label": T(J)("designer.elementWorkspace.search")
					}, null, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					])], 2)),
					a("div", {
						ref_key: "scroll",
						ref: u,
						"data-part": "settings-workspace__scroll",
						"data-test-part": "settings-workspace__scroll",
						class: R(["flex-1 min-h-0 overflow-auto px-(--settings-scroll-inline) pt-(--settings-scroll-top) pb-6 [scrollbar-gutter:stable]", T(t)("settings-workspace__scroll")])
					}, [
						!h.value && !_.value && !T(m).length ? (W(), P("nav", {
							key: 0,
							"data-component": "settings-breadcrumb",
							class: "flex flex-wrap items-center gap-2 border-b border-edge py-2 mb-2 text-xs text-ink-dim",
							"aria-label": T(J)("designer.elementWorkspace.path")
						}, [
							a("button", {
								type: "button",
								"aria-label": T(J)("designer.elementWorkspace.home"),
								onClick: d[4] ||= (e) => N(T("__basic__"))
							}, H(T(J)("designer.elementWorkspace.root", { name: T(l)?.label ?? te.value })), 9, Zc),
							d[13] ||= a("span", { "aria-hidden": "true" }, "›", -1),
							j.value && j.value !== ul && j.value !== A.value?.name ? (W(), P("button", {
								key: 0,
								type: "button",
								"aria-label": T(J)("designer.elementWorkspace.returnTo", { name: A.value?.name ?? te.value }),
								onClick: d[5] ||= (e) => N(r.value)
							}, H(A.value?.name ?? te.value), 9, Qc)) : B("", !0),
							j.value && j.value !== ul && j.value !== A.value?.name ? (W(), P("span", $c, " › ")) : B("", !0),
							a("span", el, H(j.value === ul ? te.value : j.value), 1)
						], 8, Xc)) : B("", !0),
						T(m).length ? (W(), P("nav", {
							key: 1,
							"data-component": "settings-subpage__header",
							class: R(["sticky z-(--z-index-panel-heading) mb-3 flex items-center gap-3 border-b border-edge bg-panel-2 py-2", T(t)("settings-subpage__header")]),
							"aria-label": T(J)("designer.elementWorkspace.path")
						}, [q(v, {
							"data-part": "subpage-back",
							shape: "square",
							size: _.value ? "medium" : "small",
							variant: "outline",
							"aria-label": T(J)("designer.elementWorkspace.back"),
							title: T(J)("designer.elementWorkspace.back"),
							onClick: d[6] ||= (e) => T(f).back()
						}, {
							default: I(() => [q(Y, {
								name: "arrow-right",
								class: "h-4 w-4 rotate-180"
							})]),
							_: 1
						}, 8, [
							"size",
							"aria-label",
							"title"
						]), a("strong", nl, H(T(m).at(-1)?.label()), 1)], 10, tl)) : B("", !0),
						y(a("div", { "data-page-transition": !T(m).length && T(p) === "back" ? "back" : void 0 }, [E.value.length ? (W(), P("div", il, [(W(!0), P(L, null, U(E.value, (e) => (W(), P("button", {
							key: `${e.destination.fieldKey}:${JSON.stringify(e.destination.path)}`,
							type: "button",
							class: "p-2 text-accent text-left",
							onClick: (t) => se(e)
						}, H(e.label) + " › ", 9, al))), 128))])) : B("", !0), !_.value && r.value === T("__basic__") && j.value === ul && !h.value ? i(o.$slots, "default", {}, void 0, !0, 1) : (W(), P(L, { key: 2 }, [(W(!0), P(L, null, U(M.value, (n) => (W(), V(Dt, {
							key: JSON.stringify([T(wc)(n), n.title]),
							"data-part": "settings-workspace__section",
							class: R(T(t)("settings-workspace__section")),
							title: n.title,
							variant: _.value ? "card" : "section",
							"data-card": n.workspace?.id,
							tabindex: n.workspace?.id ? -1 : void 0,
							"data-preview-region": n.workspace?.region,
							"data-settings-section": n.title,
							hint: n.hint?.(e.node),
							onPointerenter: (e) => x.value = n.workspace?.region,
							onPointerleave: d[10] ||= (e) => x.value = void 0,
							onFocusin: (e) => S.value = n.workspace?.region,
							onFocusout: ne
						}, k({
							default: I(() => [
								n.workspace?.id === "info" ? i(o.$slots, "info", {}, void 0, !0, 0) : B("", !0),
								n.workspace?.id === "transform" ? i(o.$slots, "transform", {}, void 0, !0, 1) : B("", !0),
								w.value?.delegated.has(n) ? (W(), V(v, {
									key: 2,
									variant: "text",
									onClick: (e) => ae(n)
								}, {
									default: I(() => [z(H(T(J)("designer.elementWorkspace.openSection", { name: n.title })), 1)]),
									_: 2
								}, 1032, ["onClick"])) : (W(), P(L, { key: 3 }, [n.workspace?.choices ? (W(), P("div", sl, [a("div", cl, [(W(!0), P(L, null, U(n.workspace.choices.options, (t) => (W(), V(v, {
									key: t.value,
									size: "medium",
									variant: "outline",
									"aria-pressed": e.node.props[n.workspace.choices.key] === t.value,
									theme: e.node.props[n.workspace.choices.key] === t.value ? "primary" : "default",
									onClick: (r) => T(c).element.updateProps(e.node.id, { [n.workspace.choices.key]: t.value })
								}, {
									default: I(() => [z(H(t.label), 1)]),
									_: 2
								}, 1032, [
									"aria-pressed",
									"theme",
									"onClick"
								]))), 128))]), (W(!0), P(L, null, U(n.fields, (t) => (W(), V(Hn, {
									key: t.key,
									field: t,
									node: e.node,
									onCommit: d[8] ||= (e) => T(c).history.commit()
								}, null, 8, ["field", "node"]))), 128))])) : (W(!0), P(L, { key: 1 }, U(n.fields.filter((e) => !n.workspace?.headerFields?.includes(e.key)), (t) => (W(), V(Hn, {
									key: t.key,
									field: t,
									node: e.node,
									onCommit: d[9] ||= (e) => T(c).history.commit()
								}, null, 8, ["field", "node"]))), 128))], 64))
							]),
							_: 2
						}, [n.workspace?.headerFields ? {
							name: "actions",
							fn: I(() => [a("div", ol, [(W(!0), P(L, null, U(n.fields.filter((e) => n.workspace?.headerFields?.includes(e.key)), (t) => (W(), V(Hn, {
								key: t.key,
								field: t,
								node: e.node,
								compact: "",
								onCommit: d[7] ||= (e) => T(c).history.commit()
							}, null, 8, ["field", "node"]))), 128))])]),
							key: "0"
						} : void 0]), 1032, [
							"class",
							"title",
							"variant",
							"data-card",
							"tabindex",
							"data-preview-region",
							"data-settings-section",
							"hint",
							"onPointerenter",
							"onFocusin"
						]))), 128)), !M.value.length && !E.value.length ? (W(), P("p", {
							key: 0,
							class: R(["p-6 text-ink-dim", T(t)("settings-workspace__empty")])
						}, H(T(J)("designer.elementWorkspace.empty")), 3)) : B("", !0)], 64))], 8, rl), [[Gr, !T(m).length]]),
						(W(!0), P(L, null, U(T(m), (e, t) => y((W(), P("div", {
							key: e.key,
							"data-page-transition": T(p),
							"data-component": "settings-subpage",
							class: "isolate"
						}, [(W(), V(s(e.render)))], 8, ll)), [[Gr, t === T(m).length - 1]])), 128))
					], 2),
					_.value ? B("", !0) : (W(), P("div", {
						key: 1,
						"data-component": "settings-workspace__feedback",
						class: R(["flex items-center gap-2 border-t border-edge text-ink-dim text-compact [padding:10px_16px]", T(t)("settings-workspace__feedback")]),
						role: "status"
					}, [
						a("span", null, H(T(J)("designer.elementWorkspace.applied")), 1),
						q(v, {
							size: "small",
							variant: "text",
							disabled: !T(c).history.canUndo,
							onClick: d[11] ||= (e) => re("undo")
						}, {
							default: I(() => [z(H(T(J)("designer.elementWorkspace.undo")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						q(v, {
							size: "small",
							variant: "text",
							disabled: !T(c).history.canRedo,
							onClick: d[12] ||= (e) => re("redo")
						}, {
							default: I(() => [z(H(T(J)("designer.elementWorkspace.redo")), 1)]),
							_: 1
						}, 8, ["disabled"])
					], 2))
				], 2),
				q(Pc, {
					node: e.node,
					"cards-layout": _.value,
					highlight: C.value
				}, null, 8, [
					"node",
					"cards-layout",
					"highlight"
				])
			], 10, Ic);
		};
	}
}), [["__scopeId", "data-v-cc0b732c"]]), pl = {
	"data-component": "workspace-transform",
	class: "flex flex-col gap-3 min-w-0"
}, ml = ["data-transform-row"], hl = ["data-field-width"], gl = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "workspace-transform",
	props: {
		fields: {},
		node: {}
	},
	setup(e) {
		let t = e, n = Q().store(), r = O(() => {
			let e = g(n.document.data, t.node.id)?.page;
			return e ? Ze(e) : void 0;
		}), i = O(() => t.fields.map((e) => ({
			...e,
			stacked: !0
		}))), a = O(() => {
			let e = [
				{
					fields: ["x", "y"],
					key: "position"
				},
				{
					fields: ["width", "height"],
					key: "size"
				},
				{
					fields: ["rotation", "opacity"],
					key: "appearance"
				}
			], t = new Set(e.flatMap((e) => e.fields));
			return [...e.map((e) => ({
				fields: e.fields.flatMap((e) => i.value.filter((t) => t.key === e)),
				key: e.key
			})), ...i.value.filter((e) => !t.has(e.key)).map((e) => ({
				fields: [e],
				key: e.key
			}))];
		});
		function o() {
			if (!r.value) return;
			let { width: e, x: i } = r.value;
			n.element.update(t.node.id, {
				width: e,
				x: i
			});
		}
		return (t, i) => {
			let s = Nn;
			return W(), P("div", pl, [(W(!0), P(L, null, U(a.value, (t) => (W(), P("div", {
				key: t.key,
				"data-part": "settings-field-row",
				"data-transform-row": t.key
			}, [(W(!0), P(L, null, U(t.fields, (t) => (W(), P("div", {
				key: t.key,
				"data-field-width": t.type === "opacity" ? "long" : "short"
			}, [q(Hn, {
				field: t,
				node: e.node,
				onCommit: i[0] ||= (e) => T(n).history.commit()
			}, null, 8, ["field", "node"])], 8, hl))), 128)), t.key === "size" && r.value ? (W(), V(s, {
				key: 0,
				size: "medium",
				variant: "outline",
				title: T(J)("designer.elementWorkspace.fitWidthHint"),
				onClick: o
			}, {
				default: I(() => [z(H(T(J)("designer.elementWorkspace.fitWidth", { width: Number(r.value.width.toFixed(2)) })), 1)]),
				_: 1
			}, 8, ["title"])) : B("", !0)], 8, ml))), 128))]);
		};
	}
}), [["__scopeId", "data-v-99bbb68a"]]), _l = { class: "flex w-full flex-wrap items-center justify-between gap-2" }, vl = { class: "flex min-w-0 flex-wrap items-center gap-2" }, yl = {
	key: 0,
	"data-part": "settings-dialog__status",
	class: "[font:var(--td-font-body-medium)] text-ink-dim"
}, bl = { class: "ml-auto flex shrink-0 items-center gap-2" }, xl = {
	key: 0,
	"data-part": "settings-dialog__identity",
	class: "flex min-w-0 items-center gap-2"
}, Sl = {
	"data-part": "settings-dialog__symbol",
	"aria-hidden": "true",
	class: "grid size-(--td-comp-size-xl) flex-none place-items-center rounded-(--td-radius-default) bg-accent-soft leading-none text-brand-ink"
}, Cl = ["title"], wl = {
	"data-part": "settings-dialog__tag",
	class: "[font:var(--td-font-body-medium)] shrink-0 whitespace-nowrap rounded-(--td-radius-default) bg-accent-soft px-2 py-0.5 text-brand-ink"
}, Tl = ["title"], El = { class: "shrink-0 text-caption text-ink-dim/70" }, Dl = { class: "flex min-h-0 flex-1 flex-col" }, Ol = { class: "h-full overflow-y-auto" }, kl = { "data-dialog-tab": "" }, Al = { class: "h-full overflow-y-auto" }, jl = { "data-dialog-tab": "" }, Ml = { class: "h-full overflow-y-auto" }, Nl = /* @__PURE__ */ h({
	__name: "element-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Q(), r = n.store(), { cancel: i, confirm: o, isActive: s } = Sc("element", () => t.session), c = O(() => {
			if (!t.session && !s.value) return [];
			let e = r.selection.ids;
			return t.session?.elementIds?.length ? e = t.session.elementIds : t.session?.elementId && (e = [t.session.elementId]), r.element.getMany(e).map((e) => Ee(r.document.data, e, n.elements));
		}), l = O(() => c.value[0] ?? null), u = O(() => c.value.length > 1), d = Gt(() => l.value?.type), f = O(() => !u.value && d.value?.settingsDialog?.layout === "workspace"), p = F({ name: "" }), m = F(Cc), h = F(), g = O(() => f.value && !!d.value?.settingsDialog?.groups?.length), _ = O(() => [{
			field: "name",
			label: J("designer.elementDialog.nameLabel"),
			props: { placeholder: J("designer.elementDialog.namePlaceholder") },
			type: "input"
		}]), v = !1, b = O(() => Gn(d.value).filter((e) => !u.value || e.batchEditable)), x = O((e) => {
			if (!l.value) return [];
			let t = c.value.map((e) => {
				let t = d.value?.inspectorSections ?? [], i = g.value ? d.value?.settingsDialog?.sections?.(t) ?? t : t, a = E(i, r.document.data, e, n.elements);
				return u.value ? w(a, e) : ot(a, e);
			}), i = t[0].map((e) => ({
				...e,
				fields: e.fields.filter((n) => t.every((t) => t.some((t) => wc(t) === wc(e) && t.title === e.title && t.fields.some((e) => e.key === n.key && e.type === n.type))))
			})).filter((e) => e.fields.length > 0);
			return e && Ot(e, i) ? e : i;
		}), S = O(() => Tc(x.value));
		function C(e) {
			p.value = e, l.value && n.commands.invoke("element.setName", l.value.id, String(e.name ?? ""));
		}
		function D(e) {
			v && (v = !1, r.document.finishPreview(e));
		}
		function ee() {
			let e = f.value && d.value?.settingsDialog?.reset;
			if (e && l.value && d.value) {
				let t = d.value.createProps();
				r.element.update(l.value.id, e(l.value, t));
			} else r.document.resetPreview();
		}
		function te() {
			s.value && (D(!1), i());
		}
		function A() {
			s.value && (r.history.commit(), D(!0), o());
		}
		return Jr("wide"), At("tab", (e) => {
			s.value && e !== void 0 && (m.value = e);
		}), G(() => t.session ? r.ui.dialogSessions("element").some((e) => e.id === t.session?.id) : s.value, (e) => {
			e && !v ? (r.document.beginPreview(), v = !0) : e || D(!1);
		}, {
			flush: "sync",
			immediate: !0
		}), G(() => l.value?.name, (e) => {
			p.value = { name: e ?? "" };
		}, { immediate: !0 }), G([
			c,
			s,
			() => r.selection.ids
		], ([e, t]) => {
			t && (!e.length || !r.selection.sameType || e.length !== r.selection.nodes.length || e.some((e) => !r.selection.has(e.id))) && i();
		}, { immediate: !0 }), Pe(() => {
			D(!1);
		}), (t, n) => {
			let i = Nn, o = sa;
			return W(), V(T(cn), {
				key: T(r).ui.restoreRevision,
				visible: T(s) && !!l.value,
				title: u.value ? T(J)("designer.elementDialog.defaultTitle") : l.value?.name,
				width: f.value ? "94%" : 720,
				height: f.value ? "92%" : 640,
				"data-workspace-dialog": g.value ? "cards" : void 0,
				"body-padding": !1,
				"destroy-on-close": !e.session,
				onCancel: te,
				onClose: te,
				onConfirm: A
			}, k({
				footer: I(() => [a("div", _l, [a("div", vl, [q(i, {
					variant: "outline",
					onClick: ee
				}, {
					default: I(() => [z(H(T(J)(g.value ? "designer.elementWorkspace.defaults" : "designer.elementDialog.resetButton")), 1)]),
					_: 1
				}), g.value ? (W(), P("span", yl, H(T(J)("designer.elementWorkspace.applied")), 1)) : B("", !0)]), a("div", bl, [q(i, {
					variant: "outline",
					onClick: te
				}, {
					default: I(() => [z(H(T(J)("components.baseDialog.cancelButton")), 1)]),
					_: 1
				}), q(i, {
					theme: "primary",
					onClick: A
				}, {
					default: I(() => [z(H(T(J)(g.value ? "designer.elementWorkspace.save" : "designer.elementDialog.confirmButton")), 1)]),
					_: 1
				})])])]),
				header: I(() => [g.value ? (W(), P("div", xl, [
					a("span", Sl, [q(Y, { name: T(d)?.icon ?? "dots" }, null, 8, ["name"])]),
					a("span", {
						"data-part": "settings-dialog__name",
						class: "min-w-0 truncate text-sm font-semibold text-ink",
						title: l.value?.name
					}, H(l.value?.name), 9, Cl),
					a("span", wl, H(T(J)("designer.elementWorkspace.root", { name: T(d)?.label })), 1)
				])) : (W(), P(L, { key: 1 }, [
					q(Y, {
						name: T(d)?.icon ?? "dots",
						class: "size-4 shrink-0 text-brand-ink"
					}, null, 8, ["name"]),
					a("span", {
						class: "max-w-55 truncate text-sm font-semibold text-ink",
						title: l.value?.name
					}, H(u.value ? T(J)("designer.controlPanel.selectionSummary", { count: c.value.length }) : l.value?.name), 9, Tl),
					a("span", El, H(T(d)?.label ?? l.value?.type), 1)
				], 64))]),
				default: I(() => [y(a("div", Dl, [l.value && f.value ? (W(), V(fl, {
					key: 0,
					modelValue: m.value,
					"onUpdate:modelValue": n[1] ||= (e) => m.value = e,
					node: l.value,
					"basic-tab": T(d)?.settingsDialog?.basicTab,
					sections: x.value,
					"toolbar-target": h.value
				}, {
					info: I(() => [q(kn, {
						"form-props": { labelAlign: "top" },
						"model-value": p.value,
						schema: _.value,
						"onUpdate:modelValue": C
					}, null, 8, ["model-value", "schema"])]),
					transform: I(() => [q(gl, {
						node: l.value,
						fields: b.value
					}, null, 8, ["node", "fields"])]),
					default: I(() => [a("div", Ol, [u.value ? B("", !0) : (W(), V(Dt, {
						key: 0,
						title: T(J)("designer.elementDialog.nameSection")
					}, {
						default: I(() => [q(kn, {
							"model-value": p.value,
							schema: _.value,
							"onUpdate:modelValue": C
						}, null, 8, ["model-value", "schema"])]),
						_: 1
					}, 8, ["title"])), q(Dt, { title: T(J)("designer.elementDialog.transformSection") }, {
						default: I(() => [(W(!0), P(L, null, U(b.value, (e) => (W(), V(Hn, {
							key: e.key,
							field: e,
							node: l.value,
							nodes: c.value,
							onCommit: n[0] ||= (e) => T(r).history.commit()
						}, null, 8, [
							"field",
							"node",
							"nodes"
						]))), 128))]),
						_: 1
					}, 8, ["title"])])]),
					_: 1
				}, 8, [
					"modelValue",
					"node",
					"basic-tab",
					"sections",
					"toolbar-target"
				])) : B("", !0), l.value && !f.value ? (W(), V(xs, {
					key: 1,
					modelValue: m.value,
					"onUpdate:modelValue": n[4] ||= (e) => m.value = e,
					class: "min-h-0 flex-1"
				}, {
					default: I(() => [q(o, {
						value: T(Cc),
						label: T(J)("designer.elementDialog.basicTab")
					}, {
						label: I(() => [a("span", kl, H(T(J)("designer.elementDialog.basicTab")), 1)]),
						default: I(() => [a("div", Al, [u.value ? B("", !0) : (W(), V(Dt, {
							key: 0,
							title: T(J)("designer.elementDialog.nameSection")
						}, {
							default: I(() => [q(kn, {
								"model-value": p.value,
								schema: _.value,
								"onUpdate:modelValue": C
							}, null, 8, ["model-value", "schema"])]),
							_: 1
						}, 8, ["title"])), q(Dt, { title: T(J)("designer.elementDialog.transformSection") }, {
							default: I(() => [(W(!0), P(L, null, U(b.value, (e) => (W(), V(Hn, {
								key: e.key,
								field: e,
								node: l.value,
								nodes: c.value,
								onCommit: n[2] ||= (e) => T(r).history.commit()
							}, null, 8, [
								"field",
								"node",
								"nodes"
							]))), 128))]),
							_: 1
						}, 8, ["title"])])]),
						_: 1
					}, 8, ["value", "label"]), (W(!0), P(L, null, U(S.value, (e) => (W(), V(o, {
						key: e.name,
						value: e.name,
						label: e.name
					}, {
						label: I(() => [a("span", jl, H(e.name), 1)]),
						default: I(() => [a("div", Ml, [(W(!0), P(L, null, U(e.sections, (e) => (W(), V(Dt, {
							key: e.title,
							title: e.title,
							hint: e.hint?.(l.value)
						}, {
							default: I(() => [(W(!0), P(L, null, U(e.fields, (e) => (W(), V(Hn, {
								key: e.key,
								field: e,
								node: l.value,
								nodes: c.value,
								onCommit: n[3] ||= (e) => T(r).history.commit()
							}, null, 8, [
								"field",
								"node",
								"nodes"
							]))), 128))]),
							_: 2
						}, 1032, ["title", "hint"]))), 128))])]),
						_: 2
					}, 1032, ["value", "label"]))), 128))]),
					_: 1
				}, 8, ["modelValue"])) : B("", !0)], 512), [[Gr, l.value]])]),
				_: 2
			}, [g.value ? {
				name: "header-actions",
				fn: I(() => [a("div", {
					ref_key: "headerActions",
					ref: h,
					class: "min-w-0 w-full"
				}, null, 512)]),
				key: "0"
			} : void 0]), 1032, [
				"visible",
				"title",
				"width",
				"height",
				"data-workspace-dialog",
				"destroy-on-close"
			]);
		};
	}
}), Pl = ["aria-label"], Fl = ["title"], Il = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "export-progress-dialog",
	setup(e) {
		let t = X(), n = Q(), r = n.store(), i = O(() => J("designer.exportProgressDialog.exportTitle", { format: r.ui.exportDialog?.format.toUpperCase() ?? "" })), o = O(() => r.rendering.progress), s = O(() => r.ui.exportDialog?.completed ?? !1), c = O(() => s.value ? 100 : o.value.stage !== "render" || o.value.total <= 0 ? 0 : Math.min(100, Math.round(o.value.completed / o.value.total * 100))), l = O(() => s.value ? J("designer.exportProgressDialog.completed") : r.rendering.paused ? J("designer.exportProgressDialog.paused") : J("designer.exportProgressDialog." + o.value.stage)), u = O(() => !s.value && o.value.stage === "render" ? J("designer.exportProgressDialog.pageProgress", o.value) : "");
		function d() {
			r.ui.minimizeExportDialog(!0);
		}
		function f() {
			r.ui.minimizeExportDialog(!1);
		}
		function p() {
			let e = r.rendering.paused ? "export.resume" : "export.pause";
			n.commands.dispatch(e);
		}
		function m() {
			n.commands.dispatch("export.cancel");
		}
		return (e, n) => {
			let h = Nn, g = rr, _ = St;
			return W(), P(L, null, [q(T(cn), {
				visible: !(!T(r).ui.exportDialog || T(r).ui.exportDialog.minimized),
				title: i.value,
				width: 460,
				footer: !1,
				closable: !1,
				"close-on-esc-keydown": !1,
				"close-on-overlay-click": !1
			}, {
				"header-actions": I(() => [q(h, {
					variant: "text",
					size: "small",
					onClick: d
				}, {
					default: I(() => [z(H(T(J)("designer.exportProgressDialog.minimize")), 1)]),
					_: 1
				})]),
				default: I(() => [a("div", { class: R(["grid gap-2", T(t)("export-progress-dialog")]) }, [
					a("div", {
						class: R(["flex items-center gap-2", T(t)("export-progress-dialog__status")]),
						role: "status",
						"aria-live": "polite"
					}, [!s.value && o.value.stage !== "render" && !T(r).rendering.paused ? (W(), V(g, {
						key: 0,
						size: "small"
					})) : B("", !0), a("span", null, H(l.value), 1)], 2),
					s.value || o.value.stage === "render" ? (W(), V(_, {
						key: 0,
						percentage: c.value,
						label: s.value
					}, null, 8, ["percentage", "label"])) : B("", !0),
					u.value ? (W(), P("div", {
						key: 1,
						"data-component": "export-progress-dialog__detail",
						class: R(["text-ink-dim", T(t)("export-progress-dialog__detail")])
					}, H(u.value), 3)) : B("", !0),
					a("p", {
						"data-component": "export-progress-dialog__hint",
						class: R(["text-ink-dim m-0", T(t)("export-progress-dialog__hint")])
					}, H(T(J)("designer.exportProgressDialog.hint")), 3),
					a("div", { class: R(["flex gap-2 justify-end", T(t)("export-progress-dialog__actions")]) }, [q(h, {
						theme: "default",
						variant: "outline",
						disabled: !T(r).rendering.active || !T(r).rendering.pausable,
						onClick: p
					}, {
						default: I(() => [z(H(T(r).rendering.paused ? T(J)("designer.exportProgressDialog.resume") : T(J)("designer.exportProgressDialog.pause")), 1)]),
						_: 1
					}, 8, ["disabled"]), q(h, {
						theme: "danger",
						variant: "outline",
						disabled: !T(r).rendering.active,
						onClick: m
					}, {
						default: I(() => [z(H(T(J)("designer.exportProgressDialog.cancel")), 1)]),
						_: 1
					}, 8, ["disabled"])], 2)
				], 2)]),
				_: 1
			}, 8, ["visible", "title"]), T(r).ui.exportDialog?.minimized ? (W(), P("aside", {
				key: 0,
				class: R(["fixed right-5 bottom-12 flex items-center gap-3 p-3.5 border border-edge bg-panel text-ink rounded-lg [z-index:var(--z-index-context-menu,_2000)] [box-shadow:0_6px_24px_var(--color-shadow)]", T(t)("export-progress-dialog__minimized")]),
				"aria-label": i.value
			}, [
				a("button", {
					"data-component": "export-progress-dialog__restore",
					type: "button",
					class: R(["grid gap-2 border-0 bg-transparent text-left cursor-pointer p-0 [color:inherit]", T(t)("export-progress-dialog__restore")]),
					title: T(J)("designer.exportProgressDialog.expand"),
					onClick: f
				}, [
					a("strong", null, H(i.value), 1),
					a("span", null, [z(H(l.value) + " " + H(u.value) + " ", 1), s.value ? (W(), P(L, { key: 0 }, [z(H(c.value) + "%", 1)], 64)) : B("", !0)]),
					a("span", null, H(T(J)("designer.exportProgressDialog.expand")), 1)
				], 10, Fl),
				q(h, {
					size: "small",
					variant: "outline",
					disabled: !T(r).rendering.active || !T(r).rendering.pausable,
					onClick: p
				}, {
					default: I(() => [z(H(T(r).rendering.paused ? T(J)("designer.exportProgressDialog.resume") : T(J)("designer.exportProgressDialog.pause")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				q(h, {
					size: "small",
					theme: "danger",
					variant: "outline",
					disabled: !T(r).rendering.active,
					onClick: m
				}, {
					default: I(() => [z(H(T(J)("designer.exportProgressDialog.cancel")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 10, Pl)) : B("", !0)], 64);
		};
	}
}), [["__scopeId", "data-v-a93a3c1d"]]), Ll = ["aria-label"], Rl = {
	key: 0,
	role: "list",
	class: "divide-y divide-edge"
}, zl = ["title"], Bl = {
	key: 1,
	class: "px-2 py-2 text-ink-dim"
}, Vl = /* @__PURE__ */ h({
	__name: "follow-member-list",
	props: {
		emptyMessage: {},
		members: {}
	},
	setup(e, { expose: t }) {
		let n = Ke("region");
		function r() {
			n.value?.focus({ preventScroll: !0 });
		}
		return t({ focus: r }), (t, r) => (W(), P("div", {
			ref_key: "region",
			ref: n,
			"data-component": "follow-member-list",
			class: "max-h-36 min-w-0 overflow-y-auto overscroll-contain rounded border border-edge bg-panel text-xs leading-5",
			role: "region",
			tabindex: "0",
			"aria-label": T(J)("designer.followBlock.membersLabel")
		}, [e.members.length ? (W(), P("ul", Rl, [(W(!0), P(L, null, U(e.members, (e) => (W(), P("li", {
			key: e.id,
			class: "min-w-0"
		}, [i(t.$slots, "default", { member: e }, () => [a("span", {
			class: "block truncate px-2 py-1",
			title: e.name
		}, H(e.name), 9, zl)])]))), 128))])) : (W(), P("p", Bl, H(e.emptyMessage ?? T(J)("designer.followBlock.noMembers")), 1))], 8, Ll));
	}
}), Hl = { class: "min-h-0 space-y-3 overflow-y-auto px-4 py-3" }, Ul = { class: "min-w-0 space-y-2" }, Wl = {
	key: 1,
	class: "flex flex-wrap items-center justify-between gap-x-2 text-xs leading-5 text-ink-dim"
}, Gl = { role: "status" }, Kl = { class: "flex min-w-0 cursor-pointer items-center gap-2 px-2 py-1 hover:bg-panel-2" }, ql = ["checked", "onChange"], Jl = ["title"], Yl = /* @__PURE__ */ h({
	__name: "follow-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Q(), r = n.store(), { cancel: i, confirm: o, dialog: s, isActive: c, sessionId: l } = Sc(["follow", "follow-join"], () => t.session), u = !1, d = F({
			gap: 2,
			name: "",
			target: ""
		}), f = F({
			elementIds: [],
			id: "",
			pageId: ""
		}), p = F(!1), m = F(""), h = F(!1), g = O(() => new Set(f.value.elementIds)), _ = O(() => f.value.id ? r.element.getMany(f.value.elementIds) : D(f.value.pageId)), v = O(() => {
			if (f.value.id) return _.value;
			let e = m.value.trim().toLocaleLowerCase();
			return _.value.filter((t) => (!h.value || g.value.has(t.id)) && t.name.toLocaleLowerCase().includes(e));
		}), y = O(() => _.value.length ? J("designer.followBlock.noMatchingMembers") : J("designer.followBlock.noMembers")), b = O(() => s.value.name === "follow-join"), x = O(() => r.followBlock.getJoinable(f.value.elementIds)), S = O(() => b.value ? J("designer.followBlock.joinTitle") : J(f.value.id ? "designer.followBlock.settingsTitle" : "designer.followBlock.createTitle")), C = O(() => {
			let e = r.document.data, t = r.page.get(f.value.pageId), n = /* @__PURE__ */ new Set([
				...(e.repeatGroups ?? []).flatMap((e) => e.elementIds),
				...(e.followBlocks ?? []).flatMap((e) => e.elementIds),
				...f.value.elementIds
			]);
			return [
				...(t?.elements ?? []).filter((e) => !n.has(e.id)).map((e) => ({
					label: e.name,
					target: {
						id: e.id,
						kind: "element"
					}
				})),
				...r.repeatGroup.getByPage(f.value.pageId).map((e) => ({
					label: `${J("designer.followBlock.repeatTarget")} · ${e.name}`,
					target: {
						id: e.id,
						kind: "repeatGroup"
					}
				})),
				...r.followBlock.getByPage(f.value.pageId).map((e) => ({
					label: `${J("designer.followBlock.defaultName")} · ${e.name}`,
					target: {
						id: e.id,
						kind: "followBlock"
					}
				}))
			].filter((t) => {
				let n = {
					...f.value,
					gap: 2,
					id: f.value.id || "__candidate__",
					name: "",
					target: t.target
				};
				return !re(e, n);
			});
		}), w = O(() => {
			if (b.value) return [{
				field: "group",
				label: J("designer.followBlock.joinGroupLabel"),
				props: { options: x.value.map((e) => ({
					label: e.name,
					value: e.id
				})) },
				type: "select"
			}];
			let e = J("designer.followBlock.gapLabel");
			return [
				{
					field: "name",
					label: J("designer.followBlock.nameLabel"),
					type: "input"
				},
				{
					field: "target",
					label: J("designer.followBlock.targetLabel"),
					props: {
						onPopupVisibleChange: (e) => {
							p.value = e;
						},
						options: C.value.map((e) => ({
							"data-select-option": "",
							label: e.label,
							value: Re(e.target)
						})),
						popupVisible: p.value
					},
					type: "select"
				},
				{
					field: "gap",
					label: e,
					props: {
						allowEmpty: !0,
						ariaLabel: e,
						placeholder: "",
						step: .5,
						suffix: "mm",
						theme: "normal"
					},
					type: "validatedNumber"
				}
			];
		}), E = O(() => [
			{
				id: "remove",
				slots: { icon: () => [N(Y, { name: "unlink" })] },
				text: J("designer.followBlock.removeGroupTitle"),
				theme: "danger",
				variant: "outline",
				visible: !!f.value.id
			},
			{
				id: "cancel",
				slots: { icon: () => [N(Y, { name: "close" })] },
				text: J("designer.repeatDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			},
			{
				id: "confirm",
				slots: { icon: () => [N(Y, { name: "check" })] },
				text: J("designer.repeatDialog.confirmButton"),
				theme: "primary"
			}
		]);
		function D(e) {
			let t = /* @__PURE__ */ new Set([...r.repeatGroup.list.flatMap((e) => e.elementIds), ...r.followBlock.list.flatMap((e) => e.elementIds)]);
			return (r.page.get(e)?.elements ?? []).filter((e) => !t.has(e.id) && !e.locked);
		}
		function ee(e) {
			let t = g.value.has(e) ? f.value.elementIds.filter((t) => t !== e) : [...f.value.elementIds, e];
			f.value.elementIds = t, u || (d.value = {
				...d.value,
				gap: te(t.length)
			});
		}
		function te(e) {
			return e > 1 ? void 0 : 2;
		}
		function A(e) {
			e.gap !== d.value.gap && (u = !0), d.value = e;
		}
		function j() {
			let e = x.value.find((e) => e.id === d.value.group);
			e ? n.commands.invoke("followBlock.addMembers", e.id, f.value.elementIds) && (r.selection.setTargets([Je("followBlock", e.id)]), o({
				groupId: e.id,
				operation: "saved"
			})) : r.ui.toast(J("designer.followBlock.joinGroupRequired"), "error");
		}
		function M() {
			let e = x.value, t = r.followBlock.getByElements(f.value.elementIds), n = e.find((e) => t.some((t) => t.id === e.id));
			return n ? n.id : e.length === 1 ? e[0]?.id ?? "" : "";
		}
		async function ne(e) {
			if (!c.value) return;
			if (e.id === "cancel" || f.value.id && !r.followBlock.find(f.value.id)) {
				i();
				return;
			}
			if (e.id === "remove") {
				let e = l.value, t = f.value.id;
				await n.commands.execute("data.removeFollow", t), r.ui.dialogs.confirm(e, {
					groupId: t,
					operation: "removed"
				});
				return;
			}
			if (b.value) {
				j();
				return;
			}
			if (!f.value.elementIds.length) {
				r.ui.toast(J("designer.followBlock.membersRequired"), "error");
				return;
			}
			let t = C.value.find((e) => Re(e.target) === d.value.target);
			if (!t) {
				r.ui.toast(J("designer.followBlock.targetRequired"), "error");
				return;
			}
			let a = {
				gap: d.value.gap === "" || d.value.gap == null ? null : Number(d.value.gap),
				name: String(d.value.name ?? "").trim() || J("designer.followBlock.defaultName"),
				target: t.target
			}, s = f.value.id;
			if (s) {
				n.commands.invoke("followBlock.update", s, {
					...a,
					gap: a.gap ?? r.followBlock.find(s)?.gap ?? 0
				}) && o({
					groupId: s,
					operation: "saved"
				});
				return;
			}
			let u = n.commands.invoke("followBlock.create", f.value.pageId, f.value.elementIds, a.target, a.gap, a.name);
			u && (r.selection.setTargets([Je("followBlock", u.id)]), o({
				groupId: u.id,
				operation: "saved"
			}));
		}
		return At("values", (e) => {
			e && c.value && A({
				...d.value,
				...e
			});
		}), At("select", (e) => {
			p.value = c.value && !b.value && e === "target";
		}), G([() => s.value.name, () => s.value.groupId], () => {
			if (s.value.name !== "follow" && !b.value) return;
			u = !1, m.value = "", h.value = !1;
			let { groupId: e } = s.value, t = r.followBlock.find(e ?? "");
			if (e && !t) {
				i();
				return;
			}
			let n = new Set(D(r.scope.active.id).map((e) => e.id));
			f.value = t ? {
				elementIds: [...t.elementIds],
				id: t.id,
				pageId: t.pageId
			} : {
				elementIds: b.value ? [...r.selection.ids] : r.selection.ids.filter((e) => n.has(e)),
				id: "",
				pageId: r.scope.active.id
			}, d.value = {
				gap: t?.gap ?? te(f.value.elementIds.length),
				name: t?.name ?? J("designer.followBlock.defaultName"),
				target: t ? Re(t.target) : ""
			}, b.value && (d.value = { group: M() });
		}, { immediate: !0 }), (e, t) => {
			let n = Ut, o = Ft;
			return W(), V(T(cn), {
				key: T(r).ui.restoreRevision,
				visible: T(c),
				title: S.value,
				width: 460,
				"body-padding": !1,
				onClose: T(i)
			}, {
				footer: I(() => [q(T(jr), {
					actions: E.value,
					onClick: ne
				}, null, 8, ["actions"])]),
				default: I(() => [a("div", Hl, [b.value ? B("", !0) : (W(), V(wt, {
					key: 0,
					stacked: !f.value.id,
					label: T(J)("designer.followBlock.membersLabel")
				}, {
					default: I(() => [a("div", Ul, [
						f.value.id ? B("", !0) : (W(), V(n, {
							key: 0,
							modelValue: m.value,
							"onUpdate:modelValue": t[0] ||= (e) => m.value = e,
							clearable: "",
							"aria-label": T(J)("designer.followBlock.memberSearchPlaceholder"),
							placeholder: T(J)("designer.followBlock.memberSearchPlaceholder")
						}, null, 8, [
							"modelValue",
							"aria-label",
							"placeholder"
						])),
						f.value.id ? B("", !0) : (W(), P("div", Wl, [a("span", Gl, H(T(J)("designer.followBlock.selectedMembersCount", { count: g.value.size })), 1), q(o, {
							modelValue: h.value,
							"onUpdate:modelValue": t[1] ||= (e) => h.value = e
						}, {
							default: I(() => [z(H(T(J)("designer.followBlock.showSelectedMembers")), 1)]),
							_: 1
						}, 8, ["modelValue"])])),
						q(Vl, {
							class: R({ "h-36": !f.value.id }),
							members: v.value,
							"empty-message": y.value
						}, k({ _: 2 }, [f.value.id ? void 0 : {
							name: "default",
							fn: I(({ member: e }) => [a("label", Kl, [a("input", {
								type: "checkbox",
								class: "size-3.5 shrink-0 accent-accent",
								checked: g.value.has(e.id),
								onChange: (t) => ee(e.id)
							}, null, 40, ql), a("span", {
								class: "truncate",
								title: e.name
							}, H(e.name), 9, Jl)])]),
							key: "0"
						}]), 1032, [
							"class",
							"members",
							"empty-message"
						])
					])]),
					_: 1
				}, 8, ["stacked", "label"])), q(kn, {
					"model-value": d.value,
					schema: w.value,
					"onUpdate:modelValue": A
				}, null, 8, ["model-value", "schema"])])]),
				_: 1
			}, 8, [
				"visible",
				"title",
				"onClose"
			]);
		};
	}
}), Xl = 1e-6;
function Zl(e, t, n) {
	let r = new Set(t.elementIds), i = Ue(e.elements.filter((e) => r.has(e.id)), n);
	return {
		bounds: i,
		overflow: i !== null && (i.x < -1e-6 || i.y < -1e-6 || i.x + i.width > e.width + Xl || i.y + i.height > e.height + Xl)
	};
}
function Ql(e, n, r) {
	let i = {
		height: n.height,
		width: n.width,
		x: 0,
		y: 0
	};
	return ht(e.filter((e) => e.visible).map((e) => Fe(e, r)).filter((e) => t(e, i)));
}
var $l = ["aria-controls", "aria-expanded"], eu = { class: "min-w-0 truncate" }, tu = { class: "min-w-0 truncate text-ink-dim" }, nu = ["title", "onClick"], ru = /* @__PURE__ */ h({
	__name: "follow-member-popup",
	props: /*@__PURE__*/ be({ members: {} }, {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	}),
	emits: /*@__PURE__*/ be(["locate"], ["update:open"]),
	setup(e, { emit: t }) {
		let n = e, r = d(e, "open"), i = t, o = Le(), s = Ke("trigger"), c = Ke("memberList"), l = Oe(Wr, void 0), { popupProps: u } = zt(() => ({
			attach: (e) => f(e) ?? l?.() ?? document.body,
			destroyOnClose: !0,
			onVisibleChange: p,
			overlayClassName: "data-[popper-reference-hidden]:invisible",
			overlayInnerClassName: "p-0!",
			placement: "bottom-right",
			trigger: "click",
			visible: r.value
		}));
		function f(e = s.value) {
			return e?.closest("[data-dialog-panel]");
		}
		function p(e) {
			r.value = e;
		}
		function m(e) {
			e.stopPropagation(), r.value = !1, s.value?.focus({ preventScroll: !0 });
		}
		return mr([{
			run: m,
			shortcut: "Escape"
		}], {
			enabled: r,
			target: () => f() ?? s.value
		}), G(c, (e, t, n) => {
			if (!e || !r.value) return;
			let i = requestAnimationFrame(() => {
				i = requestAnimationFrame(() => e.focus());
			});
			n(() => cancelAnimationFrame(i));
		}, { flush: "post" }), (e, t) => {
			let l = gr;
			return W(), V(l, Ge(Ne(T(u))), {
				content: I(() => [r.value ? (W(), V(Vl, {
					key: 0,
					id: T(o),
					ref_key: "memberList",
					ref: c,
					class: "w-64 max-w-[calc(100vw-64px)]",
					members: n.members
				}, {
					default: I(({ member: e }) => [a("button", {
						type: "button",
						class: "block w-full truncate px-2 py-1 text-left text-accent hover:bg-panel-2 hover:underline focus-visible:-outline-offset-2",
						title: e.name,
						onClick: (t) => i("locate", e.id)
					}, H(e.name), 9, nu)]),
					_: 1
				}, 8, ["id", "members"])) : B("", !0)]),
				default: I(() => [a("button", {
					ref_key: "trigger",
					ref: s,
					"data-part": "follow-member-popup__trigger",
					type: "button",
					class: "flex min-h-(--td-comp-size-m) w-full min-w-0 items-center gap-2 rounded bg-panel-2 px-2 text-left text-xs hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-focus-border",
					"aria-controls": r.value ? T(o) : void 0,
					"aria-expanded": r.value
				}, [
					a("span", eu, H(T(J)("designer.followBlock.membersLabel")), 1),
					a("span", tu, H(T(J)("designer.followBlock.membersCount", { count: n.members.length })), 1),
					q(Y, {
						name: "chevron-down",
						class: R(["ml-auto size-4 shrink-0 text-ink-dim", { "rotate-180": r.value }])
					}, null, 8, ["class"])
				], 8, $l)]),
				_: 1
			}, 16);
		};
	}
}), iu = { class: "flex min-h-0 flex-1 flex-col" }, au = {
	"data-part": "follow-manager__filters",
	class: "flex shrink-0 flex-wrap gap-3 border-b border-edge bg-panel-2 p-3"
}, ou = { class: "min-w-0 grow basis-55" }, su = { class: "mb-1 text-xs text-ink-dim" }, cu = { class: "w-45 max-w-full shrink-0" }, lu = { class: "mb-1 text-xs text-ink-dim" }, uu = { class: "min-h-0 flex-1 overflow-y-auto" }, du = {
	key: 0,
	role: "list",
	class: "space-y-2 p-3"
}, fu = { class: "flex min-w-0 items-center gap-2 border-b border-edge px-3 py-2" }, pu = { class: "min-w-0 flex-1" }, mu = { class: "flex min-w-0 items-center gap-2" }, hu = ["title"], gu = {
	key: 0,
	class: "shrink-0 rounded-sm bg-warning-surface px-1 text-caption text-warning"
}, _u = { class: "flex items-center gap-2 text-xs text-ink-dim" }, vu = ["title"], yu = { class: "shrink-0" }, bu = { class: "flex shrink-0 gap-1" }, xu = { class: "grid grid-cols-1 items-start gap-2 p-3 @min-[26rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]" }, Su = { class: "flex min-h-(--td-comp-size-m) min-w-0 items-center gap-2 rounded border border-edge px-2 text-xs" }, Cu = { class: "shrink-0 text-ink-dim" }, wu = ["title", "onClick"], Tu = {
	key: 1,
	class: "min-w-0 truncate text-ink-dim"
}, Eu = { class: "ml-auto hidden shrink-0 rounded bg-panel-2 px-1 text-caption text-ink-dim @min-[36rem]:block" }, Du = { class: "mr-auto text-xs text-ink-dim" }, Ou = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "follow-manager-dialog",
	props: { session: {} },
	setup(e) {
		let t = X(), r = e, i = Q(), o = i.store(), { cancel: s, isActive: c, sessionId: l } = Sc("follow-manager", () => r.session), u = F(""), d = F(""), f = F(""), p = O(() => [{
			label: J("designer.repeatManager.allPagesLabel"),
			value: ""
		}, ...o.page.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), m = nn((e) => {
			let t = u.value.trim().toLocaleLowerCase();
			return o.followBlock.list.flatMap((n) => {
				if (d.value && n.pageId !== d.value) return [];
				let r = o.element.getMany(n.elementIds), i = h(n);
				if (t) {
					let e = r.map((e) => e.name).join("、");
					if (!`${n.name} ${e} ${i.kind} ${i.name}`.toLocaleLowerCase().includes(t)) return [];
				}
				let a = o.page.get(n.pageId);
				return [{
					...n,
					members: r,
					overflow: a ? Zl(a, n, e).overflow : !1,
					pageName: a?.name,
					targetDisplay: i
				}];
			});
		});
		function h(e) {
			let t = e.target, r = n(o.document.data, e.pageId, t), { icon: i, label: a } = {
				element: {
					icon: "select",
					label: "designer.followManager.elementTarget"
				},
				followBlock: {
					icon: "link",
					label: "designer.followBlock.defaultName"
				},
				repeatGroup: {
					icon: "loop",
					label: "designer.followBlock.repeatTarget"
				}
			}[t.kind];
			return {
				elementIds: r?.elementIds,
				icon: i,
				kind: J(a),
				name: r?.name ?? J("designer.followBlock.missingTarget")
			};
		}
		function g(e, t) {
			t ? f.value = e : f.value === e && (f.value = "");
		}
		function _(e, ...t) {
			i.commands.dispatch(e, ...t);
		}
		return G([c, m], ([e, t]) => {
			e && t.some((e) => e.id === f.value) || (f.value = "");
		}), (e, n) => {
			let r = Ut, i = Nn;
			return W(), V(T(cn), {
				visible: T(c),
				title: T(J)("designer.followManager.dialogTitle"),
				width: 760,
				height: 540,
				"destroy-on-close": !1,
				"body-padding": !1,
				onClose: n[4] ||= (e) => T(s)()
			}, {
				footer: I(() => [
					a("span", Du, H(T(J)("designer.followManager.countLabel", { count: T(m).length })), 1),
					q(i, { onClick: n[2] ||= (e) => _("data.createFollow", T(l)) }, {
						default: I(() => [z(H(T(J)("designer.followBlock.createTitle")), 1)]),
						_: 1
					}),
					q(i, {
						variant: "outline",
						onClick: n[3] ||= (e) => T(s)()
					}, {
						default: I(() => [z(H(T(J)("designer.repeatManager.closeButton")), 1)]),
						_: 1
					})
				]),
				default: I(() => [a("div", iu, [a("div", au, [a("div", ou, [a("div", su, H(T(J)("designer.followManager.searchLabel")), 1), q(r, {
					modelValue: u.value,
					"onUpdate:modelValue": n[0] ||= (e) => u.value = e,
					clearable: "",
					"aria-label": T(J)("designer.followManager.searchPlaceholder"),
					placeholder: T(J)("designer.followManager.searchPlaceholder")
				}, null, 8, [
					"modelValue",
					"aria-label",
					"placeholder"
				])]), a("div", cu, [a("div", lu, H(T(J)("designer.repeatManager.pageLabel")), 1), q(T(Nt), {
					modelValue: d.value,
					"onUpdate:modelValue": n[1] ||= (e) => d.value = e,
					"aria-label": T(J)("designer.repeatManager.pageLabel"),
					options: p.value
				}, null, 8, [
					"modelValue",
					"aria-label",
					"options"
				])])]), a("div", uu, [T(m).length ? (W(), P("ul", du, [(W(!0), P(L, null, U(T(m), (e) => (W(), P("li", {
					key: e.id,
					"data-component": "block-manager",
					"data-part": "follow-manager__card",
					class: R([T(t)("block-manager"), "@container rounded border border-edge bg-panel"])
				}, [a("div", fu, [a("div", pu, [a("div", mu, [a("h3", {
					class: "truncate text-sm font-medium",
					title: e.name
				}, H(e.name), 9, hu), e.overflow ? (W(), P("span", gu, H(T(J)("designer.followBlock.overflowLabel")), 1)) : B("", !0)]), a("div", _u, [
					a("span", {
						class: "truncate",
						title: e.pageName
					}, H(e.pageName), 9, vu),
					n[5] ||= a("span", { class: "shrink-0" }, "·", -1),
					a("span", yu, H(T(J)("designer.followManager.gapSummary", { gap: e.gap })), 1)
				])]), a("div", bu, [q(i, {
					shape: "square",
					variant: "text",
					title: T(J)("designer.repeatManager.locateLabel"),
					"aria-label": T(J)("designer.repeatManager.locateLabel"),
					onClick: (t) => _("data.locateFollow", e.id)
				}, {
					icon: I(() => [q(Y, {
						name: "locate",
						class: "size-4"
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				]), q(i, {
					shape: "square",
					variant: "text",
					title: T(J)("designer.followBlock.settingsTitle"),
					"aria-label": T(J)("designer.followBlock.settingsTitle"),
					onClick: (t) => _("data.editFollow", e.id, T(l))
				}, {
					icon: I(() => [q(Y, {
						name: "sliders",
						class: "size-4"
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])])]), a("div", xu, [
					a("div", Su, [
						q(Y, {
							name: e.targetDisplay.icon,
							class: "size-4 shrink-0 text-ink-dim"
						}, null, 8, ["name"]),
						a("span", Cu, H(T(J)("designer.followBlock.targetLabel")), 1),
						e.targetDisplay.elementIds ? (W(), P("button", {
							key: 0,
							type: "button",
							class: "min-w-0 truncate text-left text-accent hover:underline",
							title: `${e.targetDisplay.kind} · ${e.targetDisplay.name}`,
							onClick: (t) => _("data.locateFollowElements", e.pageId, e.targetDisplay.elementIds)
						}, H(e.targetDisplay.name), 9, wu)) : (W(), P("span", Tu, H(e.targetDisplay.name), 1)),
						a("span", Eu, H(e.targetDisplay.kind), 1)
					]),
					q(Y, {
						name: "layer-down",
						class: "ml-2 size-4 text-ink-dim @min-[26rem]:mt-2 @min-[26rem]:ml-0 @min-[26rem]:-rotate-90"
					}),
					q(ru, {
						members: e.members,
						open: f.value === e.id,
						"onUpdate:open": (t) => g(e.id, t),
						onLocate: (t) => _("data.locateFollowElements", e.pageId, [t])
					}, null, 8, [
						"members",
						"open",
						"onUpdate:open",
						"onLocate"
					])
				])], 2))), 128))])) : B("", !0), T(m).length === 0 ? (W(), V(Cs, {
					key: 1,
					icon: "link",
					message: T(J)(T(o).followBlock.list.length ? "designer.followManager.noResultsMessage" : "designer.followManager.emptyMessage")
				}, null, 8, ["message"])) : B("", !0)])])]),
				_: 1
			}, 8, ["visible", "title"]);
		};
	}
}), [["__scopeId", "data-v-c559d18b"]]), ku = /* @__PURE__ */ h({
	__name: "guide-dialog",
	setup(e) {
		let t = Q(), n = t.store(), r = F({
			orientation: "horizontal",
			position: 0
		}), i = O(() => {
			let { guideId: e, pageId: t } = n.ui.activeDialog;
			return !e || !t ? null : n.guide.get(t, e) ?? null;
		}), a = O(() => {
			let e = n.ui.activeDialog.pageId;
			return e ? n.scope.get(e) : n.scope.active;
		}), o = O(() => {
			let e = a.value;
			return e ? r.value.orientation === "horizontal" ? e.height : e.width : 0;
		}), s = O(() => [{
			field: "orientation",
			label: J("designer.guideDialog.orientationLabel"),
			props: {
				disabled: !!i.value,
				options: [{
					label: J("designer.guideDialog.horizontalOption"),
					value: "horizontal"
				}, {
					label: J("designer.guideDialog.verticalOption"),
					value: "vertical"
				}]
			},
			type: "select"
		}, {
			field: "position",
			help: J("designer.guideDialog.positionHint", {
				edge: J(r.value.orientation === "horizontal" ? "designer.guideDialog.topEdge" : "designer.guideDialog.leftEdge"),
				maxExtent: o.value
			}),
			label: J("designer.guideDialog.positionLabel"),
			props: {
				max: o.value,
				min: 0,
				step: .5,
				suffix: J("designer.guideDialog.distanceUnit"),
				theme: "normal"
			},
			type: "validatedNumber"
		}]);
		function c() {
			let e = a.value;
			if (!e) {
				n.ui.closeDialog();
				return;
			}
			let o = r.value.orientation === "horizontal" ? e.height : e.width, s = Math.min(o, Math.max(0, Number(r.value.position) || 0)), c = i.value;
			c ? t.commands.invoke("guide.move", e.id, c.id, s) : t.commands.invoke("guide.create", e.id, r.value.orientation, s), n.ui.closeDialog();
		}
		return G(() => n.ui.activeDialog.name, (e) => {
			if (e !== "guide") return;
			let t = i.value;
			t ? (r.value.orientation = t.orientation, r.value.position = t.position) : (r.value.orientation = "horizontal", r.value.position = Math.round(o.value / 2 * 2) / 2);
		}, { immediate: !0 }), (e, t) => (W(), V(T(cn), {
			visible: T(n).ui.activeDialog.name === "guide",
			title: i.value ? T(J)("designer.guideDialog.editTitle") : T(J)("designer.guideDialog.createTitle"),
			width: 300,
			"confirm-on-enter": !0,
			"confirm-btn": i.value ? T(J)("designer.guideDialog.applyButton") : T(J)("designer.guideDialog.addButton"),
			onClose: t[1] ||= (e) => T(n).ui.closeDialog(),
			onConfirm: c
		}, {
			default: I(() => [q(kn, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: s.value
			}, null, 8, ["modelValue", "schema"])]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"confirm-btn"
		]));
	}
}), Au = /* @__PURE__ */ h({
	__name: "new-document-dialog",
	setup(e) {
		let t = Q(), n = t.store();
		function r() {
			n.ui.closeDialog();
		}
		function i() {
			t.commands.dispatch("document.create");
		}
		return (e, t) => (W(), V(T(cn), {
			visible: T(n).ui.activeDialog.name === "new-document",
			title: T(J)("designer.builtins.newDocumentTitle"),
			width: 400,
			"confirm-btn": {
				content: T(J)("designer.newDocumentDialog.confirmButton"),
				theme: "danger"
			},
			onConfirm: i,
			onClose: r
		}, {
			default: I(() => [z(H(T(J)("designer.newDocumentDialog.confirmMessage")), 1)]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"confirm-btn"
		]));
	}
}), ju = /* @__PURE__ */ h({
	__name: "page-dialog",
	props: { session: {} },
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { cancel: a, confirm: o, dialog: s, isActive: c } = Sc("page", () => n.session), l = F(!1), u = [
			[
				"marginTop",
				"height",
				"bottom"
			],
			[
				"marginRight",
				"width",
				"left"
			],
			[
				"marginBottom",
				"height",
				"top"
			],
			[
				"marginLeft",
				"width",
				"right"
			]
		], d = F({
			background: "#ffffff",
			height: 297,
			marginBottom: 0,
			marginLeft: 0,
			marginRight: 0,
			marginTop: 0,
			name: "",
			preset: "",
			templateMode: ge,
			width: 210
		}), p = O(() => {
			let { height: e, orientation: t, preset: n, width: r } = x.value;
			return [
				{
					field: "name",
					label: J("designer.pageDialog.nameLabel"),
					type: "input"
				},
				...h.value ? [] : [y.value],
				{
					field: "preset",
					label: J("designer.pageDialog.presetLabel"),
					props: {
						disabled: b.value !== void 0,
						onChange: A,
						options: [{
							label: J("designer.pageDialog.customPresetOption"),
							value: ""
						}, ..._t.map((t) => {
							let i = E(t.width, t.height), a = n === i && E(e, r) === i ? `${r} × ${e}` : `${t.width} × ${t.height}`;
							return {
								label: `${t.label}（${a} mm）`,
								value: i
							};
						})]
					},
					type: "select"
				},
				{
					field: "orientation",
					label: J("designer.pageDialog.orientationLabel"),
					props: {
						disabled: b.value !== void 0 || !t,
						label: J("designer.pageDialog.orientationLabel"),
						onChange: te,
						options: [{
							icon: "paper-portrait",
							label: J("designer.pageDialog.portraitOption"),
							value: "portrait"
						}, {
							icon: "paper-landscape",
							label: J("designer.pageDialog.landscapeOption"),
							value: "landscape"
						}],
						showLabels: !0
					},
					type: "iconChoiceField"
				},
				{
					field: "width",
					label: J("designer.pageDialog.widthLabel"),
					props: {
						disabled: b.value !== void 0,
						max: 2e3,
						min: 10,
						onChange: function(e) {
							return k(Number(e) || 210, d.value.height);
						},
						step: 1,
						suffix: J("designer.pageDialog.distanceUnit"),
						theme: "normal"
					},
					type: "validatedNumber"
				},
				{
					field: "height",
					label: J("designer.pageDialog.heightLabel"),
					props: {
						disabled: b.value !== void 0,
						max: 2e3,
						min: 10,
						onChange: function(e) {
							return k(d.value.width, Number(e) || 297);
						},
						step: 1,
						suffix: J("designer.pageDialog.distanceUnit"),
						theme: "normal"
					},
					type: "validatedNumber"
				},
				{
					field: "background",
					label: J("designer.pageDialog.backgroundLabel"),
					props: { disabled: b.value !== void 0 },
					type: "colorField"
				},
				...u.map(([e, t, n]) => ({
					field: e,
					label: J(`designer.pageDialog.${e}Label`),
					props: {
						disabled: b.value !== void 0,
						exclusiveMax: S.value[t] - (S.value.margins?.[n] ?? 0),
						min: 0,
						step: .5,
						suffix: J("designer.pageDialog.distanceUnit"),
						theme: "normal"
					},
					type: "validatedNumber"
				}))
			];
		}), m = O(() => {
			let e = s.value.pageId;
			return e ? i.scope.get(e) ?? i.page.get(e) ?? null : null;
		}), h = O(() => !!m.value && i.template.isContainer(m.value.id)), g = O(() => m.value && !h.value ? i.template.resolveFor(m.value) : void 0), _ = O(() => {
			if (!h.value) return g.value ?? i.template.resolveFor({ id: m.value?.id }, m.value ? void 0 : i.document.data.pages.length + 1);
		}), y = O(() => ({
			field: "templateMode",
			label: J("designer.applyTemplateDialog.templateLabel"),
			props: { options: [..._.value ? [{
				label: _.value.name,
				value: _.value.id
			}] : [], {
				label: J("designer.pageDialog.noTemplateOption"),
				value: ge
			}] },
			type: "select"
		})), b = O(() => d.value.templateMode === _.value?.id ? _.value : void 0), x = O({
			get() {
				let e = b.value;
				if (!e) {
					let { height: e, width: t } = d.value;
					return {
						...d.value,
						orientation: ee(t, e)
					};
				}
				let { height: t, width: n } = e.page, r = f(e.page.margins);
				return {
					...d.value,
					background: ut(e),
					height: t,
					marginBottom: r.bottom,
					marginLeft: r.left,
					marginRight: r.right,
					marginTop: r.top,
					orientation: ee(n, t),
					preset: D(n, t),
					width: n
				};
			},
			set(e) {
				if (b.value) d.value = {
					...d.value,
					name: e.name,
					templateMode: e.templateMode
				};
				else {
					let t = { ...e };
					delete t.orientation, d.value = t;
				}
			}
		}), S = O(() => {
			let e = b.value;
			return {
				height: e?.page.height ?? Math.min(2e3, Math.max(10, Number(d.value.height) || 297)),
				margins: e ? e.page.margins : {
					bottom: Number(d.value.marginBottom ?? 0),
					left: Number(d.value.marginLeft ?? 0),
					right: Number(d.value.marginRight ?? 0),
					top: Number(d.value.marginTop ?? 0)
				},
				width: e?.page.width ?? Math.min(2e3, Math.max(10, Number(d.value.width) || 210))
			};
		}), C = O(() => {
			try {
				return Ze(S.value), "";
			} catch (e) {
				if (!(e instanceof v)) throw e;
				return e.userMessage;
			}
		}), w = O(() => [{
			id: "cancel",
			slots: { icon: () => [N(Y, {
				class: "h-3.5 w-3.5",
				name: "close"
			})] },
			text: J("designer.pageDialog.cancelButton"),
			theme: "default",
			variant: "outline"
		}, {
			id: "apply",
			slots: { icon: () => [N(Y, {
				class: "h-3.5 w-3.5",
				name: m.value ? "check" : "plus"
			})] },
			text: m.value ? J("designer.pageDialog.applyButton") : J("designer.pageDialog.addButton"),
			theme: "primary",
			variant: "base"
		}]);
		function E(e, t) {
			return `${Number(e) || 0}x${Number(t) || 0}`;
		}
		function D(e, t) {
			let n = E(e, t), r = E(t, e), i = _t.map((e) => E(e.width, e.height));
			return i.includes(n) ? n : i.includes(r) ? r : "";
		}
		function ee(e, t) {
			if (Number(e) !== Number(t)) return Number(e) > Number(t) ? "landscape" : "portrait";
		}
		function te(e) {
			let { height: t, width: n } = d.value, r = ee(n, t);
			!b.value && r && e !== r && (d.value = {
				...d.value,
				height: n,
				preset: D(t, n),
				width: t
			});
		}
		function k(e, t) {
			d.value = {
				...d.value,
				preset: D(e, t)
			};
		}
		function A(e) {
			let t = _t.find((t) => E(t.width, t.height) === e);
			t && (d.value = {
				...d.value,
				height: t.height,
				width: t.width
			});
		}
		function j(e) {
			e.id === "cancel" ? a() : e.id === "apply" && ne();
		}
		function M() {
			let e = b.value;
			e && r.commands.dispatch("template.pageSetup", e.page.id);
		}
		function ne() {
			if (!c.value) return;
			let e = m.value;
			if (s.value.pageId !== void 0 && !e) {
				a();
				return;
			}
			if (l.value = !0, C.value) return;
			let { height: t, margins: n, width: u } = S.value, f = String(d.value.name ?? "").trim() || J("designer.pageDialog.defaultPageName"), p = b.value ? {} : { background: String(d.value.background || "#ffffff") }, _ = {
				...p,
				height: t,
				margins: n,
				name: f,
				width: u
			};
			e ? !h.value && b.value?.id !== g.value?.id ? r.commands.invoke("page.update", e.id, {
				..._,
				templateId: b.value ? void 0 : ge
			}) : i.scope.get(e.id) ? r.commands.invoke("scope.updatePage", e.id, _) : r.commands.invoke("page.update", e.id, _) : r.commands.invoke("page.create", u, t, f, {
				...p,
				margins: n,
				templateId: b.value ? void 0 : ge
			}), o();
		}
		return At("values", (e) => {
			e && c.value && (d.value = {
				...d.value,
				...e
			}, k(d.value.width, d.value.height));
		}), G([() => s.value.name, () => s.value.pageId], ([e]) => {
			if (e !== "page") return;
			l.value = !1;
			let t = m.value, n = g.value?.page ?? t, r = n ? n.width : 210, a = n ? n.height : 297, o = f(n?.margins);
			d.value = {
				background: g.value ? ut(g.value) : t?.background ?? "#ffffff",
				height: a,
				marginBottom: o.bottom,
				marginLeft: o.left,
				marginRight: o.right,
				marginTop: o.top,
				name: t ? t.name : J("designer.pageDialog.numberedPageName", { pageNumber: i.document.data.pages.length + 1 }),
				preset: D(r, a),
				templateMode: (t ? g.value?.id : _.value?.id) ?? "template-none",
				width: r
			};
		}, { immediate: !0 }), G([
			c,
			() => s.value.pageId,
			m
		], ([e, t, n]) => {
			e && t !== void 0 && !n && a();
		}, { immediate: !0 }), (e, n) => {
			let r = Nn;
			return W(), V(T(cn), {
				key: T(i).ui.restoreRevision,
				visible: T(c),
				title: m.value ? T(J)("designer.pageDialog.editTitle") : T(J)("designer.pageDialog.createTitle"),
				width: 320,
				onClose: T(a)
			}, {
				footer: I(() => [q(T(jr), {
					actions: w.value,
					onClick: j
				}, null, 8, ["actions"])]),
				default: I(() => [
					b.value ? (W(), V(wt, {
						key: 0,
						"data-test-part": "page-dialog__inheritance",
						class: R(T(t)("page-dialog__inheritance")),
						help: T(J)("designer.pageDialog.inheritedLayoutMessage", { templateName: b.value.name })
					}, {
						default: I(() => [q(r, {
							variant: "outline",
							theme: "primary",
							onClick: M
						}, {
							icon: I(() => [q(Y, {
								name: "template",
								class: "h-3.5 w-3.5"
							})]),
							default: I(() => [z(" " + H(T(J)("designer.pageDialog.editTemplateButton")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["class", "help"])) : B("", !0),
					q(kn, {
						modelValue: x.value,
						"onUpdate:modelValue": n[0] ||= (e) => x.value = e,
						schema: p.value
					}, null, 8, ["modelValue", "schema"]),
					l.value && C.value ? (W(), V(Zt, {
						key: 1,
						class: R(["mt-2", T(t)("page-dialog__validation")]),
						role: "alert",
						variant: "danger",
						text: C.value
					}, null, 8, ["class", "text"])) : B("", !0)
				]),
				_: 1
			}, 8, [
				"visible",
				"title",
				"onClose"
			]);
		};
	}
});
function Mu(e) {
	let t = e.store(), { renderPreviewHtml: n } = nr(e);
	return {
		capture(t) {
			return e.errors.capture(t, { source: "preview.render" });
		},
		close() {
			t.ui.closeDialog();
		},
		getSampleInput() {
			return nt(t.document.data);
		},
		get imageLoadTimeoutMs() {
			return t.config.data.rendering.imageLoadTimeoutMs;
		},
		get name() {
			return t.document.data.name;
		},
		print(t) {
			e.commands.dispatch("preview.print", t);
		},
		render: n,
		get request() {
			if (t.ui.activeDialog.name === "preview") return t.ui.activeDialog;
		},
		get revision() {
			return t.ui.restoreRevision;
		}
	};
}
var Nu = /* @__PURE__ */ h({
	__name: "preview-dialog",
	props: { timeoutMs: {} },
	emits: ["error", "ready"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Mu(Q());
		return (e, t) => (W(), V(sr, {
			source: T(i),
			"timeout-ms": n.timeoutMs,
			onError: t[0] ||= (e) => r("error", e),
			onReady: t[1] ||= (e, t) => r("ready", e, t)
		}, null, 8, ["source", "timeout-ms"]));
	}
}), Pu = { class: "ml-1 text-xs text-ink" }, Fu = {
	key: 0,
	class: "flex flex-col gap-2.5"
}, Iu = /* @__PURE__ */ h({
	__name: "repeat-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Q(), r = n.store(), { cancel: i, confirm: o, dialog: s, isActive: c } = Sc("repeat", () => t.session), l = F(!1), u = F(!1), d = F({
			collection: "",
			columns: 2,
			direction: "vertical",
			gapX: 2,
			gapY: 2,
			name: "",
			positionMode: "fixed"
		}), f = F({
			elementIds: [],
			id: null
		}), p = O(() => [
			{
				label: J("designer.repeatDialog.verticalLayoutOption"),
				value: "vertical"
			},
			{
				label: J("designer.repeatDialog.gridLayoutOption"),
				value: "grid"
			},
			{
				label: J("designer.repeatDialog.pageLayoutOption"),
				value: "page"
			}
		]), m = O(() => [
			{
				field: "name",
				label: J("designer.repeatDialog.nameLabel"),
				type: "input"
			},
			{
				field: "collection",
				label: J("designer.repeatDialog.collectionLabel"),
				props: { onOpen: function() {
					S(!0);
				} },
				type: "collectionPicker"
			},
			{
				field: "direction",
				label: J("designer.repeatDialog.layoutLabel"),
				props: { options: p.value },
				type: "select"
			},
			{
				field: "positionMode",
				hidden: x,
				label: J("designer.repeatDialog.positionModeLabel"),
				props: { options: [{
					label: J("designer.repeatDialog.fixedPositionOption"),
					value: "fixed"
				}, {
					label: J("designer.repeatDialog.flowPositionOption"),
					value: "flow"
				}] },
				type: "select"
			},
			{
				field: "gapX",
				hidden: b,
				label: J("designer.repeatDialog.columnGapLabel"),
				props: {
					max: 200,
					min: 0,
					step: .5,
					suffix: J("designer.repeatDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "gapY",
				hidden: x,
				label: J("designer.repeatDialog.verticalGapLabel"),
				props: {
					max: 200,
					min: 0,
					step: .5,
					suffix: J("designer.repeatDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "columns",
				help: J("designer.repeatDialog.columnsHint"),
				hidden: b,
				label: J("designer.repeatDialog.columnsLabel"),
				props: {
					integer: !0,
					max: 20,
					min: 1,
					step: 1,
					suffix: J("designer.repeatDialog.columnUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			}
		]), h = O(() => f.value.id === null), g = O(() => r.repeatGroup.getApplyTarget(r.page.activeId, f.value.elementIds)), _ = O(() => h.value ? g.value.groups.length > 0 ? J("designer.repeatDialog.batchTitle") : J("designer.repeatDialog.createTitle") : J("designer.repeatDialog.editTitle")), v = O(() => {
			let e = s.value.groupId;
			return e ? r.repeatGroup.find(e) ?? null : null;
		}), y = O(() => [
			{
				id: "ungroup",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "unlink"
				})] },
				text: J("designer.repeatDialog.ungroupButton"),
				theme: "danger",
				variant: "outline",
				visible: !h.value
			},
			{
				id: "cancel",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: J("designer.repeatDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			},
			{
				id: "confirm",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "check"
				})] },
				text: J("designer.repeatDialog.confirmButton"),
				theme: "primary",
				variant: "base"
			}
		]);
		function b({ values: e }) {
			return e.direction !== "grid";
		}
		function x({ values: e }) {
			return e.direction === "page";
		}
		function S(e) {
			l.value = e;
		}
		function C(e) {
			d.value = {
				...d.value,
				collection: e
			}, S(!1);
		}
		function w() {
			if (!String(d.value.collection ?? "").trim()) {
				r.ui.toast(J("designer.repeatDialog.collectionRequiredMessage"), "error");
				return;
			}
			let e = {
				collection: String(d.value.collection ?? "").trim(),
				columns: Math.max(1, Math.trunc(Number(d.value.columns) || 1)),
				direction: d.value.direction,
				gapX: Math.max(0, Number(d.value.gapX) || 0),
				gapY: Math.max(0, Number(d.value.gapY) || 0),
				name: String(d.value.name ?? "").trim() || J("designer.repeatDialog.defaultGroupName"),
				positionMode: d.value.positionMode === "flow" ? "flow" : "fixed"
			}, t = f.value.id;
			if (t) n.commands.invoke("repeatGroup.update", t, e);
			else {
				let i = n.commands.invoke("repeatGroup.applyToSelection", r.page.activeId, f.value.elementIds, e);
				if (!i) return;
				t = i.id;
			}
			r.ui.toast(J("designer.repeatDialog.groupSavedMessage", { groupName: e.name }), "success"), o({
				groupId: t,
				operation: "saved"
			});
		}
		function E(e) {
			if (c.value) {
				if (f.value.id && !v.value) i();
				else if (e.id === "ungroup") {
					let e = f.value.id;
					e && (n.commands.invoke("repeatGroup.remove", e), r.ui.toast(J("designer.repeatDialog.ungroupedMessage"), "success"), o({
						groupId: e,
						operation: "removed"
					}));
				} else e.id === "cancel" ? i() : e.id === "confirm" && w();
			}
		}
		return G([() => s.value.name, () => s.value.groupId], ([e, t]) => {
			if (e !== "repeat") return;
			let n = v.value;
			if (t && !n) i();
			else {
				if (n) d.value = {
					collection: n.collection,
					columns: n.columns,
					direction: n.direction,
					gapX: n.gapX,
					gapY: n.gapY,
					name: n.name,
					positionMode: n.positionMode ?? "fixed"
				}, f.value = {
					elementIds: [...n.elementIds],
					id: n.id
				};
				else if (r.selection.ids.length > 0 && r.page.active) d.value = {
					collection: "",
					columns: 2,
					direction: "vertical",
					gapX: 2,
					gapY: 2,
					name: J("designer.repeatDialog.numberedGroupName", { groupNumber: r.repeatGroup.list.length + 1 }),
					positionMode: "fixed"
				}, f.value = {
					elementIds: [...r.selection.ids],
					id: null
				};
				else {
					u.value = !1, r.ui.toast(J("designer.repeatDialog.selectMembersMessage"), "error"), i();
					return;
				}
				u.value = !0;
			}
		}, { immediate: !0 }), (e, t) => (W(), P(L, null, [q(T(cn), {
			visible: T(c),
			title: _.value,
			width: 430,
			onClose: T(i)
		}, {
			header: I(() => [q(Y, {
				name: "loop",
				class: "h-4 w-4 text-accent"
			}), a("span", Pu, H(_.value), 1)]),
			footer: I(() => [q(T(jr), {
				actions: y.value,
				onClick: E
			}, null, 8, ["actions"])]),
			default: I(() => [u.value ? (W(), P("div", Fu, [
				q(kn, {
					modelValue: d.value,
					"onUpdate:modelValue": t[0] ||= (e) => d.value = e,
					schema: m.value
				}, null, 8, ["modelValue", "schema"]),
				q(Zt, { text: T(J)("designer.collectionPickerField.relativeBindingHint") }, null, 8, ["text"]),
				q(Zt, { text: T(J)("designer.repeatDialog.memberCount", { count: h.value ? g.value.elementIds.length : f.value.elementIds.length }) }, null, 8, ["text"]),
				h.value && g.value.groups.length > 0 ? (W(), V(Zt, {
					key: 0,
					variant: "danger"
				}, {
					default: I(() => [z(H(T(J)("designer.repeatDialog.mergeHint", { groupNames: g.value.groups.map((e) => e.name).join("、") })), 1)]),
					_: 1
				})) : B("", !0),
				h.value && g.value.elementIds.length > f.value.elementIds.length ? (W(), V(Zt, { key: 1 }, {
					default: I(() => [z(H(T(J)("designer.repeatDialog.expandedHint", {
						selectedCount: f.value.elementIds.length,
						count: g.value.elementIds.length
					})), 1)]),
					_: 1
				})) : B("", !0)
			])) : B("", !0)]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"onClose"
		]), l.value ? (W(), V(Pr, {
			key: 0,
			sources: T(r).dataSource.list,
			mode: "collection",
			"initial-path": String(d.value.collection ?? ""),
			title: T(J)("designer.repeatDialog.collectionPickerTitle"),
			onApply: C,
			onClose: t[1] ||= (e) => S(!1)
		}, null, 8, [
			"sources",
			"initial-path",
			"title"
		])) : B("", !0)], 64));
	}
}), Lu = { class: "flex min-h-0 flex-1 flex-col" }, Ru = { class: "flex gap-2 border-b border-edge p-3" }, zu = { class: "min-w-0 flex-1" }, Bu = { class: "w-45 shrink-0" }, Vu = { class: "min-h-0 flex-1 overflow-auto" }, Hu = { class: "sticky top-0 z-10 bg-panel-2 text-ink-dim" }, Uu = { class: "px-3 py-2 font-normal" }, Wu = { class: "w-35 px-3 py-2 font-normal" }, Gu = { class: "w-18 px-3 py-2 font-normal" }, Ku = { class: "w-32 px-3 py-2 font-normal" }, qu = { class: "px-3 py-2" }, Ju = ["title"], Yu = ["title"], Xu = ["title"], Zu = { class: "px-3 py-2" }, Qu = { class: "px-3 py-2" }, $u = { class: "flex gap-1" }, ed = { class: "mr-auto text-xs text-ink-dim" }, td = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "repeat-manager-dialog",
	props: { session: {} },
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { cancel: o, isActive: s, sessionId: c } = Sc("repeat-manager", () => n.session), l = F(""), u = F(""), d = F(null), f = F(!1), p = O(() => [{
			label: J("designer.repeatManager.allPagesLabel"),
			value: ""
		}, ...i.page.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), m = O(() => {
			let e = l.value.trim().toLocaleLowerCase();
			return i.repeatGroup.list.filter((t) => (!u.value || t.pageId === u.value) && (!e || `${t.name} ${t.collection}`.toLocaleLowerCase().includes(e)));
		}), h = O(() => i.repeatGroup.find(d.value ?? ""));
		function g(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		async function _() {
			h.value && await r.commands.execute("data.removeRepeatGroup", h.value.id), d.value = null;
		}
		async function v() {
			await r.commands.execute("data.removePageGroups"), f.value = !1;
		}
		return (e, n) => {
			let r = Ut, y = Nn;
			return W(), P(L, null, [
				q(T(cn), {
					visible: T(s),
					title: T(J)("designer.repeatManager.dialogTitle"),
					width: 760,
					height: 540,
					"body-padding": !1,
					onClose: n[4] ||= (e) => T(o)()
				}, {
					footer: I(() => [
						a("span", ed, H(T(J)("designer.repeatManager.countLabel", { count: m.value.length })), 1),
						q(y, {
							theme: "danger",
							variant: "outline",
							disabled: T(i).repeatGroup.activePageGroups.length === 0,
							onClick: n[2] ||= (e) => f.value = !0
						}, {
							default: I(() => [z(H(T(J)("designer.builtins.deletePageRepeatGroupsTitle")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						q(y, {
							variant: "outline",
							onClick: n[3] ||= (e) => T(o)()
						}, {
							icon: I(() => [q(Y, {
								name: "close",
								class: "h-3.5 w-3.5"
							})]),
							default: I(() => [z(" " + H(T(J)("designer.repeatManager.closeButton")), 1)]),
							_: 1
						})
					]),
					default: I(() => [a("div", Lu, [a("div", Ru, [a("div", zu, [q(r, {
						modelValue: l.value,
						"onUpdate:modelValue": n[0] ||= (e) => l.value = e,
						clearable: "",
						"aria-label": T(J)("designer.repeatManager.searchPlaceholder"),
						placeholder: T(J)("designer.repeatManager.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), a("div", Bu, [q(T(Nt), {
						modelValue: u.value,
						"onUpdate:modelValue": n[1] ||= (e) => u.value = e,
						"aria-label": T(J)("designer.repeatManager.pageLabel"),
						options: p.value
					}, null, 8, [
						"modelValue",
						"aria-label",
						"options"
					])])]), a("div", Vu, [a("table", {
						"data-component": "block-manager",
						class: R(["w-full table-fixed text-left text-xs", T(t)("block-manager")])
					}, [a("thead", Hu, [a("tr", null, [
						a("th", Uu, H(T(J)("designer.repeatManager.nameLabel")), 1),
						a("th", Wu, H(T(J)("designer.repeatManager.pageLabel")), 1),
						a("th", Gu, H(T(J)("designer.repeatManager.membersLabel")), 1),
						a("th", Ku, H(T(J)("designer.repeatManager.actionsLabel")), 1)
					])]), a("tbody", null, [(W(!0), P(L, null, U(m.value, (e) => (W(), P("tr", {
						key: e.id,
						class: "border-b border-edge hover:bg-panel-2"
					}, [
						a("td", qu, [a("div", {
							class: "truncate text-ink",
							title: e.name
						}, H(e.name), 9, Ju), a("div", {
							class: "truncate text-ink-dim",
							title: e.collection
						}, H(e.collection || T(J)("designer.repeatManager.unboundLabel")), 9, Yu)]),
						a("td", {
							class: "truncate px-3 py-2",
							title: T(i).page.get(e.pageId)?.name
						}, H(T(i).page.get(e.pageId)?.name), 9, Xu),
						a("td", Zu, H(e.elementIds.length), 1),
						a("td", Qu, [a("div", $u, [
							q(y, {
								shape: "square",
								variant: "text",
								title: T(J)("designer.repeatManager.locateLabel"),
								"aria-label": T(J)("designer.repeatManager.locateLabel"),
								onClick: (t) => g("data.locateRepeatGroup", e.id)
							}, {
								icon: I(() => [q(Y, {
									name: "locate",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							]),
							q(y, {
								shape: "square",
								variant: "text",
								title: T(J)("designer.repeatManager.editLabel"),
								"aria-label": T(J)("designer.repeatManager.editLabel"),
								onClick: (t) => g("data.editRepeatGroup", e.id, T(c))
							}, {
								icon: I(() => [q(Y, {
									name: "sliders",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							]),
							q(y, {
								shape: "square",
								theme: "danger",
								variant: "text",
								title: T(J)("designer.repeatManager.ungroupLabel"),
								"aria-label": T(J)("designer.repeatManager.ungroupLabel"),
								onClick: (t) => d.value = e.id
							}, {
								icon: I(() => [q(Y, {
									name: "close",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							])
						])])
					]))), 128))])], 2), m.value.length === 0 ? (W(), V(Cs, {
						key: 0,
						icon: "loop",
						message: T(J)(T(i).repeatGroup.list.length ? "designer.repeatManager.noResultsMessage" : "designer.repeatManager.emptyMessage")
					}, null, 8, ["message"])) : B("", !0)])])]),
					_: 1
				}, 8, ["visible", "title"]),
				h.value ? (W(), V(T(cn), {
					key: 0,
					visible: !0,
					title: T(J)("designer.repeatManager.ungroupTitle"),
					width: 380,
					"confirm-btn": {
						content: T(J)("designer.repeatManager.ungroupLabel"),
						theme: "danger"
					},
					onConfirm: _,
					onCancel: n[5] ||= (e) => d.value = null,
					onClose: n[6] ||= (e) => d.value = null
				}, {
					default: I(() => [z(H(T(J)("designer.repeatManager.ungroupMessage", { groupName: h.value.name })), 1)]),
					_: 1
				}, 8, ["title", "confirm-btn"])) : B("", !0),
				q(T(cn), {
					visible: f.value,
					title: T(J)("designer.builtins.deletePageRepeatGroupsTitle"),
					width: 420,
					"confirm-btn": {
						content: T(J)("designer.builtins.deletePageRepeatGroupsTitle"),
						theme: "danger"
					},
					onConfirm: v,
					onCancel: n[7] ||= (e) => f.value = !1,
					onClose: n[8] ||= (e) => f.value = !1
				}, {
					default: I(() => [z(H(T(J)("designer.repeatManager.removePageMessage", {
						pageName: T(i).page.get(T(i).page.activeId)?.name,
						count: T(i).repeatGroup.activePageGroups.length
					})), 1)]),
					_: 1
				}, 8, [
					"visible",
					"title",
					"confirm-btn"
				])
			], 64);
		};
	}
}), [["__scopeId", "data-v-b7fb98c0"]]), nd = ["aria-label"], rd = [
	"data-active",
	"aria-pressed",
	"onClick"
], id = ["data-active", "aria-pressed"], ad = [
	"data-active",
	"aria-pressed",
	"onClick"
], od = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "template-library-filters",
	props: {
		categoryFilter: {},
		categoryOptions: {},
		providerFilter: {},
		providerOptions: {},
		totalCount: {}
	},
	emits: ["update:categoryFilter", "update:providerFilter"],
	setup(e, { emit: t }) {
		let n = t, r = X();
		return (t, i) => (W(), P("aside", {
			"data-component": "template-library__filters",
			class: R(["overflow-auto border-r border-edge bg-panel-2 [flex:0_0_190px] [padding:20px_12px]", T(r)("template-library__filters")]),
			"aria-label": T(J)("designer.templateLibrary.filtersTitle")
		}, [
			a("h3", null, H(T(J)("designer.templateLibrary.filtersTitle")), 1),
			a("div", {
				"data-component": "template-library__filter-group",
				class: R(["mb-6", T(r)("template-library__filter-group")])
			}, [a("h4", null, H(T(J)("designer.templateLibrary.sourcesTitle")), 1), (W(!0), P(L, null, U(e.providerOptions, (t) => (W(), P("button", {
				key: t.value,
				"data-component": "template-library__filter",
				"data-active": e.providerFilter === t.value,
				type: "button",
				class: R(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [T(r)("template-library__filter"), { [T(r)("template-library__filter--active")]: e.providerFilter === t.value }]]),
				"aria-pressed": e.providerFilter === t.value,
				onClick: (e) => n("update:providerFilter", t.value)
			}, [a("span", null, H(t.label), 1), a("span", null, H(t.count), 1)], 10, rd))), 128))], 2),
			e.categoryOptions.length ? (W(), P("div", {
				key: 0,
				"data-component": "template-library__filter-group",
				class: R(["mb-6", T(r)("template-library__filter-group")])
			}, [
				a("h4", null, H(T(J)("designer.templateLibrary.categoriesTitle")), 1),
				a("button", {
					"data-component": "template-library__filter",
					"data-active": e.categoryFilter === null,
					type: "button",
					class: R(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [T(r)("template-library__filter"), { [T(r)("template-library__filter--active")]: e.categoryFilter === null }]]),
					"aria-pressed": e.categoryFilter === null,
					onClick: i[0] ||= (e) => n("update:categoryFilter", null)
				}, [a("span", null, H(T(J)("designer.templateLibrary.filterAll")), 1), a("span", null, H(e.totalCount), 1)], 10, id),
				(W(!0), P(L, null, U(e.categoryOptions, (t) => (W(), P("button", {
					key: t.label,
					"data-component": "template-library__filter",
					"data-active": e.categoryFilter === t.label,
					type: "button",
					class: R(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [T(r)("template-library__filter"), { [T(r)("template-library__filter--active")]: e.categoryFilter === t.label }]]),
					"aria-pressed": e.categoryFilter === t.label,
					onClick: (e) => n("update:categoryFilter", t.label)
				}, [a("span", null, H(t.label), 1), a("span", null, H(t.count), 1)], 10, ad))), 128))
			], 2)) : B("", !0)
		], 10, nd));
	}
}), [["__scopeId", "data-v-12f90d4e"]]), sd = { key: 0 }, cd = { key: 1 }, ld = { key: 2 }, ud = ["data-view"], dd = [
	"data-active",
	"aria-pressed",
	"onClick"
], fd = { key: 0 }, pd = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "template-library-results",
	props: {
		failures: {},
		filtering: { type: Boolean },
		loading: { type: Boolean },
		query: {},
		sections: {},
		selectedEntry: {},
		viewMode: {}
	},
	emits: [
		"clear",
		"refresh",
		"select"
	],
	setup(e, { emit: t }) {
		let n = t, r = X();
		return (t, i) => {
			let o = Nn;
			return W(), P("div", {
				"data-component": "template-library__items",
				class: R(["flex-1 min-h-0 overflow-auto -mx-[4px] px-[4px]", T(r)("template-library__items")])
			}, [e.loading ? (W(), P("div", {
				key: 0,
				"data-component": "template-library__loading",
				class: R(["flex flex-1 flex-col items-center justify-center gap-2 text-center", T(r)("template-library__loading")]),
				role: "status"
			}, [q(Y, {
				"data-component": "template-library__spinner",
				name: "loop",
				class: R(T(r)("template-library__spinner"))
			}, null, 8, ["class"]), z(" " + H(T(J)("designer.templateLibrary.loading")), 1)], 2)) : (W(), P(L, { key: 1 }, [
				e.sections.length === 0 ? (W(), P("div", {
					key: 0,
					"data-component": "template-library__empty",
					class: R(["flex flex-1 flex-col items-center justify-center gap-2 text-center", T(r)("template-library__empty")])
				}, [
					q(Y, {
						name: "template",
						class: R(["w-9 h-9 opacity-50", T(r)("template-library__empty-icon")])
					}, null, 8, ["class"]),
					e.filtering && e.query.trim() ? (W(), P("p", sd, H(T(J)("designer.templateLibrary.emptyFiltered", { query: e.query.trim() })), 1)) : e.filtering ? (W(), P("p", cd, H(T(J)("designer.templateLibrary.emptyFilters")), 1)) : (W(), P("p", ld, H(T(J)("designer.templateLibrary.empty")), 1)),
					e.filtering ? (W(), V(o, {
						key: 3,
						variant: "text",
						theme: "primary",
						size: "small",
						onClick: i[0] ||= (e) => n("clear")
					}, {
						default: I(() => [z(H(T(J)("designer.templateLibrary.clearFilter")), 1)]),
						_: 1
					})) : B("", !0)
				], 2)) : B("", !0),
				(W(!0), P(L, null, U(e.sections, (t) => (W(), P("div", {
					key: t.providerId,
					class: R(["mb-6", T(r)("template-library__section")])
				}, [a("h4", {
					"data-component": "template-library__section-title",
					class: R(["flex gap-2 items-center [margin:4px_0_10px] [font-size:13px]", T(r)("template-library__section-title")])
				}, [z(H(t.title) + " ", 1), a("span", null, H(t.entries.length), 1)], 2), a("div", {
					"data-component": "template-library__cards",
					"data-view": e.viewMode,
					class: R(["grid gap-2 [grid-template-columns:repeat(auto-fill,_minmax(170px,_1fr))]", [T(r)("template-library__cards"), { [T(r)("template-library__cards--list")]: e.viewMode === "list" }]])
				}, [(W(!0), P(L, null, U(t.entries, (i) => (W(), P("button", {
					key: `${t.providerId}:${i.id}`,
					"data-component": "template-library__card",
					"data-active": e.selectedEntry === i,
					type: "button",
					class: R(["relative flex flex-col min-w-0 overflow-hidden border border-edge rounded-lg bg-panel text-ink text-left cursor-pointer p-0 hover:[border-color:var(--td-brand-color)] hover:[transform:translateY(-2px)] hover:[box-shadow:0_5px_16px_var(--color-shadow-soft)]", [T(r)("template-library__card"), { [T(r)("template-library__card--active")]: e.selectedEntry === i }]]),
					"aria-pressed": e.selectedEntry === i,
					onClick: (e) => n("select", i)
				}, [
					a("span", {
						"data-component": "template-library__card-art",
						class: R(["grid w-full [place-items:center] h-26.5 [color:var(--td-brand-color)]", T(r)("template-library__card-art")])
					}, [q(Y, { name: "template" })], 2),
					a("span", {
						"data-component": "template-library__card-body",
						class: R(["flex flex-1 flex-col min-w-0 gap-1.75 p-3", T(r)("template-library__card-body")])
					}, [
						a("span", { class: R(["font-semibold wrap-anywhere", T(r)("template-library__card-name")]) }, H(i.name), 3),
						i.description ? (W(), P("span", {
							key: 0,
							"data-component": "template-library__card-description",
							class: R(["overflow-hidden text-ink-dim text-compact [display:-webkit-box]", T(r)("template-library__card-description")])
						}, H(i.description), 3)) : B("", !0),
						a("span", {
							"data-component": "template-library__card-meta",
							class: R(["flex flex-wrap gap-2 text-ink-dim text-caption [margin-top:auto]", T(r)("template-library__card-meta")])
						}, [i.category ? (W(), P("span", fd, H(i.category), 1)) : B("", !0), a("span", null, H(t.title), 1)], 2)
					], 2),
					e.selectedEntry === i ? (W(), P("span", {
						key: 0,
						class: R(["absolute top-2 right-2 text-caption rounded text-on-accent [padding:3px_6px] bg-accent-solid", T(r)("template-library__selected")])
					}, H(T(J)("designer.templateLibrary.selected")), 3)) : B("", !0)
				], 10, dd))), 128))], 10, ud)], 2))), 128)),
				(W(!0), P(L, null, U(e.failures, (e) => (W(), P("div", {
					key: e.providerId,
					class: R(["flex items-center justify-between gap-2 text-danger rounded-md [margin:8px_0] [padding:8px_12px] [border:1px_solid_var(--color-danger)]", T(r)("template-library__failure")]),
					role: "alert"
				}, [a("span", null, H(T(J)("designer.templateLibrary.providerFailed", { title: e.title })), 1), q(o, {
					variant: "text",
					theme: "primary",
					size: "small",
					onClick: i[1] ||= (e) => n("refresh")
				}, {
					default: I(() => [z(H(T(J)("designer.templateLibrary.retryLabel")), 1)]),
					_: 1
				})], 2))), 128))
			], 64))], 2);
		};
	}
}), [["__scopeId", "data-v-2d86d290"]]);
function md(e) {
	let t = F({
		failures: [],
		sections: []
	}), n = F(!1), r = 0;
	async function i() {
		r += 1;
		let i = r;
		n.value = !0;
		try {
			let n = await e.templateLibrary.collect();
			if (i !== r) return;
			t.value = n;
			for (let t of n.failures) e.errors.capture(t.error, { source: "templateLibrary" });
		} catch (t) {
			i === r && e.errors.capture(t, { source: "templateLibrary" });
		} finally {
			i === r && (n.value = !1);
		}
	}
	function a() {
		r += 1;
	}
	return at(a), {
		catalog: t,
		invalidate: a,
		load: i,
		loading: n
	};
}
function hd(e) {
	let t = F(null), n = F(), r = F(), i = /* @__PURE__ */ new WeakMap(), a = vr({
		capture(t) {
			return e.errors.capture(t, { source: "templateLibrary.preview" });
		},
		frame: t,
		render: c
	}), o = Jn(t);
	async function s(e) {
		let t = i.get(e);
		if (t) return t;
		let n = await e.load();
		return i.set(e, n), n;
	}
	async function c(t, i) {
		let a = n.value;
		if (!a) return {
			html: "",
			warnings: []
		};
		let o = await s(a);
		return i?.signal?.aborted || n.value !== a ? {
			html: "",
			warnings: []
		} : (r.value = o, e.store().rendering.html(o, nt(o), void 0, i));
	}
	function l() {
		a.invalidate(), o.reset(), a.renderPreview({});
	}
	function u(e) {
		n.value !== e && (n.value = e, r.value = void 0, l());
	}
	function d() {
		n.value && l();
	}
	function f() {
		n.value = void 0, r.value = void 0, a.invalidate(), o.reset();
	}
	return G(a.loading, async (t) => {
		if (t) o.ready.value = !1;
		else if (!a.renderError.value && n.value) try {
			await me(), !a.loading.value && n.value && o.onFrameLoad();
		} catch (t) {
			await e.errors.capture(t, { source: "templateLibrary.preview" });
		}
	}), {
		currentPage: o.currentPage,
		fitMode: o.fitMode,
		frameRef: t,
		loadedDocument: r,
		loading: a.loading,
		pageCount: O(() => o.pages.value.length),
		ready: o.ready,
		renderError: a.renderError,
		reset: f,
		retry: d,
		select: u,
		selectedEntry: n,
		selectPage: o.selectPage,
		setFitMode: o.setFitMode,
		setZoom: o.setZoom,
		zoom: o.zoom
	};
}
var gd = ["data-mobile-preview"], _d = { role: "status" }, vd = ["aria-label"], yd = ["data-active", "aria-pressed"], bd = ["data-active", "aria-pressed"], xd = ["aria-label"], Sd = { key: 0 }, Cd = { key: 1 }, wd = { key: 2 }, Td = { key: 3 }, Ed = ["title"], Dd = ["disabled"], Od = ["disabled"], kd = ["aria-label"], Ad = ["aria-label"], jd = ["aria-pressed"], Md = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "template-library-dialog",
	setup(e) {
		let t = X(), n = Q(), r = n.store(), i = zt({}, "popup"), o = zt({}, "popup"), { catalog: s, invalidate: c, load: l, loading: u } = md(n), { currentPage: d, fitMode: f, frameRef: p, loadedDocument: m, loading: h, pageCount: g, renderError: _, reset: v, retry: b, select: x, selectedEntry: S, selectPage: C, setFitMode: w, setZoom: E, zoom: D } = hd(n), ee = F(""), te = F("all"), k = F(null), A = F("grid"), j = F(!1), M = F(!1), ne = F(!1), re = n.templateLibrary.list(), ie = F(re.find((e) => e.create)?.id), ae = n.events.on("plugin:registered", Ee), oe = n.events.on("plugin:disposed", Ee), se = n.events.on("plugin:state-changed", ({ status: e }) => {
			(e === "enabled" || e === "disabled" || e === "failed") && Ee();
		}), ce = O(() => [{
			count: de.value,
			label: J("designer.templateLibrary.filterAll"),
			value: "all"
		}, ...s.value.sections.map((e) => ({
			count: e.entries.length,
			label: e.title,
			value: e.providerId
		}))]), le = O(() => ce.value.map((e) => ({
			label: `${e.label} (${e.count})`,
			value: e.value
		}))), ue = O(() => {
			let e = ee.value.trim().toLowerCase();
			return s.value.sections.filter((e) => te.value === "all" || e.providerId === te.value).map((t) => ({
				entries: t.entries.filter((t) => (!e || t.name.toLowerCase().includes(e) || (t.description ?? "").toLowerCase().includes(e) || (t.category ?? "").toLowerCase().includes(e)) && (k.value === null || t.category === k.value)),
				providerId: t.providerId,
				title: t.title
			})).filter((e) => e.entries.length > 0);
		}), de = O(() => s.value.sections.reduce((e, t) => e + t.entries.length, 0)), fe = O(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of s.value.sections) for (let n of t.entries) n.category && e.set(n.category, (e.get(n.category) ?? 0) + 1);
			return [...e].sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => ({
				count: t,
				label: e
			}));
		}), pe = O({
			get: function() {
				return k.value === null ? "all" : `category:${k.value}`;
			},
			set: function(e) {
				k.value = e === "all" ? null : e.slice(9);
			}
		}), me = O(() => [{
			label: J("designer.templateLibrary.allCategories"),
			value: "all"
		}, ...fe.value.map((e) => ({
			label: `${e.label} (${e.count})`,
			value: `category:${e.label}`
		}))]), he = O(() => ue.value.reduce((e, t) => e + t.entries.length, 0)), ge = O(() => ee.value.trim() !== "" || te.value !== "all" || k.value !== null), _e = O(() => {
			let e = S.value;
			if (e && !ne.value) return s.value.sections.find((t) => t.entries.includes(e))?.title;
		}), ve = O(() => {
			let e = m.value;
			if (!e || e.pages.length === 0) return;
			let t = e.pages[0];
			return {
				pageCount: e.pages.length,
				pageSize: {
					height: t.height,
					width: t.width
				}
			};
		}), ye = O(() => [{
			id: "cancel",
			slots: { icon: () => [N(Y, {
				class: "h-3.5 w-3.5",
				name: "close"
			})] },
			text: J("components.baseDialog.cancelButton"),
			theme: "default",
			variant: "outline"
		}, {
			disabled: !S.value,
			id: "apply",
			loading: ne.value,
			slots: { icon: () => [N(Y, {
				class: "h-3.5 w-3.5",
				name: "check"
			})] },
			text: J("designer.templateLibrary.applyButton"),
			theme: "primary",
			variant: "base"
		}]);
		function be(e) {
			M.value = !1, x(e), j.value = !0;
		}
		function xe() {
			S.value && !ne.value && (M.value = !0);
		}
		async function Se() {
			let e = S.value;
			if (e && !ne.value) {
				M.value = !1, ne.value = !0;
				try {
					await n.commands.dispatch("templateLibrary.apply", e);
				} finally {
					ne.value = !1;
				}
				r.ui.activeDialog.name !== "template-library" && r.ui.toast(J("designer.templateLibrary.appliedMessage", { name: e.name }), "success");
			}
		}
		function Ce(e) {
			e.id === "cancel" ? r.ui.closeDialog() : e.id === "apply" && xe();
		}
		function we() {
			let e = n.templateLibrary.list();
			return e.length === re.length && e.every((e, t) => e === re[t]) ? !1 : (re = e, ie.value = e.find((e) => e.create)?.id, !0);
		}
		function Te() {
			we(), v(), M.value = !1, l();
		}
		function Ee() {
			we() && r.ui.activeDialog.name === "template-library" && Te();
		}
		async function De(e) {
			if (e === "templateLibrary.delete" && !window.confirm(J("designer.templateLibrary.confirmDelete"))) return;
			let t = e === "templateLibrary.create" || e === "templateLibrary.upload" ? ie.value : S.value;
			await n.commands.dispatch(e, t), Te();
		}
		function Oe() {
			ee.value = "", te.value = "all", k.value = null;
		}
		return G(ue, (e) => {
			let t = S.value;
			t && !e.some((e) => e.entries.includes(t)) && (v(), M.value = !1, j.value = !1);
		}), G([() => r.ui.activeDialog.name, Ye.global.locale], ([e], t, n) => {
			n(c), e === "template-library" && (we(), M.value = !1, v(), j.value = !1, l());
		}, { immediate: !0 }), G(fe, (e) => {
			k.value !== null && !e.some((e) => e.label === k.value) && (k.value = null);
		}), G(ce, (e) => {
			e.some((e) => e.value === te.value) || (te.value = "all");
		}), G(() => r.ui.activeDialog.name, (e, t) => {
			t === "template-library" && e !== "template-library" && (M.value = !1, v());
		}), at(() => {
			ae(), oe(), se();
		}), (e, n) => {
			let c = Nn, l = Ut, m = hn;
			return W(), P(L, null, [q(T(cn), {
				visible: T(r).ui.activeDialog.name === "template-library",
				title: T(J)("designer.templateLibrary.dialogTitle"),
				width: "94%",
				height: "92%",
				"body-padding": !1,
				onClose: n[17] ||= (e) => T(r).ui.closeDialog()
			}, {
				"header-actions": I(() => [
					ie.value ? (W(), V(c, {
						key: 0,
						size: "small",
						variant: "outline",
						onClick: n[0] ||= (e) => De("templateLibrary.create")
					}, {
						default: I(() => [z(H(T(J)("designer.templateLibrary.createTemplate")), 1)]),
						_: 1
					})) : B("", !0),
					ie.value ? (W(), V(c, {
						key: 1,
						size: "small",
						variant: "outline",
						onClick: n[1] ||= (e) => De("templateLibrary.upload")
					}, {
						default: I(() => [z(H(T(J)("designer.templateLibrary.uploadTemplate")), 1)]),
						_: 1
					})) : B("", !0),
					T(S)?.update ? (W(), V(c, {
						key: 2,
						size: "small",
						variant: "outline",
						onClick: n[2] ||= (e) => De("templateLibrary.update")
					}, {
						default: I(() => [z(H(T(J)("designer.templateLibrary.updateTemplate")), 1)]),
						_: 1
					})) : B("", !0),
					T(S)?.remove ? (W(), V(c, {
						key: 3,
						size: "small",
						variant: "outline",
						theme: "danger",
						onClick: n[3] ||= (e) => De("templateLibrary.delete")
					}, {
						default: I(() => [z(H(T(J)("designer.templateLibrary.deleteTemplate")), 1)]),
						_: 1
					})) : B("", !0),
					q(c, {
						variant: "outline",
						theme: "default",
						shape: "square",
						size: "small",
						title: T(J)("designer.templateLibrary.refreshTitle"),
						"aria-label": T(J)("designer.templateLibrary.refreshTitle"),
						disabled: T(u),
						onClick: Te
					}, {
						icon: I(() => [q(Y, {
							"data-component": "template-library__spin",
							"data-spinning": T(u),
							name: "loop",
							class: R(["h-3.5 w-3.5", { [T(t)("template-library__spin")]: T(u) }])
						}, null, 8, ["data-spinning", "class"])]),
						_: 1
					}, 8, [
						"title",
						"aria-label",
						"disabled"
					])
				]),
				footer: I(() => [q(T(jr), {
					actions: ye.value,
					onClick: Ce
				}, null, 8, ["actions"])]),
				default: I(() => [a("div", {
					"data-component": "template-library",
					"data-mobile-preview": j.value,
					class: R(["flex flex-1 min-h-0 overflow-hidden", [T(t)("template-library"), { [T(t)("template-library--mobile-preview")]: j.value }]])
				}, [
					q(od, {
						"category-filter": k.value,
						"onUpdate:categoryFilter": n[4] ||= (e) => k.value = e,
						"provider-filter": te.value,
						"onUpdate:providerFilter": n[5] ||= (e) => te.value = e,
						"category-options": fe.value,
						"provider-options": ce.value,
						"total-count": de.value
					}, null, 8, [
						"category-filter",
						"provider-filter",
						"category-options",
						"provider-options",
						"total-count"
					]),
					a("section", {
						"data-component": "template-library__browse",
						class: R(["flex flex-col min-w-0 min-h-0 p-5 [flex:1_1_480px]", T(t)("template-library__browse")])
					}, [
						a("div", { class: R(["flex-none", T(t)("template-library__toolbar")]) }, [
							y((W(), V(l, {
								modelValue: ee.value,
								"onUpdate:modelValue": n[6] ||= (e) => ee.value = e,
								clearable: "",
								placeholder: T(J)("designer.templateLibrary.searchPlaceholder"),
								"aria-label": T(J)("designer.templateLibrary.searchPlaceholder")
							}, {
								"prefix-icon": I(() => [q(T(_n), {
									"data-component": "template-library__search-icon",
									class: R(T(t)("template-library__search-icon"))
								}, null, 8, ["class"])]),
								_: 1
							}, 8, [
								"modelValue",
								"placeholder",
								"aria-label"
							])), [[T(Yt), { "aria-label": T(J)("designer.templateLibrary.searchPlaceholder") }]]),
							a("div", {
								"data-component": "template-library__compact-filters",
								class: R(["hidden gap-2 mt-2.5", T(t)("template-library__compact-filters")])
							}, [y(q(m, {
								modelValue: te.value,
								"onUpdate:modelValue": n[7] ||= (e) => te.value = e,
								options: le.value,
								"popup-props": T(i).popupProps.value,
								"aria-label": T(J)("designer.templateLibrary.sourcesTitle"),
								onPopupVisibleChange: T(i).onVisibleChange
							}, null, 8, [
								"modelValue",
								"options",
								"popup-props",
								"aria-label",
								"onPopupVisibleChange"
							]), [[T(Yt), { "aria-label": T(J)("designer.templateLibrary.sourcesTitle") }]]), y(q(m, {
								modelValue: pe.value,
								"onUpdate:modelValue": n[8] ||= (e) => pe.value = e,
								options: me.value,
								"popup-props": T(o).popupProps.value,
								"aria-label": T(J)("designer.templateLibrary.categoriesTitle"),
								onPopupVisibleChange: T(o).onVisibleChange
							}, null, 8, [
								"modelValue",
								"options",
								"popup-props",
								"aria-label",
								"onPopupVisibleChange"
							]), [[T(Yt), { "aria-label": T(J)("designer.templateLibrary.categoriesTitle") }]])], 2),
							a("div", { class: R(["flex items-center gap-3 min-h-12.5 text-ink-dim text-xs", T(t)("template-library__result-bar")]) }, [
								a("span", _d, H(T(J)("designer.templateLibrary.resultsCount", { count: he.value })), 1),
								ge.value ? (W(), P("button", {
									key: 0,
									type: "button",
									class: R(["p-0 border-0 bg-transparent cursor-pointer [color:var(--td-brand-color)]", T(t)("template-library__text-button")]),
									onClick: Oe
								}, H(T(J)("designer.templateLibrary.clearFilter")), 3)) : B("", !0),
								a("div", {
									"data-component": "template-library__view-switch",
									class: R(["flex border border-edge [margin-left:auto] p-0.75 [border-radius:7px]", T(t)("template-library__view-switch")]),
									"aria-label": T(J)("designer.templateLibrary.viewLabel")
								}, [a("button", {
									"data-component": "template-library__view",
									"data-active": A.value === "grid",
									type: "button",
									"aria-pressed": A.value === "grid",
									class: R([T(t)("template-library__view"), { [T(t)("template-library__view--active")]: A.value === "grid" }]),
									onClick: n[9] ||= (e) => A.value = "grid"
								}, H(T(J)("designer.templateLibrary.gridView")), 11, yd), a("button", {
									"data-component": "template-library__view",
									"data-active": A.value === "list",
									type: "button",
									"aria-pressed": A.value === "list",
									class: R([T(t)("template-library__view"), { [T(t)("template-library__view--active")]: A.value === "list" }]),
									onClick: n[10] ||= (e) => A.value = "list"
								}, H(T(J)("designer.templateLibrary.listView")), 11, bd)], 10, vd)
							], 2)
						], 2),
						q(pd, {
							failures: T(s).failures,
							filtering: ge.value,
							loading: T(u),
							query: ee.value,
							sections: ue.value,
							"selected-entry": T(S),
							"view-mode": A.value,
							onClear: Oe,
							onRefresh: Te,
							onSelect: be
						}, null, 8, [
							"failures",
							"filtering",
							"loading",
							"query",
							"sections",
							"selected-entry",
							"view-mode"
						]),
						!T(u) && de.value > 0 ? (W(), P("p", {
							key: 0,
							"data-component": "template-library__summary",
							class: R(T(t)("template-library__summary"))
						}, H(T(J)("designer.templateLibrary.summary", {
							count: de.value,
							sources: T(s).sections.length
						})), 3)) : B("", !0)
					], 2),
					a("section", {
						"data-component": "template-library__preview",
						class: R(["flex flex-col gap-2 min-h-0 border-l border-edge bg-panel-2 [flex:0_1_42%] min-w-75 p-5", T(t)("template-library__preview")]),
						"aria-label": T(J)("designer.templateLibrary.previewTitle")
					}, [a("button", {
						"data-component": "template-library__back",
						type: "button",
						class: R(["border-0 bg-transparent cursor-pointer hidden [align-self:flex-start] [padding:5px_0] [color:var(--td-brand-color)]", T(t)("template-library__back")]),
						onClick: n[11] ||= (e) => j.value = !1
					}, H(T(J)("designer.templateLibrary.backToResults")), 3), T(S) ? (W(), P(L, { key: 0 }, [
						a("header", { class: R(["flex-none overflow-auto [max-height:35%]", T(t)("template-library__preview-header")]) }, [
							a("span", { class: R(["text-ink-dim text-compact", T(t)("template-library__eyebrow")]) }, H(T(J)("designer.templateLibrary.previewTitle")), 3),
							a("h4", { class: R(["wrap-anywhere [margin:6px_0] [font-size:17px]", T(t)("template-library__preview-name")]) }, H(T(S).name), 3),
							T(S).description ? (W(), P("p", {
								key: 0,
								class: R(["text-ink-dim text-xs [margin:0_0_10px]", T(t)("template-library__preview-description")])
							}, H(T(S).description), 3)) : B("", !0),
							a("div", {
								"data-component": "template-library__preview-meta",
								class: R(["flex flex-wrap gap-2 text-ink-dim text-compact", T(t)("template-library__preview-meta")])
							}, [
								_e.value ? (W(), P("span", Sd, H(_e.value), 1)) : B("", !0),
								T(S).category ? (W(), P("span", Cd, H(T(S).category), 1)) : B("", !0),
								ve.value ? (W(), P("span", wd, H(T(J)("designer.templateLibrary.pageCount", { count: ve.value.pageCount })), 1)) : B("", !0),
								ve.value ? (W(), P("span", Td, H(T(J)("designer.templateLibrary.pageSize", {
									height: ve.value.pageSize.height,
									width: ve.value.pageSize.width
								})), 1)) : B("", !0)
							], 2)
						], 2),
						a("div", { class: R(["relative flex flex-1 min-h-0 overflow-hidden border border-edge bg-panel rounded-lg", T(t)("template-library__viewport")]) }, [y(a("iframe", {
							ref_key: "frameRef",
							ref: p,
							title: T(S).name,
							class: R(["w-full h-full border-0 [background:var(--color-canvas)]", T(t)("template-library__frame")]),
							tabindex: "-1",
							sandbox: "allow-same-origin allow-modals"
						}, null, 10, Ed), [[Gr, !T(h) && !T(_)]]), T(h) ? (W(), P("div", {
							key: 0,
							"data-component": "template-library__state",
							class: R(["flex flex-1 flex-col items-center justify-center gap-2 text-center", T(t)("template-library__state")]),
							role: "status"
						}, [q(Y, {
							"data-component": "template-library__spinner",
							name: "loop",
							class: R(T(t)("template-library__spinner"))
						}, null, 8, ["class"]), a("span", null, H(T(J)("designer.templateLibrary.previewLoading")), 1)], 2)) : T(_) ? (W(), P("div", {
							key: 1,
							"data-component": "template-library__state",
							class: R(["text-danger flex flex-1 flex-col items-center justify-center gap-2 text-center", [T(t)("template-library__state"), T(t)("template-library__state--error")]]),
							role: "alert"
						}, [a("span", null, H(T(J)("designer.templateLibrary.previewFailed")), 1), q(c, {
							variant: "outline",
							size: "small",
							onClick: T(b)
						}, {
							default: I(() => [z(H(T(J)("designer.templateLibrary.previewRetry")), 1)]),
							_: 1
						}, 8, ["onClick"])], 2)) : B("", !0)], 2),
						!T(h) && !T(_) && T(g) ? (W(), P("div", {
							key: 0,
							"data-component": "template-library__preview-controls",
							class: R(["flex flex-wrap items-center gap-2 text-ink-dim text-compact", T(t)("template-library__preview-controls")])
						}, [
							a("button", {
								type: "button",
								disabled: T(d) <= 1,
								onClick: n[12] ||= (e) => T(C)(T(d) - 1)
							}, H(T(J)("designer.templateLibrary.previousPage")), 9, Dd),
							a("span", null, H(T(d)) + " / " + H(T(g)), 1),
							a("button", {
								type: "button",
								disabled: T(d) >= T(g),
								onClick: n[13] ||= (e) => T(C)(T(d) + 1)
							}, H(T(J)("designer.templateLibrary.nextPage")), 9, Od),
							a("span", { class: R(["flex-1", T(t)("template-library__control-spacer")]) }, null, 2),
							a("button", {
								type: "button",
								"aria-label": T(J)("designer.templateLibrary.zoomOut"),
								onClick: n[14] ||= (e) => T(E)(T(D) / 1.2)
							}, " − ", 8, kd),
							a("span", null, H(Math.round(T(D) * 100)) + "%", 1),
							a("button", {
								type: "button",
								"aria-label": T(J)("designer.templateLibrary.zoomIn"),
								onClick: n[15] ||= (e) => T(E)(T(D) * 1.2)
							}, " + ", 8, Ad),
							a("button", {
								type: "button",
								"aria-pressed": T(f) === "page",
								onClick: n[16] ||= (e) => T(w)("page")
							}, H(T(J)("designer.templateLibrary.fitPage")), 9, jd)
						], 2)) : B("", !0)
					], 64)) : (W(), P("div", {
						key: 1,
						"data-component": "template-library__state",
						class: R(["flex flex-1 flex-col items-center justify-center gap-2 text-center", T(t)("template-library__state")])
					}, [q(Y, {
						name: "template",
						class: R(["w-9 h-9 opacity-50", T(t)("template-library__empty-icon")])
					}, null, 8, ["class"]), a("p", null, H(T(J)("designer.templateLibrary.previewEmptyHint")), 1)], 2))], 10, xd)
				], 10, gd)]),
				_: 1
			}, 8, ["visible", "title"]), M.value ? (W(), V(T(cn), {
				key: 0,
				visible: !0,
				title: T(J)("designer.templateLibrary.applyConfirmButton"),
				width: 400,
				"confirm-btn": {
					content: T(J)("designer.templateLibrary.applyConfirmButton"),
					theme: "danger"
				},
				onConfirm: Se,
				onCancel: n[18] ||= (e) => M.value = !1,
				onClose: n[19] ||= (e) => M.value = !1
			}, {
				default: I(() => [z(H(T(J)("designer.templateLibrary.dirtyWarning")), 1)]),
				_: 1
			}, 8, ["title", "confirm-btn"])) : B("", !0)], 64);
		};
	}
}), [["__scopeId", "data-v-597ff933"]]);
function Nd(e, t, n, r) {
	let i = n.id ? e.guides.get(n.id) : void 0;
	if (!i) return null;
	let a = {
		editor: e,
		params: n.params ?? {},
		root: t,
		signal: r
	};
	return i.getElement ? i.getElement(a) : i.selector ? t.querySelector(i.selector) : null;
}
function Pd(e, t, n) {
	if (n.id) {
		let r = Nd(e, t, n, new AbortController().signal), i = n.input && r ? Pn(r)?.element : r;
		return i && Fd(i) ? i : void 0;
	}
	let r = t.ownerDocument, i = e.store(), a = n.selector;
	if (!a) return;
	let o = t;
	if (a.startsWith("$dialog")) {
		let e = [...r.querySelectorAll("[data-dialog-host][data-dialog-active=\"true\"] [data-dialog-panel]")].filter(Fd).at(-1);
		if (!e) return;
		if (a = a.slice(7).trim(), !a) return e;
		o = e;
	} else a === "$page" ? a = `[data-page-surface="${i.scope.active.id}"]` : a === "$pageRow" ? a = `[data-page-row="${i.page.activeId}"]` : a === "$templateRow" ? a = `[data-template-id="${i.template.list.find((e) => !e.builtin)?.id}"]` : a === "$evenPage" ? a = `[data-page-surface="${i.template.editingTemplate?.evenPage?.id}"]` : (a.startsWith("[data-select-option]") || a.startsWith("[data-context-menu]") || a.startsWith("[data-command=")) && (o = r);
	let s = [...o.querySelectorAll(a)];
	return o === t && t.matches(a) && s.unshift(t), (n.input ? s.flatMap((e) => Pn(e)?.element ?? []) : s).find((e) => Fd(e) && (!n.text || e.textContent?.trim() === n.text));
}
function Fd(e) {
	return e instanceof Element && e.isConnected && !e.closest("[data-dialog-host][data-dialog-active=\"false\"]") && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function Id(e, t) {
	return new Promise((n) => {
		if (t.aborted) {
			n();
			return;
		}
		let r = setTimeout(i, e);
		function i() {
			clearTimeout(r), t.removeEventListener("abort", i), n();
		}
		t.addEventListener("abort", i, { once: !0 });
	});
}
async function Ld(e, t, n, r, i = 60) {
	let a = n.target.id ? e.guides.get(n.target.id) : void 0, o = {
		editor: e,
		params: n.target.params ?? {},
		root: t,
		signal: r
	};
	if (a && !Pd(e, t, n.target)) {
		let s = a.ensureMounted;
		if (!Nd(e, t, n.target, r)?.isConnected && s && await Rd((e) => s({
			...o,
			signal: e
		}), r, i * 50) === void 0 && !r.aborted) throw new v(J("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
		let c = a.ensureVisible;
		if (!r.aborted && !Pd(e, t, n.target) && c && await Rd((e) => c({
			...o,
			signal: e
		}), r, i * 50) === void 0 && !r.aborted) throw new v(J("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
		if (!r.aborted) {
			await me();
			let s = a.waitForElement;
			if (!Pd(e, t, n.target) && s) {
				let e = await Rd((e) => s({
					...o,
					signal: e
				}), r, i * 50), t = n.target.input && e ? Pn(e)?.element : e;
				if (t && Fd(t)) return t.scrollIntoView({
					block: "nearest",
					inline: "nearest"
				}), t;
			}
		}
	}
	for (let a = 0; a < i; a += 1) {
		if (r.aborted) return;
		let i = Pd(e, t, n.target);
		if (i) return i.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		}), i;
		await Id(50, r);
	}
	throw new v(J("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
}
async function Rd(e, t, n) {
	if (t.aborted) return;
	let r = new AbortController(), i, a = !1;
	return new Promise((o, s) => {
		function c() {
			i !== void 0 && clearTimeout(i), t.removeEventListener("abort", d);
		}
		function l(e) {
			a || (a = !0, c(), o(e));
		}
		function u(e) {
			a || (a = !0, c(), s(e));
		}
		function d() {
			r.abort(), l(void 0);
		}
		function f() {
			r.abort(), l(void 0);
		}
		t.addEventListener("abort", d, { once: !0 }), i = setTimeout(f, n);
		try {
			e(r.signal).then(l, u);
		} catch (e) {
			u(e);
		}
	});
}
async function zd(e, t = "") {
	let n = Pn(e);
	if (!n || !n.editable()) throw new v(J("designer.tutorialPlayback.inputUnavailable"), { code: "tutorial.input-unavailable" });
	let r = n.element;
	Bd(r, !0), n.write(t), r.dispatchEvent(new Event("input", { bubbles: !0 })), r.dispatchEvent(new Event("change", { bubbles: !0 })), await me(), Bd(r, !1);
}
function Bd(e, t) {
	let [n, r] = t ? ["focus", "focusin"] : ["blur", "focusout"], i = !1, a = () => {
		i = !0;
	};
	e.addEventListener(n, a, { once: !0 }), t ? e.focus() : e.blur(), e.removeEventListener(n, a), i || (e.dispatchEvent(new FocusEvent(n)), e.dispatchEvent(new FocusEvent(r, { bubbles: !0 })));
}
function Vd(e) {
	if (e.matches(":disabled, [aria-disabled=\"true\"]")) throw new v(J("designer.tutorialPlayback.inputUnavailable"), { code: "tutorial.control-disabled" });
	let t = e.querySelector("input[type=\"checkbox\"]");
	t ? t.click() : e.click();
}
async function Hd(e, t, n, r, i) {
	for (let a of n.inputs ?? []) {
		let o = await Ld(e, t, {
			...n,
			target: a.target
		}, r, i);
		if (!o || r.aborted) return;
		a.value === void 0 ? (Vd(o), await me()) : await zd(o, a.value);
	}
}
function Ud(e, t) {
	return e.store().element.find(t) !== null;
}
async function Wd(e, t) {
	let { elementId: n } = t;
	if (t.command && !(n && Ud(e, n)) && await e.commands.execute(t.command, ...t.args?.(e) ?? []), n && Ud(e, n)) {
		await e.commands.execute("selection.set", [n]);
		let t = e.store().element.get(n);
		t && ei(e.store(), t.type);
	}
}
async function Gd(e, t, n, r, i = {}) {
	let a = i.replay === !0, o = (e) => a ? Promise.resolve() : Id(e, r), s = await Ld(e, t, n, r, a ? 20 : 60);
	if (s && !r.aborted && (await o(350), !r.aborted)) {
		if (n.action === "input") n.inputs ? await Hd(e, t, n, r, a ? 20 : 60) : await zd(s, n.value);
		else if (n.action === "contextmenu") {
			let e = s.getBoundingClientRect();
			s.dispatchEvent(new MouseEvent("contextmenu", {
				bubbles: !0,
				button: 2,
				cancelable: !0,
				clientX: e.left + Math.min(e.width / 2, 50),
				clientY: e.top + Math.min(e.height / 2, 20)
			}));
		} else n.action === "click" ? Vd(s) : n.action === "draw" ? (await o(650), r.aborted || await Wd(e, n)) : n.action === "command" && !r.aborted && n.command && await e.commands.execute(n.command, ...n.args?.(e) ?? []);
		await me(), await o(300);
	}
}
async function Kd(e, t, n, r, i) {
	let a = n[r];
	if (!a) return;
	let o = e.store().ui;
	async function s(r, a) {
		for (let o = r; o < a && !i.aborted; o += 1) {
			let r = n[o];
			r.action !== "inspect" && await Gd(e, t, r, i, { replay: !0 });
		}
	}
	async function c() {
		o.closeDialog(), o.closeContextMenu(), await me();
	}
	async function l() {
		if (!(a.requires !== "template-edit" || e.store().template.editingTemplate)) {
			for (let [e, t] of n.entries()) t.provides === a.requires && await s(e, e + 1);
			await c();
		}
	}
	let u = n.findIndex((e) => e.group === a.group), d = a.target.id === "canvas.element" ? String(a.target.params?.id ?? "") : void 0, f = d ? n.findIndex((e) => e.elementId === d) : -1;
	if (await c(), await l(), d && f >= 0 && f < u && !Ud(e, d)) {
		let e = n[f].group, t = n.findIndex((t) => t.group === e), r = t;
		for (; n[r + 1]?.group === e;) r += 1;
		await s(t, r + 1), await c();
	}
	await s(u, r);
}
var qd = "[data-tutorial-transport], [data-tutorial-popup]", Jd = /* @__PURE__ */ "auxclick.click.dblclick.mousedown.mousemove.mouseup.pointerdown.pointermove.pointerup.touchend.touchmove.touchstart.beforeinput.compositionstart.compositionupdate.compositionend.input.change.copy.cut.keydown.keypress.keyup.paste.contextmenu.drag.dragstart.dragover.drop.selectstart.wheel".split(".");
function Yd(e) {
	return e.composedPath().some((e) => e instanceof Element && e.closest(qd) !== null);
}
function Xd(e, t) {
	let n = e.store().tutorial, r;
	function i(e) {
		if (n.phase !== "running") return;
		let t = (e.type === "input" || e.type === "change") && e.target instanceof Element && e.target.matches("input[type=\"checkbox\"], input[type=\"radio\"]");
		n.executing && (!e.isTrusted || t) || Yd(e) || (e.preventDefault(), e.stopImmediatePropagation());
	}
	function a(e) {
		let t = e.defaultView;
		if (t && r !== t) {
			o(), r = t;
			for (let e of Jd) t.addEventListener(e, i, {
				capture: !0,
				passive: !1
			});
		}
	}
	function o() {
		for (let e of Jd) r?.removeEventListener(e, i, !0);
		r = void 0;
	}
	G(() => ({
		phase: n.phase,
		root: t()
	}), ({ phase: e, root: t }) => {
		e === "running" && t ? a(t.ownerDocument) : o();
	}, {
		flush: "sync",
		immediate: !0
	}), Pe(o);
}
function Zd(e, t) {
	let n = e.store().tutorial, r = F(), i = F({
		height: 0,
		left: 0,
		top: 0,
		width: 0
	}), a = new AbortController(), o = 0, s, c = 0, l = !1, u = {
		attempts: 0,
		index: -1
	}, d = O(() => ({
		height: `${i.value.height}px`,
		left: `${i.value.left}px`,
		top: `${i.value.top}px`,
		width: `${i.value.width}px`
	})), f = O(() => {
		let t = n.operation?.drawing, r = e.store().scope.active, a = i.value.width / r.width;
		return t ? {
			"--tutorial-drag-x": `${t.width * a}px`,
			"--tutorial-drag-y": `${t.height * a}px`,
			height: `${t.height * a}px`,
			left: `${i.value.left + t.x * a}px`,
			top: `${i.value.top + t.y * a}px`,
			width: `${t.width * a}px`
		} : {};
	});
	function p() {
		let a = t(), o = n.operation;
		if (!a || !o || n.phase !== "running") {
			r.value = void 0;
			return;
		}
		let s = Pd(e, a, o.target), u = s?.getBoundingClientRect();
		if (!s || !u || u.width <= 0 || u.height <= 0) {
			r.value = void 0, m();
			return;
		}
		c = 0, l = !1, n.setUnavailable(null), r.value !== s && (r.value = s, s.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		}), u = s.getBoundingClientRect());
		let d = {
			height: u.height,
			left: u.left,
			top: u.top,
			width: u.width
		};
		JSON.stringify(d) !== JSON.stringify(i.value) && (i.value = d);
	}
	function m() {
		if (n.executing || n.transition !== "idle" || n.phase !== "running" || n.unavailable) {
			c = 0;
			return;
		}
		let e = performance.now();
		c ? e - c > 1200 && (c = 0, h().catch(E)) : c = e;
	}
	async function h() {
		let r = t();
		if (!r || n.executing || n.transition !== "idle" || n.phase !== "running") return;
		let i = n.current;
		if (u.index !== i && (u = {
			attempts: 0,
			index: i
		}), u.attempts += 1, u.attempts > 3) {
			if (!l) {
				l = !0;
				let e = n.operation;
				await E(new v(J("designer.tutorialPlayback.targetUnavailable", { action: e?.title ?? "" }), { code: "tutorial.target-unavailable" }));
			}
		} else await _(async (t) => {
			let a = n.operations[i];
			try {
				await Ld(e, r, a, t, 20);
				return;
			} catch (e) {
				if (t.aborted || !(e instanceof v) || e.code !== "tutorial.target-unavailable") throw e;
			}
			a.restore ? await g(t) : await Kd(e, r, n.operations, i, t), await Ld(e, r, a, t, 20);
		});
	}
	async function g(t) {
		let r = n.operation;
		if (!r?.restore || t.aborted) return;
		let i = n.playing;
		n.setExecuting(!1), n.seek(n.current, !0), n.setExecuting(!0), await me(), t.aborted || n.phase !== "running" || (r.restore(e), await me(), n.setPlaying(i));
	}
	function _(e) {
		let t = a.signal;
		n.setExecuting(!0);
		let r = e(t).catch(async (e) => {
			t.aborted || await E(e);
		}).finally(() => {
			s === r && (s = void 0, n.setExecuting(!1));
		});
		return s = r, r;
	}
	async function y() {
		let r = t(), i = n.operation;
		if (!r || !i || n.executing || n.transition !== "idle" || n.phase !== "running") return;
		let a = n.current;
		await _(async (t) => {
			try {
				await Gd(e, r, i, t);
			} catch (a) {
				if (t.aborted || !(a instanceof v) || a.code !== "tutorial.target-unavailable") throw a;
				i.restore ? await g(t) : await Kd(e, r, n.operations, n.current, t), await Gd(e, r, i, t);
			}
			!t.aborted && n.phase === "running" && n.current === a && n.next();
		});
	}
	async function b() {
		let e = ++o, t = a.signal;
		for (; n.playing && n.phase === "running" && !t.aborted && e === o && (await Id(n.interval, t), n.playing && !t.aborted && e === o);) await y();
	}
	function x(e) {
		n.transition === e && n.setTransition("idle");
	}
	async function S(r) {
		let i = t();
		if (!i || n.transition === "seeking" || n.phase !== "running" || !Number.isInteger(r) || r < 0 || r >= n.operations.length || r === n.current) return;
		n.setTransition("seeking"), n.setPlaying(!1), o += 1;
		let c = a.signal;
		a.abort();
		try {
			if (await s, a.signal !== c || n.phase !== "running" || (a = new AbortController(), n.seek(r), n.phase !== "running")) return;
			await _(async (t) => {
				if (await me(), t.aborted || n.phase !== "running") return;
				let a = n.operation;
				if (a?.restore) a.restore(e), await me();
				else for (let a of n.operations.slice(0, r)) {
					if (t.aborted) return;
					a.action !== "inspect" && (await Gd(e, i, a, t, { replay: !0 }), await Id(350, t));
				}
			});
		} catch (e) {
			await E(e);
		} finally {
			x("seeking");
		}
	}
	async function C() {
		if (n.setPlaying(!1), o += 1, s && n.transition === "idle") {
			n.setTransition("stopping");
			try {
				await s;
			} finally {
				x("stopping");
			}
		}
	}
	function w() {
		n.playing ? C().catch(E) : n.transition === "idle" && n.setPlaying(!0);
	}
	async function T() {
		await S(n.current - 1);
	}
	async function E(t) {
		n.setPlaying(!1), t instanceof v && t.code === "tutorial.target-unavailable" && n.setUnavailable(n.operation?.title ?? ""), await e.errors.capture(t, { source: "tutorial.playback" });
	}
	return Xd(e, t), Tt(p), G(() => n.current, () => {
		r.value = void 0;
	}, { flush: "sync" }), G(() => n.playing, (e) => {
		e ? b().catch(E) : o += 1;
	}, { immediate: !0 }), G(() => n.phase, (e) => {
		a.abort(), a = new AbortController(), o += 1, e !== "running" && (n.setPlaying(!1), n.setTransition("idle"));
	}, { flush: "sync" }), Pe(() => {
		a.abort(), n.setPlaying(!1);
	}), {
		demonstrate: y,
		drawingStyle: f,
		pause: C,
		previous: T,
		ringStyle: d,
		seek: S,
		target: r,
		togglePlaying: w
	};
}
var Qd = ["data-right"], $d = ["data-active"], ef = ["aria-busy", "aria-label"], tf = {
	key: 0,
	role: "alert"
}, nf = /* @__PURE__ */ h({
	__name: "tutorial-dialog",
	setup(e) {
		let t = X(), n = Oe(Wr, void 0), r = Q(), i = r.store().tutorial, o = F(), s = F(), c = F(), l = An(c), u = jt(), d = Zd(r, () => o.value?.closest("[data-designer-shell]") ?? void 0), f = O(() => {
			let e = {
				bottom: c.value ? u.height.value - l.top.value + 12 : 12,
				left: 12,
				right: 12,
				top: 12
			};
			return {
				modifiers: [{
					name: "flip",
					options: { padding: e }
				}, {
					name: "preventOverflow",
					options: {
						altAxis: !0,
						padding: e,
						tether: !1
					}
				}],
				strategy: "fixed"
			};
		}), p = O(() => i.operations.map((e, t) => ({
			label: J("designer.tutorialPlayback.stepOption", {
				description: e.body,
				number: t + 1,
				title: e.title
			}),
			value: t
		}))), m = O(() => [
			{
				label: J("designer.tutorialPlayback.slow"),
				value: 2400
			},
			{
				label: J("designer.tutorialPlayback.normal"),
				value: 1200
			},
			{
				label: J("designer.tutorialPlayback.fast"),
				value: 200
			}
		]), h = {
			attach: () => c.value ?? document.body,
			zIndex: 20004
		}, g = {
			...h,
			attach: () => c.value?.querySelector("[data-tutorial-step-options]") ?? document.body,
			overlayInnerStyle: {
				maxWidth: "calc(100vw - 48px)",
				width: "360px"
			}
		};
		function _(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		function v() {
			_("tutorial.exit");
		}
		function y(e) {
			typeof e == "number" && i.setInterval(e);
		}
		function b(e) {
			typeof e == "number" && d.seek(e);
		}
		return G([
			d.ringStyle,
			f,
			() => d.target.value
		], async () => {
			await me(), s.value?.getPopper?.()?.setOptions({ modifiers: f.value.modifiers }), s.value?.update?.();
		}, { flush: "post" }), (e, r) => {
			let l = Nn, u = gr, x = hn, S = rr;
			return W(), P("div", {
				ref_key: "host",
				ref: o,
				class: R(T(t)("tutorial-guide"))
			}, [
				q(T(cn), {
					visible: T(i).phase === "list",
					title: T(J)("designer.tutorial.menuItem"),
					width: 520,
					"confirm-btn": T(J)("designer.tutorial.start"),
					onConfirm: r[0] ||= (e) => _("tutorial.start", "delivery"),
					onCancel: r[1] ||= (e) => T(i).close(),
					onClose: r[2] ||= (e) => T(i).close()
				}, {
					default: I(() => [a("p", {
						"data-component": "tutorial-guide__intro",
						class: R(T(t)("tutorial-guide__intro"))
					}, H(T(J)("designer.tutorial.intro")), 3)]),
					_: 1
				}, 8, [
					"visible",
					"title",
					"confirm-btn"
				]),
				T(i).phase === "running" && T(i).transition !== "seeking" && T(d).target.value ? (W(), V(u, {
					key: T(i).current,
					ref_key: "popup",
					ref: s,
					visible: !0,
					"trigger-element": "[data-tutorial-focus]",
					placement: "bottom-left",
					attach: T(n) ?? "body",
					"overlay-class-name": T(t)("tutorial-guide__popup"),
					"popper-options": f.value,
					"z-index": 20003
				}, {
					content: I(() => [a("div", {
						"data-component": "tutorial-guide__popup",
						"data-part": "tutorial-guide__content",
						class: R(T(t)("tutorial-guide__content")),
						"data-tutorial-popup": "",
						"data-menu-keep-open": "",
						onKeydown: r[6] ||= $(() => {}, ["stop"]),
						onKeypress: r[7] ||= $(() => {}, ["stop"]),
						onKeyup: r[8] ||= $(() => {}, ["stop"])
					}, [
						a("strong", null, H(T(i).operation?.title), 1),
						a("p", null, H(T(i).operation?.body), 1),
						a("div", {
							"data-component": "tutorial-guide__actions",
							class: R(T(t)("tutorial-guide__actions"))
						}, [
							q(l, {
								variant: "text",
								onClick: v
							}, {
								default: I(() => [z(H(T(J)("designer.tutorial.exit")), 1)]),
								_: 1
							}),
							q(l, {
								variant: "outline",
								"aria-pressed": T(i).playing,
								loading: T(i).transition === "stopping",
								disabled: T(i).transition !== "idle",
								onClick: r[3] ||= (e) => T(d).togglePlaying()
							}, {
								default: I(() => [z(H(T(J)(T(i).playing ? "designer.tutorialPlayback.pause" : "designer.tutorialPlayback.play")), 1)]),
								_: 1
							}, 8, [
								"aria-pressed",
								"loading",
								"disabled"
							]),
							q(l, {
								variant: "outline",
								disabled: T(i).current === 0 || T(i).transition !== "idle",
								onClick: r[4] ||= (e) => T(d).previous()
							}, {
								default: I(() => [z(H(T(J)("designer.tutorialPlayback.previous")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							q(l, {
								loading: T(i).executing || T(i).transition !== "idle",
								onClick: r[5] ||= (e) => T(d).demonstrate()
							}, {
								default: I(() => [z(H(T(J)("designer.tutorialPlayback.demonstrate")), 1)]),
								_: 1
							}, 8, ["loading"])
						], 2)
					], 34)]),
					_: 1
				}, 8, [
					"attach",
					"overlay-class-name",
					"popper-options"
				])) : B("", !0),
				(W(), V(ze, { to: T(n)?.() ?? "body" }, [T(i).phase === "running" ? (W(), P(L, { key: 0 }, [
					a("div", {
						"data-component": "tutorial-guide__shield",
						class: R(T(t)("tutorial-guide__shield")),
						"data-menu-keep-open": "",
						"aria-hidden": "true"
					}, null, 2),
					T(d).target.value ? (W(), P("div", {
						key: T(i).current,
						"data-component": "tutorial-guide__focus",
						class: R(T(t)("tutorial-guide__focus")),
						"data-tutorial-focus": "",
						style: K(T(d).ringStyle.value),
						"aria-hidden": "true"
					}, [a("span", {
						"data-component": "tutorial-guide__pulse",
						"data-right": T(i).operation?.action === "contextmenu",
						class: R([T(t)("tutorial-guide__pulse"), { [T(t)("tutorial-guide__pulse--right")]: T(i).operation?.action === "contextmenu" }])
					}, null, 10, Qd), a("span", {
						"data-component": "tutorial-guide__gesture",
						class: R(T(t)("tutorial-guide__gesture"))
					}, H(T(J)(`designer.tutorialPlayback.${T(i).operation?.action}Gesture`)), 3)], 6)) : B("", !0),
					T(i).operation?.drawing && T(d).target.value ? (W(), P("div", {
						key: 1,
						"data-component": "tutorial-guide__drawing",
						"data-active": T(i).executing,
						class: R([T(t)("tutorial-guide__drawing"), { [T(t)("tutorial-guide__drawing--active")]: T(i).executing }]),
						style: K(T(d).drawingStyle.value),
						"aria-hidden": "true"
					}, [(W(), P("svg", {
						"data-component": "tutorial-guide__cursor",
						class: R(T(t)("tutorial-guide__cursor")),
						width: "24",
						height: "28",
						viewBox: "0 0 24 28"
					}, [...r[18] ||= [a("path", {
						d: "M2 2 21 17 12 18 8 26Z",
						fill: "currentColor",
						stroke: "var(--color-handle)",
						"stroke-width": "2"
					}, null, -1)]], 2))], 14, $d)) : B("", !0),
					a("div", {
						ref_key: "transport",
						ref: c,
						"data-component": "tutorial-guide__transport",
						class: R(T(t)("tutorial-guide__transport")),
						"data-tutorial-transport": "",
						"data-menu-keep-open": "",
						role: "region",
						"aria-busy": T(i).executing || T(i).transition !== "idle",
						"aria-label": T(J)("designer.tutorialPlayback.transportLabel"),
						onKeydown: r[13] ||= $(() => {}, ["stop"]),
						onKeypress: r[14] ||= $(() => {}, ["stop"]),
						onKeyup: r[15] ||= $(() => {}, ["stop"])
					}, [
						T(i).unavailable ? (W(), P("span", tf, H(T(J)("designer.tutorialPlayback.targetUnavailable", { action: T(i).unavailable })), 1)) : B("", !0),
						a("strong", null, H(T(i).course ? T(li)(T(i).course.id, "title") : ""), 1),
						a("span", null, H(T(J)("designer.tutorialPlayback.progress", {
							current: T(i).current + 1,
							total: T(i).operations.length
						})), 1),
						r[19] ||= a("div", { "data-tutorial-step-options": "" }, null, -1),
						q(S, {
							loading: T(i).transition === "seeking",
							size: "small"
						}, {
							default: I(() => [q(x, {
								"data-component": "tutorial-guide__step-select",
								class: R(T(t)("tutorial-guide__step-select")),
								value: T(i).current,
								options: p.value,
								"popup-props": g,
								"data-tutorial-step-select": "",
								disabled: T(i).transition === "seeking",
								"aria-label": T(J)("designer.tutorialPlayback.jumpToStep"),
								onFocus: r[9] ||= (e) => T(d).pause(),
								onChange: b
							}, null, 8, [
								"class",
								"value",
								"options",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["loading"]),
						q(l, {
							variant: "outline",
							"aria-pressed": T(i).playing,
							loading: T(i).transition === "stopping",
							disabled: T(i).transition === "seeking",
							onClick: r[10] ||= (e) => T(d).togglePlaying()
						}, {
							default: I(() => [z(H(T(J)(T(i).playing ? "designer.tutorialPlayback.pause" : "designer.tutorialPlayback.play")), 1)]),
							_: 1
						}, 8, [
							"aria-pressed",
							"loading",
							"disabled"
						]),
						q(l, {
							variant: "outline",
							disabled: T(i).current === 0 || T(i).transition !== "idle",
							onClick: r[11] ||= (e) => T(d).previous()
						}, {
							default: I(() => [z(H(T(J)("designer.tutorialPlayback.previous")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						q(l, {
							variant: "outline",
							loading: T(i).executing || T(i).transition !== "idle",
							onClick: r[12] ||= (e) => T(d).demonstrate()
						}, {
							default: I(() => [z(H(T(J)(T(i).unavailable ? "designer.tutorialPlayback.retry" : "designer.tutorialPlayback.demonstrate")), 1)]),
							_: 1
						}, 8, ["loading"]),
						q(x, {
							"data-component": "tutorial-guide__speed-select",
							class: R(T(t)("tutorial-guide__speed-select")),
							value: T(i).interval,
							options: m.value,
							"popup-props": h,
							"aria-label": T(J)("designer.tutorialPlayback.speed"),
							onChange: y
						}, null, 8, [
							"class",
							"value",
							"options",
							"aria-label"
						]),
						a("button", { onClick: v }, H(T(J)("designer.tutorial.exit")), 1)
					], 42, ef)
				], 64)) : B("", !0)], 8, ["to"])),
				q(T(cn), {
					visible: T(i).phase === "finish",
					title: T(J)("designer.tutorial.resultTitle"),
					"close-on-esc-keydown": !1,
					"before-close": () => !1,
					"confirm-btn": T(J)("designer.tutorial.keep"),
					"cancel-btn": T(J)("designer.tutorial.restore"),
					onConfirm: r[16] ||= (e) => _("tutorial.finish", !0),
					onCancel: r[17] ||= (e) => _("tutorial.finish", !1)
				}, {
					default: I(() => [a("p", null, H(T(J)("designer.tutorial.resultBody")), 1)]),
					_: 1
				}, 8, [
					"visible",
					"title",
					"confirm-btn",
					"cancel-btn"
				])
			], 2);
		};
	}
}), rf = { class: "flex h-7 shrink-0 flex-nowrap items-center border-t border-edge bg-panel pl-3 pr-2 text-compact text-ink-dim" }, af = { class: "flex min-w-0 flex-1 flex-nowrap items-center gap-4 overflow-hidden whitespace-nowrap" }, of = { class: "flex shrink-0 items-center gap-2" }, sf = { class: "text-ink-dim/70" }, cf = { class: "w-14 tabular-nums" }, lf = { class: "text-ink-dim/70" }, uf = { class: "w-14 tabular-nums" }, df = { class: "text-ink-dim/60" }, ff = ["title"], pf = { class: "w-16 tabular-nums" }, mf = { class: "flex shrink-0 items-center gap-1" }, hf = { class: "text-accent" }, gf = { key: 1 }, _f = ["title"], vf = { class: "text-ink-dim/70" }, yf = /* @__PURE__ */ h({
	__name: "info-bar",
	emits: ["fit"],
	setup(e, { emit: t }) {
		let n = t, { onVisibleChange: r, popupProps: i } = zt({}, "popup"), o = Q().store(), { commands: s } = Q(), c = O({
			get: function() {
				return o.view.settings.pageLayoutMode;
			},
			set: function(e) {
				s.dispatch(`view.pageLayout.${e}`);
			}
		}), l = O(() => o.page.activeIndex), u = O(() => {
			let e = o.view.cursorContent, t = e && o.view.toLocal(o.page.activeId, e);
			return t ? {
				x: t.x,
				y: t.y
			} : {
				x: null,
				y: null
			};
		}), d = O(() => {
			let e = o.selection.bounds;
			if (!e || o.selection.nodes.length === 0) return {
				key: "designer.infoBar.unavailableValue",
				parameters: {}
			};
			if (o.selection.nodes.length === 1) {
				let e = o.selection.nodes[0];
				return Be(e) && e.points && e.points.length >= 2 ? {
					key: "designer.infoBar.lineLength",
					parameters: { length: ke(e.points).toFixed(1) }
				} : {
					key: "designer.infoBar.dimensions",
					parameters: {
						height: e.height.toFixed(1),
						width: e.width.toFixed(1)
					}
				};
			}
			return {
				key: "designer.infoBar.selectionDimensions",
				parameters: {
					count: o.selection.nodes.length,
					height: e.height.toFixed(0),
					width: e.width.toFixed(0)
				}
			};
		}), f = O(() => [
			{
				label: J("designer.infoBar.verticalLayoutOption"),
				value: "vertical"
			},
			{
				label: J("designer.infoBar.horizontalLayoutOption"),
				value: "horizontal"
			},
			{
				label: J("designer.infoBar.gridLayoutOption"),
				value: "grid"
			}
		]), p = O(() => [
			{
				id: "zoom-out",
				onClick: h,
				shape: "square",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "minus"
				})] },
				title: J("designer.infoBar.zoomOutTitle"),
				variant: "outline"
			},
			{
				class: "min-w-20 tabular-nums text-center hover:text-ink",
				id: "zoom-reset",
				onClick: g,
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "zoom"
				})] },
				text: J("designer.infoBar.zoomPercentage", { percent: Math.round(o.view.zoom * 100) }),
				title: J("designer.infoBar.resetZoomTitle"),
				variant: "outline"
			},
			{
				id: "zoom-in",
				onClick: m,
				shape: "square",
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "plus"
				})] },
				title: J("designer.infoBar.zoomInTitle"),
				variant: "outline"
			},
			{
				id: "zoom-fit",
				onClick: function() {
					n("fit");
				},
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "fit"
				})] },
				text: J("designer.infoBar.fitToWindowButton"),
				title: J("designer.infoBar.fitToWindowTitle"),
				variant: "outline"
			},
			{
				id: "zoom-actual",
				onClick: g,
				slots: { icon: () => [N(Y, {
					class: "h-3.5 w-3.5",
					name: "zoom"
				})] },
				text: J("designer.infoBar.actualSizeButton"),
				title: J("designer.infoBar.actualSizeTitle"),
				variant: "outline"
			}
		]);
		function m() {
			s.dispatch("view.zoomIn");
		}
		function h() {
			s.dispatch("view.zoomOut");
		}
		function g() {
			s.dispatch("view.zoomActual");
		}
		return (e, t) => {
			let n = hn;
			return W(), P("footer", rf, [
				a("div", af, [
					a("div", of, [
						a("span", sf, H(T(J)("designer.infoBar.xLabel")), 1),
						a("span", cf, H(u.value.x === null ? T(J)("designer.infoBar.unavailableValue") : u.value.x.toFixed(1)), 1),
						a("span", lf, H(T(J)("designer.infoBar.yLabel")), 1),
						a("span", uf, H(u.value.y === null ? T(J)("designer.infoBar.unavailableValue") : u.value.y.toFixed(1)), 1),
						a("span", df, H(T(J)("designer.infoBar.distanceUnit")), 1)
					]),
					t[1] ||= a("div", { class: "h-3.5 w-px shrink-0 bg-edge" }, null, -1),
					a("div", {
						class: "flex shrink-0 items-center gap-2",
						title: T(J)("designer.infoBar.selectionDimensionsTitle")
					}, [a("span", pf, H(T(J)(d.value.key, d.value.parameters)), 1)], 8, ff),
					t[2] ||= a("div", { class: "h-3.5 w-px shrink-0 bg-edge" }, null, -1),
					a("div", mf, [T(o).template.editingTemplate ? (W(), P(L, { key: 0 }, [q(Y, {
						name: "template",
						class: "h-3.5 w-3.5 text-accent"
					}), a("span", hf, H(T(J)("designer.infoBar.templateEditing", { templateName: T(o).template.editingTemplate.name })), 1)], 64)) : (W(), P("span", gf, H(T(J)("designer.infoBar.pageProgress", {
						pageNumber: l.value + 1,
						pageCount: T(o).document.data.pages.length
					})), 1))])
				]),
				a("label", {
					class: "ml-2 flex shrink-0 items-center gap-1.5",
					title: T(J)("designer.infoBar.pageLayoutTitle")
				}, [a("span", vf, H(T(J)("designer.infoBar.pageLayoutLabel")), 1), q(n, {
					modelValue: c.value,
					"onUpdate:modelValue": t[0] ||= (e) => c.value = e,
					"popup-props": T(i),
					class: "!w-20",
					size: "small",
					options: f.value,
					onPopupVisibleChange: T(r)
				}, null, 8, [
					"modelValue",
					"popup-props",
					"options",
					"onPopupVisibleChange"
				])], 8, _f),
				t[3] ||= a("div", { class: "mx-2 h-3.5 w-px shrink-0 bg-edge" }, null, -1),
				q(T(jr), {
					class: "shrink-0",
					actions: p.value,
					gap: 1,
					wrap: !1,
					size: "small"
				}, null, 8, ["actions"])
			]);
		};
	}
}), bf = ["data-collapsed", "data-dock-group"], xf = [
	"data-active",
	"data-dock-tab",
	"title",
	"aria-label",
	"aria-selected",
	"aria-expanded",
	"tabindex",
	"onPointerdown",
	"onClick"
], Sf = ["data-panel-popout"], Cf = ["role"], wf = [
	"id",
	"data-active",
	"role",
	"aria-expanded",
	"data-dock-tab",
	"title",
	"aria-selected",
	"aria-controls",
	"tabindex",
	"onPointerdown",
	"onClick"
], Tf = ["title"], Ef = [
	"id",
	"role",
	"aria-labelledby"
], Df = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "panel-group",
	props: {
		collapsed: { type: Boolean },
		column: {},
		group: {},
		iconsOnly: { type: Boolean },
		interactions: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store().panel, o = F(null), { height: c, width: l } = jt(), u = O(() => n.group.panelIds.flatMap((e) => {
			let t = i.definitions[e];
			return t ? [t] : [];
		})), d = O(() => u.value.some((e) => e.id === n.group.activeId) ? n.group.activeId : u.value[0]?.id), f = O(() => !n.collapsed && n.group.collapsed === !0), p = O(() => u.value.find((e) => e.id === d.value)?.sectionTitle?.()), m = O(() => n.collapsed && i.openGroupId === n.group.id), h = O(() => {
			if (!m.value || !o.value) return {};
			let e = o.value.getBoundingClientRect(), t = Math.min(n.column.width, l.value - 16), r = Math.min(540, c.value - 48), i = e.left - t;
			return i < 8 && (i = Math.min(e.right, l.value - t - 8)), {
				height: `${r}px`,
				left: `${Math.max(8, i)}px`,
				top: `${Math.max(8, Math.min(e.top, c.value - r - 8))}px`,
				width: `${t}px`
			};
		});
		mr([{
			run: g,
			shortcut: [
				"ArrowLeft",
				"ArrowRight",
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			]
		}], {
			filter: function(e) {
				return e.target instanceof HTMLElement && !!e.target.dataset.dockTab;
			},
			target: o
		});
		function g(e) {
			let t = u.value.findIndex((e) => e.id === d.value), r = t;
			r = e.key === "Home" ? 0 : e.key === "End" ? u.value.length - 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (t + u.value.length - 1) % u.value.length : (t + 1) % u.value.length;
			let a = u.value[r];
			if (!a) return;
			i.activate(n.group.id, a.id, n.collapsed && !m.value);
			let s = o.value?.querySelectorAll("[role=\"tab\"][data-dock-tab]");
			Array.from(s ?? []).find((e) => e.dataset.dockTab === a.id && e.offsetParent !== null)?.focus();
		}
		function _(e) {
			i.activate(n.group.id, e, n.collapsed);
		}
		function v(e, t) {
			n.interactions.startDrag(e, {
				columnId: n.column.id,
				groupId: n.group.id,
				panelId: t
			});
		}
		function b(e) {
			n.interactions.startDrag(e, {
				columnId: n.column.id,
				groupId: n.group.id
			});
		}
		function x(e) {
			!n.collapsed && u.value.length === 1 ? i.toggleGroup(n.column.id, n.group.id) : i.activate(n.group.id, e);
		}
		function S() {
			i.movePanels({
				columnId: n.column.id,
				groupId: n.group.id
			}, { placement: "after" });
		}
		return (n, c) => u.value.length ? (W(), P("section", Se({ key: 0 }, n.$attrs, {
			ref_key: "root",
			ref: o,
			"data-component": "panel-group",
			"data-collapsed": e.collapsed,
			class: ["flex flex-col min-w-0 overflow-hidden", [T(t)("panel-group"), e.collapsed ? [T(t)("panel-group--collapsed")] : "min-h-9 rounded-md border border-edge"]],
			"data-dock-group": e.group.id
		}), [e.collapsed ? (W(), P("div", {
			key: 0,
			class: R(["flex flex-col", T(t)("panel-group__rail")]),
			role: "tablist",
			"aria-orientation": "vertical"
		}, [(W(!0), P(L, null, U(u.value, (n) => (W(), P("button", {
			key: n.id,
			"data-component": "panel-group__rail-tab",
			"data-active": m.value && d.value === n.id,
			class: R(["flex items-center gap-2 shrink-0 cursor-pointer text-left text-ink-dim h-8.5 [padding:0_8px] border border-transparent hover:bg-panel-3 hover:text-navigation-hover-ink", [T(t)("panel-group__rail-tab"), { [T(t)("panel-group__rail-tab--active")]: m.value && d.value === n.id }]]),
			type: "button",
			role: "tab",
			"data-dock-tab": n.id,
			title: n.title(),
			"aria-label": n.title(),
			"aria-selected": m.value && d.value === n.id,
			"aria-expanded": m.value && d.value === n.id,
			tabindex: d.value === n.id ? 0 : -1,
			onPointerdown: $((e) => v(e, n.id), ["stop"]),
			onClick: (e) => _(n.id)
		}, [q(Y, {
			name: n.icon,
			class: "h-4 w-4 shrink-0"
		}, null, 8, ["name"]), e.iconsOnly ? B("", !0) : (W(), P("span", {
			key: 0,
			"data-test-part": "panel-group__label",
			class: R(["overflow-hidden whitespace-nowrap text-ellipsis", T(t)("panel-group__label")])
		}, H(n.title()), 3))], 42, xf))), 128))], 2)) : B("", !0), !e.collapsed || m.value ? (W(), P("div", {
			key: 1,
			"data-component": "panel-group__surface",
			class: R(["flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden bg-panel", [T(t)("panel-group__surface"), { [T(t)("panel-group__surface--popout")]: e.collapsed }]]),
			style: K(e.collapsed ? h.value : void 0),
			"data-panel-surface": "",
			"data-panel-popout": e.collapsed
		}, [a("header", {
			"data-test-part": "panel-group__header",
			class: R(["flex items-center h-8.5 shrink-0 bg-panel-2 border-b border-edge cursor-move", T(t)("panel-group__header")]),
			"data-panel-header": "",
			onPointerdown: $(b, ["self"])
		}, [
			a("div", {
				"data-component": "panel-group__tabs",
				class: R(["flex min-w-0 overflow-x-auto [align-self:stretch]", [T(t)("panel-group__tabs"), !e.collapsed && u.value.length === 1 ? "flex-1" : "gap-0.5 p-0.5"]]),
				role: e.collapsed || u.value.length > 1 ? "tablist" : void 0
			}, [(W(!0), P(L, null, U(u.value, (n) => (W(), P("button", {
				id: `panel-tab-${e.group.id}-${n.id}`,
				key: n.id,
				"data-component": "panel-group__tab",
				"data-active": d.value === n.id,
				type: "button",
				role: e.collapsed || u.value.length > 1 ? "tab" : void 0,
				class: R(["flex items-center gap-1.5 shrink-0 cursor-pointer px-2 text-xs text-ink-dim hover:bg-panel-3 hover:text-navigation-hover-ink", [T(t)("panel-group__tab"), {
					[T(t)("panel-group__tab--active")]: d.value === n.id,
					"flex-1": !e.collapsed && u.value.length === 1,
					"rounded border border-transparent": e.collapsed || u.value.length > 1
				}]]),
				"aria-expanded": e.collapsed || u.value.length > 1 ? void 0 : !f.value,
				"data-dock-tab": n.id,
				title: !e.collapsed && u.value.length === 1 ? p.value ?? n.title() : n.title(),
				"aria-selected": e.collapsed || u.value.length > 1 ? d.value === n.id : void 0,
				"aria-controls": `panel-content-${e.group.id}-${n.id}`,
				tabindex: d.value === n.id ? 0 : -1,
				onPointerdown: $((e) => v(e, n.id), ["stop"]),
				onClick: (e) => x(n.id)
			}, [
				!e.collapsed && u.value.length === 1 ? (W(), V(Y, {
					key: 0,
					name: "chevron-down",
					class: R(["size-3 shrink-0 text-ink-dim", { "-rotate-90": f.value }])
				}, null, 8, ["class"])) : B("", !0),
				q(Y, {
					name: n.icon,
					class: "size-4 shrink-0 text-ink-dim"
				}, null, 8, ["name"]),
				z(" " + H(!e.collapsed && u.value.length === 1 ? p.value ?? n.title() : n.title()), 1)
			], 42, wf))), 128))], 10, Cf),
			a("div", {
				"data-test-part": "panel-group__grip",
				class: R(["flex items-center justify-end min-w-6 pr-1.5 h-full text-ink-dim", [T(t)("panel-group__grip"), { "flex-1": e.collapsed || u.value.length > 1 }]]),
				title: T(J)("designer.panelDock.moveGroupTitle"),
				onPointerdown: b
			}, [q(Y, {
				name: "drag",
				class: "h-3 w-3"
			})], 42, Tf),
			!e.collapsed && u.value.length > 1 ? (W(), V(ir, {
				key: 0,
				icon: f.value ? "chevron-right" : "chevron-down",
				label: T(J)(f.value ? "designer.panelFrame.expandTitle" : "designer.panelFrame.collapseTitle"),
				"aria-expanded": !f.value,
				onClick: c[0] ||= (t) => T(i).toggleGroup(e.column.id, e.group.id)
			}, null, 8, [
				"icon",
				"label",
				"aria-expanded"
			])) : B("", !0),
			e.column.floating ? (W(), V(ir, {
				key: 1,
				icon: "panel-dock",
				label: T(J)("designer.panelFrame.dockTitle"),
				onClick: S
			}, null, 8, ["label"])) : B("", !0),
			e.collapsed ? (W(), V(ir, {
				key: 2,
				icon: "close",
				label: T(J)("designer.panelDock.closeTitle"),
				onClick: T(i).closePopout
			}, null, 8, ["label", "onClick"])) : B("", !0)
		], 34), (W(!0), P(L, null, U(u.value, (n) => y((W(), P("div", {
			key: n.id,
			id: `panel-content-${e.group.id}-${n.id}`,
			class: R(["flex flex-1 min-h-0 min-w-0 overflow-hidden", T(t)("panel-group__content")]),
			role: e.collapsed || u.value.length > 1 ? "tabpanel" : "region",
			"aria-labelledby": `panel-tab-${e.group.id}-${n.id}`
		}, [q(T(kr), { runtime: T(r).errors }, {
			fallback: I(({ error: e, reset: t }) => [q(Sr, {
				detail: T(se)(e),
				title: T(J)("designer.designerShell.panelRenderFailed"),
				onRetry: t
			}, null, 8, [
				"detail",
				"title",
				"onRetry"
			])]),
			default: I(() => [(W(), V(s(n.component)))]),
			_: 2
		}, 1032, ["runtime"])], 10, Ef)), [[Gr, !f.value && d.value === n.id]])), 128))], 14, Sf)) : B("", !0)], 16, bf)) : B("", !0);
	}
}), [["__scopeId", "data-v-bba84d73"]]), Of = [
	"data-floating",
	"data-dock-column",
	"data-dock-collapsed"
], kf = ["title"], Af = { class: "ml-2 truncate text-xs font-semibold text-ink" }, jf = [
	"title",
	"aria-label",
	"aria-expanded"
], Mf = [
	"aria-label",
	"title",
	"onPointerdown",
	"onDblclick"
], Nf = ["aria-label", "title"], Pf = ["title"], Ff = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "panel-column",
	props: {
		collapsed: { type: Boolean },
		column: {},
		interactions: {},
		sectionPreview: { type: Boolean },
		width: {}
	},
	setup(e) {
		let t = X(), n = e, { commands: r, store: i } = Q(), { panel: o } = i(), s = O(() => n.column.groups.filter((e) => e.panelIds.some((e) => !!o.definitions[e]))), c = O(() => s.value.filter((e) => !e.collapsed)), l = O(() => c.value.some((e) => e.height === void 0 && !d(e))), u = O(() => c.value.every(d));
		function d(e) {
			return !n.sectionPreview && e.height === void 0 && s.value.length > 1 && e.panelIds.every((e) => {
				let t = o.definitions[e];
				return !t || t.sizing === "content";
			});
		}
		function f(e) {
			return !n.collapsed && !e.collapsed && c.value.length > 1 && d(e) && !u.value;
		}
		function p(e) {
			if (!n.collapsed) return e.collapsed ? "0 0 auto" : n.sectionPreview || c.value.length === 1 ? "1 0 0px" : e.height === void 0 ? d(e) ? u.value ? "1 1 auto" : "0 1 auto" : `${e.weight} 1 0px` : `${+!l.value} 1 ${e.height}px`;
		}
		function m(e) {
			n.interactions.startDrag(e, { columnId: n.column.id });
		}
		function h(e) {
			let t = e.clientX, r = n.width;
			n.interactions.startResize(e, (e) => {
				o.resizeColumn(n.column.id, r + t - e.clientX, n.collapsed);
			});
		}
		function g() {
			o.resizeColumn(n.column.id, n.collapsed ? 112 : 320, n.collapsed), o.persist();
		}
		function _(e, t) {
			let r = e.currentTarget, i = r.previousElementSibling?.getBoundingClientRect(), a = v(t);
			if (!i || !a) return;
			let s = Array.from(r.parentElement?.children ?? []).find((e) => e.getAttribute("data-dock-group") === a.id)?.getBoundingClientRect();
			if (!s) return;
			let c = e.clientY, l = Math.round(i.height + s.height), u = Math.min(120, Math.floor(i.height)), d = Math.min(120, Math.floor(s.height));
			n.interactions.startResize(e, (e) => {
				let r = i.height + e.clientY - c, s = x(Math.round(r), u, l - d);
				o.resizeGroups(n.column.id, {
					[t.id]: s,
					[a.id]: l - s
				});
			});
		}
		function v(e) {
			let t = c.value.indexOf(e);
			return c.value[t + 1] ?? c.value[t - 1];
		}
		function b(e) {
			let t = v(e), r = { [e.id]: null };
			t && (r[t.id] = null), o.resizeGroups(n.column.id, r), o.persist();
		}
		function S(e) {
			let t = e.clientX, r = e.clientY, i = n.column.width, a = n.column.height;
			n.interactions.startResize(e, (e) => {
				o.resizeFloating(n.column.id, i + e.clientX - t, a + e.clientY - r);
			});
		}
		function C() {
			o.toggleColumn(n.column.id);
		}
		function w() {
			n.column.floating && o.bringToFront(n.column.id);
		}
		return (n, i) => s.value.length ? (W(), P("aside", Se({
			key: 0,
			"data-test-part": "panel-column"
		}, n.$attrs, {
			"data-component": "panel-column",
			"data-floating": e.column.floating,
			class: ["relative flex flex-col shrink-0 min-h-0 h-full border-l border-edge bg-panel", [T(t)("panel-column"), {
				[T(t)("panel-column--collapsed")]: e.collapsed,
				[T(t)("panel-column--floating")]: e.column.floating
			}]],
			style: { width: `${e.width}px` },
			"data-dock-column": e.column.id,
			"data-dock-collapsed": e.collapsed,
			onPointerdownCapture: w
		}), [
			e.sectionPreview ? B("", !0) : (W(), P("div", {
				key: 0,
				"data-test-part": "panel-column__bar",
				class: R(["flex items-center shrink-0 bg-panel border-b border-edge cursor-move", [T(t)("panel-column__bar"), e.collapsed ? "h-4.5" : "h-10 px-2 gap-1"]]),
				onPointerdown: $(m, ["self"])
			}, [
				a("div", {
					"data-test-part": "panel-column__grip",
					class: R(["flex items-center flex-1 h-full min-w-0 text-ink-dim pl-1.5", T(t)("panel-column__grip")]),
					title: T(J)("designer.panelDock.moveColumnTitle"),
					onPointerdown: m
				}, [e.collapsed ? (W(), V(Y, {
					key: 1,
					name: "drag",
					class: "h-3 w-3"
				})) : (W(), P(L, { key: 0 }, [q(Y, {
					name: "grid",
					class: "h-4 w-4 shrink-0 text-accent"
				}), a("span", Af, H(T(J)("designer.controlPanel.panelTitle")), 1)], 64))], 42, kf),
				e.collapsed ? B("", !0) : y((W(), V(ir, {
					key: 0,
					icon: "template",
					label: T(J)("designer.templateLibrary.menuItem"),
					onClick: i[0] ||= (e) => T(r).dispatch("file.templateLibrary")
				}, null, 8, ["label"])), [[Gr, T(r).has("file.templateLibrary")]]),
				a("button", {
					"data-component": "panel-column__toggle",
					class: R(["flex items-center justify-center shrink-0 cursor-pointer rounded-sm hover:bg-panel-3", [T(t)("panel-column__toggle"), e.collapsed ? "h-4.25 w-6.25" : "size-7 text-ink-dim"]]),
					type: "button",
					title: e.collapsed ? T(J)("designer.panelDock.expandColumnTitle") : T(J)("designer.panelDock.collapseColumnTitle"),
					"aria-label": e.collapsed ? T(J)("designer.panelDock.expandColumnTitle") : T(J)("designer.panelDock.collapseColumnTitle"),
					"aria-expanded": !e.collapsed,
					onClick: C
				}, [q(Y, {
					name: "chevron-right",
					class: R(["h-3 w-3", { "rotate-180": e.collapsed }])
				}, null, 8, ["class"]), q(Y, {
					name: "chevron-right",
					class: R(["-ml-2 h-3 w-3", { "rotate-180": e.collapsed }])
				}, null, 8, ["class"])], 10, jf)
			], 34)),
			a("div", {
				"data-component": "panel-column__groups",
				class: R(["flex flex-col flex-1 min-h-0 overflow-y-auto", [T(t)("panel-column__groups"), { "gap-0.5 bg-app p-1.5": !e.collapsed && !e.sectionPreview }]])
			}, [(W(!0), P(L, null, U(s.value, (n) => (W(), P(L, { key: n.id }, [q(Df, {
				"data-content-sized": f(n),
				column: e.column,
				group: n,
				collapsed: e.collapsed,
				"icons-only": e.width < 76,
				interactions: e.interactions,
				class: R({ [T(t)("panel-column__content-sized")]: f(n) }),
				style: K({ flex: p(n) })
			}, null, 8, [
				"data-content-sized",
				"column",
				"group",
				"collapsed",
				"icons-only",
				"interactions",
				"class",
				"style"
			]), !e.collapsed && !e.sectionPreview && !n.collapsed && c.value.length > 1 ? (W(), P("div", {
				key: 0,
				"data-test-part": "panel-column__row-resize",
				class: R(["flex h-1.5 shrink-0 cursor-row-resize touch-none items-center justify-center before:h-px before:w-6 before:rounded-full before:bg-edge-2 hover:bg-accent-soft hover:before:bg-accent", T(t)("panel-column__row-resize")]),
				role: "separator",
				"aria-orientation": "horizontal",
				"aria-label": T(J)("designer.panelDock.resizeGroupTitle"),
				title: T(J)("designer.panelDock.resizeGroupTitle"),
				onPointerdown: (e) => _(e, n),
				onDblclick: (e) => b(n)
			}, null, 42, Mf)) : B("", !0)], 64))), 128))], 2),
			e.column.floating ? B("", !0) : (W(), P("div", {
				key: 1,
				class: R(["absolute [z-index:var(--z-index-panel-handle)] top-0 bottom-0 -left-0.75 w-1.5 cursor-col-resize hover:bg-accent", T(t)("panel-column__resize")]),
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": T(J)("designer.designerShell.resizePanelTitle"),
				title: T(J)("designer.designerShell.resizePanelTitle"),
				onPointerdown: h,
				onDblclick: g
			}, null, 42, Nf)),
			e.column.floating && !e.collapsed && !e.sectionPreview ? (W(), P("div", {
				key: 2,
				"data-test-part": "panel-column__corner",
				class: R(["absolute right-0 bottom-0 w-3.5 h-3.5 [cursor:nwse-resize] [background:linear-gradient(135deg,_transparent_60%,_var(--color-edge-2)_60%)]", T(t)("panel-column__corner")]),
				title: T(J)("designer.panelDock.resizeFloatingTitle"),
				onPointerdown: S
			}, null, 42, Pf)) : B("", !0)
		], 16, Of)) : B("", !0);
	}
}), [["__scopeId", "data-v-62de1a29"]]);
function If(e, t, n, r) {
	let i = e.getBoundingClientRect(), a = e.dataset.dockColumn, o = t.closest("[data-dock-group]"), s = Math.min(18, i.width / 4);
	if (n - i.left < s || i.right - n < s || !o) {
		let e = n < i.left + i.width / 2 ? "left" : "right";
		return {
			preview: {
				height: i.height,
				insertion: !0,
				left: e === "left" ? i.left : i.right - 4,
				top: i.top,
				width: 4
			},
			target: {
				columnId: a,
				placement: e
			}
		};
	}
	let c = t.closest("[data-dock-tab]"), l = t.closest("[data-panel-header]"), u = o.getBoundingClientRect(), d = r - u.top, f = Math.min(42, u.height / 2), p = e.dataset.dockCollapsed === "true", m = !p && d < Math.min(8, f), h = "tab";
	m || !c && !l && d < f ? h = "top" : !c && u.bottom - r < 42 && (h = "bottom");
	let g = {
		height: u.height,
		insertion: !1,
		left: u.left,
		top: u.top,
		width: u.width
	};
	if (h === "top" || h === "bottom") g.height = 4, g.top = h === "top" ? u.top : u.bottom - 4, g.insertion = !0;
	else if (c) {
		let e = c.getBoundingClientRect();
		g.left = e.left, g.top = e.top, g.width = p ? e.width : 4, g.height = p ? 4 : e.height, g.insertion = !0;
	}
	return {
		preview: g,
		target: {
			columnId: a,
			groupId: o.dataset.dockGroup,
			panelId: c?.dataset.dockTab,
			placement: h
		}
	};
}
function Lf(e) {
	let t = F(null);
	function n(n, r, i, a) {
		let o = document.elementFromPoint(n, r), s = o?.closest("[data-dock-column]"), c = s?.dataset.dockColumn === e() ? null : o;
		if (s && c) {
			let e = If(s, c, n, r);
			return t.value = e.preview, e.target;
		}
		let l = (c?.closest("[data-panel-workspace]"))?.getBoundingClientRect();
		return l && n >= l.right - 30 ? (t.value = {
			height: l.height,
			insertion: !0,
			left: l.right - 4,
			top: l.top,
			width: 4
		}, { placement: "after" }) : (t.value = null, {
			placement: "float",
			x: i,
			y: a
		});
	}
	return {
		preview: t,
		resolveTarget: n
	};
}
function Rf(e) {
	let { preview: t, resolveTarget: n } = Lf(() => e.panel.drag?.columnId), r = null, i = !1;
	function a() {
		let n = r;
		r = null, n?.(), t.value = null, e.panel.cancelDrag();
	}
	function o(n, i, o, s = 0, c = "panel-resize") {
		a(), r = Mn({
			cancelOnBlur: !0,
			onCancel() {
				r = null, t.value = null, e.panel.cancelDrag();
			},
			onEnd() {
				r = null, o();
			},
			onMove(e) {
				i(e.event);
			},
			pointerId: n.pointerId,
			startPoint: {
				x: n.clientX,
				y: n.clientY
			},
			tag: c,
			target: n.currentTarget,
			threshold: s
		}).cancel;
	}
	function s(r, a) {
		if (r.button !== 0) return;
		let s = r.clientX, c = r.clientY, l = r.currentTarget, u = l.closest("[data-dock-column]"), d = l.closest("[data-dock-group]"), f = l.closest("[data-panel-surface]"), p = !a.groupId, m = f?.dataset.panelPopout === "true", h = u?.dataset.dockCollapsed === "true" && !f, g = m ? f : d;
		p ? g = u : h && a.panelId && (g = l);
		let _ = g?.getBoundingClientRect();
		if (!_) return;
		let v = _.width, y = _.height, b = Math.min(s - _.left, v), x = c - _.top;
		r.preventDefault();
		let S = !1;
		o(r, (t) => {
			S || (S = !0, e.panel.beginDrag({
				...a,
				sectionHeight: p ? void 0 : y,
				x: s,
				y: c
			}, {
				collapsed: h,
				fromPopout: m,
				height: y,
				width: v,
				x: _.left,
				y: _.top
			})), t.preventDefault();
			let r = Math.max(0, Math.min(t.clientX - b, window.innerWidth - v)), i = Math.max(0, Math.min(t.clientY - x, window.innerHeight - 180));
			e.panel.moveDrag(r, i), e.panel.updateDrag(t.clientX, t.clientY, n(t.clientX, t.clientY, r, i));
		}, () => {
			S && (i = !0, e.panel.finishDrag()), t.value = null;
		}, 5, "panel-drag");
	}
	function c(t, n) {
		t.button === 0 && (t.preventDefault(), o(t, n, () => {
			e.panel.persist();
		}));
	}
	function l(e) {
		i &&= (e.stopPropagation(), e.preventDefault(), !1);
	}
	function u() {
		i = !1;
	}
	return Fr(window, "pointerdown", u, { capture: !0 }), Pe(a), {
		cancel: a,
		captureClick: l,
		preview: t,
		startDrag: s,
		startResize: c
	};
}
var zf = ["data-insertion"], Bf = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "panel-dock",
	setup(e) {
		let t = X(), n = Q().store().panel, r = Oe(Wr, void 0), i = Rf(Q().store()), { height: o, width: s } = jt(), c = O(() => {
			let e = Math.max(36, s.value - 460);
			return [...n.dockedColumns].reverse().map((t) => {
				let r = t.groups.some((e) => e.panelIds.some((e) => !!n.definitions[e])), i = t.collapsed || t.width > e, a = t.width;
				return i && (a = s.value < 1100 ? 36 : t.railWidth), r && (e -= a), {
					collapsed: i,
					column: t,
					width: a
				};
			}).reverse();
		});
		function l(e) {
			let t = e.collapsed ? e.railWidth : e.width, r = n.drag?.columnId === e.id ? n.drag.sectionHeight : void 0;
			return {
				height: e.collapsed ? "auto" : `${Math.min(r ?? e.height, o.value - 32)}px`,
				left: `${Math.max(0, Math.min(e.x, s.value - t))}px`,
				top: `${Math.max(0, Math.min(e.y, o.value - 180))}px`
			};
		}
		function u(e) {
			e.target instanceof Element && !e.target.closest("[data-panel-surface], [data-dock-tab]") && n.closePopout();
		}
		function d() {
			i.cancel(), n.closePopout();
		}
		return ln(O(() => n.drag ? "body, body * { cursor: grabbing !important; }" : "")), mr([{
			run: d,
			shortcut: "Escape"
		}], { enabled: () => !!(n.drag || n.openGroupId) }), Fr(window, "pointerdown", u, { capture: !0 }), Fr(window, "blur", d), Fr(window, "resize", n.closePopout), Fr(window, "click", i.captureClick, { capture: !0 }), (e, o) => (W(), P("div", {
			class: R(["relative flex shrink-0 min-h-0 h-full [z-index:var(--z-index-panel-dock)] min-w-1.5", T(t)("panel-dock")]),
			"data-panel-workspace": ""
		}, [(W(!0), P(L, null, U(c.value, (e) => (W(), V(Ff, {
			key: e.column.id,
			column: e.column,
			collapsed: e.collapsed,
			width: e.width,
			interactions: T(i)
		}, null, 8, [
			"column",
			"collapsed",
			"width",
			"interactions"
		]))), 128)), (W(), V(ze, { to: T(r)?.() ?? "body" }, [a("div", { class: R(["fixed pointer-events-none [inset:0] [z-index:var(--z-index-panel-float)]", T(t)("panel-dock__floating-layer")]) }, [(W(!0), P(L, null, U(T(n).floatingColumns, (e) => (W(), V(Ff, {
			key: e.id,
			"data-part": "panel-dock__floating",
			"data-dragging": T(n).drag?.columnId === e.id,
			class: R([T(t)("panel-dock__floating"), { [T(t)("panel-dock__floating--dragging")]: T(n).drag?.columnId === e.id }]),
			style: K(l(e)),
			column: e,
			collapsed: e.collapsed,
			width: e.collapsed ? e.railWidth : e.width,
			"section-preview": T(n).drag?.columnId === e.id && T(n).drag.sectionHeight !== void 0,
			interactions: T(i)
		}, null, 8, [
			"data-dragging",
			"class",
			"style",
			"column",
			"collapsed",
			"width",
			"section-preview",
			"interactions"
		]))), 128)), T(i).preview.value ? (W(), P("div", {
			key: 0,
			"data-component": "panel-dock__preview",
			"data-insertion": T(i).preview.value.insertion,
			class: R(["fixed pointer-events-none", [T(t)("panel-dock__preview"), { [T(t)("panel-dock__preview--insertion")]: T(i).preview.value.insertion }]]),
			style: K({
				left: `${T(i).preview.value.left}px`,
				top: `${T(i).preview.value.top}px`,
				width: `${T(i).preview.value.width}px`,
				height: `${T(i).preview.value.height}px`
			})
		}, null, 14, zf)) : B("", !0)], 2)], 8, ["to"]))], 2));
	}
}), [["__scopeId", "data-v-d301deed"]]), Vf = ["title"], Hf = /* @__PURE__ */ h({
	__name: "status-hints",
	setup(e) {
		let t = Q(), n = t.store(), r = O(() => ui(n.view.activeTool, t.elements)), i = O(() => {
			for (let e of t.extensions.list("designer.tool.hint")) {
				let t = e.value();
				if (t !== void 0) return t;
			}
			if (r.value?.kind === "hand" || n.view.spacePanning) return J("designer.optionsBar.panHint");
			if (r.value?.kind === "element") {
				let e = r.value;
				return e.hints?.create ?? J(n.view.settings.clickToCreate ? "designer.optionsBar.continuousPlacementHint" : "designer.optionsBar.drawingHint", { toolName: t.elements.get(e.elementType ?? "")?.label ?? e.label });
			}
			return r.value?.kind === "select" ? a() : "";
		});
		function a() {
			let e = n.selection.nodes;
			if (e.length === 0) return "";
			if (e.every((e) => e.locked)) return J("designer.statusHints.lockedSelection");
			if (e.length > 1) return J("designer.statusHints.multipleSelection");
			let r = e[0], i = t.elements.get(r.type), a = ui(`element:${r.type}`, t.elements)?.hints?.edit;
			if (a !== void 0 && r.visible && !n.view.settings.previewWithData) return a;
			let o = J(Be(r) ? "designer.statusHints.pointSelection" : "designer.statusHints.selection");
			return i?.inlineEditable && i.inlineEditable.enabled?.(r) !== !1 && !n.view.settings.previewWithData ? `${o} ${J("designer.statusHints.inlineEdit")}` : o;
		}
		return (e, t) => i.value ? (W(), P("span", {
			key: 0,
			class: "min-w-0 truncate",
			title: i.value
		}, H(i.value), 9, Vf)) : B("", !0);
	}
});
function Uf(e, t) {
	let n, r, i = 0, a = !1, o = !1, s = t.trackShift ? Fr(window, ["keydown", "keyup"], (e) => {
		e.key !== "Shift" || e.shiftKey === o || a || (o = e.shiftKey, n && (r = n, l()));
	}) : void 0, c = G(() => [
		e.view.zoom,
		e.view.scrollPos.left,
		e.view.scrollPos.top
	], async () => {
		await me(), !a && n && (r = n, l("drag.viewport"));
	}, { flush: "post" });
	function l(n = "drag.move") {
		i &&= (cancelAnimationFrame(i), 0);
		let s = r;
		if (r = void 0, s && !a) try {
			t.onMove?.(s, o);
		} catch (r) {
			fi(e).capture(r, {
				metadata: { tag: t.tag },
				source: n
			});
		}
	}
	function u() {
		l(), a = !0, c(), s?.();
	}
	return Mn({
		...t,
		onCancel(e, n) {
			u(), t.onCancel ? t.onCancel(e, n) : t.onEnd?.(e, n);
		},
		onEnd(e, n) {
			u(), t.onEnd?.(e, n);
		},
		onMove(e) {
			o = e.event.shiftKey, n = e, r = e, i ||= requestAnimationFrame(() => {
				i = 0, l();
			});
		}
	});
}
function Wf(e, t) {
	return [...e.view.pageLayouts].reverse().find((e) => et({
		height: e.page.height,
		width: e.page.width,
		x: e.x,
		y: e.y
	}, t))?.page;
}
function Gf(n, r, i) {
	let a = r.shiftKey;
	a || n.selection.clear();
	let o = a ? [...n.selection.targetIds] : [], s = r.currentTarget, c = n.view.zoom, l = ii(n).contentMmFromClient(r.clientX, r.clientY, c), u = i, d, f = /* @__PURE__ */ new Set();
	Uf(n, {
		onEnd(e, t) {
			n.view.setMarquee(null), !t && !a && n.selection.clear(), u && u.id !== n.scope.active.id && n.scope.activate(u.id);
		},
		onMove(r) {
			let i = ii(n).contentMmFromClient(r.event.clientX, r.event.clientY, n.view.zoom);
			if (u ||= Wf(n, i), !u) return;
			let a = n.view.originOf(u.id);
			if (!a) return;
			if (!d) {
				n.scope.activate(u.id);
				let e = $r(a, l);
				d = {
					x: x(e.x, 0, u.width),
					y: x(e.y, 0, u.height)
				};
				for (let e of n.element.getByPage(u.id, {
					locked: !1,
					visible: !0
				})) f.add(e.id);
			}
			let s = $r(a, i), c = x(s.x, 0, u.width), p = x(s.y, 0, u.height), m = {
				height: Math.abs(p - d.y),
				width: Math.abs(c - d.x),
				x: Math.min(d.x, c),
				y: Math.min(d.y, p)
			};
			n.view.setMarquee({
				pageId: u.id,
				rect: m
			});
			let h = (n.canvas.getPage(u.id) ?? u).elements.filter((r) => {
				if (!f.has(r.id) || r.locked || !r.visible || n.elementGroup.isolatedIds && !n.elementGroup.isolatedIds.has(r.id)) return !1;
				if (Be(r)) return pt(r.points, m);
				let i = e({
					height: r.height,
					width: r.width,
					x: r.x,
					y: r.y
				}, r.rotation);
				return t(m, i);
			}).map((e) => e.id), g = [.../* @__PURE__ */ new Set([...o, ...h])];
			n.selection.groups.some((e) => o.includes(e.id)) ? n.selection.setTargets(g) : n.selection.set(g);
		},
		pointerId: r.pointerId,
		startClient: {
			x: r.clientX,
			y: r.clientY
		},
		startPoint: l,
		tag: "marquee",
		target: s,
		threshold: 3
	});
}
var Kf = {
	key: 0,
	class: "pointer-events-none absolute inset-0 z-canvas-guide overflow-hidden"
}, qf = /* @__PURE__ */ h({
	__name: "guides-drag-layer",
	setup(e) {
		let t = Q().store(), n = O(() => {
			let e = t.view.draggingGuide;
			if (!e || !t.view.settings.showGuides) return null;
			let n = t.view.getLayout(e.pageId), r = t.guide.get(e.pageId, e.guideId);
			return !r || !n ? null : {
				guide: r,
				layout: n
			};
		}), r = O(() => {
			let e = n.value;
			return e ? e.guide.orientation === "horizontal" ? {
				height: "1px",
				left: "0",
				right: "0",
				top: `${(e.layout.y + e.guide.position) * t.view.pxPerMm}px`
			} : {
				bottom: "0",
				left: `${(e.layout.x + e.guide.position) * t.view.pxPerMm}px`,
				top: "0",
				width: "1px"
			} : {};
		});
		return (e, t) => n.value ? (W(), P("div", Kf, [a("div", {
			class: "absolute bg-guide/80",
			style: K(r.value)
		}, null, 4)])) : B("", !0);
	}
});
function Jf(e) {
	return 4 / (96 / 25.4 * e);
}
function Yf(e, t, n) {
	let r = [
		0,
		e.width / 2,
		e.width
	], i = [
		0,
		e.height / 2,
		e.height
	];
	if (n.snapMargins) {
		let t = Ze(e);
		r.push(t.x, t.x + t.width), i.push(t.y, t.y + t.height);
	}
	if (n.snapElements) for (let a of e.elements) {
		if (t.has(a.id) || !a.visible) continue;
		let e = Fe(a, n.elements);
		r.push(e.x, e.x + e.width / 2, e.x + e.width), i.push(e.y, e.y + e.height / 2, e.y + e.height);
	}
	if (n.snapGuides) for (let t of e.guides) t.orientation === "vertical" ? r.push(t.position) : i.push(t.position);
	return {
		h: i,
		v: r
	};
}
function Xf(e, t, n) {
	let r = null;
	for (let i of e) for (let e of t) {
		let t = Math.abs(e - i);
		t <= n && (!r || t < r.dist) && (r = {
			delta: e - i,
			dist: t,
			line: e
		});
	}
	return r;
}
function Zf(e, t) {
	return !t.snapGrid || t.gridSize <= 0 ? 0 : Math.round(e / t.gridSize) * t.gridSize - e;
}
function Qf(e, t, n, r, i) {
	let { h: a, v: o } = Yf(t, n, r), s = i === "y" ? null : Xf([
		e.x,
		e.x + e.width / 2,
		e.x + e.width
	], o, r.threshold), c = i === "x" ? null : Xf([
		e.y,
		e.y + e.height / 2,
		e.y + e.height
	], a, r.threshold), l = s?.delta ?? 0, u = c?.delta ?? 0, d = s ? [s.line] : [], f = c ? [c.line] : [];
	return !s && i !== "y" && (l = Zf(e.x, r)), !c && i !== "x" && (u = Zf(e.y, r)), {
		dx: l,
		dy: u,
		hLines: f,
		vLines: d
	};
}
function $f(e, t, n, r, i) {
	let { h: a, v: o } = Yf(n, r, i), s = e === null ? null : Xf([e], o, i.threshold), c = t === null ? null : Xf([t], a, i.threshold);
	return {
		dx: s?.delta ?? (e === null ? 0 : Zf(e, i)),
		dy: c?.delta ?? (t === null ? 0 : Zf(t, i)),
		hLines: c ? [c.line] : [],
		vLines: s ? [s.line] : []
	};
}
function ep({ hLines: e, vLines: t }, n) {
	return {
		h: e.filter((e) => ce(e) === n.y),
		v: t.filter((e) => ce(e) === n.x)
	};
}
function tp(e, t, n, r) {
	let { h: i, v: a } = Yf(t, n, r), o = Xf([e.x], a, r.threshold), s = Xf([e.y], i, r.threshold);
	return {
		hLines: s ? [s.line] : [],
		vLines: o ? [o.line] : [],
		x: ce(e.x + (o?.delta ?? Zf(e.x, r))),
		y: ce(e.y + (s?.delta ?? Zf(e.y, r)))
	};
}
function np(e, t) {
	let n = /* @__PURE__ */ new Set();
	function r(r) {
		return tp(r, e.canvas.getPage(t.id) ?? t, n, {
			elements: ai(e),
			gridSize: e.view.settings.gridSize,
			snapElements: e.view.settings.snapToElements,
			snapGrid: e.view.settings.snapToGrid,
			snapGuides: e.view.settings.snapToGuides,
			snapMargins: e.view.settings.snapToMargins,
			threshold: Jf(e.view.zoom)
		});
	}
	function i(n, i) {
		let o = r(a(n)), s = a(o), c = i ? i(s) : s;
		return e.view.setSnapLines({
			...ep(o, c),
			pageId: t.id
		}), c;
	}
	function a(e) {
		return {
			x: x(e.x, 0, t.width),
			y: x(e.y, 0, t.height)
		};
	}
	function o() {
		e.view.setSnapLines({
			h: [],
			pageId: "",
			v: []
		});
	}
	return {
		clearSnapLines: o,
		snapEnd: i,
		snapPoint: r
	};
}
function rp(e, t, n, r, i) {
	let a = i.elements, o = a.getCreatable(n);
	if (!o) return;
	let s = t.currentTarget, c = e.view.originOf(r.id);
	if (!c) return;
	let l = (e) => $r(c, e), u = e.view.zoom, d = ii(e).contentMmFromClient(t.clientX, t.clientY, u), { clearSnapLines: f, snapEnd: p, snapPoint: m } = np(e, r), h = m({
		x: x(l(d).x, 0, r.width),
		y: x(l(d).y, 0, r.height)
	}), g = x(h.x, 0, r.width), _ = x(h.y, 0, r.height), v = {
		x: g,
		y: _
	}, y = !1, b = () => {};
	function S() {
		y = !0, b(), f(), e.element.cancelDraft();
	}
	function C(t) {
		let r = Uf(e, t);
		function o() {
			a.getCreatable(n) || (y = !0, r.cancel());
		}
		b = i.events.on("elements:changed", o), o();
	}
	let w = o.pointBased;
	if (w) {
		let i = (t) => {
			e.element.draftElement || e.element.setDraft(e.element.createToolElement(n), r.id);
			let i = e.element.draftElement;
			i && e.element.updateDraft(Ae(i, t));
		};
		C({
			onCancel: S,
			onEnd(t, r) {
				if (b(), !y) {
					if (f(), !r) {
						if (!e.view.settings.clickToCreate) return;
						let t = {
							x: g + o.defaultSize.width,
							y: _
						};
						i(w.createPoints(v, t));
					}
					e.element.commitDraft() && ei(e, n);
				}
			},
			onMove(t, n) {
				if (y) return;
				let r = ii(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), a = p(l(r), (t) => n ? le(v, t) : pe(v, t, Jf(e.view.zoom)));
				i(w.createPoints(v, a));
			},
			pointerId: t.pointerId,
			startClient: {
				x: t.clientX,
				y: t.clientY
			},
			startPoint: d,
			tag: "create",
			target: s,
			threshold: 3,
			trackShift: !0
		});
		return;
	}
	let T = (t, i, a, o) => {
		if (e.element.draftElement) e.element.updateDraft({
			height: ce(Math.max(o, 1)),
			width: ce(Math.max(a, 1)),
			x: ce(t),
			y: ce(i)
		});
		else {
			let s = e.element.createToolElement(n);
			Object.assign(s, {
				height: ce(Math.max(o, 1)),
				width: ce(Math.max(a, 1)),
				x: ce(t),
				y: ce(i)
			}), e.element.setDraft(s, r.id);
		}
	};
	C({
		onCancel: S,
		onEnd(t, i) {
			if (b(), !y) {
				if (f(), !i) {
					if (!e.view.settings.clickToCreate) return;
					let t = e.element.createToolElement(n);
					t.x = ce(x(g - t.width / 2, 0, Math.max(0, r.width - t.width))), t.y = ce(x(_ - t.height / 2, 0, Math.max(0, r.height - t.height))), e.element.setDraft(t, r.id);
				}
				e.element.commitDraft(i ? v : void 0) && ei(e, n);
			}
		},
		onMove(t) {
			if (y) return;
			let n = ii(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), r = p(l(n));
			T(Math.min(g, r.x), Math.min(_, r.y), Math.abs(r.x - g), Math.abs(r.y - _));
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: d,
		tag: "create",
		target: s,
		threshold: 3
	});
}
function ip(e, t) {
	let n = new Map(t.elements.map((e) => [e.id, A(e)])), r = /* @__PURE__ */ new Set();
	return (t) => {
		let i = [];
		for (let e of r) {
			let t = n.get(e);
			t && i.push({
				geometry: t,
				id: e
			});
		}
		let a = e.element.updateMany(t, { transient: !0 }, i);
		return r = new Set(a.map((e) => e.id)), a;
	};
}
function ap(e, t, n, r, i = {}) {
	let a = t.shiftKey, o = i.selectOnClick === !1 ? e.selection.has(n) : e.selection.targetIds.includes(n), s = i.selectOnClick !== !1 && !o && !a && e.selection.has(n), c = i.selectOnClick !== !1 && o, l = c && !a && !t.altKey && e.selection.units.length > 1;
	!o && !s && e.selection.set([n], a);
	let u = t.currentTarget, d = ii(e).contentMmFromClient(t.clientX, t.clientY, e.view.zoom), f = e.selection.unlockedNodes, p = f.map((e) => ({
		geometry: A(e),
		id: e.id
	}));
	if (p.length === 0) return;
	let m = p, h = ai(e), g = m.map((e) => e.id), _ = [...e.selection.targetIds], v = new Map((e.canvas.getPage(r.id) ?? r).elements.map((e) => [e.id, e])), y = [], b = Ue(f.map((e) => v.get(e.id) ?? e), h);
	if (!b) return;
	let x = new Set(p.map((e) => e.id)), S, C = ip(e, r);
	function w(t, n) {
		if (y.length > 0 && !t.event.altKey) {
			let t = y.flatMap((t, n) => {
				let r = e.element.get(t), i = m[n];
				return !r || !i ? [] : [{
					id: i.id,
					patch: A(r)
				}];
			});
			e.element.removeIds(y, { transient: !0 }), C(t), e.selection.setTargets(_);
		}
		n && (e.view.setSnapLines({
			h: [],
			pageId: "",
			v: []
		}), e.history.commit());
	}
	Uf(e, {
		onCancel: w,
		onEnd(t, r) {
			w(t, r), r || (s ? e.selection.set([n]) : c && a ? e.selection.set([n], !0) : l && (e.selection.setKeyId(n), e.view.updateAlignPanel({ target: "key" })), i.onClick?.());
		},
		onMove(n, i) {
			if (n.event.altKey && y.length === 0) {
				C(m.map(({ geometry: e, id: t }) => ({
					id: t,
					patch: e
				}))), y = e.element.duplicate(g, 0, { transient: !0 }), p = y.flatMap((e, t) => {
					let n = m[t];
					return n ? [{
						geometry: n.geometry,
						id: e
					}] : [];
				});
				for (let e of y) x.add(e);
				C = ip(e, r);
			}
			let a = ii(e).contentMmFromClient(n.event.clientX, n.event.clientY, e.view.zoom);
			if (!i) S = void 0;
			else if (!S) {
				let e = n.event.clientX - t.clientX, r = n.event.clientY - t.clientY;
				(e || r) && (S = Math.abs(e) >= Math.abs(r) ? "x" : "y");
			}
			let o = S === "y" ? 0 : a.x - n.startPoint.x, s = S === "x" ? 0 : a.y - n.startPoint.y, c = {
				height: b.height,
				width: b.width,
				x: b.x + o,
				y: b.y + s
			}, l = Qf(c, e.canvas.getPage(r.id) ?? r, x, {
				elements: h,
				gridSize: e.view.settings.gridSize,
				snapElements: e.view.settings.snapToElements,
				snapGrid: e.view.settings.snapToGrid,
				snapGuides: e.view.settings.snapToGuides,
				snapMargins: e.view.settings.snapToMargins,
				threshold: Jf(e.view.zoom)
			}, S), u = o + l.dx, d = s + l.dy;
			C(p.map((e) => ({
				id: e.id,
				patch: ne(e.geometry, u, d)
			})));
			let f = e.canvas.getPage(r.id), _ = Ue(e.selection.unlockedNodes.map((e) => f?.elements.find((t) => t.id === e.id) ?? e), h);
			e.view.setSnapLines({
				h: _ && Math.abs(_.y - (c.y + l.dy)) < .02 ? l.hLines : [],
				pageId: r.id,
				v: _ && Math.abs(_.x - (c.x + l.dx)) < .02 ? l.vLines : []
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: d,
		tag: "move",
		target: u,
		threshold: 2,
		trackShift: !0
	});
}
async function op(e, t, n, r) {
	let i = e.elements.list().find((e) => e.fileDrop?.accepts(t));
	if (!i?.fileDrop) return;
	let a = e.store(), o = a.document.data, s = await i.fileDrop.create({
		file: t,
		imageLoadTimeoutMs: a.config.data.rendering.imageLoadTimeoutMs,
		page: n,
		point: r
	}), c = a.page.has(n.id) || a.template.isContainer(n.id);
	a.document.data === o && c && e.elements.get(i.type) === i && a.element.add(i.type, {
		...s,
		props: {
			...i.createProps(),
			...s.props
		}
	}, n.id);
}
function sp(e, t, n = 0) {
	return {
		transform: `scale(${e / de}) translateY(calc(-100% - ${n}px))`,
		transformOrigin: `top ${t}`
	};
}
var cp = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "variable-text-canvas-editor",
	props: /*@__PURE__*/ be({
		elementId: {},
		pxPerMm: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ be(["leave"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		Yr((e) => ({ e2497b78: c.value }));
		let r = X(), i = n, a = e, o = d(e, "modelValue"), s = F(), c = O(() => de / a.pxPerMm);
		function l(e) {
			s.value?.focusEnd(e);
		}
		return t({ focusEnd: l }), (t, n) => (W(), V(Tr, {
			ref_key: "fieldRef",
			ref: s,
			modelValue: o.value,
			"onUpdate:modelValue": n[0] ||= (e) => o.value = e,
			"data-part": "variable-text-canvas-editor",
			"actions-style": T(sp)(e.pxPerMm, "right"),
			class: R(T(r)("variable-text-canvas-editor")),
			"element-id": e.elementId,
			inline: "",
			multiline: "",
			onLeave: n[1] ||= (e) => i("leave")
		}, null, 8, [
			"modelValue",
			"actions-style",
			"class",
			"element-id"
		]));
	}
}), [["__scopeId", "data-v-793e56c8"]]), lp = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "inline-text-editor",
	props: /*@__PURE__*/ be({
		editPoint: {},
		elementId: {},
		pxPerMm: {},
		variableText: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ be(["leave"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, r = t, i = d(e, "modelValue"), a = F(), o = F();
		function s() {
			let e = a.value?.$el.querySelector("textarea");
			if (e) {
				e.focus({ preventScroll: !0 });
				let t = e.value.length;
				e.setSelectionRange(t, t), e.scrollTop = e.scrollHeight;
			} else o.value?.focusEnd(n.editPoint);
		}
		return qe(s), (t, n) => {
			let s = pn;
			return e.variableText ? (W(), V(cp, {
				key: 0,
				ref_key: "variableRef",
				ref: o,
				modelValue: i.value,
				"onUpdate:modelValue": n[0] ||= (e) => i.value = e,
				"element-id": e.elementId,
				"px-per-mm": e.pxPerMm,
				onLeave: n[1] ||= (e) => r("leave")
			}, null, 8, [
				"modelValue",
				"element-id",
				"px-per-mm"
			])) : y((W(), V(s, {
				key: 1,
				ref_key: "textareaRef",
				ref: a,
				modelValue: i.value,
				"onUpdate:modelValue": n[2] ||= (e) => i.value = e,
				class: "absolute inset-0 h-full w-full",
				spellcheck: "false",
				onBlur: n[3] ||= (e) => r("leave")
			}, null, 8, ["modelValue"])), [[T(Yt), { spellcheck: "false" }]]);
		};
	}
}), [["__scopeId", "data-v-0b762b76"]]);
function up(e, t) {
	let n = {
		height: `${e.height * t}px`,
		left: "0px",
		top: "0px",
		transform: `translate3d(${e.x * t}px, ${e.y * t}px, 0)`,
		width: `${e.width * t}px`
	};
	return e.rotation && (n.transform += ` rotate(${e.rotation}deg)`), n;
}
var dp = [
	"data-element-id",
	"data-draft-frame",
	"data-interaction-disabled"
], fp = {
	key: 1,
	"data-part": "preview-placeholder",
	class: "pointer-events-none absolute inset-0 outline outline-1 outline-dashed outline-ink/50 -outline-offset-1",
	"aria-hidden": "true"
}, pp = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "element-renderer",
	props: {
		isDraft: { type: Boolean },
		node: {},
		page: {},
		pxPerMm: {},
		readOnly: { type: Boolean }
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), a = Gt(() => n.node.type), o = O(() => dr(r.elements, a.value)), c = O(() => i.selection.editingId === n.node.id), l = O(() => Array.isArray(n.node.points) && n.node.points.length > 0), u = O(() => !n.node.locked && !n.isDraft && !n.readOnly && (i.view.activeTool === "select" || i.selection.has(n.node.id) || Qr(i.view.activeTool, n.node.type, i.view.settings.previewWithData, r.elements))), d = O(() => u.value && i.selection.hoverId === n.node.id && i.view.activeTool === "select"), f = O(() => i.selection.has(n.node.id)), p = nn((e) => {
			let t = ve(n.node, e);
			return {
				height: `${t.height * n.pxPerMm}px`,
				left: `${(t.x - n.node.x) * n.pxPerMm}px`,
				top: `${(t.y - n.node.y) * n.pxPerMm}px`,
				width: `${t.width * n.pxPerMm}px`
			};
		}), m = O(() => {
			let e = { ...up(n.node, n.pxPerMm) };
			return n.node.opacity < 1 && (e.opacity = String(n.node.opacity)), e;
		}), h = O(() => {
			let e = [];
			return n.isDraft ? e.push("z-canvas-draft") : !n.readOnly && c.value ? e.push("z-canvas-content-editing") : e.push("z-canvas-content-node"), n.isDraft && !l.value && e.push(t("element-draft-frame")), u.value ? l.value && o.value ? e.push("pointer-events-none") : e.push(i.view.activeTool === "hand" ? "cursor-grab" : "cursor-move") : e.push(t("element-interaction-disabled"), "pointer-events-none"), e;
		}), g = F(), _ = F(""), v = F(), y = "", b, x = O(() => ({
			...a.value?.inlineEditable?.style?.(n.node, n.pxPerMm),
			background: "transparent"
		}));
		function S(e) {
			u.value && e.button === 0 && !c.value && i.view.activeTool !== "hand" && (e.stopPropagation(), i.scope.activate(n.page.id), ap(i, e, n.node.id, n.page));
		}
		function C(e) {
			u.value && (i.view.activeTool === "select" || Qr(i.view.activeTool, n.node.type, i.view.settings.previewWithData, r.elements)) && a.value?.inlineEditable && !i.view.settings.previewWithData && ee({
				clientX: e.clientX,
				clientY: e.clientY
			});
		}
		function w(e) {
			u.value && (i.scope.activate(n.page.id), i.selection.has(n.node.id) || i.selection.set([n.node.id]), i.ui.openContextMenu(e.clientX, e.clientY, j()));
		}
		function E() {
			u.value && i.view.activeTool === "select" && i.selection.setHoverId(n.node.id);
		}
		function D() {
			i.selection.hoverId === n.node.id && i.selection.setHoverId(null);
		}
		function ee(e) {
			let t = a.value?.inlineEditable, r = i.element.get(n.node.id);
			t && r && t.enabled?.(r) !== !1 && (b = r, v.value = e, y = t.read(r), _.value = y, i.selection.setEditingId(n.node.id));
		}
		function te() {
			b = void 0, _.value = y, i.selection.setEditingId(null);
		}
		function k() {
			let e = b;
			if (b = void 0, !e || i.element.get(e.id) !== e) return;
			let t = _.value;
			if (t === y) return;
			let n = a.value?.inlineEditable;
			n && i.element.update(e.id, n.write(e, t));
		}
		function A() {
			k(), c.value && i.selection.setEditingId(null);
		}
		function j() {
			function e(e, ...t) {
				r.commands.dispatch(e, ...t);
			}
			let t = i.selection.units.length > 1 ? [wn(), ...Kn(r.commands, [{
				args: [n.node.id],
				id: "element.setKeyObject"
			}, "element.clearKeyObject"], e)] : [];
			return [
				...Kn(r.commands, [
					"element.openSettings",
					"edit.copy",
					"edit.cut",
					"edit.delete"
				], e),
				...t,
				wn(),
				...M(),
				wn(),
				...Kn(r.commands, [
					"element.bringFront",
					"element.bringForward",
					"element.sendBackward",
					"element.sendBack"
				], e),
				wn(),
				...Kn(r.commands, [
					{
						args: [n.node.id],
						id: "elementGroup.toggleIsolation"
					},
					"element.toggleLock",
					"element.toggleVisibility",
					"edit.duplicate"
				], e)
			];
		}
		function M() {
			function e(e, ...t) {
				r.commands.dispatch(e, ...t);
			}
			let t = i.followBlock.selected;
			if (t) return Kn(r.commands, [{
				args: [t.id],
				id: "data.editFollow"
			}, { id: "data.removeFollowMembers" }], e);
			if (i.followBlock.getByElements(i.selection.ids).length > 0) return Kn(r.commands, ["data.removeFollowMembers", "data.joinFollow"], e);
			let n = i.repeatGroup.selected;
			if (n) return Kn(r.commands, [{
				args: [n.id],
				id: "data.editRepeatGroup",
				label: J("designer.elementRenderer.repeatGroupSettingsLabel", { groupName: n.name })
			}, {
				args: [n.id],
				id: "data.removeRepeatGroup"
			}], e);
			let a = i.repeatGroup.getByElements(i.selection.ids)[0];
			return a && i.selection.ids.length === 1 ? Kn(r.commands, [{
				args: [a.id],
				id: "data.editRepeatGroup",
				label: J("designer.elementRenderer.memberGroupSettingsLabel", { groupName: a.name })
			}, {
				args: [a.id],
				id: "data.removeRepeatGroup"
			}], e) : Kn(r.commands, [
				"data.createRepeat",
				"data.createFollow",
				"data.joinFollow"
			], e);
		}
		return mr([{
			run: te,
			shortcut: "Escape"
		}, {
			run: A,
			shortcut: "Ctrl+Enter"
		}], {
			enabled: c,
			isolate: !0,
			target: g
		}), G(c, (e) => {
			e ? ee() : k();
		}), (n, r) => e.node.visible ? (W(), P("div", {
			key: 0,
			"data-element-id": e.node.id,
			"data-component": "element-renderer",
			"data-draft-frame": e.isDraft && !l.value,
			"data-interaction-disabled": !u.value,
			class: R(["absolute", h.value]),
			style: K(m.value),
			onPointerdown: S,
			onDblclick: $(C, ["stop"]),
			onContextmenu: $(w, ["stop", "prevent"]),
			onPointerenter: E,
			onPointerleave: D
		}, [
			o.value && !c.value ? (W(), V(s(o.value), {
				key: 0,
				node: e.node,
				page: e.page,
				"px-per-mm": e.pxPerMm,
				hovered: d.value,
				selected: f.value
			}, null, 8, [
				"node",
				"page",
				"px-per-mm",
				"hovered",
				"selected"
			])) : T(a) && !c.value && (!e.isDraft || l.value) ? (W(), P("div", fp)) : B("", !0),
			c.value ? (W(), P("div", {
				key: 2,
				ref_key: "editHostRef",
				ref: g,
				class: "absolute inset-0",
				onPointerdown: r[1] ||= $(() => {}, ["stop"]),
				onDblclick: r[2] ||= $(() => {}, ["stop"])
			}, [q(lp, {
				modelValue: _.value,
				"onUpdate:modelValue": r[0] ||= (e) => _.value = e,
				"edit-point": v.value,
				"element-id": e.node.id,
				"variable-text": T(a)?.inlineEditable?.variableText,
				"px-per-mm": e.pxPerMm,
				style: K(x.value),
				onLeave: A
			}, null, 8, [
				"modelValue",
				"edit-point",
				"element-id",
				"variable-text",
				"px-per-mm",
				"style"
			])], 544)) : B("", !0),
			d.value && !l.value && !f.value ? (W(), P("div", {
				key: 3,
				"data-test-part": "element-renderer__hover",
				class: R(["pointer-events-none absolute outline outline-1 outline-accent/60 -outline-offset-1", T(t)("element-renderer__hover")]),
				style: K(T(p))
			}, null, 6)) : B("", !0)
		], 46, dp)) : B("", !0);
	}
}), [["__scopeId", "data-v-86ffc629"]]);
function mp(e, t) {
	return {
		left: `${e.x * t}px`,
		top: `${e.y * t}px`,
		...sp(t, "left", 2)
	};
}
var hp = [
	"aria-expanded",
	"aria-disabled",
	"aria-controls",
	"aria-label",
	"title"
], gp = ["id"], _p = /* @__PURE__ */ h({
	__name: "follow-overflow-badge",
	props: {
		blocks: {},
		bounds: {},
		pxPerMm: {},
		targetName: {}
	},
	emits: ["groupContextMenu"],
	setup(e, { emit: t }) {
		let n = X(), r = e, i = t, o = Q(), s = F(), c = F(), l = F(!1), u = Le(), { popupProps: d } = zt(() => ({
			onVisibleChange: x,
			visible: l.value
		})), f = O(() => {
			let [e] = r.blocks;
			return r.blocks.length === 1 && e ? J("designer.followBlock.overflowSelect", { name: e.name }) : J("designer.followBlock.overflowCount", {
				count: r.blocks.length,
				target: r.targetName
			});
		}), p = O(() => Kn(o.commands, r.blocks.map((e) => ({
			args: [e.id],
			id: "data.selectFollow",
			label: e.name
		})), g)), m = O(() => {
			let [e] = p.value;
			return r.blocks.length === 1 && e?.type === "item" ? e : void 0;
		}), h = O(() => {
			let { bounds: e, pxPerMm: t } = r;
			return {
				"--follow-target-right": `${(e.x + e.width) * t}px`,
				"--follow-target-top": `${e.y * t}px`
			};
		});
		function g(e, ...t) {
			o.commands.dispatch(e, ...t);
		}
		function _() {
			let e = m.value;
			e && !e.disabled && e.action();
		}
		function v(e) {
			let t = c.value?.querySelector("button:not(:disabled)");
			t && (e.preventDefault(), t.focus({ preventScroll: !0 }));
		}
		function y() {
			l.value = !1, s.value?.focus({ preventScroll: !0 });
		}
		function b(e) {
			y(), e.action();
		}
		function x(e) {
			l.value = e && r.blocks.length > 1;
		}
		function S(e) {
			let t = o.store(), n = r.blocks.filter((e) => e.elementIds.every((e) => t.selection.has(e))), a = r.blocks.length === 1 ? r.blocks : n, [s] = a.length === 1 ? a : [];
			s ? (l.value = !1, i("groupContextMenu", e, s)) : x(!0);
		}
		return mr([{
			run: y,
			shortcut: "Escape"
		}, {
			preventDefault: !1,
			run: v,
			shortcut: ["Tab", "ArrowDown"]
		}], {
			enabled: l,
			isolate: !0,
			target: s
		}), mr([{
			run: y,
			shortcut: "Escape"
		}], {
			enabled: l,
			isolate: !0,
			target: c
		}), G(() => r.blocks.length, (e) => {
			e < 2 && (l.value = !1);
		}), (t, r) => {
			let i = gr;
			return W(), P("div", {
				class: "pointer-events-none absolute top-[clamp(0px,calc(var(--follow-target-top)+var(--spacing)),calc(100%-var(--follow-badge-height)))] right-[max(0px,calc(100%-var(--follow-target-right)+var(--spacing)))] left-0 z-canvas-repeat-label flex justify-end-safe [--follow-badge-height:calc(var(--spacing)*4.5)]",
				style: K(h.value)
			}, [q(i, Se(T(d), {
				trigger: "click",
				placement: "bottom-right",
				"destroy-on-close": "",
				disabled: e.blocks.length < 2
			}), {
				content: I(() => [a("div", {
					id: T(u),
					ref_key: "picker",
					ref: c,
					"data-component": "follow-overlay__overflow-picker",
					class: "max-h-56 w-40 overflow-auto wrap-anywhere"
				}, [q(Vo, {
					items: p.value,
					onSelect: b
				}, null, 8, ["items"])], 8, gp)]),
				default: I(() => [a("button", {
					ref_key: "trigger",
					ref: s,
					"data-component": "follow-overlay__overflow-badge",
					class: R([T(n)("follow-overlay__overflow-badge"), "pointer-events-auto flex h-(--follow-badge-height) min-w-7 shrink-0 items-center justify-center gap-0.5 rounded-sm border border-warning/50 bg-warning-surface px-0.5 text-caption font-semibold leading-none text-warning tabular-nums hover:border-warning focus-visible:outline-2 focus-visible:outline-warning"]),
					type: "button",
					"aria-expanded": e.blocks.length > 1 ? l.value : void 0,
					"aria-disabled": e.blocks.length === 1 && (!m.value || m.value.disabled) ? !0 : void 0,
					"aria-controls": l.value ? T(u) : void 0,
					"aria-label": f.value,
					title: l.value ? void 0 : f.value,
					onPointerdown: r[0] ||= $(() => {}, ["stop"]),
					onClick: $(_, ["stop"]),
					onDblclick: r[1] ||= $(() => {}, ["stop"]),
					onContextmenu: $(S, ["stop", "prevent"])
				}, [q(Y, {
					name: "warning",
					class: "h-3 w-3 shrink-0"
				}), z(" " + H(e.blocks.length), 1)], 42, hp)]),
				_: 1
			}, 16, ["disabled"])], 4);
		};
	}
}), vp = [
	"title",
	"onPointerdown",
	"onContextmenu"
], yp = { class: "min-w-0 truncate whitespace-nowrap" }, bp = /* @__PURE__ */ h({
	__name: "follow-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), r = e, i = Q(), o = nn((e) => i.store().followBlock.getByPage(r.page.id).filter((e) => e.visible !== !1 && (!i.store().elementGroup.isolatedIds || e.elementIds.some((e) => i.store().elementGroup.isolatedIds?.has(e)))).map((t) => {
			let a = n(i.store().document.data, t.pageId, t.target), o = new Set(a?.elementIds ?? []);
			return {
				block: t,
				...Zl(r.page, t, e),
				targetName: a?.name ?? J("designer.followBlock.missingTarget"),
				targetNodes: r.page.elements.filter((e) => o.has(e.id) && i.store().selection.isVisible(e))
			};
		})), s = nn((e) => {
			let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
			for (let { block: i, overflow: a, targetName: s, targetNodes: c } of o.value) {
				if (!a) continue;
				let o = Re(i.target);
				if (n.has(o)) continue;
				let l = t.get(o);
				if (l) {
					l.blocks.push(i);
					continue;
				}
				let u = Ql(c, r.page, e);
				u ? t.set(o, {
					blocks: [i],
					bounds: u,
					name: s
				}) : n.add(o);
			}
			return [...t.entries()];
		});
		function c(e) {
			return e.elementIds.some((e) => i.store().selection.has(e));
		}
		function l(e) {
			function t(e, ...t) {
				i.commands.dispatch(e, ...t);
			}
			return Kn(i.commands, [{
				args: [e.id],
				id: "data.editFollow",
				label: J("designer.followBlock.groupSettingsTitle")
			}, {
				args: [e.id],
				id: "data.removeFollow",
				label: J("designer.followBlock.cancelGroupTitle")
			}], t);
		}
		function u(e, t) {
			e.preventDefault(), e.stopPropagation(), i.store().ui.openContextMenu(e.clientX, e.clientY, l(t));
		}
		function d(e, t) {
			if (e.button !== 0 || i.store().view.activeTool !== "select") return;
			let n = i.store();
			if (n.element.getMany(t.elementIds).some(n.selection.isLocked)) return;
			n.scope.activate(r.page.id), n.selection.setTargets([Je("followBlock", t.id)]);
			let a = t.elementIds[0];
			a && ap(n, e, a, r.page, { selectOnClick: !1 });
		}
		return (n, r) => (W(), P(L, null, [(W(!0), P(L, null, U(T(o), ({ block: n, bounds: i, targetName: o, targetNodes: s }) => (W(), P(L, { key: n.id }, [
			i ? (W(), P("div", {
				key: 0,
				class: R(["pointer-events-none absolute border-dashed", [T(t)("follow-overlay__bounds"), c(n) ? "z-canvas-selection-member border-2 border-accent" : "z-canvas-repeat border border-follow/60"]]),
				style: K({
					left: `${i.x * e.pxPerMm}px`,
					top: `${i.y * e.pxPerMm}px`,
					width: `${i.width * e.pxPerMm}px`,
					height: `${i.height * e.pxPerMm}px`
				})
			}, null, 6)) : B("", !0),
			(W(!0), P(L, null, U(c(n) ? s : [], (t) => (W(), P("div", {
				key: t.id,
				class: "pointer-events-none absolute z-canvas-repeat outline outline-2 outline-warning",
				style: K({
					left: `${t.x * e.pxPerMm}px`,
					top: `${t.y * e.pxPerMm}px`,
					width: `${t.width * e.pxPerMm}px`,
					height: `${t.height * e.pxPerMm}px`,
					transform: `rotate(${t.rotation}deg)`
				})
			}, null, 4))), 128)),
			i ? (W(), P("div", {
				key: 1,
				class: R(["cursor-move absolute z-canvas-repeat-label flex h-4.5 max-w-90 items-center gap-1 rounded-sm bg-follow px-1.5 text-caption text-on-follow", T(t)("follow-overlay__badge")]),
				style: K(T(mp)(i, e.pxPerMm)),
				title: `${n.name} · ${T(J)("designer.followBlock.targetBadge", { name: o })} — ${T(J)("designer.followBlock.selectGroupTitle")}`,
				onPointerdown: $((e) => d(e, n), ["stop"]),
				onClick: r[0] ||= $(() => {}, ["stop"]),
				onContextmenu: $((e) => u(e, n), ["stop", "prevent"])
			}, [q(Y, {
				name: "link",
				class: "h-3 w-3 shrink-0"
			}), a("span", yp, H(T(J)("designer.followBlock.groupBadge", {
				group: n.name,
				target: o
			})), 1)], 46, vp)) : B("", !0)
		], 64))), 128)), (W(!0), P(L, null, U(T(s), ([t, n]) => (W(), V(_p, {
			key: t,
			blocks: n.blocks,
			bounds: n.bounds,
			"px-per-mm": e.pxPerMm,
			"target-name": n.name,
			onGroupContextMenu: u
		}, null, 8, [
			"blocks",
			"bounds",
			"px-per-mm",
			"target-name"
		]))), 128))], 64));
	}
});
function xp(e, t, n, r, i = {}) {
	if (e.view.settings.guidesLocked) return;
	let a = t.currentTarget, o = e.view.originOf(n.id);
	if (!o) return;
	let s = e.view.zoom, c = r.orientation === "horizontal", l = c ? n.height : n.width;
	e.view.setDraggingGuide({
		guideId: r.id,
		pageId: n.id
	}), Uf(e, {
		onEnd(t, a) {
			if (e.view.setDraggingGuide(null), i.discardIfUnmoved && !a) {
				e.guide.remove(n.id, r.id, { transient: !0 });
				return;
			}
			let o = e.guide.get(n.id, r.id);
			o && (o.position < 0 || o.position > l) ? e.guide.remove(n.id, r.id, { transient: !0 }) : o && e.guide.move(n.id, r.id, x(o.position, 0, l), { transient: !0 }), e.history.commit();
		},
		onMove(t) {
			let i = ii(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), a = $r(o, i), s = c ? a.y : a.x;
			t.event.shiftKey && e.view.settings.gridSize > 0 && (s = Math.round(s / e.view.settings.gridSize) * e.view.settings.gridSize), e.guide.move(n.id, r.id, s, { transient: !0 });
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: ii(e).contentMmFromClient(t.clientX, t.clientY, s),
		tag: "guide",
		target: a,
		threshold: 1
	});
}
var Sp = {
	key: 0,
	class: "pointer-events-none absolute inset-0 z-canvas-guide overflow-hidden"
}, Cp = [
	"data-guide-id",
	"title",
	"onPointerdown",
	"onDblclick",
	"onContextmenu"
], wp = /* @__PURE__ */ h({
	__name: "guides-layer",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = Q().store(), { commands: r } = Q();
		function i(e) {
			let r = n.view.draggingGuide, i = n.view.settings.guidesLocked;
			return {
				"cursor-default": i,
				"cursor-ew-resize": !i && e.orientation === "vertical",
				"cursor-ns-resize": !i && e.orientation === "horizontal",
				invisible: r?.pageId === t.page.id && r.guideId === e.id
			};
		}
		function o(e, r) {
			n.view.activeTool === "hand" || n.view.settings.guidesLocked || e.button === 0 && (e.preventDefault(), e.stopPropagation(), n.scope.activate(t.page.id), n.selection.selectGuide(r.id), xp(n, e, t.page, r));
		}
		function s(e) {
			l("guide.edit", t.page.id, e.id);
		}
		function c(e, i) {
			n.view.settings.guidesLocked || (e.preventDefault(), e.stopPropagation(), n.scope.activate(t.page.id), n.selection.selectGuide(i.id), n.ui.openContextMenu(e.clientX, e.clientY, Kn(r, [{
				args: [t.page.id, i.id],
				id: "guide.edit"
			}, {
				args: [t.page.id, i.id],
				id: "guide.delete"
			}], l)));
		}
		function l(e, ...t) {
			r.dispatch(e, ...t);
		}
		function u(e) {
			return e.orientation === "horizontal" ? {
				height: "7px",
				left: "0",
				right: "0",
				top: `${e.position * t.pxPerMm - 3}px`
			} : {
				bottom: "0",
				left: `${e.position * t.pxPerMm - 3}px`,
				top: "0",
				width: "7px"
			};
		}
		function d(e) {
			return e.orientation === "horizontal" ? {
				height: "1px",
				left: "0",
				right: "0",
				top: "3px"
			} : {
				bottom: "0",
				left: "3px",
				top: "0",
				width: "1px"
			};
		}
		return (t, r) => T(n).view.settings.showGuides ? (W(), P("div", Sp, [(W(!0), P(L, null, U(e.page.guides, (e) => (W(), P("div", {
			key: e.id,
			"data-guide-id": e.id,
			class: R(["pointer-events-auto absolute", i(e)]),
			style: K(u(e)),
			title: T(n).view.settings.guidesLocked ? T(J)("designer.guidesLayer.lockedHint") : T(J)("designer.guidesLayer.interactionHint"),
			onPointerdown: (t) => o(t, e),
			onDblclick: (t) => s(e),
			onContextmenu: (t) => c(t, e)
		}, [a("div", {
			class: R(["absolute", T(n).selection.selectedGuideId === e.id ? "bg-accent" : "bg-guide/80"]),
			style: K(d(e))
		}, null, 6)], 46, Cp))), 128))])) : B("", !0);
	}
}), Tp = /* @__PURE__ */ h({
	__name: "marquee-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = Q().store(), r = O(() => {
			let e = n.view.marquee;
			return e && e.pageId === t.page.id ? e.rect : null;
		});
		return (t, n) => r.value ? (W(), P("div", {
			key: 0,
			class: "pointer-events-none absolute z-canvas-marquee border border-accent bg-accent/10",
			style: K({
				left: `${r.value.x * e.pxPerMm}px`,
				top: `${r.value.y * e.pxPerMm}px`,
				width: `${r.value.width * e.pxPerMm}px`,
				height: `${r.value.height * e.pxPerMm}px`
			})
		}, null, 4)) : B("", !0);
	}
}), Ep = [
	"data-selected",
	"title",
	"onPointerdown",
	"onClick"
], Dp = { class: "max-w-40 truncate" }, Op = /* @__PURE__ */ h({
	__name: "repeat-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q().store(), i = nn((e) => r.repeatGroup.getByPage(n.page.id).filter((e) => e.visible !== !1 && (!r.elementGroup.isolatedIds || e.elementIds.some((e) => r.elementGroup.isolatedIds?.has(e)))).map((t) => ({
			bounds: Ue(r.repeatGroup.getMembers(t.id), e),
			group: t
		})));
		function o(e) {
			return e ? {
				height: `${e.height * n.pxPerMm}px`,
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				width: `${e.width * n.pxPerMm}px`
			} : { display: "none" };
		}
		function s(e) {
			return e ? mp(e, n.pxPerMm) : { display: "none" };
		}
		function c(e) {
			return r.repeatGroup.selected?.id === e.id;
		}
		function l(e) {
			r.selection.setTargets([Je("repeatGroup", e.id)]);
		}
		function u(e, t) {
			if (e.button !== 0 || r.view.activeTool !== "select" || r.repeatGroup.getMembers(t.id).some(r.selection.isLocked)) return;
			r.scope.activate(n.page.id), r.selection.setTargets([Je("repeatGroup", t.id)]);
			let i = t.elementIds[0];
			i && ap(r, e, i, n.page, { selectOnClick: !1 });
		}
		return (e, n) => (W(!0), P(L, null, U(T(i), ({ bounds: e, group: n }) => (W(), P(L, { key: n.id }, [a("div", {
			class: R(["pointer-events-none absolute z-canvas-repeat rounded-sm border border-dashed", c(n) ? "border-accent bg-accent/5" : "border-accent/40"]),
			style: K(o(e))
		}, null, 6), a("button", {
			"data-component": "repeat-overlay__label",
			"data-selected": c(n),
			type: "button",
			class: R(["absolute z-canvas-repeat-label flex h-4.5 cursor-move items-center gap-1 rounded-sm px-1.5 text-caption shadow-sm", [T(t)("repeat-overlay__label"), c(n) ? "repeat-overlay__label--selected bg-accent text-on-accent" : "bg-accent/85 text-on-accent hover:bg-accent"]]),
			style: K(s(e)),
			title: T(J)("designer.repeatOverlay.moveMembersTitle"),
			onPointerdown: $((e) => u(e, n), ["stop"]),
			onClick: $((e) => l(n), ["stop"])
		}, [
			q(Y, {
				name: "loop",
				class: "h-3 w-3"
			}),
			a("span", Dp, H(n.name), 1),
			a("span", {
				"data-component": "repeat-overlay__collection",
				class: R(["max-w-30 truncate opacity-80", T(t)("repeat-overlay__collection")])
			}, H(n.collection || T(J)("designer.repeatOverlay.unboundCollection")), 3)
		], 46, Ep)], 64))), 128));
	}
});
function kp(e, t, n, r, i) {
	let a = e.element.find(n), o = a?.node.points;
	if (!a || e.selection.isLocked(a.node) || !o) return;
	let s = a.node, c = t.currentTarget, l = e.view.originOf(i.id);
	if (!l) return;
	let u = e.view.zoom, d = ii(e).contentMmFromClient(t.clientX, t.clientY, u), f = o.map((e) => ({
		x: e.x,
		y: e.y
	})), p = ip(e, i), m = f[+(r === 0)] ?? f[r], h = /* @__PURE__ */ new Set([n]), g = {
		elements: ai(e),
		gridSize: e.view.settings.gridSize,
		snapElements: e.view.settings.snapToElements,
		snapGrid: e.view.settings.snapToGrid,
		snapGuides: e.view.settings.snapToGuides,
		snapMargins: e.view.settings.snapToMargins,
		get threshold() {
			return Jf(e.view.zoom);
		}
	}, _ = (e) => f.map((t, n) => n === r ? e : t);
	Uf(e, {
		onEnd(t, n) {
			e.view.setSnapLines({
				h: [],
				pageId: "",
				v: []
			}), n && e.history.commit();
		},
		onMove(t, r) {
			let a = ii(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), o = tp($r(l, a), e.canvas.getPage(i.id) ?? i, h, g), c = r && m ? le(m, o) : o, u = p([{
				id: n,
				patch: Ae(s, _(c))
			}]).some((e) => e.id === n);
			e.view.setSnapLines({
				...u ? {
					h: [],
					v: []
				} : ep(o, c),
				pageId: i.id
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: d,
		tag: "point-drag",
		target: c,
		threshold: 1,
		trackShift: !0
	});
}
function Ap(e, t, n) {
	let r = he[t.handle], i = null, a = null;
	r.u !== 0 && (i = r.u === 1 ? e.x + e.width : e.x), r.v !== 0 && (a = r.v === 1 ? e.y + e.height : e.y);
	let o = $f(i, a, t.page, t.excludeIds, {
		...t.snap,
		elements: t.elements ?? t.snap.elements
	}), s = e;
	if (i !== null && o.dx !== 0) {
		let t = r.u === 1 ? e.x : e.x + e.width, a = r.u === 1 ? Math.max(i + o.dx, t + n.width) : Math.min(i + o.dx, t - n.width);
		s = {
			...s,
			width: Math.abs(a - t),
			x: r.u === 1 ? t : a
		};
	}
	if (a !== null && o.dy !== 0) {
		let t = r.v === 1 ? e.y : e.y + e.height, i = r.v === 1 ? Math.max(a + o.dy, t + n.height) : Math.min(a + o.dy, t - n.height);
		s = {
			...s,
			height: Math.abs(i - t),
			y: r.v === 1 ? t : i
		};
	}
	return {
		hasVerticalSnap: a !== null && (o.hLines.length > 0 || t.snap.snapGrid && t.snap.gridSize > 0),
		hLines: o.hLines,
		rect: {
			height: ce(s.height),
			width: ce(s.width),
			x: ce(s.x),
			y: ce(s.y)
		},
		vLines: o.vLines
	};
}
function jp(e, t) {
	let n = xe(e), r = xe(t), i = D({
		x: n.x - r.x,
		y: n.y - r.y
	}, -e.rotation), a = t.width / e.width, o = t.height / e.height;
	function s(n) {
		let r = xe(n), s = n.width / a, c = n.height / o, l = D({
			x: i.x * (n.width / t.width),
			y: i.y * (n.height / t.height)
		}, e.rotation);
		return {
			height: c,
			width: s,
			x: r.x + l.x - s / 2,
			y: r.y + l.y - c / 2
		};
	}
	return {
		heightFactor: o,
		toNodeRect: s,
		widthFactor: a
	};
}
function Mp(e, t) {
	let n = st(e, t.elements), r = (t.elements ?? Te).get(e.type), i = De(e, t.elements), a = i === e ? void 0 : jp(e, i), o = a?.widthFactor ?? 1, s = a?.heightFactor ?? 1, c = r?.aspectRatio && r.aspectRatio * o / s, l = {
		height: n.height * s,
		width: n.width * o
	};
	return function(n, u, d = t.keepRatio) {
		let f = ye(i, e.rotation, t.handle, n, u, {
			aspectRatio: c,
			keepRatio: d,
			minHeight: l.height,
			minWidth: l.width
		}), p = e.rotation === 0 ? Ap(f, t, l) : {
			hasVerticalSnap: !1,
			hLines: [],
			rect: f,
			vLines: []
		};
		if (e.rotation === 0 && he[t.handle].v === 1 && !c && !d && !p.hasVerticalSnap && r?.snapResizeHeight) {
			let n = t.snap.threshold, i = r.snapResizeHeight({
				height: f.height / s,
				node: e,
				page: t.page,
				threshold: n,
				width: p.rect.width / o
			});
			if (i !== void 0) {
				let e = ce(i) * s;
				Number.isFinite(e) && e >= l.height && Math.abs(e - f.height) <= n && (p.rect.height = e);
			}
		}
		if ((c || d) && e.rotation === 0) {
			let e = he[t.handle];
			p.rect = ye(i, 0, t.handle, {
				x: u.x + e.u * (p.rect.width - i.width),
				y: u.y + e.v * (p.rect.height - i.height)
			}, u, {
				aspectRatio: c,
				keepRatio: d,
				minHeight: l.height,
				minWidth: l.width
			});
		}
		let m = a?.toNodeRect(p.rect) ?? p.rect, h = Qe(e, { ...m }, t.elements), g = he[t.handle];
		if (a) {
			let t = (h.width ?? m.width) - m.width, n = (h.height ?? m.height) - m.height, r = D({
				x: g.u * t * o / 2,
				y: g.v * n * s / 2
			}, e.rotation), i = a.toNodeRect({
				height: p.rect.height + n * s,
				width: p.rect.width + t * o,
				x: p.rect.x + r.x - t * o / 2,
				y: p.rect.y + r.y - n * s / 2
			});
			h.x = i.x, h.y = i.y;
		} else if (g.v === -1 && typeof h.height == "number") {
			let t = h.height - m.height, n = D({
				x: 0,
				y: -t / 2
			}, e.rotation);
			h.x = m.x + n.x, h.y = m.y + n.y - t / 2;
		}
		return {
			hLines: p.hLines,
			patches: [{
				id: e.id,
				patch: h
			}],
			vLines: p.vLines
		};
	};
}
function Np(e, t) {
	let n = Ue(e, t.elements);
	if (!n) return;
	let r = he[t.handle], i = {
		x: n.x + (1 - r.u) / 2 * n.width,
		y: n.y + (1 - r.v) / 2 * n.height
	}, a = Fp(e, t.elements);
	return function(r, o, s = t.keepRatio) {
		let c = Ap(ye(n, 0, t.handle, r, o, { minSize: 2 }), t, {
			height: 2,
			width: 2
		}), l = Pp(c.rect.width, n.width, a.x), u = Pp(c.rect.height, n.height, a.y);
		if (s) {
			let e = Math.max(l, u);
			l = Math.max(e, a.x), u = Math.max(e, a.y);
		}
		return {
			hLines: c.hLines,
			patches: e.map((e) => ({
				id: e.id,
				patch: Qe(e, p(e, i, l, u), t.elements)
			})),
			vLines: c.vLines
		};
	};
}
function Pp(e, t, n) {
	return Math.max(t > 0 ? e / t : 1, n);
}
function Fp(e, t = Te) {
	let n = 0, r = 0;
	for (let i of e) {
		let e = st(i, t);
		n = Math.max(n, i.width > 0 ? e.width / i.width : 0), r = Math.max(r, i.height > 0 ? e.height / i.height : 0);
	}
	return {
		x: n,
		y: r
	};
}
function Ip(e, t) {
	let n = e.map((e) => ({
		...e,
		...A(e)
	}));
	return n.length === 1 ? Mp(n[0], t) : Np(n, t);
}
function Lp(e, t, n, r) {
	return Rp(t, e.event.clientX, e.event.clientY, n, r);
}
function Rp(e, t, n, r, i) {
	let a = ii(e).contentMmFromClient(t, n, i);
	return $r(r, a);
}
function zp(e, t, n, r) {
	let i = e.canvas.getPage(r.id) ?? r, a = new Map(i.elements.map((e) => [e.id, e])), o = e.selection.unlockedNodes.map((e) => a.get(e.id) ?? e), s = e.view.originOf(r.id);
	if (o.length === 0 || !s) return;
	let c = e.view.zoom, l = Ip(o, {
		elements: ai(e),
		excludeIds: new Set(e.selection.ids),
		handle: n,
		keepRatio: t.shiftKey,
		page: i,
		snap: {
			gridSize: e.view.settings.gridSize,
			snapElements: e.view.settings.snapToElements,
			snapGrid: e.view.settings.snapToGrid,
			snapGuides: e.view.settings.snapToGuides,
			snapMargins: e.view.settings.snapToMargins,
			get threshold() {
				return Jf(e.view.zoom);
			}
		}
	});
	if (!l) return;
	let u = ip(e, r);
	Uf(e, {
		onEnd(t, n) {
			e.view.setSnapLines({
				h: [],
				pageId: "",
				v: []
			}), n && e.history.commit();
		},
		onMove(t, n) {
			let i = Lp(t, e, s, e.view.zoom), a = l(i, t.startPoint, n), o = u(a.patches).some((e) => a.patches.some((t) => t.id === e.id));
			e.view.setSnapLines({
				h: o ? [] : a.hLines,
				pageId: r.id,
				v: o ? [] : a.vLines
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: Rp(e, t.clientX, t.clientY, s, c),
		tag: "resize",
		target: t.currentTarget,
		threshold: 1
	});
}
function Bp(e, t, n, r) {
	let i = e.element.find(n);
	if (!i || e.selection.isLocked(i.node)) return;
	let a = e.canvas.getPage(r.id)?.elements.find((e) => e.id === n) ?? i.node, o = t.currentTarget, s = e.view.originOf(r.id);
	if (!s) return;
	let c = e.view.zoom, l = Rp(e, t.clientX, t.clientY, s, c), u = De(a, ai(e)), d = xe(u), f = Math.atan2(l.y - d.y, l.x - d.x), p = a.rotation, m = xe(a), h = a.width, g = a.height, _ = {
		x: m.x - d.x,
		y: m.y - d.y
	}, v = ip(e, r);
	Uf(e, {
		onEnd(t, n) {
			n && e.history.commit();
		},
		onMove(t, r) {
			let i = Lp(t, e, s, e.view.zoom), a = Math.atan2(i.y - d.y, i.x - d.x), o = p + (a - f) * 180 / Math.PI;
			r && (o = Math.round(o / 15) * 15);
			let c = ce(Ie(o), 1), l = { rotation: c };
			if (_.x !== 0 || _.y !== 0) {
				let e = D(_, c - p);
				l.x = ce(d.x + e.x - h / 2), l.y = ce(d.y + e.y - g / 2);
			}
			v([{
				id: n,
				patch: l
			}]);
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: l,
		tag: "rotate",
		target: o,
		threshold: 1,
		trackShift: !0
	});
}
var Vp = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-opacity",
	"stroke-width"
], Hp = /* @__PURE__ */ h({
	__name: "selection-member",
	props: {
		isKey: { type: Boolean },
		node: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = nn((e) => De(t.node, e)), r = O(() => ({
			height: `${t.page.height * t.pxPerMm}px`,
			left: "0px",
			top: "0px",
			width: `${t.page.width * t.pxPerMm}px`
		}));
		function i(e) {
			return up({
				...n.value,
				rotation: e.rotation
			}, t.pxPerMm);
		}
		return (t, n) => T(Be)(e.node) && e.node.points ? (W(), P("svg", {
			key: 0,
			class: "pointer-events-none absolute z-canvas-selection-member overflow-visible",
			style: K(r.value)
		}, [a("line", {
			x1: e.node.points[0].x * e.pxPerMm,
			y1: e.node.points[0].y * e.pxPerMm,
			x2: e.node.points[1].x * e.pxPerMm,
			y2: e.node.points[1].y * e.pxPerMm,
			stroke: "var(--color-accent)",
			"stroke-opacity": e.isKey ? 1 : .5,
			"stroke-width": e.isKey ? 2 : 1.5
		}, null, 8, Vp)], 4)) : (W(), P("div", {
			key: 1,
			class: R(["pointer-events-none absolute z-canvas-selection-member", e.isKey ? "border-2 border-accent" : "border border-accent/50"]),
			style: K(i(e.node))
		}, null, 6));
	}
}), Up = [
	"x1",
	"y1",
	"x2",
	"y2",
	"pointer-events"
], Wp = ["title", "onPointerdown"], Gp = { class: "absolute inset-0 h-full w-full overflow-visible" }, Kp = ["pointer-events"], qp = ["onPointerdown"], Jp = {
	class: "pointer-events-none absolute left-1/2 h-px w-px",
	style: {
		top: 0,
		marginLeft: "-0.5px"
	}
}, Yp = ["title"], Xp = { class: "absolute inset-0 h-full w-full overflow-visible" }, Zp = ["pointer-events"], Qp = ["onPointerdown"], $p = /* @__PURE__ */ h({
	__name: "selection-overlay",
	props: {
		displayNodes: {},
		layer: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q().store(), i = rt, o = [
			"nw",
			"ne",
			"se",
			"sw"
		], s = O(() => r.view.activeTool === "hand"), c = O(() => {
			let e = r.selection.getNodesOnPage(n.page.id, { visible: !0 });
			if (!n.displayNodes) return e;
			let t = new Map(n.displayNodes.map((e) => [e.id, e]));
			return e.map((e) => t.get(e.id) ?? e).filter((e) => e.visible && (!r.elementGroup.isolatedIds || r.elementGroup.isolatedIds.has(e.id)));
		}), l = nn((e) => {
			let [t] = c.value;
			return c.value.length !== 1 || !t ? {} : up({
				...De(t, e),
				rotation: t.rotation
			}, n.pxPerMm);
		}), u = O(() => r.selection.keyId), d = O(() => r.selection.groups.length > 0), f = O(() => d.value ? c.value.filter((e) => e.id === u.value) : c.value), p = nn((e) => {
			if (!r.selection.groups.some((e) => e.id === u.value)) return;
			let t = r.selection.units.find((e) => e.id === u.value), i = new Set(t?.nodes.map((e) => e.id)), a = Ue(c.value.filter((e) => i.has(e.id)), e);
			return a ? up(a, n.pxPerMm) : void 0;
		}), m = O(() => {
			let e = new Set(r.selection.unlockedNodes.map((e) => e.id));
			return c.value.find((t) => e.has(t.id));
		}), h = O(() => {
			let e = c.value[0];
			return e && Be(e) ? e : null;
		}), g = O(() => h.value?.points ?? null), _ = O(() => ({
			height: `${n.page.height * n.pxPerMm}px`,
			left: "0px",
			top: "0px",
			width: `${n.page.width * n.pxPerMm}px`
		})), v = nn((e) => {
			if (c.value.length < (d.value ? 1 : 2)) return {};
			let t = Ue(c.value, e);
			return t ? up(t, n.pxPerMm) : {};
		}), y = {
			e: {
				cursor: "ew-resize",
				left: "100%",
				top: "50%"
			},
			n: {
				cursor: "ns-resize",
				left: "50%",
				top: "0%"
			},
			ne: {
				cursor: "nesw-resize",
				left: "100%",
				top: "0%"
			},
			nw: {
				cursor: "nwse-resize",
				left: "0%",
				top: "0%"
			},
			s: {
				cursor: "ns-resize",
				left: "50%",
				top: "100%"
			},
			se: {
				cursor: "nwse-resize",
				left: "100%",
				top: "100%"
			},
			sw: {
				cursor: "nesw-resize",
				left: "0%",
				top: "100%"
			},
			w: {
				cursor: "ew-resize",
				left: "0%",
				top: "50%"
			}
		};
		function b(e) {
			return {
				cursor: "move",
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				transform: "translate(-50%, -50%)"
			};
		}
		function x(e, t) {
			let i = h.value;
			i && kp(r, e, i.id, t, n.page);
		}
		function S(e) {
			if (e.button !== 0 || s.value || r.view.spacePanning) return;
			let t = m.value;
			t && (e.stopPropagation(), e.preventDefault(), r.scope.activate(n.page.id), ap(r, e, t.id, n.page, { selectOnClick: !1 }));
		}
		function C(e) {
			let t = y[e];
			return {
				cursor: t.cursor,
				left: t.left,
				top: t.top,
				transform: "translate(-50%, -50%)"
			};
		}
		function w(e, t) {
			zp(r, e, t, n.page);
		}
		function E(e) {
			let t = c.value[0];
			t && Bp(r, e, t.id, n.page);
		}
		return (n, y) => e.layer === "move" ? (W(), P(L, { key: 0 }, [m.value && !s.value && !T(r).view.spacePanning && (d.value || c.value.length > 1 || !h.value) ? (W(), P("div", {
			key: 0,
			"data-test-part": "selection-overlay__move",
			class: R(["absolute -z-1 cursor-move", T(t)("selection-overlay__move")]),
			style: K(d.value || c.value.length > 1 ? T(v) : T(l)),
			onPointerdown: S
		}, null, 38)) : B("", !0)], 64)) : !d.value && c.value.length === 1 && c.value[0] ? (W(), P(L, { key: 1 }, [h.value && g.value ? (W(), P(L, { key: 0 }, [(W(), P("svg", {
			class: "pointer-events-none absolute z-canvas-selection overflow-visible",
			style: K(_.value)
		}, [a("line", {
			x1: g.value[0].x * e.pxPerMm,
			y1: g.value[0].y * e.pxPerMm,
			x2: g.value[1].x * e.pxPerMm,
			y2: g.value[1].y * e.pxPerMm,
			stroke: "var(--color-accent)",
			"stroke-width": "1.5",
			class: "cursor-move",
			"pointer-events": h.value.locked || s.value ? "none" : "stroke",
			onPointerdown: S
		}, null, 40, Up)], 4)), !h.value.locked && T(r).view.activeTool !== "hand" ? (W(!0), P(L, { key: 0 }, U(g.value, (e, t) => (W(), P("div", {
			key: t,
			class: "pointer-events-auto absolute z-canvas-selection-handle h-2.5 w-2.5 border border-accent bg-handle hover:bg-accent/20",
			style: K(b(e)),
			title: T(J)("designer.selectionOverlay.dragEndpointTitle"),
			onPointerdown: $((e) => x(e, t), ["stop", "prevent"])
		}, null, 44, Wp))), 128)) : B("", !0)], 64)) : (W(), P("div", {
			key: 1,
			class: "pointer-events-none absolute z-canvas-selection",
			style: K(T(l))
		}, [(W(), P("svg", Gp, [a("rect", {
			width: "100%",
			height: "100%",
			fill: "none",
			stroke: "var(--color-accent)",
			class: "cursor-move",
			"pointer-events": c.value[0].locked || s.value ? "none" : "stroke",
			onPointerdown: S
		}, null, 40, Kp)])), !c.value[0].locked && T(r).view.activeTool !== "hand" ? (W(), P(L, { key: 0 }, [(W(!0), P(L, null, U(T(i), (e) => (W(), P("div", {
			key: e,
			class: "pointer-events-auto absolute h-2 w-2 border border-accent bg-handle",
			style: K(C(e)),
			onPointerdown: $((t) => w(t, e), ["stop", "prevent"])
		}, null, 44, qp))), 128)), a("div", Jp, [a("div", {
			class: "pointer-events-auto absolute h-4 w-4 -translate-x-1/2 -translate-y-6 cursor-grab rounded-full border border-accent bg-handle hover:bg-accent/20",
			style: {
				left: 0,
				top: 0
			},
			title: T(J)("designer.selectionOverlay.rotateTitle"),
			onPointerdown: $(E, ["stop", "prevent"])
		}, null, 40, Yp)])], 64)) : B("", !0)], 4))], 64)) : c.value.length > 1 || d.value && c.value.length ? (W(), P(L, { key: 2 }, [
			(W(!0), P(L, null, U(f.value, (t) => (W(), V(Hp, {
				key: t.id,
				"is-key": t.id === u.value,
				node: t,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"is-key",
				"node",
				"page",
				"px-per-mm"
			]))), 128)),
			T(p) ? (W(), P("div", {
				key: 0,
				class: "pointer-events-none absolute z-canvas-selection-member border-2 border-accent",
				style: K(T(p))
			}, null, 4)) : B("", !0),
			a("div", {
				class: "pointer-events-none absolute z-canvas-selection",
				style: K(T(v))
			}, [(W(), P("svg", Xp, [a("rect", {
				width: "100%",
				height: "100%",
				fill: "none",
				stroke: "var(--color-accent)",
				"stroke-dasharray": "4 3",
				class: "cursor-move",
				"pointer-events": s.value ? "none" : "stroke",
				onPointerdown: S
			}, null, 40, Zp)])), (W(!0), P(L, null, U(s.value || d.value ? [] : o, (e) => (W(), P("div", {
				key: e,
				class: "pointer-events-auto absolute h-2 w-2 border border-accent bg-handle",
				style: K(C(e)),
				onPointerdown: $((t) => w(t, e), ["stop", "prevent"])
			}, null, 44, Qp))), 128))], 4)
		], 64)) : B("", !0);
	}
});
function em(e, t, n) {
	return {
		x: e.x + (t.x - e.x) * n,
		y: e.y + (t.y - e.y) * n
	};
}
function tm(e, t, n) {
	let r = em(e.point, e.outgoing, n), i = em(e.outgoing, t.incoming, n), a = em(t.incoming, t.point, n);
	return em(em(r, i, n), em(i, a, n), n);
}
function nm(e, t, n) {
	let r, i = 1e400, a = t ? e.length : e.length - 1;
	for (let t = 0; t < a; t++) {
		let a = e[t], o = e[(t + 1) % e.length];
		if ([
			a.outgoing,
			o.incoming,
			o.point
		].every((e) => e.x === a.point.x && e.y === a.point.y)) continue;
		function s(e) {
			let t = tm(a, o, e);
			return (t.x - n.x) ** 2 + (t.y - n.y) ** 2;
		}
		function c(e, n) {
			n < i && (i = n, r = {
				index: t,
				point: tm(a, o, e),
				t: e
			});
		}
		let l = Array.from({ length: 41 }, (e, t) => s(t / 40));
		c(0, l[0]), c(1, l[40]);
		for (let e = 0; e <= 40; e++) {
			if (l[e] > (l[e - 1] ?? 1e400) || l[e] > (l[e + 1] ?? 1e400)) continue;
			let t = Math.max(0, (e - 1) / 40), n = Math.min(1, (e + 1) / 40);
			for (let e = 0; e < 24; e++) {
				let e = t + (n - t) / 3, r = n - (n - t) / 3;
				s(e) < s(r) ? n = r : t = e;
			}
			let r = (t + n) / 2;
			c(r, s(r));
		}
	}
	return r;
}
function rm(e, t, n) {
	let r = (t + 1) % e.length, i = e[t], a = e[r], o = em(i.point, i.outgoing, n), s = em(i.outgoing, a.incoming, n), c = em(a.incoming, a.point, n), l = em(o, s, n), u = em(s, c, n), d = em(l, u, n), f = [...e];
	return f[t] = {
		...i,
		outgoing: o
	}, f[r] = {
		...a,
		incoming: c
	}, f.splice(t + 1, 0, {
		incoming: l,
		outgoing: u,
		point: d
	}), f;
}
function im(e, t) {
	let n = b(e.props), r = e.rotation * Math.PI / 180, i = t.x - e.x - e.width / 2, a = t.y - e.y - e.height / 2;
	return {
		x: ((i * Math.cos(r) + a * Math.sin(r)) / e.width + .5) * n.viewWidth,
		y: ((-i * Math.sin(r) + a * Math.cos(r)) / e.height + .5) * n.viewHeight
	};
}
function am(e, t, n, r) {
	let i = {
		incoming: { ...e.incoming },
		outgoing: { ...e.outgoing },
		point: { ...e.point }
	};
	if (i[t] = n, t === "point") for (let t of ["incoming", "outgoing"]) i[t] = {
		x: e[t].x + n.x - e.point.x,
		y: e[t].y + n.y - e.point.y
	};
	else if (!r) {
		let r = t === "incoming" ? "outgoing" : "incoming";
		i[r] = {
			x: 2 * e.point.x - n.x,
			y: 2 * e.point.y - n.y
		};
	}
	return i;
}
function om(e) {
	let { incoming: t, outgoing: n, point: r } = e;
	return t.x === r.x && t.y === r.y && n.x === r.x && n.y === r.y ? e : ue(r);
}
function sm(e, t) {
	let n = b(e.props), r = C(t, n.closed), { toPage: i } = He(e, n), a = i({
		x: r.x + r.width / 2,
		y: r.y + r.height / 2
	}), o = r.width / n.viewWidth * e.width, s = r.height / n.viewHeight * e.height;
	return {
		height: s,
		props: {
			...e.props,
			anchors: r.props.anchors,
			viewHeight: r.height,
			viewWidth: r.width
		},
		width: o,
		x: a.x - o / 2,
		y: a.y - s / 2
	};
}
function cm(e) {
	return J(`elements.penElement.${e}`);
}
var lm = ["data-dragging", "aria-label"], um = ["transform"], dm = ["d", "stroke-width"], fm = ["d", "stroke-width"], pm = [
	"cx",
	"cy",
	"r",
	"stroke-width"
], mm = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], hm = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], gm = [
	"data-pen-control",
	"data-anchor-index",
	"cx",
	"cy",
	"r",
	"stroke-width",
	"onPointerdown"
], _m = [
	"x",
	"y",
	"width",
	"height",
	"stroke-width"
], vm = [
	"data-anchor-index",
	"data-selected",
	"x",
	"y",
	"width",
	"height",
	"fill",
	"stroke",
	"stroke-width",
	"onDblclick",
	"onPointerdown"
], ym = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "pen-edit-surface",
	props: {
		node: {},
		surface: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { alt: o } = on(), s = F(), c = F(), l = dt(), u = dt(), d = O(() => i.view.pxPerMm), f = O(() => {
			if (u.value) return u.value.pullHandles ? "cell" : u.value.control === "point" ? "move" : o.value ? "crosshair" : "grabbing";
		}), p = O(() => b(n.node.props)), h = O(() => {
			let e = p.value, { toPage: t } = He(n.node, e);
			return e.anchors.map((e) => ({
				incoming: t(e.incoming),
				outgoing: t(e.outgoing),
				point: t(e.point)
			}));
		}), g = O(() => Ve(h.value, p.value.closed)), _ = `pen.edit.${n.node.id}`, v;
		mr([
			{
				run: () => y("cancel"),
				shortcut: "Escape"
			},
			{
				run: () => y("finish"),
				shortcut: "Enter"
			},
			{
				run: () => y("deleteAnchor"),
				shortcut: ["Delete", "Backspace"]
			}
		], {
			enabled: () => !!u.value || c.value !== void 0,
			target: s
		});
		function y(e) {
			r.commands.dispatch(`${_}.${e}`);
		}
		function x(e) {
			return f.value ? f.value : e === "point" ? o.value ? "cell" : "move" : o.value ? "crosshair" : "grab";
		}
		function S(e) {
			return oi(n.surface.getBoundingClientRect(), {
				x: e.clientX,
				y: e.clientY
			}, d.value);
		}
		function C(e) {
			let t = u.value;
			if (t) {
				u.value = void 0;
				try {
					e ? t.edit.finish() : t.edit.cancel();
				} finally {
					t.captureTarget.hasPointerCapture(t.pointerId) && t.captureTarget.releasePointerCapture(t.pointerId);
				}
			}
		}
		function w(e, t, r) {
			let a = e.currentTarget;
			if (e.button !== 0 || !(a instanceof SVGElement) || i.view.spacePanning || u.value) return;
			e.preventDefault(), e.stopPropagation(), r === "point" && (c.value = t), l.value = void 0;
			let o = si(i, n.node.id);
			if (!o) return;
			let d = r === "point" && e.altKey;
			u.value = {
				anchors: b(n.node.props).anchors,
				captureTarget: a,
				control: d ? "outgoing" : r,
				edit: o,
				index: t,
				node: m(n.node),
				origin: im(n.node, S(e)),
				pointerId: e.pointerId,
				pullHandles: d
			}, s.value?.focus({ preventScroll: !0 }), a.setPointerCapture(e.pointerId);
		}
		function E(e) {
			let t = nm(h.value, p.value.closed, S(e));
			if (t && t.t > 0 && t.t < 1) return t;
		}
		function D(e) {
			!u.value && !i.view.spacePanning && (l.value = E(e));
		}
		function ee(e) {
			if (e.button !== 0 || i.view.spacePanning || u.value) return;
			let t = i.element.find(n.node.id)?.page;
			if (!t) return;
			let r = p.value, a = h.value, o = e.altKey || e.shiftKey || e.ctrlKey || e.metaKey ? void 0 : E(e);
			e.stopPropagation(), l.value = void 0, ap(i, e, n.node.id, t, { onClick: () => {
				o && h.value === a && re(() => te(r.anchors, o));
			} });
		}
		function te(e, { index: t, t: r }) {
			let a = si(i, n.node.id);
			if (a) try {
				a.update(sm(n.node, rm(e, t, r))) && (a.finish(), c.value = t + 1, s.value?.focus({ preventScroll: !0 }));
			} finally {
				a.cancel();
			}
		}
		function k() {
			let e = c.value, t = b(n.node.props);
			if (e === void 0 || !t.anchors[e] || u.value) return;
			if (t.anchors.length <= (t.closed ? 3 : 2)) {
				i.ui.toast(cm(t.closed ? "closedAnchorMinimum" : "openAnchorMinimum"));
				return;
			}
			let r = si(i, n.node.id);
			if (r) try {
				let i = t.anchors.filter((t, n) => n !== e);
				r.update(sm(n.node, i)) && (r.finish(), c.value = void 0);
			} finally {
				r.cancel();
			}
		}
		function A(e) {
			if (u.value || i.view.spacePanning) return;
			let { anchors: t } = b(n.node.props), r = t[e];
			if (!r) return;
			let a = om(r);
			if (a === r) return;
			let o = si(i, n.node.id);
			if (o) try {
				if (t[e] = a, !o.update(sm(n.node, t))) return;
				o.finish();
			} finally {
				o.cancel();
			}
		}
		function j(e) {
			let t = u.value;
			if (!t || e.pointerId !== t.pointerId || i.view.spacePanning) return;
			let n = im(t.node, S(e)), r = t.anchors[t.index], a = {
				x: r[t.control].x + n.x - t.origin.x,
				y: r[t.control].y + n.y - t.origin.y
			}, o = t.anchors.map((n, r) => r === t.index ? am(n, t.control, a, e.altKey && !t.pullHandles) : n);
			t.edit.update(sm(t.node, o)) || C(!1);
		}
		function M(e) {
			e.pointerId === u.value?.pointerId && re(() => C(!0));
		}
		function ne(e) {
			e.pointerId === u.value?.pointerId && re(() => C(!1));
		}
		function re(e) {
			try {
				e();
			} catch (e) {
				try {
					C(!1);
				} finally {
					r.errors.capture(e, { source: "canvas.pen.edit" });
				}
			}
		}
		return qe(() => {
			v = r.commands.registerScoped([
				{
					id: `${_}.cancel`,
					run: () => {
						u.value ? C(!1) : c.value = void 0;
					},
					get title() {
						return cm("cancelEdit");
					}
				},
				{
					id: `${_}.deleteAnchor`,
					run: k,
					get title() {
						return cm("deleteAnchor");
					}
				},
				{
					id: `${_}.finish`,
					run: () => C(!0),
					get title() {
						return cm("finishEdit");
					}
				}
			]);
		}), Pe(() => {
			try {
				C(!1);
			} finally {
				v?.();
			}
		}), (e, n) => (W(), P("svg", {
			ref_key: "svg",
			ref: s,
			"data-component": "pen-edit-surface",
			"data-dragging": !!u.value,
			"data-pen-edit-overlay": "",
			class: R([T(t)("pen-edit-surface"), { [T(t)("pen-edit-surface--dragging")]: u.value }]),
			style: K({ cursor: f.value }),
			width: "100%",
			height: "100%",
			tabindex: "-1",
			"aria-label": T(cm)("editHelp"),
			onBlur: n[1] ||= (e) => c.value = void 0,
			onPointermove: n[2] ||= (e) => re(() => j(e)),
			onPointerup: M,
			onPointercancel: ne,
			onLostpointercapture: ne
		}, [a("title", null, H(T(cm)("editHelp")), 1), a("g", { transform: `scale(${d.value})` }, [
			a("path", {
				d: g.value,
				fill: "none",
				stroke: "var(--color-pen-control)",
				"stroke-width": 1 / d.value
			}, null, 8, dm),
			a("path", {
				"data-test-part": "pen-path-hit",
				class: "touch-none cursor-crosshair [pointer-events:stroke]",
				d: g.value,
				fill: "none",
				stroke: "transparent",
				"stroke-width": 14 / d.value,
				onPointermove: D,
				onPointerleave: n[0] ||= (e) => l.value = void 0,
				onPointerdown: ee
			}, null, 40, fm),
			l.value ? (W(), P("circle", {
				key: 0,
				cx: l.value.point.x,
				cy: l.value.point.y,
				r: 4 / d.value,
				fill: "var(--color-handle)",
				stroke: "var(--color-pen-control)",
				"stroke-width": 1 / d.value,
				class: "pointer-events-none"
			}, null, 8, pm)) : B("", !0),
			(W(!0), P(L, null, U(h.value, (e, n) => (W(), P("g", { key: n }, [
				a("line", {
					x1: e.incoming.x,
					y1: e.incoming.y,
					x2: e.point.x,
					y2: e.point.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / d.value
				}, null, 8, mm),
				a("line", {
					x1: e.point.x,
					y1: e.point.y,
					x2: e.outgoing.x,
					y2: e.outgoing.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / d.value
				}, null, 8, hm),
				(W(), P(L, null, U(["incoming", "outgoing"], (r) => a("circle", {
					key: r,
					"data-component": "pen-edit-surface__control",
					"data-pen-control": r,
					"data-anchor-index": n,
					class: R(T(t)("pen-edit-surface__control")),
					style: K({ cursor: x(r) }),
					cx: e[r].x,
					cy: e[r].y,
					r: 4 / d.value,
					fill: "var(--color-handle)",
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / d.value,
					onPointerdown: (e) => re(() => w(e, n, r))
				}, null, 46, gm)), 64)),
				c.value === n ? (W(), P("rect", {
					key: 0,
					class: "pointer-events-none",
					x: e.point.x - 7 / d.value,
					y: e.point.y - 7 / d.value,
					width: 14 / d.value,
					height: 14 / d.value,
					fill: "none",
					stroke: "var(--color-pen-anchor-selected)",
					"stroke-width": 2 / d.value
				}, null, 8, _m)) : B("", !0),
				a("rect", {
					"data-component": "pen-edit-surface__control",
					"data-pen-control": "point",
					"data-anchor-index": n,
					"data-selected": c.value === n,
					class: R(T(t)("pen-edit-surface__control")),
					style: K({ cursor: x("point") }),
					x: e.point.x - 4 / d.value,
					y: e.point.y - 4 / d.value,
					width: 8 / d.value,
					height: 8 / d.value,
					fill: c.value === n ? "var(--color-pen-anchor-selected)" : "var(--color-pen-control)",
					stroke: c.value === n ? "var(--color-pen-anchor-selected-border)" : "var(--color-handle)",
					"stroke-width": (c.value === n ? 2 : 1) / d.value,
					onDblclick: $((e) => re(() => A(n)), ["stop", "prevent"]),
					onPointerdown: (e) => re(() => w(e, n, "point"))
				}, null, 46, vm)
			]))), 128))
		], 8, um)], 46, lm));
	}
}), [["__scopeId", "data-v-5bcea4dd"]]), bm = [
	"data-panning",
	"data-closing",
	"aria-label"
], xm = ["transform"], Sm = [
	"d",
	"stroke",
	"stroke-width"
], Cm = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], wm = [
	"cx",
	"cy",
	"r"
], Tm = [
	"cx",
	"cy",
	"r"
], Em = [
	"x",
	"y",
	"width",
	"height",
	"stroke-width"
], Dm = /* @__PURE__ */ new Map([[Xe, {
	create: /* @__PURE__ */ qt(/* @__PURE__ */ h({
		__name: "pen-surface",
		props: {
			pageId: {},
			surface: {}
		},
		setup(e) {
			let t = X(), n = e, r = Q(), i = r.store(), o = F(), s = F([]), c = F(), l = F(), u = F(), d = F(!1), f = O(() => i.view.pxPerMm), p = O(() => i.view.spacePanning), m = O(() => i.element.getToolProps(Xe)), h = O(() => {
				let e = [...s.value];
				return c.value && l.value === void 0 && !d.value && e.push(ue(c.value)), Ve(e, d.value);
			}), g = `pen.${n.pageId}`, v;
			mr([
				{
					run: () => y("finish"),
					shortcut: "Enter"
				},
				{
					run: () => y("cancel"),
					shortcut: "Escape"
				},
				{
					run: () => y("removeAnchor"),
					shortcut: [
						"Backspace",
						"Delete",
						"Ctrl+z"
					]
				}
			], {
				enabled: () => s.value.length > 0,
				target: o
			});
			function y(e) {
				r.commands.dispatch(`${g}.${e}`);
			}
			function b(e) {
				return oi(n.surface.getBoundingClientRect(), {
					x: e.clientX,
					y: e.clientY
				}, f.value);
			}
			function x(e) {
				let t = s.value[0]?.point;
				return s.value.length >= 3 && !!t && Math.hypot(e.x - t.x, e.y - t.y) * f.value <= 8;
			}
			function S() {
				let e = u.value;
				u.value = void 0, l.value = void 0, e !== void 0 && o.value?.hasPointerCapture(e) && o.value.releasePointerCapture(e);
			}
			function w() {
				S(), s.value = [], c.value = void 0, d.value = !1;
			}
			function E(e = !1) {
				if (s.value.length < 2) w();
				else try {
					ri(i, Xe, C(s.value, e, m.value), n.pageId);
				} finally {
					w();
				}
			}
			function D() {
				S(), s.value.pop(), d.value = !1, s.value.length === 0 && w();
			}
			function ee(e) {
				if (e.button !== 0 || p.value || u.value !== void 0) return;
				e.preventDefault(), e.stopPropagation(), o.value?.focus({ preventScroll: !0 }), i.scope.activate(n.pageId), i.ui.closeContextMenu();
				let t = b(e);
				if (x(t)) {
					E(!0);
					return;
				}
				let r = s.value.at(-1)?.point;
				r && Math.hypot(t.x - r.x, t.y - r.y) * f.value < 2 || (s.value.push(ue(t)), l.value = s.value.length - 1, u.value = e.pointerId, o.value?.setPointerCapture(e.pointerId), c.value = void 0);
			}
			function te(e) {
				if (p.value) return;
				let t = b(e);
				if (l.value !== void 0) {
					if (e.pointerId !== u.value) return;
					let n = s.value[l.value];
					Math.hypot(t.x - n.point.x, t.y - n.point.y) * f.value >= 3 && (n.outgoing = t, n.incoming = {
						x: 2 * n.point.x - t.x,
						y: 2 * n.point.y - t.y
					});
				} else c.value = t, d.value = x(t);
			}
			function k(e) {
				e.pointerId === u.value && S();
			}
			function A(e) {
				e.pointerId === u.value && w();
			}
			function j() {
				l.value === void 0 && (c.value = void 0, d.value = !1);
			}
			function M(e) {
				r.errors.capture(e, { source: "canvas.pen" });
			}
			function ne(e) {
				try {
					e();
				} catch (e) {
					w(), M(e);
				}
			}
			return qe(() => {
				v = r.commands.registerScoped([
					{
						id: `${g}.finish`,
						run: () => E(),
						get title() {
							return cm("finish");
						}
					},
					{
						id: `${g}.cancel`,
						run: () => w(),
						get title() {
							return cm("cancel");
						}
					},
					{
						id: `${g}.removeAnchor`,
						run: () => D(),
						get title() {
							return cm("removeAnchor");
						}
					}
				]);
			}), Pe(() => {
				w(), v?.();
			}), (e, n) => (W(), P("svg", {
				ref_key: "svg",
				ref: o,
				"data-component": "pen-surface",
				"data-panning": p.value,
				"data-closing": d.value,
				"data-pen-overlay": "",
				class: R([T(t)("pen-surface"), {
					[T(t)("pen-surface--panning")]: p.value,
					[T(t)("pen-surface--closing")]: d.value
				}]),
				width: "100%",
				height: "100%",
				tabindex: "-1",
				"aria-label": T(cm)("help"),
				onPointerdown: n[0] ||= (e) => ne(() => ee(e)),
				onPointermove: te,
				onPointerup: k,
				onPointercancel: A,
				onLostpointercapture: A,
				onPointerleave: j,
				onDblclick: n[1] ||= $((e) => y("finish"), ["stop", "prevent"]),
				onContextmenu: n[2] ||= $((e) => y("cancel"), ["stop", "prevent"])
			}, [a("title", null, H(T(cm)("help")), 1), a("g", {
				transform: `scale(${f.value})`,
				"pointer-events": "none"
			}, [a("path", {
				d: h.value,
				fill: "none",
				stroke: String(m.value.stroke ?? "#333333"),
				"stroke-width": T(_)(m.value)
			}, null, 8, Sm), (W(!0), P(L, null, U(s.value, (e, t) => (W(), P("g", { key: t }, [
				a("line", {
					x1: e.incoming.x,
					y1: e.incoming.y,
					x2: e.outgoing.x,
					y2: e.outgoing.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value
				}, null, 8, Cm),
				a("circle", {
					cx: e.incoming.x,
					cy: e.incoming.y,
					r: 2 / f.value,
					fill: "var(--color-pen-control)"
				}, null, 8, wm),
				a("circle", {
					cx: e.outgoing.x,
					cy: e.outgoing.y,
					r: 2 / f.value,
					fill: "var(--color-pen-control)"
				}, null, 8, Tm),
				a("rect", {
					x: e.point.x - 3 / f.value,
					y: e.point.y - 3 / f.value,
					width: 6 / f.value,
					height: 6 / f.value,
					fill: "var(--color-handle)",
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value
				}, null, 8, Em)
			]))), 128))], 8, xm)], 42, bm));
		}
	}), [["__scopeId", "data-v-17856cde"]]),
	edit: ym
}]]);
function Om(e) {
	let t = Q().store();
	return {
		creationSurface: nn((e) => {
			let n = t.view.activeTool;
			if (!n.startsWith("element:")) return;
			let r = n.slice(8), i = Dm.get(r)?.create;
			if (i && e.getCreatable(r)) return {
				component: i,
				type: r
			};
		}),
		editSurface: O(() => {
			if (t.view.activeTool !== "select" || t.view.settings.previewWithData || t.view.spacePanning || t.selection.groups.length > 0) return;
			let n = t.selection.single;
			if (!n || !t.selection.isVisible(n) || t.selection.isLocked(n) || t.elementGroup.isolatedIds && !t.elementGroup.isolatedIds.has(n.id)) return;
			let r = Dm.get(n.type)?.edit;
			if (r && t.element.find(n.id)?.page.id === e().id) return {
				component: r,
				node: n
			};
		})
	};
}
var km = ["title"], Am = {
	key: 0,
	class: "shrink-0 whitespace-nowrap text-accent"
}, jm = ["data-page-surface"], Mm = {
	key: 1,
	class: "pointer-events-none absolute inset-0 isolate"
}, Nm = { class: "absolute inset-0 isolate z-canvas-content" }, Pm = 17, Fm = 2, Im = /* @__PURE__ */ h({
	__name: "page-view",
	props: {
		offsetX: {},
		offsetY: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { commands: o } = r, c = F(), { creationSurface: l, editSurface: d } = Om(() => n.page), f = {
			bottom: `calc(100% + ${Fm}px)`,
			height: `${Pm}px`,
			lineHeight: `${Pm}px`
		}, p = O(() => {
			let { offsetX: e, offsetY: t, page: r } = n, a = t;
			for (let n of i.view.pageLayouts) n.y >= t || n.x >= e + r.width || n.x + n.page.width <= e || (a = Math.min(a, t - n.y - n.page.height));
			return a;
		}), m = O(() => p.value * n.pxPerMm >= 21), h = O(() => (i.canvas.getPage(n.page.id)?.elements ?? i.canvas.resolve(n.page, n.page.elements)).filter((e) => !i.elementGroup.isolatedIds || i.elementGroup.isolatedIds.has(e.id))), g = O(() => i.template.editingId !== null), _ = O(() => n.page.id === i.template.editingTemplate?.evenPage?.id ? 2 : 1), v = O(() => {
			if (i.template.editingTemplate?.facingPages) {
				let e = _.value === 2 ? "evenPages" : "oddPages";
				return `${n.page.name} · ${J(`designer.templateBanner.${e}`)}`;
			}
			return n.page.name;
		}), y = O(() => {
			let e = i.template.resolveFor(n.page);
			if (g.value) {
				let t = i.template.editingTemplate;
				e = t ? ae(i.document.data, t, _.value) : void 0;
			}
			return i.elementGroup.isolated || !e || e.page.elements.length === 0 ? [] : i.canvas.resolve(n.page, e.page.elements);
		}), b = O(() => {
			let e = i.template.resolveEditingPage(n.page.id);
			return e ? ut(e) : i.template.effectiveBackground(n.page) || "#ffffff";
		}), x = O(() => i.scope.active?.id === n.page.id), S = O(() => i.element.draftPageId === n.page.id ? i.element.draftElement : null), C = O(() => i.view.snapLines.pageId === n.page.id ? i.view.snapLines : null), w = O(() => {
			let e = i.view.settings.gridSize * n.pxPerMm;
			return {
				backgroundImage: "linear-gradient(to right, var(--color-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--color-grid) 1px, transparent 1px)",
				backgroundSize: `${e}px ${e}px`
			};
		}), E = O(() => {
			let e = Ze(n.page);
			return {
				height: `${e.height * n.pxPerMm}px`,
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				width: `${e.width * n.pxPerMm}px`
			};
		});
		function D(e) {
			return Math.round(e * 100) / 100;
		}
		function ee(e) {
			if (e.button === 1 || i.view.spacePanning || (i.scope.activate(n.page.id), i.ui.closeContextMenu(), e.button !== 0)) return;
			if (i.view.activeTool === "select") {
				Gf(i, e, n.page);
				return;
			}
			let t = ui(i.view.activeTool, r.elements);
			if (t?.kind === "element" && t.elementType) {
				if (l.value) return;
				let a = te().find((t) => u(t, k(e), r.elements));
				if (a) {
					ap(i, e, a.id, n.page);
					return;
				}
				rp(i, e, t.elementType, n.page, r);
			}
		}
		function te() {
			return h.value.filter((e) => e.visible && i.selection.has(e.id));
		}
		function k(e) {
			let t = e.currentTarget.getBoundingClientRect();
			return oi(t, {
				x: e.clientX,
				y: e.clientY
			}, n.pxPerMm);
		}
		function A(e) {
			i.scope.activate(n.page.id);
			let t = ii(i).contentMmFromClient(e.clientX, e.clientY, i.view.zoom), r = Kn(o, [...ni(t), "edit.selectAll"], j);
			i.template.isContainer(n.page.id) ? i.ui.openContextMenu(e.clientX, e.clientY, [
				...r,
				{ type: "divider" },
				...Kn(o, [{
					args: [n.page.id],
					id: "template.pageSetup"
				}], j)
			]) : i.ui.openContextMenu(e.clientX, e.clientY, [
				...r,
				{ type: "divider" },
				...Kn(o, [
					{
						args: [n.page.id],
						id: "file.pageSetup"
					},
					{
						args: [n.page.id],
						id: "page.applyTemplate"
					},
					{
						args: [n.page.id],
						id: "page.copy"
					},
					{
						args: [n.page.id],
						id: "page.remove"
					}
				], j)
			]);
		}
		function j(e, ...t) {
			o.dispatch(e, ...t);
		}
		function M(e) {
			e.button === 0 && !i.view.spacePanning && i.view.activeTool !== "hand" && e.stopPropagation();
		}
		async function ne(e) {
			let t = e.dataTransfer?.files?.[0];
			t && (e.preventDefault(), await op(r, t, n.page, k(e)));
		}
		return (n, r) => (W(), P("div", {
			class: "absolute",
			style: K({
				left: `${e.offsetX * e.pxPerMm}px`,
				top: `${e.offsetY * e.pxPerMm}px`,
				width: `${e.page.width * e.pxPerMm}px`,
				height: `${e.page.height * e.pxPerMm}px`
			})
		}, [m.value ? (W(), P("div", {
			key: 0,
			class: "absolute inset-x-0 flex cursor-pointer items-center justify-between gap-2 overflow-hidden px-0.5 text-[14px] text-ink-dim select-none",
			style: f,
			title: v.value,
			onPointerdown: M,
			onDblclick: r[0] ||= $((t) => j(g.value ? "template.pageSetup" : "file.pageSetup", e.page.id), ["stop"])
		}, [a("span", { class: R(["min-w-0 truncate", { "text-accent": x.value }]) }, H(T(J)("designer.pageView.pageSummary", {
			pageName: v.value,
			width: D(e.page.width),
			height: D(e.page.height)
		})), 3), g.value ? (W(), P("span", Am, H(T(J)("designer.pageView.templateEditingBadge")), 1)) : B("", !0)], 40, km)) : B("", !0), a("div", {
			ref_key: "surface",
			ref: c,
			"data-test-part": "page-surface",
			class: R(["absolute inset-0 isolate [box-shadow:0_2px_18px_var(--color-shadow)]", [T(t)("page-surface"), { "outline outline-1 outline-selection-border": x.value }]]),
			"data-page-surface": e.page.id,
			style: K({ background: T(oe)(b.value) }),
			onPointerdown: ee,
			onContextmenu: $(A, ["prevent"]),
			onDragover: r[1] ||= $(() => {}, ["prevent"]),
			onDrop: ne
		}, [
			q($p, {
				layer: "move",
				"display-nodes": h.value,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"display-nodes",
				"page",
				"px-per-mm"
			]),
			a("div", {
				"data-test-part": "page-view__content",
				class: R(["absolute inset-0 overflow-hidden", T(t)("page-view__content")])
			}, [
				T(i).view.settings.showGrid ? (W(), P("div", {
					key: 0,
					class: "pointer-events-none absolute inset-0",
					style: K(w.value)
				}, null, 4)) : B("", !0),
				y.value.length > 0 ? (W(), P("div", Mm, [(W(!0), P(L, null, U(y.value, (t) => (W(), V(pp, {
					key: `template-${t.id}`,
					"read-only": "",
					node: t,
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, [
					"node",
					"page",
					"px-per-mm"
				]))), 128))])) : B("", !0),
				a("div", Nm, [(W(!0), P(L, null, U(h.value, (t) => (W(), V(pp, {
					key: t.id,
					node: t,
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, [
					"node",
					"page",
					"px-per-mm"
				]))), 128))]),
				S.value ? (W(), V(pp, {
					key: 2,
					node: S.value,
					page: e.page,
					"px-per-mm": e.pxPerMm,
					"is-draft": ""
				}, null, 8, [
					"node",
					"page",
					"px-per-mm"
				])) : B("", !0),
				q(wp, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				T(i).view.settings.showMargins && e.page.margins ? (W(), P("div", {
					key: 3,
					"data-test-part": "page-view__margins",
					class: R(["pointer-events-none absolute z-canvas-guide border border-dashed border-accent/60", T(t)("page-view__margins")]),
					style: K(E.value)
				}, null, 6)) : B("", !0),
				q(Op, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				q(bp, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				C.value ? (W(), P(L, { key: 4 }, [(W(!0), P(L, null, U(C.value.v, (t, n) => (W(), P("div", {
					key: `v-${n}`,
					class: "pointer-events-none absolute z-canvas-snap",
					style: K({
						left: `${t * e.pxPerMm}px`,
						top: 0,
						bottom: 0,
						width: "1px",
						background: "var(--color-snap)"
					})
				}, null, 4))), 128)), (W(!0), P(L, null, U(C.value.h, (t, n) => (W(), P("div", {
					key: `h-${n}`,
					class: "pointer-events-none absolute z-canvas-snap",
					style: K({
						top: `${t * e.pxPerMm}px`,
						left: 0,
						right: 0,
						height: "1px",
						background: "var(--color-snap)"
					})
				}, null, 4))), 128))], 64)) : B("", !0),
				q(Tp, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"])
			], 2),
			q($p, {
				"display-nodes": h.value,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"display-nodes",
				"page",
				"px-per-mm"
			]),
			c.value ? (W(), P(L, { key: 0 }, [T(l) ? (W(), V(s(T(l).component), {
				key: T(l).type,
				"page-id": e.page.id,
				surface: c.value
			}, null, 8, ["page-id", "surface"])) : T(d) ? (W(), V(s(T(d).component), {
				key: T(d).node.id,
				node: T(d).node,
				surface: c.value
			}, null, 8, ["node", "surface"])) : B("", !0)], 64)) : B("", !0)
		], 46, jm)], 4));
	}
}), Lm = ["data-orientation"], Rm = /* @__PURE__ */ h({
	__name: "ruler",
	props: { orientation: {} },
	setup(e) {
		let t = e, n = Q().store(), r = F(null), i = null, a = null;
		function s() {
			let e = r.value;
			if (!e) return;
			let i = window.devicePixelRatio || 1, a = e.clientWidth, o = e.clientHeight;
			(e.width !== Math.round(a * i) || e.height !== Math.round(o * i)) && (e.width = Math.round(a * i), e.height = Math.round(o * i));
			let s = e.getContext("2d");
			if (!s) return;
			s.setTransform(i, 0, 0, i, 0, 0), s.clearRect(0, 0, a, o);
			let c = getComputedStyle(e);
			s.fillStyle = c.getPropertyValue("--color-panel").trim(), s.fillRect(0, 0, a, o);
			let l = t.orientation === "horizontal", u = 96 / 25.4 * n.view.zoom, d = l ? n.view.scrollPos.left : n.view.scrollPos.top, f = l ? a : o, p = [
				1,
				2,
				5,
				10,
				20,
				50,
				100,
				200,
				500,
				1e3
			].find((e) => e * u >= 7) ?? 2e3, m = p * 5 * u >= 34 ? p * 5 : p * 10, h = n.view.originOf(n.scope.active?.id ?? n.page.activeId), g = 0;
			h && (g = l ? h.x : h.y);
			let _ = (d - 20) / u - g, v = (d + f - 20) / u - g, y = Math.floor(_ / p) * p;
			s.strokeStyle = c.getPropertyValue("--color-edge-2").trim(), s.fillStyle = c.getPropertyValue("--color-ink-dim").trim(), s.lineWidth = 1, s.font = "9px \"Segoe UI\", sans-serif", s.textBaseline = "top";
			for (let e = y; e <= v + p; e += p) {
				let t = (e + g) * u - d + 20, n = Math.abs(e % m) < 1e-6, r = n ? 9 : 5;
				if (s.beginPath(), l) {
					let e = Math.round(t) + .5;
					s.moveTo(e, 20 - r), s.lineTo(e, 20);
				} else {
					let e = Math.round(t) + .5;
					s.moveTo(20 - r, e), s.lineTo(20, e);
				}
				if (s.stroke(), n) {
					let n = String(Math.round(e));
					l ? (s.textAlign = "left", s.fillText(n, t + 3, 3)) : (s.save(), s.translate(3, t + 2), s.rotate(-Math.PI / 2), s.textAlign = "right", s.fillText(n, 0, 0), s.restore());
				}
			}
			let b = n.view.cursorContent;
			if (b) {
				let e = (l ? b.x : b.y) * u - d + 20;
				e >= 0 && e <= f && (s.strokeStyle = c.getPropertyValue("--color-accent").trim(), s.beginPath(), l ? (s.moveTo(e + .5, 0), s.lineTo(e + .5, 20)) : (s.moveTo(0, e + .5), s.lineTo(20, e + .5)), s.stroke());
			}
		}
		function c(e) {
			if (e.button !== 0 || n.view.settings.guidesLocked) return;
			let r = ii(n).contentMmFromClient(e.clientX, e.clientY, n.view.zoom), i = t.orientation === "horizontal", a = n.view.pageLayouts.find((e) => i ? r.x >= e.x && r.x <= e.x + e.page.width : r.y >= e.y && r.y <= e.y + e.page.height) ?? n.view.getLayout(n.scope.active?.id ?? "");
			if (!a) return;
			let o = n.view.toLocal(a.page.id, r);
			if (!o) return;
			let s = i ? o.y : o.x, c = n.guide.add(a.page.id, i ? "horizontal" : "vertical", s, { transient: !0 });
			c && (n.scope.activate(a.page.id), xp(n, e, a.page, c, { discardIfUnmoved: !0 }));
		}
		return o(() => {
			n.view.scrollPos.left, n.view.scrollPos.top, n.view.zoom, n.view.cursorContent?.x, n.view.cursorContent?.y, s();
		}), qe(() => {
			a = new MutationObserver(s), a.observe(document.documentElement, {
				attributeFilter: ["theme-mode"],
				attributes: !0
			});
			let e = r.value;
			e && (i = new ResizeObserver(() => {
				s();
			}), i.observe(e));
		}), Pe(() => {
			a?.disconnect(), a = null, i?.disconnect(), i = null;
		}), (t, n) => (W(), P("canvas", {
			ref_key: "canvasRef",
			ref: r,
			class: R(["block bg-panel", e.orientation === "horizontal" ? "h-(--ruler-thickness) w-full" : "h-full w-(--ruler-thickness)"]),
			"data-component": "ruler",
			"data-orientation": e.orientation,
			onPointerdown: c
		}, null, 42, Lm));
	}
}), zm = { class: "flex w-full items-center gap-3" }, Bm = { class: "shrink-0 text-compact text-ink-dim" }, Vm = { class: "min-w-0 flex-1" }, Hm = { class: "flex w-full flex-wrap items-center gap-x-3 gap-y-2" }, Um = ["title"], Wm = { class: "flex shrink-0 items-center gap-1 text-compact text-ink-dim" }, Gm = { class: "w-32 shrink-0" }, Km = /* @__PURE__ */ h({
	__name: "template-editing-banner",
	setup(e) {
		let t = Q(), n = t.store(), r = F(""), i = O({
			get() {
				let e = n.template.editingPage?.id, t = e ? n.template.resolveEditingPage(e) : void 0;
				return t ? ut(t) : "#ffffff";
			},
			set(e) {
				let r = n.template.editingId;
				r && t.commands.invoke("template.update", r, { background: e }, { transient: !0 });
			}
		}), o = O(() => [{
			label: J("designer.templateBanner.noTemplateLabel"),
			value: ""
		}, ...n.template.list.filter((e) => e.id !== n.template.editingId).map((e) => ({
			label: e.name,
			value: e.id
		}))]);
		function s() {
			t.commands.dispatch("template.pageSetup");
		}
		function c() {
			let e = n.template.editingId;
			e && r.value.trim() && t.commands.invoke("template.rename", e, r.value);
		}
		function l() {
			n.history.commit();
		}
		function u(e) {
			let r = n.template.editingId;
			r && t.commands.invoke("template.update", r, { facingPages: e });
		}
		function d(e) {
			let r = n.template.editingId;
			r && typeof e == "string" && t.commands.invoke("template.update", r, { baseTemplateId: e });
		}
		return G(() => n.template.editingTemplate?.name ?? "", (e) => {
			r.value = e;
		}, { immediate: !0 }), (e, f) => {
			let p = Ut, m = Nn, h = Ft;
			return W(), P(L, null, [a("div", zm, [
				q(Y, {
					name: "template",
					class: "h-4 w-4 shrink-0 text-accent"
				}),
				a("span", Bm, H(T(J)("designer.templateBanner.editingLabel")), 1),
				a("div", Vm, [q(p, {
					modelValue: r.value,
					"onUpdate:modelValue": f[0] ||= (e) => r.value = e,
					"data-tutorial-control": "template-name",
					size: "small",
					"aria-label": T(J)("designer.templateBanner.nameLabel"),
					onBlur: c,
					onEnter: c
				}, null, 8, ["modelValue", "aria-label"])]),
				q(m, {
					"data-tutorial-control": "template-settings",
					size: "small",
					variant: "outline",
					onClick: s
				}, {
					icon: I(() => [q(Y, {
						name: "sliders",
						class: "h-3.5 w-3.5"
					})]),
					default: I(() => [z(" " + H(T(J)("designer.pageView.pageSettingsLabel")), 1)]),
					_: 1
				}),
				q(m, {
					"data-tutorial-control": "template-done",
					size: "small",
					theme: "primary",
					variant: "base",
					onClick: f[1] ||= (e) => T(t).commands.dispatch("template.exitEdit")
				}, {
					icon: I(() => [q(Y, {
						name: "check",
						class: "h-3.5 w-3.5"
					})]),
					default: I(() => [z(" " + H(T(J)("designer.templateBanner.doneButton")), 1)]),
					_: 1
				})
			]), a("div", Hm, [
				a("div", {
					class: "flex shrink-0 items-center gap-1 text-compact text-ink-dim",
					title: T(J)("designer.templateBanner.backgroundHint")
				}, [z(H(T(J)("designer.templateBanner.backgroundLabel")) + " ", 1), q(pr, {
					modelValue: i.value,
					"onUpdate:modelValue": f[2] ||= (e) => i.value = e,
					onCommit: l
				}, null, 8, ["modelValue"])], 8, Um),
				T(n).template.editingTemplate?.owner ? B("", !0) : (W(), V(h, {
					key: 0,
					"data-tutorial-control": "facing-pages",
					checked: T(n).template.editingTemplate?.facingPages === !0,
					onChange: f[3] ||= (e) => u(!!e)
				}, {
					default: I(() => [z(H(T(J)("designer.templateBanner.facingPages")), 1)]),
					_: 1
				}, 8, ["checked"])),
				a("label", Wm, [z(H(T(J)("designer.templateBanner.baseTemplateLabel")) + " ", 1), a("div", Gm, [q(T(Nt), {
					size: "small",
					value: T(n).template.editingTemplate?.baseTemplateId ?? "",
					options: o.value,
					"aria-label": T(J)("designer.templateBanner.baseTemplateLabel"),
					onChange: d
				}, null, 8, [
					"value",
					"options",
					"aria-label"
				])])])
			])], 64);
		};
	}
});
function qm(e, t) {
	let n = F(!1), r, i = O(() => n.value ? "cursor-grabbing select-none" : e.spacePanning || e.activeTool === "hand" ? "cursor-grab" : "");
	function a(i) {
		if (!e.spacePanning && e.activeTool !== "hand" && i.button !== 1) return;
		i.preventDefault(), i.stopPropagation();
		let a = t.value;
		if (!a) return;
		r?.(), n.value = !0;
		let o = i.clientX, s = i.clientY, c = a.scrollLeft, l = a.scrollTop;
		r = Mn({
			onEnd() {
				n.value = !1, r = void 0;
			},
			onMove(e) {
				a.scrollLeft = c - (e.event.clientX - o), a.scrollTop = l - (e.event.clientY - s);
			},
			pointerId: i.pointerId,
			startPoint: {
				x: o,
				y: s
			},
			tag: "pan",
			target: a
		});
	}
	return Pe(() => r?.()), {
		onStagePointerDown: a,
		panningClass: i
	};
}
function Jm(e) {
	let { bannerEl: t, contentEl: n, scrollEl: r, store: i } = e, a = null;
	Mr(r, () => {
		r.value && i.view.setViewportSize({
			height: r.value.clientHeight,
			width: r.value.clientWidth
		});
	});
	function o() {
		return i.view.settings.showRulers ? 20 : 0;
	}
	function s() {
		let e = t.value;
		return e ? e.offsetHeight + 40 : 0;
	}
	function c() {
		let e = r.value;
		e && (i.view.setScrollPos({
			left: e.scrollLeft,
			top: e.scrollTop
		}), h());
	}
	function l(e) {
		if (!(e.ctrlKey || e.metaKey)) return;
		e.preventDefault();
		let t = r.value;
		if (!t) return;
		let n = t.getBoundingClientRect(), a = e.clientX - n.left, o = e.clientY - n.top;
		u(i.view.zoom * Math.exp(-e.deltaY * .0018), {
			x: a,
			y: o
		});
	}
	function u(e, t) {
		let a = r.value;
		if (!a || !n.value) {
			i.view.setZoom(e);
			return;
		}
		let c = o(), l = c + s(), u = a.getBoundingClientRect(), d = ii(i), f = (e) => d.contentMmFromClient(u.left + e.x, u.top + e.y, i.view.zoom), p = t ?? {
			x: (c + a.clientWidth) / 2,
			y: (l + a.clientHeight) / 2
		}, m = f(p);
		if (!t) {
			let e = i.view.pageLayouts, t = i.view.getLayout(i.page.activeId) ?? e[0];
			if (!e.some(({ page: e, x: t, y: n }) => m.x >= t && m.x <= t + e.width && m.y >= n && m.y <= n + e.height) && t) {
				let n = f({
					x: c,
					y: l
				}), r = f({
					x: a.clientWidth,
					y: a.clientHeight
				}), o = [t, ...e].find(({ page: e, x: t, y: i }) => t < r.x && t + e.width > n.x && i < r.y && i + e.height > n.y);
				if (o) {
					let { page: e, x: t, y: a } = o, s = {
						x: (Math.max(t, n.x) + Math.min(t + e.width, r.x)) / 2,
						y: (Math.max(a, n.y) + Math.min(a + e.height, r.y)) / 2
					};
					p = {
						x: p.x + (s.x - m.x) * i.view.pxPerMm,
						y: p.y + (s.y - m.y) * i.view.pxPerMm
					}, m = s;
				} else m = {
					x: t.x + t.page.width / 2,
					y: t.y + t.page.height / 2
				};
			}
		}
		let h = i.view.zoom;
		i.view.setZoom(e), h !== i.view.zoom && me(() => d.scrollToContentPoint(m, p.x, p.y, i.view.zoom));
	}
	function d() {
		let e = r.value, t = i.view.pagesBoundsMm;
		if (!e || !t) return;
		let n = (t.width + 80) * de, a = (t.height + 80) * de, c = e.clientWidth - o(), l = e.clientHeight - o() - s();
		i.view.setZoom(x(Math.min(c / n, l / a), .05, 4)), me(() => {
			let n = i.view.pxPerMm;
			e.scrollLeft = (t.x + t.width / 2) * n + o() - e.clientWidth / 2, e.scrollTop = (t.y + t.height / 2) * n + o() - (e.clientHeight + s()) / 2;
		});
	}
	function f() {
		i.view.setZoom(1), me(() => p(i.page.active, "instant"));
	}
	function p(e, t = "smooth") {
		let n = r.value, a = e ? i.view.getLayout(e.id) : null, s = a ? {
			...a,
			height: a.page.height,
			width: a.page.width
		} : i.view.pagesBoundsMm;
		n && s && n.scrollTo({
			behavior: t,
			left: (s.x + s.width / 2) * i.view.pxPerMm + o() - n.clientWidth / 2,
			top: (s.y + s.height / 2) * i.view.pxPerMm + o() - n.clientHeight / 2
		});
	}
	function m(e) {
		let t = i.view.getLayout(e.id);
		t && r.value && r.value.scrollTo({
			behavior: "smooth",
			left: (t.x - 10) * i.view.pxPerMm,
			top: (t.y - 10) * i.view.pxPerMm
		});
	}
	function h() {
		a && i.view.setCursorContent(ii(i).contentMmFromClient(a.x, a.y, i.view.zoom));
	}
	function g(e) {
		a = {
			x: e.clientX,
			y: e.clientY
		}, h();
	}
	function _() {
		a = null, i.view.setCursorContent(null);
	}
	return G(() => [i.view.zoom, i.view.settings.showRulers], h, { flush: "post" }), G([
		() => i.history.restoredRevision,
		() => i.scope.id,
		() => i.template.editingTemplate?.facingPages
	], ([e], [t]) => {
		e === t && d();
	}, { flush: "post" }), qe(() => {
		ii(i).registerStageElements(r.value, n.value), ii(i).registerStageController({
			centerPages: p,
			fitToViewport: d,
			scrollToPage: m,
			zoomReset: f,
			zoomTo: u
		});
		let e = r.value;
		e && i.view.setViewportSize({
			height: e.clientHeight,
			width: e.clientWidth
		});
	}), Pe(() => {
		i.view.setViewportSize({
			height: 0,
			width: 0
		}), _(), ii(i).registerStageElements(null, null), ii(i).registerStageController(null);
	}), {
		onScroll: c,
		onStagePointerLeave: _,
		onStagePointerMove: g,
		onWheel: l
	};
}
var Ym = ["data-isolated"], Xm = { class: "absolute top-(--isolation-bar-height) bottom-0 left-0 z-canvas-tools" }, Zm = ["aria-label", "title"], Qm = ["title"], $m = ["title"], eh = ["title"], th = ["title"], nh = ["onClick"], rh = { class: "flex-1 truncate text-left" }, ih = {
	key: 0,
	class: "text-caption text-accent"
}, ah = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "canvas-stage",
	setup(e) {
		let t = X(), n = Q().store(), { commands: r } = Q(), i = F(null), o = F(null), s = F(null), c = F(!1), l = F(null);
		mr([{
			run: C,
			shortcut: "Escape"
		}], {
			enabled: () => c.value,
			target: () => document
		});
		let u = O(() => ({
			height: `${n.view.contentSizeMm.height * n.view.pxPerMm}px`,
			width: `${n.view.contentSizeMm.width * n.view.pxPerMm}px`
		})), d = O(() => n.template.editingTemplate !== void 0), { onStagePointerDown: f, panningClass: p } = qm(n.view, i), { onScroll: m, onStagePointerLeave: h, onStagePointerMove: g, onWheel: _ } = Jm({
			bannerEl: l,
			contentEl: o,
			scrollEl: i,
			store: n
		}), v = O(() => {
			let e = n.scope.active;
			return e.name || J("designer.canvasStage.numberedPageName", { pageNumber: n.scope.pages.indexOf(e) + 1 });
		}), y = O(() => n.view.settings.showRulers ? "pt-(--ruler-thickness) pl-(--ruler-thickness)" : "");
		Rr(s, C);
		function b(e, ...t) {
			r.dispatch(e, ...t);
		}
		function x(e) {
			S(!1), b("view.centerPages", e.id);
		}
		function S(e) {
			c.value = e;
		}
		function C() {
			S(!1);
		}
		function w(e) {
			e.button !== 0 || n.view.spacePanning || n.view.activeTool === "hand" || e.target instanceof Element && e.target.closest("[data-page-surface]") || (n.view.activeTool === "select" ? (n.ui.closeContextMenu(), Gf(n, e)) : n.selection.clear()), f(e);
		}
		function E(e) {
			e.target instanceof Element && e.target.closest("[data-page-surface]") || (e.preventDefault(), n.ui.openContextMenu(e.clientX, e.clientY, D()));
		}
		function D() {
			return [
				...Kn(r, Zr.map((e) => `canvas.background.${e.id}`), b),
				wn(),
				...Kn(r, ["canvas.background.custom"], b)
			];
		}
		return (e, r) => (W(), P("div", {
			class: "relative flex-1 overflow-hidden [--isolation-bar-height:0px] data-isolated:[--isolation-bar-height:var(--td-comp-size-l)]",
			"data-isolated": !!T(n).elementGroup.isolated || void 0,
			style: K({
				"--ruler-thickness": `${T(20)}px`,
				background: T(n).view.canvasBackground
			})
		}, [
			T(n).view.settings.showRulers ? (W(), P(L, { key: 0 }, [
				q(Rm, {
					orientation: "horizontal",
					class: "absolute inset-x-0 top-0 z-canvas-tools"
				}),
				a("div", Xm, [q(Rm, { orientation: "vertical" })]),
				r[7] ||= a("div", {
					"aria-hidden": "true",
					class: "absolute top-0 left-0 z-canvas-tools size-(--ruler-thickness) bg-panel",
					"data-component": "ruler-corner"
				}, null, -1),
				r[8] ||= a("div", {
					"aria-hidden": "true",
					class: "pointer-events-none absolute top-[calc(var(--ruler-thickness)+var(--isolation-bar-height))] right-0 bottom-0 left-(--ruler-thickness) z-canvas-tools",
					"data-component": "ruler-shadow"
				}, null, -1)
			], 64)) : B("", !0),
			T(n).elementGroup.isolated ? (W(), P("div", {
				key: 1,
				"data-component": "isolation-bar",
				class: R(["absolute inset-x-0 z-canvas-tools flex h-(--isolation-bar-height) min-w-0 items-center gap-1.5 border-b border-accent/60 bg-panel-2 px-1 text-xs text-ink", T(n).view.settings.showRulers ? "top-(--ruler-thickness)" : "top-0"])
			}, [
				a("button", {
					type: "button",
					class: "flex size-6 shrink-0 items-center justify-center rounded-sm hover:bg-panel-3 focus-visible:outline-2 focus-visible:outline-focus-border",
					"aria-label": T(J)("designer.canvasStage.exitIsolation"),
					title: T(J)("designer.canvasStage.exitIsolation"),
					onClick: r[0] ||= (e) => b("elementGroup.clearIsolation")
				}, [q(Y, {
					name: "arrow-left",
					class: "size-4"
				})], 8, Zm),
				q(Y, {
					name: "layers",
					class: "size-3.5 shrink-0 text-ink-dim"
				}),
				a("span", {
					class: "max-w-1/2 truncate text-ink-dim",
					title: v.value
				}, H(v.value), 9, Qm),
				q(Y, {
					name: "chevron-right",
					class: "size-3 shrink-0 text-ink-dim"
				}),
				a("span", {
					class: "truncate",
					title: T(n).elementGroup.isolated.name
				}, H(T(n).elementGroup.isolated.name), 9, $m)
			], 2)) : B("", !0),
			d.value ? (W(), P("div", {
				key: 2,
				ref_key: "bannerRef",
				ref: l,
				class: "absolute left-8 top-[calc(var(--isolation-bar-height)+--spacing(7))] z-canvas-tools flex w-120 max-w-[calc(100%-44px)] flex-wrap items-center gap-x-3 gap-y-2 rounded border border-edge bg-panel-2 px-3 py-2 [box-shadow:0_6px_20px_var(--color-shadow)]"
			}, [q(Km)], 512)) : B("", !0),
			d.value ? B("", !0) : (W(), P("div", {
				key: 3,
				ref_key: "locateGroupRef",
				ref: s,
				"data-component": "canvas-locator",
				class: R(["absolute bottom-3 right-3 z-canvas-tools flex items-stretch [border-radius:3px] border border-edge bg-floating-panel", T(t)("canvas-locator")])
			}, [
				a("button", {
					"data-test-part": "canvas-locator__button",
					type: "button",
					class: R(["flex h-7 w-7 items-center justify-center text-ink-dim hover:bg-panel-3 hover:text-ink", T(t)("canvas-locator__button")]),
					title: T(J)("designer.canvasStage.locateCurrentPageTitle"),
					onClick: r[1] ||= (e) => b("view.centerPages")
				}, [q(Y, {
					name: "locate",
					class: "h-4 w-4"
				})], 10, eh),
				a("div", { class: R(["w-px [margin:5px_0] [background:var(--color-edge)]", T(t)("canvas-locator__divider")]) }, null, 2),
				a("button", {
					"data-test-part": "canvas-locator__button",
					type: "button",
					class: R(["flex h-7 w-7 items-center justify-center text-ink-dim hover:bg-panel-3 hover:text-ink", T(t)("canvas-locator__button")]),
					title: T(J)("designer.canvasStage.selectPageTitle"),
					onClick: r[2] ||= (e) => S(!c.value)
				}, [q(Y, {
					name: "chevron-down",
					class: "h-3.5 w-3.5"
				})], 10, th),
				c.value ? (W(), P("div", {
					key: 0,
					class: R(["absolute right-0 min-w-52.5 max-h-60 overflow-y-auto border border-edge bg-panel-2 [bottom:calc(100%_+_6px)] [padding:4px_0] [border-radius:3px] [box-shadow:0_8px_24px_var(--color-shadow)]", T(t)("canvas-locator__menu")])
				}, [(W(!0), P(L, null, U(T(n).view.pageLayouts, (e, r) => (W(), P("button", {
					key: e.page.id,
					"data-component": "canvas-locator__item",
					type: "button",
					class: R(["flex w-full items-center gap-1.5 [padding:5px_10px] text-xs text-left text-ink whitespace-nowrap hover:bg-menu-hover hover:text-menu-foreground", T(t)("canvas-locator__item")]),
					onClick: (t) => x(e.page)
				}, [
					q(Y, {
						name: "locate",
						class: "h-3.5 w-3.5 shrink-0"
					}),
					a("span", rh, H(T(J)("designer.canvasStage.pageSummary", {
						pageName: e.page.name || T(J)("designer.canvasStage.numberedPageName", { pageNumber: r + 1 }),
						width: e.page.width,
						height: e.page.height
					})), 1),
					e.page.id === T(n).page.activeId ? (W(), P("span", ih, H(T(J)("designer.canvasStage.currentPageIndicator")), 1)) : B("", !0)
				], 10, nh))), 128))], 2)) : B("", !0)
			], 2)),
			a("div", {
				ref_key: "scrollEl",
				ref: i,
				"data-tutorial-control": "canvas-background",
				class: R(["absolute inset-x-0 top-(--isolation-bar-height) bottom-0 overflow-auto", [T(p), y.value]]),
				onScroll: r[3] ||= (...e) => T(m) && T(m)(...e),
				onWheel: r[4] ||= (...e) => T(_) && T(_)(...e),
				onPointerdown: w,
				onPointermove: r[5] ||= (...e) => T(g) && T(g)(...e),
				onPointerleave: r[6] ||= (...e) => T(h) && T(h)(...e),
				onContextmenu: E
			}, [a("div", {
				ref_key: "contentEl",
				ref: o,
				class: "relative",
				style: K(u.value)
			}, [(W(!0), P(L, null, U(T(n).view.pageLayouts, (e) => (W(), V(Im, {
				key: e.page.id,
				page: e.page,
				"offset-x": e.x,
				"offset-y": e.y,
				"px-per-mm": T(n).view.pxPerMm
			}, null, 8, [
				"page",
				"offset-x",
				"offset-y",
				"px-per-mm"
			]))), 128)), q(qf)], 4)], 34)
		], 12, Ym));
	}
}), [["__scopeId", "data-v-801a7203"]]), oh = 8, sh = /* @__PURE__ */ h({
	__name: "context-menu",
	setup(e) {
		let t = Q().store(), n = Oe(Wr, void 0), { isTop: r, zIndex: i } = Xr(() => t.ui.contextMenu.open), a = F(null);
		mr([{
			run: t.ui.closeContextMenu,
			shortcut: "Escape"
		}], {
			enabled: () => t.ui.contextMenu.open && r.value,
			target: () => document
		});
		let o = O(() => {
			let e = t.ui.contextMenu.items.length * 30 + 10, n = t.ui.contextMenu.x, r = t.ui.contextMenu.y;
			return n + 200 > window.innerWidth && (n = window.innerWidth - 200 - oh), r + e > window.innerHeight && (r = window.innerHeight - e - oh), {
				x: Math.max(oh, n),
				y: Math.max(oh, r)
			};
		});
		function s(e) {
			e.disabled || (e.keepOpen || t.ui.closeContextMenu(), e.action());
		}
		function c(e) {
			if (jo(e)) return;
			let n = a.value;
			n && e.target instanceof Node && n.contains(e.target) || t.ui.contextMenu.open && t.ui.closeContextMenu();
		}
		return qe(() => {
			window.addEventListener("pointerdown", c, !0);
		}), Pe(() => {
			window.removeEventListener("pointerdown", c, !0);
		}), (e, r) => (W(), V(ze, { to: T(n)?.() ?? "body" }, [T(t).ui.contextMenu.open ? (W(), P("div", {
			key: 0,
			ref_key: "menuRef",
			ref: a,
			"data-context-menu": "",
			class: "fixed min-w-45 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]",
			style: K({
				left: `${o.value.x}px`,
				top: `${o.value.y}px`,
				zIndex: T(i)
			}),
			onPointerdown: r[0] ||= $(() => {}, ["stop"]),
			onContextmenu: r[1] ||= $(() => {}, ["prevent"])
		}, [q(Vo, {
			items: T(t).ui.contextMenu.items,
			onSelect: s
		}, null, 8, ["items"])], 36)) : B("", !0)], 8, ["to"]));
	}
}), ch = [
	"data-kind",
	"onMouseenter",
	"onMouseleave",
	"onFocusin",
	"onFocusout"
], lh = ["aria-label"], uh = ["aria-label"], dh = /*#__PURE__*/ qt(/* @__PURE__ */ h({
	__name: "toast-host",
	setup(e) {
		let t = X(), n = Oe(Wr, void 0), r = Q(), i = r.store(), o = O(() => r.zIndex.currentZIndex + 1);
		function c(e, t) {
			let n = t.currentTarget;
			n instanceof HTMLElement && n.matches(":hover, :focus-within") || i.ui.resumeToast(e);
		}
		return (e, r) => {
			let l = ko, u = _o;
			return W(), V(ze, { to: T(n)?.() ?? "body" }, [y(a("div", {
				"data-component": "designer-feedback",
				class: R(["fixed inset-0 flex items-start justify-center box-border overflow-hidden pointer-events-none px-4 py-6", T(t)("designer-feedback")]),
				style: K({ zIndex: o.value })
			}, [q(qr, {
				name: "designer-feedback",
				tag: "div",
				class: R(["flex flex-col items-center gap-2 box-border w-full max-w-110 max-h-full overflow-y-auto p-2 pointer-events-auto", T(t)("designer-feedback__list")])
			}, {
				default: I(() => [(W(!0), P(L, null, U(T(i).ui.toasts, (e) => (W(), P("div", {
					key: e.id,
					"data-component": "designer-feedback__item",
					"data-kind": e.kind,
					class: R(["shrink-0 max-w-full", [T(t)("designer-feedback__item"), T(t)(`designer-feedback__item--${e.kind}`)]]),
					onMouseenter: (t) => T(i).ui.pauseToast(e.id),
					onMouseleave: (t) => c(e.id, t),
					onFocusin: (t) => T(i).ui.pauseToast(e.id),
					onFocusout: (t) => c(e.id, t)
				}, [e.kind === "error" ? (W(), V(l, {
					key: 0,
					"data-component": "designer-feedback__notification",
					class: R(T(t)("designer-feedback__notification")),
					theme: "error",
					title: T(J)("designer.toastHost.errorTitle"),
					content: e.text,
					duration: 0,
					role: "alert",
					onCloseBtnClick: (t) => T(i).ui.dismissToast(e.id)
				}, {
					"close-btn": I(() => [a("button", {
						type: "button",
						class: R(["inline-flex items-center justify-center border-0 rounded-[var(--td-radius-default)] bg-transparent text-ink-dim cursor-pointer w-5.5 h-5.5 p-0 focus-visible:[outline:1px_solid_var(--color-accent)] hover:bg-panel-3 hover:text-ink", T(t)("designer-feedback__close")]),
						"aria-label": T(J)("components.baseDialog.closeLabel")
					}, [q(T(Rn))], 10, lh)]),
					_: 1
				}, 8, [
					"class",
					"title",
					"content",
					"onCloseBtnClick"
				])) : (W(), V(u, {
					key: 1,
					"data-component": "designer-feedback__message",
					class: R(T(t)("designer-feedback__message")),
					theme: e.kind,
					content: e.text,
					duration: 0,
					"close-btn": "",
					role: "status",
					onCloseBtnClick: (t) => T(i).ui.dismissToast(e.id)
				}, {
					icon: I(() => [(W(), V(s(e.kind === "success" ? T(Di) : T(ji)), {
						"data-part": "message-icon",
						"aria-hidden": "true"
					}))]),
					"close-btn": I(() => [a("button", {
						type: "button",
						class: R(["inline-flex size-6 items-center justify-center rounded-full border-0 bg-transparent p-0 text-current focus-visible:[outline:1px_solid_currentColor] hover:bg-surface-hover hover:text-ink", T(t)("designer-feedback__close")]),
						"aria-label": T(J)("components.baseDialog.closeLabel")
					}, [q(T(Rn), { "aria-hidden": "true" })], 10, uh)]),
					_: 2
				}, 1032, [
					"class",
					"theme",
					"content",
					"onCloseBtnClick"
				]))], 42, ch))), 128))]),
				_: 1
			}, 8, ["class"])], 6), [[Gr, T(i).ui.toasts.length > 0]])], 8, ["to"]);
		};
	}
}), [["__scopeId", "data-v-c9ee1077"]]), fh = {
	"data-designer-shell": "",
	class: "flex h-full flex-col overflow-hidden bg-app text-ink",
	style: {
		minHeight: "var(--designer-min-height)",
		minWidth: "var(--designer-min-width)"
	}
}, ph = { class: "flex min-h-0 flex-1 flex-nowrap" }, mh = { class: "flex min-w-0 flex-1 flex-col" }, hh = { class: "flex h-7 shrink-0 items-center overflow-hidden border-t border-edge bg-panel px-3 text-compact text-ink-dim" }, gh = /* @__PURE__ */ h({
	__name: "designer-shell",
	props: {
		infoBar: {
			type: Boolean,
			default: !0
		},
		menuBar: {
			type: Boolean,
			default: !0
		},
		optionsBar: {
			type: Boolean,
			default: !0
		},
		panels: {
			type: Boolean,
			default: !0
		},
		toolBar: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = Q(), n = e, { commands: r, errors: i } = t, o = [
			"file",
			"edit",
			"page",
			"layout",
			"data",
			"view",
			"export",
			"help"
		], s = {
			data: "database",
			edit: "rename",
			export: "download",
			file: "file",
			help: "help",
			layout: "align-left",
			page: "layers",
			view: "eye"
		}, c = O(() => o.map((e) => ({
			icon: s[e],
			items: ar(r.byGroup(e), u),
			label: pi[e]
		})));
		function l(e) {
			(e.ctrlKey || e.metaKey) && e.preventDefault();
		}
		function u(e, ...t) {
			r.dispatch(e, ...t);
		}
		function d() {
			u("view.zoomFit");
		}
		return Bn(() => t.store().ui.themeMode, (e) => t.errors.capture(e, { source: "theme.transition" })), mi(t), Fr(window, "wheel", l, {
			capture: !0,
			passive: !1
		}), qe(() => {
			if (window === window.top) {
				let e = Hr(window, () => t.store().document.dirty);
				at(e);
			}
			requestAnimationFrame(() => {
				d();
			});
		}), (e, t) => (W(), P("div", fh, [
			n.menuBar ? (W(), V(es, {
				key: 0,
				"data-tutorial": "menu",
				menus: c.value
			}, null, 8, ["menus"])) : B("", !0),
			a("div", ph, [
				n.toolBar ? (W(), V(_s, { key: 0 })) : B("", !0),
				a("div", mh, [n.optionsBar ? (W(), V(ds, { key: 0 })) : B("", !0), q(T(kr), { runtime: T(i) }, {
					fallback: I(({ error: e, reset: t }) => [q(Sr, {
						detail: T(se)(e),
						class: "min-h-0 flex-1",
						title: T(J)("designer.designerShell.canvasRenderFailed"),
						onRetry: t
					}, null, 8, [
						"detail",
						"title",
						"onRetry"
					])]),
					default: I(() => [q(ah, { "data-tutorial": "canvas" })]),
					_: 1
				}, 8, ["runtime"])]),
				n.panels ? (W(), V(Bf, { key: 1 })) : B("", !0)
			]),
			a("div", hh, [q(Hf)]),
			n.infoBar ? (W(), V(yf, {
				key: 1,
				onFit: d
			})) : B("", !0),
			q(sh),
			q(dh),
			q(Nu),
			q(xc, { name: "page" }, {
				default: I(({ session: e }) => [q(ju, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(vs),
			q(Au),
			q(bc),
			q(Il),
			q(xc, { name: "repeat" }, {
				default: I(({ session: e }) => [q(Iu, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(xc, { name: "follow" }, {
				default: I(({ session: e }) => [q(Yl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(xc, { name: "follow-join" }, {
				default: I(({ session: e }) => [q(Yl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(xc, { name: "follow-manager" }, {
				default: I(({ session: e }) => [q(Ou, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(xc, { name: "repeat-manager" }, {
				default: I(({ session: e }) => [q(td, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(xc, { name: "element" }, {
				default: I(({ session: e }) => [q(Nl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			q(ku),
			q(ys),
			q(Md),
			q(nf)
		]));
	}
});
export { gh as default };
