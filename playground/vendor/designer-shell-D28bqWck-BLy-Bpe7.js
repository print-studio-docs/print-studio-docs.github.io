import { $a as e, $o as t, $r as n, $t as r, Ai as i, At as a, Ba as o, Bs as s, Ca as c, Ci as l, Cr as u, E as d, Ea as f, En as p, Er as m, Fn as h, Fo as g, Fr as _, Gn as v, Gr as y, H as b, Ht as x, In as S, Ir as C, It as w, Ja as T, Ki as E, La as ee, Li as te, Lr as ne, Ls as D, M as re, Mi as O, No as k, Nr as A, On as ie, Oo as j, Ot as ae, Pa as oe, Ri as M, Rn as se, Rr as ce, S as le, Sr as ue, Ti as de, Tr as fe, Ua as pe, Ur as me, Va as N, Vn as he, Vr as ge, Vs as P, W as _e, Wa as ve, Wr as ye, X as be, Xi as xe, Xo as Se, Xr as Ce, Yr as we, Zr as Te, Zt as Ee, _i as De, _r as Oe, aa as F, ai as ke, ar as Ae, as as je, at as Me, bo as Ne, ci as Pe, cn as Fe, co as Ie, cr as Le, ds as Re, dt as ze, eo as I, fa as L, fn as Be, g as Ve, gi as He, gr as Ue, ha as R, i as We, ia as z, is as B, ji as Ge, jr as Ke, ki as qe, ko as Je, kr as Ye, lr as Xe, mr as Ze, ms as V, mt as Qe, na as H, nn as $e, no as et, ns as tt, o as nt, oa as U, oi as rt, oo as W, ot as it, pa as G, pi as at, pr as ot, pt as st, q as ct, qr as lt, ra as K, rr as ut, s as dt, si as ft, so as pt, sr as mt, ss as ht, u as gt, uo as _t, ur as vt, ut as yt, vi as bt, vr as xt, w as St, xi as Ct, xn as wt, xo as Tt, xr as Et, yi as Dt, yr as Ot, za as kt, zr as At } from "./types-BllerVV0-BepxsXZK.js";
import { I as q, P as jt, a as Mt, c as Nt, m as Pt, p as Ft, t as It } from "./inspector-layout-DQvF25oa-ChbWDc-O.js";
import { $ as Lt, $t as Rt, A as zt, At as Bt, B as Vt, Bt as Ht, C as Ut, Ct as Wt, D as Gt, Dt as Kt, E as qt, Et as Jt, F as Yt, Ft as Xt, G as Zt, Gt as Qt, H as $t, Ht as en, I as tn, It as nn, J as rn, Jt as an, K as on, Kt as sn, L as cn, Lt as ln, M as un, Mt as dn, N as fn, Nt as pn, O as mn, Ot as hn, P as gn, Pt as _n, Q as vn, Qt as yn, R as bn, Rt as xn, S as Sn, St as Cn, T as wn, Tt as J, U as Tn, Ut as En, V as Dn, Vt as On, W as kn, Wt as An, X as jn, Xt as Mn, Y as Nn, Yt as Pn, Z as Fn, Zt as In, _ as Ln, _t as Rn, a as zn, an as Bn, at as Vn, b as Hn, bt as Y, c as Un, cn as Wn, ct as Gn, d as Kn, dn as qn, dt as Jn, en as Yn, et as Xn, f as Zn, fn as Qn, ft as $n, g as er, gn as tr, gt as nr, h as rr, hn as ir, ht as ar, i as or, in as sr, it as cr, j as lr, jt as ur, k as dr, kt as fr, l as pr, ln as mr, lt as hr, m as gr, mn as _r, mt as vr, n as yr, nn as br, nt as xr, o as Sr, on as Cr, ot as wr, p as Tr, pn as Er, pt as X, q as Dr, qt as Or, r as kr, rn as Ar, rt as jr, s as Mr, sn as Nr, st as Pr, t as Fr, tn as Ir, tt as Lr, u as Z, un as Rr, ut as zr, v as Br, vt as Vr, w as Hr, wt as Ur, x as Wr, xt as Gr, y as Q, yt as Kr, z as qr, zt as Jr } from "./standalone-C46w1Rw2-auXpvJGZ.js";
import { t as Yr } from "./document-unload-guard-DiyKeiVr-DX2QGVh3.js";
// ../node_modules/.pnpm/tdesign-icons-vue-next@0.4.12_vue@3.5.46_typescript@5.9.3_/node_modules/tdesign-icons-vue-next/esm/components/caret-right-small.js
function Xr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Zr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Xr(Object(n), !0).forEach(function(t) {
			tr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Qr = {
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
}, $r = R({
	name: "CaretRightSmallIcon",
	props: {
		size: { type: String },
		onClick: { type: Function },
		fillColor: { type: [Array, String] },
		strokeColor: { type: [Array, String] },
		strokeWidth: { type: Number }
	},
	setup(e, t) {
		var { attrs: n } = t, r = Ne, i = (r ? r() : `${c()?.uid ?? "unknown"}`).replace(/[^a-zA-Z0-9_]/g, ""), a = H(() => e.size), o = H(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), s = H(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[1] ?? e.strokeColor[0] : e.strokeColor : "currentColor"), l = H(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), u = H(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[1] ?? e.fillColor[0] : e.fillColor : "transparent"), d = H(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), { className: f, style: p } = _r(a), m = H(() => [
			"t-icon",
			"t-icon-caret-right-small",
			f.value
		]), h = H(() => Zr(Zr({ fill: "none" }, p.value), n.style)), g = H(() => ({
			class: m.value,
			style: h.value,
			onClick: (t) => e.onClick?.call(e, { e: t }),
			strokeColor1: o.value,
			strokeColor2: s.value,
			fillColor1: l.value,
			fillColor2: u.value,
			strokeWidth: e.strokeWidth || 2,
			filledColor: d.value,
			iconId: "caret-right-small",
			overlapMaskInstanceId: i
		}));
		return () => ir(Qr, g.value);
	}
}), ei = 200;
function ti(e, t, n, r) {
	var i = -1, a = ar, o = !0, s = e.length, c = [], l = t.length;
	if (!s) return c;
	n && (t = Lr(t, Kr(n))), r ? (a = sr, o = !1) : t.length >= ei && (a = Dn, o = !1, t = new jr(t));
	e: for (; ++i < s;) {
		var u = e[i], d = n == null ? u : n(u);
		if (u = r || u !== 0 ? u : 0, o && d === d) {
			for (var f = l; f--;) if (t[f] === d) continue e;
			c.push(u);
		} else a(t, d, r) || c.push(u);
	}
	return c;
}
var ni = Gn(function(e, t) {
	return wr(e) ? ti(e, Tn(t, 1, wr, !0)) : [];
}), ri = 0;
function ii(e) {
	var t = ++ri;
	return ln(e) + t;
}
var ai = {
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
}, oi = "32px", si = [
	"info",
	"success",
	"warning",
	"error",
	"question",
	"loading"
], ci = Object.keys({
	center: {
		left: "50%",
		top: "50%",
		transform: "translateX(-50%) translateY(-50%)"
	},
	left: {
		left: oi,
		top: "50%",
		transform: "translateY(-50%)"
	},
	bottom: {
		bottom: oi,
		left: "50%",
		transform: "translateX(-50%)"
	},
	right: {
		right: oi,
		top: "50%",
		transform: "translateY(-50%)"
	},
	top: {
		top: oi,
		left: "50%",
		transform: "translateX(-50%)"
	},
	"top-left": {
		left: oi,
		top: oi
	},
	"top-right": {
		right: oi,
		top: oi
	},
	"bottom-left": {
		left: oi,
		bottom: oi
	},
	"bottom-right": {
		right: oi,
		bottom: oi
	}
}), li = {
	duration: 200,
	easing: "linear"
};
function ui(e, t) {
	for (var n = Object.keys(t), r = 0; r < n.length; r += 1) {
		var i = n[r];
		e.style[i] = t[i];
	}
}
function di(e, t, n) {
	return ci.includes(e) ? [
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
function fi(e, t) {
	return ci.includes(e) ? [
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
function pi(e, t) {
	var n;
	if (e) {
		var r = di(t, e?.offsetWidth || 0, e?.offsetHeight || 0);
		r && (ui(e, r[r.length - 1]), (n = e.animate) == null || n.call(e, r, li));
	}
}
function mi(e, t, n) {
	if (e) {
		var r = fi(t, e.offsetHeight || 0);
		if (!r) n();
		else {
			ui(e, r[r.length - 1]);
			var i = e.animate && e.animate(r, li);
			i ? i.onfinish = function() {
				e.style.display = "none", n();
			} : (e.style.display = "none", n());
		}
	}
}
function hi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function gi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? hi(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : hi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var _i = R({
	name: "TMessage",
	props: gi(gi({}, ai), {}, {
		placement: String,
		className: String
	}),
	setup: function(e, t) {
		var n = t.slots, r = t.expose, i = Y("message"), a = Jt({
			InfoCircleFilledIcon: Cr,
			CheckCircleFilledIcon: Qn,
			ErrorCircleFilledIcon: Wn,
			HelpCircleFilledIcon: Nr,
			CloseIcon: mr
		}), o = a.InfoCircleFilledIcon, s = a.CheckCircleFilledIcon, c = a.ErrorCircleFilledIcon, l = a.HelpCircleFilledIcon, u = a.CloseIcon, d = Y(), p = En(), m = Kt(), h = B(null), g = B(null), _ = H(function() {
			var t = {};
			return si.forEach(function(n) {
				return t[`${d.value}-is-${n}`] = e.theme === n;
			}), [
				i.value,
				t,
				X({}, `${d.value}-is-closable`, e.closeBtn || n.closeBtn),
				e.className
			];
		}), v = function(t) {
			var n, r;
			(n = e.onClose) == null || n.call(e, {
				trigger: "close-click",
				e: t
			}), (r = e.onCloseBtnClick) == null || r.call(e, { e: t });
		}, y = function() {
			e.duration && clearTimeout(g.value);
		}, b = function() {
			e.duration && (g.value = Number(setTimeout(function() {
				y(), mi(h.value, e.placement, function() {
					var t, n;
					(t = e.onClose) == null || t.call(e, { trigger: "duration-end" }), (n = e.onDurationEnd) == null || n.call(e);
				});
			}, e.duration)));
		}, x = function() {
			var e = G(u, null, null);
			return G("span", {
				class: `${i.value}__close`,
				onClick: v
			}, [p("closeBtn", e)]);
		}, S = function() {
			if (e.icon !== !1) {
				if (Lt(e.icon)) return e.icon(f);
				if (n.icon) return n.icon(null);
				var t = {
					info: o,
					success: s,
					warning: c,
					error: c,
					question: l,
					loading: Nn
				}[e.theme];
				return G(t, null, null);
			}
		};
		return pe(function() {
			e.duration && b();
		}), T(function() {
			pi(h.value, e.placement);
		}), r({ close: v }), function() {
			return G("div", {
				ref: h,
				class: _.value,
				onMouseenter: y,
				onMouseleave: b
			}, [
				S(),
				m("content", "default"),
				x()
			]);
		};
	}
}), vi = {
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
}, yi = R({
	name: "TTabPanel",
	props: vi,
	setup: function(e) {
		var t = Y("tab-panel"), n = dn().STATUS, r = Kt();
		Xt();
		var i = oe("tabs"), a = H(function() {
			return e.value === i.value.value;
		}), o = B(!e.lazy || a.value);
		j(a, function() {
			a.value ? o.value ||= !0 : e.destroyOnHide && (o.value = !1);
		}, { immediate: !0 });
		var s = H(function() {
			return [t.value, X({}, n.value.hidden, !a.value)];
		});
		return function() {
			return o.value ? G("div", {
				key: e.value,
				class: s.value
			}, [r("default", "panel")]) : null;
		};
	}
}), bi = {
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
}, xi = R({
	name: "TTabNavItem",
	props: {
		index: Number,
		active: { type: Boolean },
		theme: bi.theme,
		size: bi.size,
		placement: bi.placement,
		label: { type: null },
		disabled: vi.disabled,
		removable: vi.removable,
		value: vi.value,
		draggable: vi.draggable,
		onClick: Function,
		onTabRemove: Function,
		onTabPanelRemove: Function
	},
	setup: function(e) {
		var t = B();
		Wt(t);
		var n = Y("tabs__nav-item"), r = Jt({ CloseIcon: mr }).CloseIcon, i = Y(), a = dn(), o = a.STATUS, s = a.SIZE, c = function(t) {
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
		}, u = H(function() {
			return X(X(X(X(X(X(X(X({}, n.value, !0), `${i.value}-tabs__nav--card`, e.theme === "card"), o.value.disabled, e.disabled), o.value.active, e.active), `${i.value}-is-left`, e.placement === "left"), `${i.value}-is-right`, e.placement === "right"), s.value.medium, e.size === "medium"), s.value.large, e.size === "large");
		}), d = function() {
			return e.removable && !e.disabled ? G("span", {
				onClick: function(e) {
					return c({ e });
				},
				class: "remove-btn"
			}, [G(r, null, null)]) : null;
		}, f = function() {
			return G("div", {
				class: u.value,
				onClick: l,
				ref: t,
				draggable: e.draggable
			}, [G("span", { class: `${n.value}-text-wrapper` }, [e.label]), d()]);
		}, p = function() {
			return G("div", {
				class: u.value,
				onClick: l,
				draggable: e.draggable
			}, [G("div", {
				class: [`${n.value}-wrapper`, X(X({}, o.value.disabled, e.disabled), o.value.active, e.active)],
				ref: t
			}, [G("span", { class: `${n.value}-text-wrapper` }, [e.label])]), d()]);
		};
		return function() {
			return e.theme === "card" ? f() : p();
		};
	}
}), Si = R({
	props: {
		navs: { type: Array },
		placement: bi.placement,
		value: bi.value
	},
	setup: function(e) {
		var t = Y("tabs"), n = Y(), r = B(), i = H(function() {
			return [`${t.value}__bar`, `${n.value}-is-${e.placement}`];
		}), a = B(null), o = function() {
			for (var t = ["left", "right"].includes(e.placement.toLowerCase()) ? ["height", "top"] : ["width", "left"], n = sn(t, 2), r = n[0], i = n[1], a = 0, o = 0; o < e.navs.length; o++) {
				var s;
				if (e.navs[o].props.value === e.value) break;
				if ((s = e.navs[o]) != null && s.el) {
					var c = getComputedStyle(e.navs[o].el)[r];
					a += parseFloat(c);
				}
			}
			return e.navs[o] ? X(X({}, i, `${a}px`), r, e.navs[o].el ? getComputedStyle(e.navs[o].el)[r] : "0px") : {};
		}, s = function() {
			return a.value = o();
		};
		return T(function() {
			N(function() {
				s();
			});
		}), j([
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
			N(function() {
				s();
			});
		}), jn(r, xr(function() {
			s();
		}, 35)), function() {
			return G("div", {
				class: i.value,
				style: a.value,
				ref: r
			}, null);
		};
	}
}), Ci = function(e) {
	return e?.offsetWidth || 0;
}, wi = function(e) {
	return e?.offsetLeft || 0;
};
function Ti(e, t, n) {
	var r = e.navsContainer, i = e.activeTab, a = e.rightOperations, o = e.leftOperations, s = Ci(i), c = Ci(r), l = wi(i), u = Ci(a), d = Ci(o);
	if (n === "auto") {
		if (l - d < t) return l - d;
		if (l + s > t + c - u) return l + s - c + u;
	} else if (n === "start") return l - d;
	else if (n === "center") return l + (s - c) / 2;
	else if (n === "end") return l + s - c + u;
	return t;
}
function Ei(e, t, n) {
	var r = e.navsContainer, i = e.activeTab, a = Ci(r), o = Ci(i), s = Math.abs(a - o);
	return n === "next" ? t + s : t - s;
}
function Di(e) {
	var t = e.navsWrap, n = e.navsContainer, r = e.rightOperations, i = e.toRightBtn, a = Ci(t), o = Ci(n), s = Ci(r), c = Ci(i);
	return a - o + s - c;
}
function Oi(e, t) {
	return Math.max(0, Math.min(e, t));
}
function ki(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ai(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ki(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ki(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var ji = R({
	name: "TTabNav",
	resizeObserver: null,
	props: {
		theme: bi.theme,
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
		value: bi.value,
		placement: bi.placement,
		scrollPosition: bi.scrollPosition,
		size: bi.size,
		disabled: bi.disabled,
		addable: bi.addable,
		onChange: bi.onChange,
		onAdd: bi.onAdd,
		onRemove: bi.onRemove,
		dragSort: bi.dragSort,
		onDragSort: bi.onDragSort
	},
	setup: function(e) {
		var t = Y("tabs"), n = Jt({
			ChevronLeftIcon: qn,
			ChevronRightIcon: Rr,
			AddIcon: Er
		}), r = n.ChevronLeftIcon, i = n.ChevronRightIcon, a = n.AddIcon, o = Y(), s = dn().SIZE, c = B(0), l = B(), u = B(), d = B(), p = B(), m = B(), h = B(), g = B(0), _ = H(function() {
			var t;
			return ["top", "bottom"].includes(e == null || (t = e.placement) == null ? void 0 : t.toLowerCase());
		}), v = function() {
			return {
				navsContainer: l.value,
				navsWrap: u.value,
				leftOperations: d.value,
				rightOperations: p.value,
				toRightBtn: m.value,
				activeTab: h.value
			};
		}, y = H(function() {
			return ["left", "right"].includes(e.placement.toLowerCase());
		}), b = H(function() {
			return c.value > 1;
		}), x = H(function() {
			return c.value < g.value - 1;
		}), S = H(function() {
			return y.value ? {} : { transform: `translate3d(${-c.value}px, 0, 0)` };
		}), C = H(function() {
			return e.addable ? { "min-height": "48px" } : null;
		}), w = H(function() {
			return X(X(X({}, `${t.value}__btn`, !0), s.value.medium, e.size === "medium"), s.value.large, e.size === "large");
		}), E = H(function() {
			return Ai(X({}, `${t.value}__btn--left`, !0), w.value);
		}), ee = H(function() {
			return Ai(X({}, `${t.value}__btn--right`, !0), w.value);
		}), te = H(function() {
			return Ai(X({}, `${t.value}__add-btn`, !0), w.value);
		}), ne = H(function() {
			return X(X(X(X({}, `${t.value}__nav-container`, !0), `${t.value}__nav--card`, e.theme === "card"), `${o.value}-is-${e.placement}`, !0), `${o.value}-is-addable`, e.addable);
		}), D = H(function() {
			return X(X({}, `${t.value}__nav-scroll`, !0), `${o.value}-is-scrollable`, b.value || x.value);
		}), re = H(function() {
			return [
				`${t.value}__nav-wrap`,
				`${o.value}-is-smooth`,
				X({}, `${o.value}-is-vertical`, y.value)
			];
		}), O = function(e) {
			c.value = Oi(e, g.value);
		}, k = function(e) {
			O(Ei(v(), c.value, e));
		}, A = function(e) {
			if (b.value || x.value) {
				e.preventDefault();
				var t = e.deltaX, n = e.deltaY;
				O(Math.abs(t) > Math.abs(n) ? c.value + t : c.value + n);
			}
		}, ie = function() {
			setTimeout(function() {
				O(Ti(v(), c.value, e.scrollPosition));
			}, 0);
		}, ae = function() {
			N(function() {
				g.value = Di(v()), g.value - c.value <= 0 && O(g.value);
			});
		};
		j([function() {
			return e.placement;
		}, function() {
			return e.panels;
		}], ae), j([function() {
			return e.scrollPosition;
		}], ie), Vn(xr(ae), l.value);
		var oe = function(t) {
			var n;
			(n = e.onAdd) == null || n.call(e, { e: t });
		}, M = function(t, n) {
			var r = n.value;
			if (n.disabled || e.value === r) return !1;
			e.onChange(r);
		}, se = function(t) {
			var n = t.e, r = t.value, i = t.index;
			e.onRemove({
				e: n,
				value: r,
				index: i
			});
		}, ce = function(t) {
			t != null && t.$el && t?.value === e.value && h.value !== t.$el && (h.value = t.$el, ie());
		}, le = Ar(e).setNavsWrap;
		T(function() {
			le(u.value), ae(), ie();
		});
		var ue = function() {
			return e.panels.map(function(t, n) {
				var r, i = t != null && (r = t.children) != null && r.label ? t.children.label() : Lt(t.label) ? t.label(f) : t.label || `选项卡${n + 1}`, a = e.dragSort;
				return a && t.draggable === !1 && (a = t.draggable), G(xi, {
					ref: ce,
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
						return M(e, t);
					},
					onTabRemove: se,
					onTabPanelRemove: t.onRemove
				}, null);
			});
		}, de = function() {
			return [G("div", {
				ref: d,
				class: [`${t.value}__operations`, `${t.value}__operations--left`]
			}, [G(Ft, {
				name: "fade",
				mode: "out-in",
				appear: !0
			}, { default: function() {
				return [b.value ? G("div", {
					class: E.value,
					onClick: function() {
						return k("prev");
					}
				}, [G(r, null, null)]) : null];
			} })]), G("div", {
				ref: p,
				class: [`${t.value}__operations`, `${t.value}__operations--right`]
			}, [
				G(Ft, {
					name: "fade",
					mode: "out-in",
					appear: !0
				}, { default: function() {
					return [x.value ? G("div", {
						ref: m,
						class: ee.value,
						onClick: function() {
							return k("next");
						}
					}, [G(i, null, null)]) : null];
				} }),
				e.addable ? G("div", {
					class: te.value,
					onClick: oe
				}, [G(a, null, null)]) : null,
				_.value && e.action
			])];
		}, fe = function() {
			var t = ue();
			return G("div", { class: ne.value }, [G("div", {
				class: D.value,
				onWheel: A
			}, [G("div", {
				ref: u,
				class: re.value,
				style: S.value
			}, [e.theme !== "card" && G(Si, {
				placement: e.placement,
				value: e.value,
				navs: t
			}, null), t])])]);
		};
		return function() {
			return G("div", {
				ref: l,
				class: [`${t.value}__nav`],
				style: C.value
			}, [de(), fe()]);
		};
	}
}), Mi = R({
	name: "TTabs",
	props: bi,
	setup: function(e) {
		var t = Y("tabs"), n = Y(), r = En(), i = Re(e), a = i.value, s = i.modelValue, c = i.onChange, l = hr(a, s, e.defaultValue ?? "", c), u = sn(l, 2), d = u[0], f = u[1];
		et("tabs", { value: d });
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
					return e.children && nr(e.children) ? t(e.children) : e;
				}).flat().filter(function(e) {
					return e.type.name === "TTabPanel";
				});
			};
			return t(e);
		}, _ = function() {
			var t, i = ((t = e.list) != null && t.length ? e.list : g()) || [], a = r("action"), s = i.map(function(e) {
				var t = e;
				return e.props && Object.keys(e.props).forEach(function(n) {
					t[n] = e.props[n];
				}), t;
			}), c = {
				theme: e.theme,
				value: d.value,
				size: e.size,
				disabled: e.disabled,
				placement: e.placement,
				scrollPosition: e.scrollPosition,
				addable: e.addable,
				panels: s,
				dragSort: e.dragSort,
				action: a
			};
			return G("div", { class: X(X({}, `${n.value}-tabs__header`, !0), `${n.value}-is-${e.placement}`, !0) }, [G(ji, o(c, {
				onDragSort: e.onDragSort,
				onChange: m,
				onAdd: p,
				onRemove: h
			}), null)]);
		}, v = function() {
			var t, r = g();
			if ((t = e.list) != null && t.length) return e.list.map(function(e) {
				return G(yi, o(e, { onRemove: h }), null);
			});
			if (r && r.length) return G("div", { class: [`${n.value}-tabs__content`] }, [r]);
		};
		return function() {
			return G("div", { class: [t.value] }, [e.placement === "bottom" ? [v(), _()] : [_(), v()]]);
		};
	}
}), Ni = Fn(Mi), Pi = Fn(yi), $ = "__tdesign_tree-node__", Fi = /*#__PURE__*/ function() {
	function e(t) {
		vn(this, e), X(this, $, void 0), this[$] = t;
	}
	return an(e, [
		{
			key: "value",
			get: function() {
				return this[$].value;
			}
		},
		{
			key: "label",
			get: function() {
				return this[$].label;
			}
		},
		{
			key: "data",
			get: function() {
				return this[$].data;
			}
		},
		{
			key: "actived",
			get: function() {
				return this[$].actived;
			}
		},
		{
			key: "expanded",
			get: function() {
				return this[$].expanded;
			}
		},
		{
			key: "checked",
			get: function() {
				return this[$].checked;
			}
		},
		{
			key: "indeterminate",
			get: function() {
				return this[$].indeterminate;
			}
		},
		{
			key: "loading",
			get: function() {
				return this[$].loading;
			}
		},
		{
			key: "disabled",
			get: function() {
				return this[$].isDisabled();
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
				return this[$].getLevel();
			}
		},
		{
			key: "getIndex",
			value: function() {
				return this[$].getIndex();
			}
		},
		{
			key: "isFirst",
			value: function() {
				return this[$].isFirst();
			}
		},
		{
			key: "isLast",
			value: function() {
				return this[$].isLast();
			}
		},
		{
			key: "isLeaf",
			value: function() {
				return this[$].isLeaf();
			}
		},
		{
			key: "insertBefore",
			value: function(e) {
				return this[$].insertBefore(e);
			}
		},
		{
			key: "insertAfter",
			value: function(e) {
				return this[$].insertAfter(e);
			}
		},
		{
			key: "appendData",
			value: function(e) {
				return this[$].append(e);
			}
		},
		{
			key: "getPath",
			value: function() {
				return this[$].getPath().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getParent",
			value: function() {
				return this[$].parent?.getModel();
			}
		},
		{
			key: "getParents",
			value: function() {
				return this[$].getParents().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getRoot",
			value: function() {
				return this[$].getRoot()?.getModel();
			}
		},
		{
			key: "getSiblings",
			value: function() {
				return this[$].getSiblings().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getChildren",
			value: function(e) {
				var t = this[$], n = !1, r = t.children;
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
				} else Bt(r) && (n = r);
				return n;
			}
		},
		{
			key: "remove",
			value: function(e) {
				var t = this[$];
				if (nn(e)) t.remove();
				else {
					var n = t.tree.getNode(e);
					n ? n.getParents().map(function(e) {
						return e.value;
					}).indexOf(t.value) < 0 ? cr.warnOnce("Tree", `\`${e}\` is not a childNode of current node`) : n.remove() : cr.warnOnce("Tree", `\`${e}\` is not exist`);
				}
			}
		},
		{
			key: "setData",
			value: function(e) {
				var t = this[$], n = [
					"value",
					"label",
					"disabled"
				], r = $t(e, ["children"].concat(n)), i = t.tree.config.keys;
				n.forEach(function(t) {
					var n = rn(e, i?.[t] || t);
					nn(n) || (r[t] = n);
				}), Object.assign(t.data, r), Object.assign(t, r), t.update();
			}
		}
	]);
}();
function Ii(e) {
	return new Fi(e);
}
function Li(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ri(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Li(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Li(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var zi = Object.prototype.hasOwnProperty, Bi = {
	expandMutex: null,
	activable: null,
	checkable: null,
	draggable: null,
	loading: !1
}, Vi = Object.keys(Bi), Hi = [].concat(Vi, [
	"actived",
	"expanded",
	"checked"
]), Ui = "__tdesign_id__", Wi = /*#__PURE__*/ function() {
	function e(t, n, r) {
		var i = this;
		vn(this, e), X(this, "tree", void 0), X(this, Ui, void 0), X(this, "value", void 0), X(this, "label", void 0), X(this, "data", void 0), X(this, "parent", void 0), X(this, "children", void 0), X(this, "model", void 0), X(this, "vmIsLeaf", void 0), X(this, "vmIsFirst", void 0), X(this, "vmIsLast", void 0), X(this, "vmIsRest", void 0), X(this, "vmIsLocked", void 0), X(this, "expanded", void 0), X(this, "expandMutex", void 0), X(this, "actived", void 0), X(this, "activable", void 0), X(this, "checkable", void 0), X(this, "vmCheckable", void 0), X(this, "checked", void 0), X(this, "indeterminate", void 0), X(this, "disabled", void 0), X(this, "disableManually", void 0), X(this, "draggable", void 0), X(this, "visible", void 0), X(this, "level", void 0), X(this, "loading", void 0), this.data = n, this.tree = t;
		var a = t.config || {}, o = a.prefix || "t", s = a.keys || {}, c = s.children || "children", l = s.label || "label", u = s.value || "value";
		this.model = null, this.children = null, this.level = 0, this.vmCheckable = !1, this.vmIsLeaf = !1, this.vmIsFirst = !1, this.vmIsLast = !1, this.vmIsRest = !1, this.vmIsLocked = !1, this.visible = !1, this.actived = !1, this.checked = !1, this.indeterminate = !1, this.loading = !1, this.expanded = a.expandAll, this.activable = null, this.checkable = null, this.expandMutex = null, this.draggable = null, this.disableManually = null, this[Ui] = ii(o), this.value = Qt(rn(n, u)) ? this[Ui] : rn(n, u);
		var d = t.nodeMap, f = t.privateMap;
		d.get(this.value) && cr.warn("Tree", `Dulplicate value: ${this.value}`), d.set(this.value, this), f.set(this[Ui], this), this.label = rn(n, l) || "";
		var p = n[c];
		p === !0 && (this.children = p), this.parent = r && r instanceof e ? r : null, Hi.forEach(function(e) {
			n[e] !== void 0 && (i[e] = n[e]);
		}), this.initActived(), this.initExpanded(), Array.isArray(p) ? this.append(p) : p === !0 && !a.lazy && this.loadChildren(), this.isLeaf() && (this.expanded = !1, this.tree.expandedMap.delete(this.value)), this.initChecked(), this.updateChecked(), this.update(), t.reflow(this);
	}
	return an(e, [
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
				hn(n.expandLevel) && this.getLevel() < n.expandLevel && (e.expandedMap.set(this.value, !0), t = !0), this.children === !0 && n.lazy && (t = !1), t ? e.expandedMap.set(this.value, !0) : e.expandedMap.delete(this.value), this.expanded = t;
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
				if (Array.isArray(t) ? r.push.apply(r, Dr(t)) : r.push(t), !(r.length <= 0)) {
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
				if (hn(r) && (o = r), (a?.getParents() || []).some(function(e) {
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
				if (this.remove(), hn(r)) {
					var d = r;
					a === this.parent && c.length < l && u <= d && --d, c.splice(d, 0, this);
				} else c.push(this);
				this.parent = a, this.walk().forEach(function(e) {
					var n = e;
					n.tree = t, t.nodeMap.set(n.value, n), t.privateMap.set(n[Ui], n), n.expanded && t.expandedMap.set(n.value, !0);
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
				t instanceof e ? (o = t, o.appendTo(r, i, n)) : t && (o = new e(r, t, i), hn(n) && a.splice(n, 0, o), a.forEach(function(e) {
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
				e.activedMap.delete(t), e.checkedMap.delete(t), e.expandedMap.delete(t), e.nodeMap.delete(t), e.filterMap.delete(t), e.privateMap.delete(this[Ui]);
			}
		},
		{
			key: "loadChildren",
			value: function() {
				var e = Vr(/*#__PURE__*/ ur.mark(function e() {
					var t, n;
					return ur.wrap(function(e) {
						for (;;) switch (e.prev = e.next) {
							case 0:
								if (t = rn(this, "tree.config") || {}, this.children !== !0 || this.loading || !Lt(t.load)) {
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
					(zi.call(Bi, n) || n === "label") && (t[n] = e[n]), n === "disabled" && t.setDisabled(e[n]);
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
				} else Bt(n) && (t = n);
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
				var c = s.disabled || "disabled", l = rn(this.data, c);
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
				var e = !!rn(this, "tree.config.draggable");
				return typeof this.draggable == "boolean" && (e = this.draggable), e;
			}
		},
		{
			key: "isExpandMutex",
			value: function() {
				var e = !!rn(this, "tree.config.expandMutex");
				return typeof this.expandMutex == "boolean" && (e = this.expandMutex), e;
			}
		},
		{
			key: "isActivable",
			value: function() {
				var e = !!rn(this, "tree.config.activable");
				return typeof this.activable == "boolean" && (e = this.activable), e;
			}
		},
		{
			key: "isCheckable",
			value: function() {
				var e = !!rn(this, "tree.config.checkable");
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
					return a !== "all" && e.isDisabled() ? !1 : !!(e.isIndeterminate() || (Jr(o) && (o = e.isChecked()), o !== e.isChecked()));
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
				var n = this.tree, r = n.config, i = Ri({ directly: !1 }, t), a = n.expandedMap;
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
				var n = this.tree, r = Ri({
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
				var n = this.tree, r = n.config || {}, i = Ri({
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
				var r = Ri({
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
				var r = Ri({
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
				return e || (e = Ii(this), this.model = e), e;
			}
		}
	]);
}();
function Gi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ki(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Gi(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Gi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function qi(e) {
	var t = Promise.resolve();
	return t.then(e), t;
}
function Ji(e) {
	return Pn(e) || hn(e) || typeof e == "bigint";
}
var Yi = /*#__PURE__*/ function() {
	function e(t) {
		vn(this, e), X(this, "children", void 0), X(this, "nodes", void 0), X(this, "nodeMap", void 0), X(this, "privateMap", void 0), X(this, "config", void 0), X(this, "activedMap", void 0), X(this, "updatedMap", void 0), X(this, "checkedMap", void 0), X(this, "expandedMap", void 0), X(this, "filterMap", void 0), X(this, "hasFilter", void 0), X(this, "emitter", void 0), X(this, "updateTick", void 0), X(this, "shouldReflow", void 0), X(this, "prevFilter", void 0);
		var n = Ki({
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
		this.config = n, this.nodes = [], this.children = [], this.nodeMap = /* @__PURE__ */ new Map(), this.privateMap = /* @__PURE__ */ new Map(), this.activedMap = /* @__PURE__ */ new Map(), this.expandedMap = /* @__PURE__ */ new Map(), this.checkedMap = /* @__PURE__ */ new Map(), this.updatedMap = /* @__PURE__ */ new Map(), this.filterMap = /* @__PURE__ */ new Map(), this.prevFilter = null, this.updateTick = null, this.shouldReflow = !1, this.hasFilter = Lt(n.filter), this.emitter = ze();
	}
	return an(e, [
		{
			key: "setConfig",
			value: function(e) {
				var t = this, n = this.config, r = e.checkAllAffectedBy !== void 0 && e.checkAllAffectedBy !== n.checkAllAffectedBy, i = !1;
				Object.keys(e).forEach(function(t) {
					var r = e[t];
					r !== n[t] && (i = !0, n[t] = r);
				}), this.hasFilter = Lt(n.filter), i && (r && !n.checkStrictly && (this.nodeMap.forEach(function(e) {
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
				return Ji(e) ? t = this.nodeMap.get(e) : e instanceof Wi && (t = this.nodeMap.get(e.value)), t ||= null, t;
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
				if (Ji(e) ? r = e : e instanceof Wi && (r = e.value), !r && r !== 0 && typeof r != "bigint") n = this.nodes.slice(0);
				else {
					var i = this.getNode(r);
					i && (n = i.walk());
				}
				if (t) {
					var a = Ki({
						filter: null,
						level: 1e400
					}, t);
					hn(a.level) && a.level !== 1e400 && (n = n.filter(function(e) {
						return e.level <= a.level;
					})), Lt(a.filter) && (n = n.filter(function(e) {
						var t = e.getModel();
						return a.filter(t);
					})), Cn(a.props) && (n = n.filter(function(e) {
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
					var n = new Wi(t, e);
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
				return Ji(e) ? (n = e, r = this.getNode(n), i = t) : e instanceof Wi && t ? (r = e, i = t) : i = e, {
					node: r,
					data: i
				};
			}
		},
		{
			key: "appendNodes",
			value: function(e, t) {
				var n = this.parseNodeData(e, t);
				n.data && (n.node ? (n.data instanceof Wi ? n.data.appendTo(this, n.node) : nr(n.data) ? n.node.append(n.data) : n.node.append([n.data]), n.node.updateRelated()) : n.data instanceof Wi ? n.data.appendTo(this) : Array.isArray(n.data) ? this.append(n.data) : this.append([n.data]));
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
				e ? n.set(e[Ui], "changed") : this.getNodes().forEach(function(e) {
					n.set(e[Ui], "changed");
				}), this.updateTick ||= qi(function() {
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
				var t = this.getExpanded(), n = ni(e, t), r = ni(t, e);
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
				var n = this, r = Ki({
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
				var n = this.config, r = this.emitter, i = n[br(`on-${e}`)];
				Lt(i) && i(t), r.emit(e, t);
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
				n && Lt(n) && (this.prevFilter = e.filter, t.reverse().forEach(function(e) {
					var t = e.getParent();
					t && (e.vmIsRest || e.vmIsLocked) && (t.vmIsLocked || t.lock(!0));
				}));
			}
		}
	]);
}(), Xi = {
	name: "TTreeNode",
	inject: { onDrag: { default: void 0 } }
};
function Zi(e) {
	return Fn(e);
}
function Qi(e) {
	return f;
}
function $i(e) {
	return e.$slots;
}
function ea(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "value", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "defaultValue", i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : "onChange";
	!(arguments.length > 5 && arguments[5] !== void 0) || arguments[5];
	var a = t.modelValue;
	return n === "value" ? hr(t[n], a, e[r], t[i], n) : An(t[n], e[r], t[i], n);
}
var ta = /* @__PURE__ */ function(e) {
	return e[e.Before = -1] = "Before", e[e.Inside = 0] = "Inside", e[e.After = 1] = "After", e;
}(ta || {});
function na(e) {
	var t = e.treeItemRef, n = tt({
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
	}, u = _n(function(e) {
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
function ra(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ia(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ra(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ra(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function aa(e, t, n) {
	var r = br(`on-${n}`);
	n.replace(/^on/, "").toLowerCase();
	var i = [...arguments].slice(3);
	typeof e[r] == "function" && e[r].apply(e, i);
}
function oa(e, t) {
	for (var n = [], r = e; r && r.parentNode && (n.push(r), r !== t);) r = r.parentNode;
	return n;
}
function sa(e, t, n) {
	return oa(t, n).map(function(t) {
		return {
			name: e,
			value: t?.getAttribute(e) || "",
			el: t
		};
	}).filter(function(e) {
		return e.value;
	});
}
function ca(e, t, n) {
	return sa(e, t, n).pop() || null;
}
function la(e, t, n) {
	return oa(t, n).some(function(t) {
		return t.classList.contains(e);
	});
}
function ua(e, t) {
	var n = null, r = null, i = ia({}, t);
	return typeof e == "function" ? r = e(i.createElement, i.node?.getModel()) : typeof e == "string" && (r = e), (typeof r == "string" || r) && (n = r), n;
}
function da(e) {
	return [
		"string",
		"number",
		"bigint"
	].includes(pn(e));
}
function fa(e, t) {
	var n = null, r = null;
	return da(t) ? r = t : t && da(t.value) && (r = t.value), n = e.getNode(r), n;
}
function pa(e) {
	var t = e.props, n = e.context, r = e.scope, i = e.store, a = null, o = {
		handleDragStart: function(e) {
			var r = e.dragEvent, i = e.node;
			a = i, aa(t, n, "drag-start", {
				node: i.getModel(),
				e: r
			});
		},
		handleDragEnd: function(e) {
			var r = e.dragEvent, i = e.node;
			a = i, aa(t, n, "drag-end", {
				node: i.getModel(),
				e: r
			});
		},
		handleDragOver: function(e) {
			var r = e.dragEvent;
			aa(t, n, "drag-over", {
				node: e.node.getModel(),
				e: r
			});
		},
		handleDragLeave: function(e) {
			var r = e.dragEvent;
			aa(t, n, "drag-leave", {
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
					return e.value === o.value && (s === ta.Inside ? a.appendTo(i, e) : s === ta.Before ? o.insertBefore(a) : o.insertAfter(a), !0);
				}), aa(t, n, "drop", c));
			}
		}
	};
	return r.drag = o, { drag: o };
}
function ma(e) {
	var t = e, n = t.store, r = Y("tree").value, i = sn(e.vmValue, 2), a = i[0], o = i[1], s = sn(e.vmActived, 2), c = s[0], l = s[1], u = sn(e.vmExpanded, 2), d = u[0], f = u[1], p = function(e, i) {
		var a = fa(n, e), o = t.mouseEvent, s = {
			node: a.getModel(),
			e: o,
			trigger: "setItem"
		};
		if (o) {
			s.trigger = "node-click";
			var c = o.target, l = o.currentTarget;
			la(`${r}__icon`, c, l) && (s.trigger = "icon-click");
		}
		var u = a.setExpanded(i, { directly: !0 });
		return f(u, s), s.trigger !== "setItem" && n.replaceExpanded(d.value || []), u;
	}, m = function(e) {
		var t = fa(n, e);
		if (t.children) return p(t, !t.isExpanded());
	}, h = function(e, r) {
		var i = fa(n, e), a = t.mouseEvent, o = {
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
		var t = fa(n, e);
		return h(t, !t.isActived());
	}, _ = function(e, t, r) {
		var i = fa(n, e), s = r?.e, c = {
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
			var r = fa(n, e);
			return r.isIndeterminate() ? _(r, r.hasEnableUnCheckedChild(), t) : _(r, !r.isChecked(), t);
		}
	};
}
function ha(e, t) {
	var n = Re(e), r = B(null), i = e.treeScope, a = i.store.privateMap.get(e.itemKey);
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
function ga(e) {
	var t = e.context, n = Y().value, r = function(n, r) {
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
function _a(e) {
	var t = Y().value, n = Y("tree").value, r = function(e) {
		var t = Jt({ CaretRightSmallIcon: $r }).CaretRightSmallIcon;
		return G(t, null, null);
	}, i = function(e) {
		e.preventDefault();
	};
	return { renderIcon: function(a) {
		var o = e.node, s = e.treeScope, c = s.scopedSlots, l = (s?.treeProps || {}).icon, u = !1, d = null;
		return l === !0 ? c != null && c.icon ? d = c.icon({ node: o?.getModel() }) : o.vmIsLeaf ? d = "" : (u = !0, d = r(a), o.loading && o.expanded && (d = G(Nn, null, null))) : l && (d = ua(l, {
			createElement: a,
			node: o
		})), G("span", {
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
function va(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !ee(e);
}
function ya(e) {
	var t = Y().value, n = Y("tree").value, r = ga(e).handleChange;
	return { renderLabel: function(i) {
		var a = e.node, s = e.treeScope, c = s.scopedSlots, l = s.treeProps, u = l === void 0 ? {} : l, d = u.label, f = u.expandOnClickNode, p = u?.checkProps || {}, m = null;
		m = d === !0 ? c != null && c.label ? c.label({ node: a?.getModel() }) : a.label || "" : ua(d, {
			createElement: i,
			node: a
		});
		var h = [`${n}__label`, X({}, `${t}-is-active`, a.isActivable() ? a.actived : !1)], g = H(function() {
			var e = Array.isArray(a.children) && a.children?.length > 0, t = Bt(a.children) && a.children;
			return f && (e || t);
		});
		if (a.vmCheckable) {
			var _ = !1;
			a.vmIsLocked && !a.vmIsRest && (_ = !0), a.isDisabled() && (_ = !0);
			var v = function() {
				return m;
			}();
			m = G(Pr, o({
				class: h,
				checked: a.checked,
				indeterminate: a.indeterminate,
				name: String(a.value),
				onChange: r,
				stopLabelTrigger: g.value
			}, p, {
				disabled: _,
				title: a.label
			}), va(m) ? m : { default: function() {
				return [v];
			} });
		} else {
			var y = G("span", { style: "position: relative" }, [m]);
			m = a.isActivable() ? G("span", {
				key: "1",
				ref: "label",
				class: h,
				title: a.label
			}, [y]) : G("span", {
				key: "2",
				class: h,
				title: a.label
			}, [y]);
		}
		return m;
	} };
}
function ba(e) {
	var t = Y("tree").value;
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
				l = G("span", {
					class: p,
					style: g
				}, null);
			}
		} else l = ua(s, {
			createElement: n,
			node: r
		});
		return l;
	} };
}
function xa(e) {
	var t = Y("tree").value;
	return { renderOperations: function(n) {
		var r = e.node, i = e.treeScope, a = i.scopedSlots, o = (i?.treeProps || {}).operations, s = null;
		return s = a != null && a.operations ? a.operations({ node: r?.getModel() }) : ua(o, {
			createElement: n,
			node: r
		}), s &&= G("span", {
			class: `${t}__operations`,
			ignore: "active,expand"
		}, [s]), s;
	} };
}
function Sa(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ca(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Sa(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Sa(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function wa(t) {
	var n = t.treeScope, r = t.treeItemRef, i = n.virtualConfig, a = n.treeContentRef, o = n.scrollProps, s = Y().value, c = Y("tree").value, l = ga(t).handleClick, u = _a(t).renderIcon, d = ya(t).renderLabel, f = ba(t).renderLine, p = xa(t).renderOperations, m = na(t), h = m.dragStates, g = m.handleDragStart, _ = m.handleDragEnd, v = m.handleDragOver, y = m.handleDragLeave, b = m.handleDrop, x = on(a, r, tt(Ca({}, o?.value))), S = x.hasLazyLoadHolder, C = x.tRowHeight;
	function w() {
		var e = t.node;
		if (i?.isVirtualScroll.value) var n = setTimeout(function() {
			i.handleRowMounted({
				ref: r,
				data: e
			}), clearTimeout(n);
		}, 100);
	}
	T(function() {
		w();
	}), e(function() {
		w();
	});
	var E = function() {
		return `--level: ${t.node.level};`;
	}, ee = function() {
		var e = t.node, n = h.isDragOver, r = h.isDragging, i = h.dropPosition, a = [];
		return a.push(`${c}__item`), a.push(X(X(X({}, `${c}__item--open`, e.expanded), `${s}-is-active`, e.isActivable() ? e.actived : !1), `${s}-is-disabled`, e.isDisabled())), a.push(X({}, `${c}__item--draggable`, !e.isDisabled() && e.isDraggable())), e.visible ? a.push(`${c}__item--visible`) : a.push(`${c}__item--hidden`), e.vmIsLocked && a.push(`${c}__item--locked`), e.vmIsRest && a.push(`${c}__item--matched`), a.push(X(X(X(X({}, `${c}__item--dragging`, r), `${c}__item--tip-top`, n && i < 0), `${c}__item--tip-bottom`, n && i > 0), `${c}__item--tip-highlight`, !r && n && i === 0)), a;
	}, te = function(e) {
		var t = [], n = u(e), r = f(e);
		r && t.push(r), n && t.push(n);
		var i = d(e);
		i && t.push(i);
		var a = p(e);
		return a && t.push(a), t;
	};
	return {
		hasLazyLoadHolder: S,
		tRowHeight: C,
		renderItemNode: function(e) {
			var n = t.node, r = t.props;
			if (!n) return null;
			var i = n.level, a = n.value, o = E(), s = ee(), c = t;
			return c.stateId = r.stateId, G("div", {
				ref: "treeItemRef",
				class: s,
				"data-value": a,
				"data-level": i,
				style: o,
				onClick: function(e) {
					return l(e);
				},
				draggable: !n.isDisabled() && n.isDraggable(),
				onDragstart: function(e) {
					return g(e);
				},
				onDragend: function(e) {
					return _(e);
				},
				onDragover: function(e) {
					return v(e);
				},
				onDragleave: function(e) {
					return y(e);
				},
				onDrop: function(e) {
					return b(e);
				}
			}, [S.value ? [G("div", null, null)] : te(e)]);
		}
	};
}
function Ta(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ea(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ta(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ta(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Da = R(Ea(Ea({ props: {
	stateId: { type: String },
	itemKey: { type: String },
	rowIndex: { type: Number },
	treeScope: { type: Object }
} }, Xi), {}, {
	setup: function(e, t) {
		var n = ha(e, t).state, r = n.treeItemRef;
		return B(), {
			treeItemRef: r,
			renderItemNode: wa(n).renderItemNode
		};
	},
	render: function(e) {
		var t = Qi(e);
		return typeof this.renderItemNode == "function" ? this.renderItemNode(t) : null;
	}
}));
function Oa(e) {
	var t = e, n = t.props, r = t.context, i = ma(e), a = i.toggleExpanded, o = i.toggleActived, s = i.toggleChecked;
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
					var t = ca(e, s.target, s.currentTarget)?.value || "";
					t.indexOf("expand") >= 0 && (e === "trigger" ? (l = !0, d = !0) : e === "ignore" && (l = !1)), t.indexOf("active") >= 0 && e === "ignore" && (u = !1);
				}), l && (a(c), d) || (u && o(c), aa(n, r, "click", {
					node: c.getModel(),
					e: i
				}), t.mouseEvent = null);
			}
		}
	};
}
function ka(e) {
	var t = e.store, n = e.scope, r = e.allNodes, i = e.nodes, a = e.virtualConfig, o = Oa(e), s = o.handleClick, c = o.handleChange, l = B(!1), u = /* @__PURE__ */ new Map(), d = function() {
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
		var a = t.VIRTUAL_SCROLL_INDEX || r, o = t[Ui];
		return G(Da, {
			key: o,
			rowIndex: a,
			stateId: i,
			itemKey: o,
			treeScope: n,
			onClick: s,
			onChange: c
		}, null);
	};
	return j(r, f), j(a.visibleData, p), d(), f(), p(), t.emitter.on("update", d), {
		nodesEmpty: l,
		renderTreeNodes: function(e) {
			var t = `render-${(/* @__PURE__ */ new Date()).getTime()}`;
			return i.value.map(function(n, r) {
				return m(e, n, r, t);
			});
		}
	};
}
function Aa(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ja(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Aa(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Aa(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ma(e) {
	var t = e, n = t.props, r = t.context, i = t.allNodes, a = t.nodes, o = t.scope, s = t.treeContentRef, c = t.isScrolling, l = H(function() {
		return ja({ rowHeight: 34 }, n.scroll);
	});
	o.scrollProps = l;
	var u = H(function() {
		return {
			data: i.value.filter(function(e) {
				return e.visible;
			}),
			scroll: l.value,
			preventResizeRefresh: !0
		};
	}), d = Ht(s, u);
	o.virtualConfig = d, t.virtualConfig = d, T(function() {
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
					cr.error("Tree", "scrollToElement: one of `index` or `key` must exist.");
					return;
				}
				if (t = i.value?.findIndex(function(t) {
					return [rn(t.data, "key"), rn(t.data, n.keys?.value || "value")].includes(e.key);
				}), t < 0) {
					cr.error("Tree", `${e.key} does not exist in data, check \`key\` or \`data\` please.`);
					return;
				}
			}
			d.scrollToElement(ja(ja({}, e), {}, { index: t - 1 }));
		}
	};
}
function Na(e, t) {
	var n = B(), r = B([]), i = B([]), a = B(!1), o = Re(e), s = ea(e, o, "value", "defaultValue", "onChange", "change"), c = ea(e, o, "actived", "defaultActived", "onActive", "active"), l = ea(e, o, "expanded", "defaultExpanded", "onExpand", "expand");
	function u(e) {
		d.store = e, d.scope.store = e, i.value = e.getNodes();
	}
	var d = {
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
		setStore: u,
		refProps: o,
		vmValue: s,
		vmActived: c,
		vmExpanded: l
	};
	return { state: d };
}
function Pa(e) {
	var t = e.props, n = e.context, r = e.refProps, i = t.valueMode, a = t.filter, o = t.keys, s = new Yi({
		valueMode: i,
		checkAllAffectedBy: t.checkAllAffectedBy,
		filter: a
	}), c = e.vmValue[0], l = e.vmActived[0], u = e.vmExpanded[0], d = function() {
		var e = en(t, [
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
	return y(), e.setStore(s), j(function() {
		return Dr(c.value || []);
	}, function(e) {
		s.replaceChecked(e);
	}), j(function() {
		return Dr(u.value || []);
	}, function(e) {
		s.replaceExpanded(e);
	}), j(function() {
		return Dr(l.value || []);
	}, function(e) {
		s.replaceActived(e);
	}), j(r.filter, function(e, t) {
		g(e, t);
	}), j(r.keys, function(e) {
		s.setConfig({ keys: e });
	}), j(r.expandAll, function(e) {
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
function Fa(e) {
	return e && (isNaN(Number(e)) ? e : `${e}px`);
}
function Ia(e) {
	var t = e.props, n = Y("tree").value, r = Y().value, i = e.virtualConfig, a = e.isScrolling, o = e.refProps, s = o.height, c = o.maxHeight;
	return {
		treeClasses: H(function() {
			var e = [n], o = t.disabled, s = t.hover, c = t.transition, l = t.checkable, u = t.draggable, d = t.expandOnClickNode, f = t.scroll;
			return o && e.push(`${r}-is-disabled`), s && e.push(`${n}--hoverable`), l && e.push(`${n}--checkable`), u && e.push(`${n}--draggable`), c && e.push(`${n}--transition`), d && e.push(`${n}--block-node`), i?.isVirtualScroll.value ? (e.push(`${n}__vscroll`), a.value && e.push(`${n}--scrolling`)) : f && f.type === "lazy" && e.push(`${n}__lazyload`), e;
		}),
		treeContentStyles: H(function() {
			return {
				height: Fa(s.value),
				maxHeight: Fa(c.value),
				overflowY: Fa(s.value) || Fa(c.value) ? "auto" : void 0
			};
		}),
		scrollStyles: H(function() {
			var e = `translateY(${i?.isVirtualScroll.value ? i?.translateY.value : 0}px)`;
			return {
				transform: e,
				"-ms-transform": e,
				"-moz-transform": e,
				"-webkit-transform": e
			};
		}),
		cursorStyles: H(function() {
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
var La = {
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
function Ra(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function za(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ra(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ra(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ba(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !ee(e);
}
var Va = Zi(R({
	name: "TTree",
	model: {
		prop: "value",
		event: "change"
	},
	props: La,
	setup: function(e, t) {
		var n = Jn("tree"), r = n.t, i = n.global, a = Y(), o = Y("tree"), s = En(), c = $n().keepExpand, l = Na(e, t).state, u = l.treeContentRef, d = l.isScrolling, f = Pa(l), p = f.store, m = f.updateStoreConfig, h = f.rebuild;
		pa(l);
		var g = ma(l), _ = g.setActived, v = g.setExpanded, y = g.setChecked, b = Ma(l), x = b.onInnerVirtualScroll, S = b.virtualConfig, C = b.scrollToElement, w = ka(l), T = w.renderTreeNodes, E = w.nodesEmpty, ee = Ia(l);
		return {
			t: r,
			global: i,
			classPrefix: a,
			componentName: o,
			state: l,
			store: p,
			treeClasses: ee.treeClasses,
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
			treeContentStyles: ee.treeContentStyles,
			scrollStyles: ee.scrollStyles,
			cursorStyles: ee.cursorStyles,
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
					var o = n[`set${zr(e)}`];
					Lt(o) && o.call(n, r, t);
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
				var r = fa(n, t?.value ?? "");
				r ? n.appendNodes(e, r) : n.appendNodes(e, t);
			});
		},
		insertBefore: function(e, t) {
			var n = this.store, r = fa(n, t?.value ?? "");
			r ? n.insertBefore(e, r) : n.insertBefore(e, t);
		},
		insertAfter: function(e, t) {
			var n = this.store, r = fa(n, t?.value ?? "");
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
				var t = e.value, n = za(za({}, e.data), {}, { value: t });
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
		var t = this.state, n = this.treeClasses, r = this.updateStoreConfig, i = this.renderTreeNodes, a = this.nodesEmpty, o = this.isScrolling, s = this.virtualConfig, c = this.treeContentStyles, l = this.scrollStyles, u = this.cursorStyles, d = Qi(e), f = t.scope, p = t.allNodes, m = t.refProps;
		f.scopedSlots = $i(this), r();
		var h = i(d), g = this.componentName, _ = s.isVirtualScroll.value, v = null;
		if (a) {
			var y = !this.empty && !this.$slots.empty ? this.t(this.global.empty) : this.renderTNodeJSX("empty");
			v = G("div", { class: `${g}__empty` }, [y]);
		} else h.length <= 0 && (v = G("div", null, null));
		var b = this.$props.transition, x = null;
		x = !b || !this.keepExpand || _ && o ? G("div", {
			class: `${g}__list`,
			style: l
		}, [h]) : G(Pt, {
			tag: "div",
			class: `${g}__list`,
			"enter-active-class": `${g}__item--enter-active`,
			"leave-active-class": `${g}__item--leave-active`,
			style: l
		}, Ba(h) ? h : { default: function() {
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
		}, C = G("div", { style: S }, null);
		return G("div", {
			class: n,
			ref: "treeContentRef",
			onScroll: this.onInnerVirtualScroll,
			style: c
		}, [
			_ && G("div", {
				class: `${g}__vscroll-cursor`,
				style: u
			}, null),
			v || x,
			_ && C
		]);
	}
})), Ha = Fn(_i), Ua = {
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
}, Wa = "16px", Ga = Object.keys({
	"top-left": {
		left: Wa,
		top: Wa
	},
	"top-right": {
		right: Wa,
		top: Wa
	},
	"bottom-right": {
		right: Wa,
		bottom: Wa
	},
	"bottom-left": {
		left: Wa,
		bottom: Wa
	}
}), Ka = {
	duration: 200,
	easing: "linear"
}, qa = function(e, t, n) {
	if (!Ga.includes(e)) return null;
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
}, Ja = function(e, t, n) {
	if (!Ga.includes(e)) return null;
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
}, Ya = function(e, t) {
	if (e) {
		var n = e?.offsetHeight || 0, r = qa(t, e?.offsetWidth || 0, n);
		r && e.animate && e.animate(r, Ka);
	}
}, Xa = function(e, t, n) {
	if (e) {
		var r = e?.offsetHeight || 0, i = Ja(t, e?.offsetWidth || 0, r);
		if (!i) return n();
		var a = e.animate && e.animate(i, Ka);
		a ? a.onfinish = function() {
			n();
		} : (e.style.display = "none", n());
	}
};
function Za(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Qa(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Za(Object(n), !0).forEach(function(t) {
			X(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Za(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var $a = R({
	name: "TNotification",
	props: Qa(Qa({}, Ua), {}, {
		placement: String,
		className: String
	}),
	setup: function(e, t) {
		var n = t.slots, r = t.expose, i = Y("notification"), a = Jn("classPrefix").classPrefix, o = Jt({
			InfoCircleFilledIcon: Cr,
			CheckCircleFilledIcon: Qn,
			CloseIcon: mr
		}), s = o.InfoCircleFilledIcon, c = o.CheckCircleFilledIcon, l = o.CloseIcon, u = En(), d = Kt(), p = B(null), m = B(null), h = function(t) {
			Xa(m.value, e.placement, function() {
				var n;
				(n = e.onCloseBtnClick) == null || n.call(e, { e: t });
			});
		}, g = function() {
			Xa(m.value, e.placement, function() {
				var t;
				(t = e.onClose) == null || t.call(e);
			});
		}, _ = function() {
			var t;
			if (e.icon === !1) return null;
			if (Lt(e.icon)) t = e.icon(f);
			else if (n.icon) t = n.icon(null);
			else if (e.theme) {
				var r = e.theme === "success" ? G(c, { class: `${a.value}-is-${e.theme}` }, null) : G(s, { class: `${a.value}-is-${e.theme}` }, null);
				t = G("div", { class: `${a.value}-notification__icon` }, [r]);
			}
			return t;
		}, v = function() {
			var e = G(l, null, null);
			return G("span", {
				class: `${a.value}-message__close`,
				onClick: h
			}, [u("closeBtn", e)]);
		}, y = function() {
			return G("div", { class: `${i.value}__content` }, [d("default", "content")]);
		}, b = function() {
			e.duration && clearTimeout(p.value);
		}, x = function() {
			e.duration && (p.value = Number(setTimeout(function() {
				b(), Xa(m.value, e.placement, function() {
					var t;
					(t = e.onDurationEnd) == null || t.call(e);
				});
			}, e.duration)));
		};
		return pe(function() {
			e.duration && x();
		}), T(function() {
			Ya(m.value, e.placement);
		}), r({ close: g }), function() {
			return G("div", {
				ref: m,
				class: [i.value, e.className],
				onMouseenter: b,
				onMouseleave: x
			}, [_(), G("div", { class: `${i.value}__main` }, [
				G("div", { class: `${i.value}__title__wrap` }, [G("span", { class: `${i.value}__title` }, [u("title")]), v()]),
				y(),
				u("footer")
			])]);
		};
	}
}), eo = Fn($a), to = {
	get data() {
		return M("designer.types.data");
	},
	get edit() {
		return M("designer.types.edit");
	},
	get export() {
		return M("designer.types.export");
	},
	get file() {
		return M("designer.types.file");
	},
	get help() {
		return M("designer.types.help");
	},
	get layout() {
		return M("designer.types.layout");
	},
	get page() {
		return M("designer.types.page");
	},
	get view() {
		return M("designer.types.view");
	}
};
function no(e) {
	let n = e.store(), r = H(() => [{
		exact: !1,
		run: () => n.view.setSpacePanning(!0),
		shortcut: "Space"
	}, ...e.commands.list().map((t) => ({
		preventDefault: t.preventDefault,
		run: (n) => {
			e.commands.dispatch(t.id, n);
		},
		shortcut: t.shortcut ?? []
	}))]), { space: i } = Or(r, { filter: a });
	function a(t) {
		if (n.tutorial.phase === "running") return !1;
		let r = t.target, i = e.root?.();
		return i && (!(r instanceof Node) || !i.contains(r)) ? !1 : !(r instanceof HTMLElement && ([
			"INPUT",
			"SELECT",
			"TEXTAREA"
		].includes(r.tagName) || r.isContentEditable || r.closest("[contenteditable]:not([contenteditable=\"false\"])") !== null) || Array.from((i ?? document).querySelectorAll("[data-dialog-host]")).some((e) => e.getClientRects().length > 0));
	}
	j(i, (e) => {
		e || n.view.setSpacePanning(!1);
	}, { flush: "sync" }), t(() => n.view.setSpacePanning(!1));
}
var ro = "data:image/png;base64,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";
function io(e) {
	return e.composedPath().some((e) => e instanceof Element && e.hasAttribute("data-menu-keep-open"));
}
var ao = {
	key: 0,
	class: "my-1 h-px bg-edge"
}, oo = ["aria-label"], so = [
	"data-checked",
	"data-command",
	"disabled",
	"aria-pressed",
	"onClick"
], co = [
	"data-command",
	"title",
	"disabled",
	"onClick"
], lo = { class: "flex-1" }, uo = {
	key: 3,
	class: "group/menu relative"
}, fo = {
	class: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-ink hover:bg-menu-hover hover:text-menu-foreground",
	"aria-haspopup": "true"
}, po = { class: "flex-1" }, mo = { class: "invisible absolute left-full top-0 z-10 min-w-48 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)] group-hover/menu:visible group-has-[:focus-visible]/menu:visible" }, ho = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "menu-items",
	props: { items: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = J(), r = t;
		function i(e) {
			return e.disabled ? "cursor-not-allowed text-(--td-text-color-disabled)" : e.danger ? "text-danger hover:bg-menu-danger-hover hover:text-menu-danger-ink" : "text-ink hover:bg-menu-hover hover:text-menu-foreground";
		}
		function a(e) {
			e.disabled || r("select", e);
		}
		return (t, r) => {
			let o = Ie("menu-items", !0);
			return I(!0), U(E, null, W(e.items, (e, t) => (I(), U(E, { key: t }, [e.type === "divider" ? (I(), U("div", ao)) : e.type === "segment" ? (I(), U("div", {
				key: 1,
				class: D(["flex items-center gap-2 px-2 py-2 whitespace-nowrap", V(n)("menu-items__segment")]),
				"data-menu-keep-open": ""
			}, [
				G(Q, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				K("span", null, P(e.label), 1),
				K("div", {
					class: D(["inline-flex ml-auto p-0.5 border border-edge bg-panel-2 rounded", V(n)("menu-items__segments")]),
					role: "group",
					"aria-label": e.label
				}, [(I(!0), U(E, null, W(e.items, (e) => (I(), U("button", {
					key: e.commandId,
					"data-component": "menu-items__option",
					"data-checked": e.checked,
					type: "button",
					"data-command": e.commandId,
					disabled: e.disabled,
					"aria-pressed": e.checked,
					class: D(["rounded-xs border border-transparent text-ink-dim disabled:text-ink-disabled [padding:3px_7px] focus-visible:[outline:2px_solid_var(--color-accent)] focus-visible:[outline-offset:2px] hover:bg-panel-3 hover:text-ink", [V(n)("menu-items__option"), { [V(n)("menu-items__option--checked")]: e.checked }]]),
					onClick: (t) => a(e)
				}, P(e.label), 11, so))), 128))], 10, oo)
			], 2)) : e.type === "item" ? (I(), U("button", {
				key: 2,
				"data-component": "menu-items__item",
				"data-command": e.commandId,
				class: D(["flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs", [V(n)("menu-items__item"), i(e)]]),
				title: e.help,
				disabled: e.disabled,
				onClick: (t) => a(e)
			}, [
				G(Q, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				K("span", lo, P(e.label), 1),
				e.checked === void 0 ? e.shortcut ? (I(), U("span", {
					key: 1,
					"data-component": "menu-items__shortcut",
					class: D(["text-caption text-ink-muted", V(n)("menu-items__shortcut")])
				}, P(e.shortcut), 3)) : F("", !0) : (I(), U("span", {
					key: 0,
					"data-component": "menu-items__check",
					class: D(["text-caption text-accent", V(n)("menu-items__check")])
				}, P(e.checked ? V(M)("designer.menuBar.checkedIndicator") : ""), 3))
			], 10, co)) : (I(), U("div", uo, [K("button", fo, [
				G(Q, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				K("span", po, P(e.label), 1),
				r[0] ||= K("span", { "aria-hidden": "true" }, "›", -1)
			]), K("div", mo, [G(o, {
				items: e.items,
				onSelect: a
			}, null, 8, ["items"])])]))], 64))), 128);
		};
	}
}), [["__scopeId", "data-v-da6042b1"]]), go = ["aria-label", "aria-expanded"], _o = ["aria-label"], vo = [
	"data-command",
	"aria-checked",
	"disabled",
	"onClick"
], yo = { class: "flex-1" }, bo = /* @__PURE__ */ R({
	__name: "theme-selector",
	setup(e) {
		let t = Z(), n = B(), r = B(), i = B(), a = B(!1), { isTop: o, zIndex: c } = Nt(a), l = H(() => it.flatMap(({ mode: e }) => {
			let n = t.commands.get(Ve(e));
			return n ? [Hn(n, (e, ...n) => {
				t.commands.dispatch(e, ...n);
			})] : [];
		})), u = H(() => l.value.find((e) => e.checked)), d = H(() => M("designer.theme.groupLabel")), f = H(() => u.value ? `${d.value}: ${u.value.label}` : d.value);
		function p() {
			a.value = !1;
		}
		function m() {
			p(), r.value?.focus();
		}
		async function h(e = "first") {
			a.value = !0, await N(), _(e);
		}
		function g() {
			a.value ? m() : h();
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
		return Or([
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
		], { target: r }), Or([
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
		], { target: i }), Or([{
			run: m,
			shortcut: "Escape"
		}], {
			enabled: () => a.value && o.value,
			target: () => document
		}), Rn(window, "click", x, { capture: !0 }), (e, t) => l.value.length ? (I(), U("div", {
			key: 0,
			ref_key: "root",
			ref: n,
			class: "relative shrink-0",
			onFocusout: b
		}, [K("button", {
			ref_key: "trigger",
			ref: r,
			type: "button",
			class: "flex h-7 items-center gap-1.5 rounded-sm border border-edge px-2 text-xs text-ink-dim hover:bg-edge hover:text-ink focus-visible:outline-2 focus-visible:outline-accent",
			"aria-label": f.value,
			"aria-expanded": a.value,
			"aria-haspopup": "menu",
			onClick: g
		}, [
			G(Q, {
				name: u.value?.icon ?? "palette",
				class: "h-4 w-4"
			}, null, 8, ["name"]),
			K("span", null, P(u.value?.label ?? d.value), 1),
			G(Q, {
				name: "chevron-down",
				class: "h-3 w-3"
			})
		], 8, go), a.value ? (I(), U("div", {
			key: 0,
			ref_key: "menu",
			ref: i,
			role: "menu",
			"aria-label": d.value,
			style: s({ zIndex: V(c) }),
			class: "absolute right-0 top-full mt-1 min-w-32 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]"
		}, [(I(!0), U(E, null, W(l.value, (e) => (I(), U("button", {
			key: e.commandId,
			type: "button",
			role: "menuitemradio",
			tabindex: "-1",
			"data-command": e.commandId,
			"aria-checked": e.checked ?? !1,
			class: D([{ "bg-menu-selected text-menu-selected-ink": e.checked }, "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-ink enabled:hover:bg-menu-hover enabled:hover:text-menu-foreground focus-visible:bg-menu-hover focus-visible:text-menu-foreground disabled:cursor-not-allowed disabled:text-ink-disabled"]),
			disabled: e.disabled,
			onClick: (t) => v(e)
		}, [
			G(Q, {
				name: e.icon ?? "palette",
				class: "h-4 w-4"
			}, null, 8, ["name"]),
			K("span", yo, P(e.label), 1),
			e.checked ? (I(), z(Q, {
				key: 0,
				name: "check",
				class: "h-3.5 w-3.5"
			})) : F("", !0)
		], 10, vo))), 128))], 12, _o)) : F("", !0)], 544)) : F("", !0);
	}
}), xo = { class: "relative flex h-9 shrink-0 items-center gap-1 border-b border-edge bg-app px-2" }, So = ["src", "alt"], Co = {
	key: 1,
	class: "mr-2 shrink-0 select-none text-xs font-semibold tracking-wide text-ink"
}, wo = { class: "flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-hidden" }, To = [
	"data-menu-label",
	"data-active",
	"onClick",
	"onMouseenter"
], Eo = ["title"], Do = "Print Studio", Oo = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "menu-bar",
	props: { menus: {} },
	setup(e) {
		let t = e, n = H(() => M("designer.menuBar.brandName") !== Do), r = Z().store(), i = B([]), a = B(null), { isTop: o, zIndex: c } = Nt(() => a.value !== null), l = B([]), u = B({
			left: "0px",
			top: "0px"
		});
		function d() {
			a.value = null;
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
			a.value === e ? a.value = null : (a.value = e, p(e));
		}
		function h(e) {
			a.value !== null && a.value !== e && (a.value = e, p(e));
		}
		function g(e) {
			e.disabled || (e.keepOpen || (a.value = null), e.action());
		}
		function _(e) {
			if (io(e)) return;
			let t = e.composedPath();
			i.value.some((e) => t.includes(e)) || d();
		}
		return Zn("menu", (e) => {
			let n = t.menus.findIndex((t) => t.label === e);
			a.value = n < 0 ? null : n, n >= 0 && p(n);
		}), Or([{
			run: d,
			shortcut: "Escape"
		}], {
			enabled: () => a.value !== null && o.value,
			target: () => document
		}), Rn(window, "click", _, { capture: !0 }), (t, o) => (I(), U("div", xo, [
			n.value ? (I(), U("span", Co, P(V(M)("designer.menuBar.brandName")), 1)) : (I(), U("img", {
				key: 0,
				"data-brand-logo": "",
				src: V(ro),
				alt: V(M)("app.app.logoAccessibleLabel"),
				class: "mr-2 h-5.5 w-5.5 shrink-0 self-center rounded-sm"
			}, null, 8, So)),
			K("div", wo, [(I(!0), U(E, null, W(e.menus, (e, t) => (I(), U("div", {
				key: e.label,
				ref_for: !0,
				ref_key: "menuGroupEls",
				ref: i,
				class: "relative shrink-0"
			}, [K("button", {
				ref_for: !0,
				ref: (e) => f(t, e),
				"data-menu-label": e.label,
				"data-active": a.value === t,
				class: D(["flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs", a.value === t ? "bg-menu-hover text-menu-foreground" : "text-ink-dim hover:bg-menu-hover hover:text-menu-foreground"]),
				onClick: (e) => m(t),
				onMouseenter: (e) => h(t)
			}, [G(Q, {
				name: e.icon ?? "dots",
				class: "h-3.5 w-3.5 shrink-0"
			}, null, 8, ["name"]), L(" " + P(e.label), 1)], 42, To), a.value === t ? (I(), U("div", {
				key: 0,
				class: "fixed min-w-48 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]",
				style: s({
					...u.value,
					zIndex: V(c)
				})
			}, [G(ho, {
				items: e.items,
				onSelect: g
			}, null, 8, ["items"])], 4)) : F("", !0)]))), 128))]),
			K("span", {
				class: "max-w-48 shrink truncate select-none text-compact text-ink-dim/60",
				title: V(r).document.data.name
			}, P(V(r).document.data.name), 9, Eo),
			G(bo, { class: "ml-2" })
		]));
	}
}), [["__scopeId", "data-v-000c4586"]]), ko = [
	"data-measuring",
	"inert",
	"aria-hidden"
], Ao = [
	"data-measuring",
	"inert",
	"aria-hidden"
], jo = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "overflow-row",
	props: {
		items: {},
		moreLabel: {}
	},
	setup(e) {
		let t = J(), n = e, r = B(), i = B(), a = je(/* @__PURE__ */ new Map()), s = je(/* @__PURE__ */ new Map()), c = B({}), l = B(0), u = B(0), d = B(!1), f, { popupProps: p } = Ir({ onVisibleChange: _ }, "popupProps", d), m = H(() => [
			r.value,
			i.value,
			...s.values()
		].filter((e) => !!e)), h = H(() => {
			let e = n.items.map((e) => c.value[e.key]);
			if (e.some((e) => e === void 0)) return n.items.length;
			if (e.reduce((e, t) => e + t, 0) + Math.max(0, e.length - 1) * 8 <= l.value) return e.length;
			let t = u.value, r = 0;
			for (let n of e) {
				if (t += n + 8, t > l.value) break;
				r++;
			}
			return r;
		});
		function g(e, t) {
			t instanceof HTMLElement ? s.set(e, t) : s.delete(e);
		}
		function _(e) {
			d.value = e;
		}
		function v(e, t) {
			t instanceof HTMLElement ? a.set(e, t) : a.delete(e);
		}
		function y() {
			let e = r.value?.clientWidth ?? 0, t = i.value?.getBoundingClientRect().width ?? 0, n = { ...c.value }, a = !1;
			for (let [e, t] of s) {
				let r = t.getBoundingClientRect().width;
				r > 0 && r !== n[e] && (n[e] = r, a = !0);
			}
			l.value !== e && (l.value = e), u.value !== t && (u.value = t), a && (c.value = n);
		}
		function b() {
			f === void 0 && (f = requestAnimationFrame(() => {
				f = void 0, y();
			}));
		}
		return j(h, (e) => {
			e === n.items.length && (d.value = !1);
		}), In(m, b), ve(() => {
			f !== void 0 && cancelAnimationFrame(f);
		}), (n, s) => {
			let c = vr, l = Zt;
			return I(), U("div", {
				ref_key: "root",
				ref: r,
				"data-component": "overflow-row",
				class: D(V(t)("overflow-row"))
			}, [(I(!0), U(E, null, W(e.items, (e, i) => (I(), z(xe, {
				key: e.key,
				to: V(a).get(e.key) ?? r.value ?? "body",
				disabled: i < h.value || !V(a).has(e.key)
			}, [K("div", {
				ref_for: !0,
				ref: (t) => g(e.key, t),
				"data-component": "overflow-row__item",
				"data-measuring": i >= h.value && !V(a).has(e.key),
				class: D([V(t)("overflow-row__item"), { [V(t)("overflow-row__item--measuring")]: i >= h.value && !V(a).has(e.key) }]),
				inert: i >= h.value && !V(a).has(e.key),
				"aria-hidden": i >= h.value && !V(a).has(e.key) || void 0
			}, [pt(n.$slots, "default", { item: e }, void 0, !0)], 10, ko)], 8, ["to", "disabled"]))), 128)), K("div", {
				ref_key: "trigger",
				ref: i,
				"data-component": "overflow-row__trigger",
				"data-measuring": h.value === e.items.length,
				class: D([V(t)("overflow-row__trigger"), { [V(t)("overflow-row__trigger--measuring")]: h.value === e.items.length }]),
				inert: h.value === e.items.length,
				"aria-hidden": h.value === e.items.length || void 0
			}, [G(l, o(V(p), {
				visible: d.value,
				"destroy-on-close": !1,
				trigger: "click",
				placement: "bottom-left"
			}), {
				content: k(() => [K("div", {
					"data-component": "overflow-row__popup",
					class: D(["flex flex-col items-start gap-3 overflow-auto p-2", V(t)("overflow-row__popup")])
				}, [(I(!0), U(E, null, W(e.items, (e) => (I(), U("div", {
					key: e.key,
					ref_for: !0,
					ref: (t) => v(e.key, t),
					"data-component": "overflow-row__host",
					class: D(V(t)("overflow-row__host"))
				}, null, 2))), 128))], 2)]),
				default: k(() => [G(c, {
					variant: "outline",
					"aria-label": e.moreLabel
				}, {
					default: k(() => [L(P(e.moreLabel), 1)]),
					_: 1
				}, 8, ["aria-label"])]),
				_: 1
			}, 16, ["visible"])], 10, Ao)], 2);
		};
	}
}), [["__scopeId", "data-v-86838d03"]]), Mo = /* @__PURE__ */ R({
	__name: "check-toggle",
	props: /*@__PURE__*/ kt({ label: {} }, {
		modelValue: { type: Boolean },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = Tt(e, "modelValue");
		return (n, r) => {
			let i = Pr;
			return I(), z(i, {
				modelValue: t.value,
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e
			}, {
				default: k(() => [L(P(e.label), 1)]),
				_: 1
			}, 8, ["modelValue"]);
		};
	}
}), No = [
	"data-type",
	"data-disabled",
	"data-tool-option",
	"inert"
], Po = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "tool-option-field",
	props: {
		defaults: { type: Boolean },
		field: {},
		node: {},
		nodes: {}
	},
	setup(e) {
		let t = J(), n = e, r = Z(), i = r.store(), a = { labelWidth: 0 }, o = !1, s = qt(() => n.field, () => n.defaults ? [n.node] : n.nodes, () => n.defaults ? `defaults:${n.node.type}` : JSON.stringify(n.nodes.map(({ id: e }) => e))), c = H(() => [n.node, ...n.nodes].some((e) => e.locked || n.field.disabledIf?.(e.props))), l = H(() => n.nodes.some((e) => !gr(Ue(e, n.field), Ue(n.node, n.field)))), u = H({
			get() {
				return { value: l.value ? void 0 : Ue(n.node, n.field) };
			},
			set(e) {
				if (c.value || n.field.type !== "number" && (e.value === void 0 || e.value === null)) return;
				let t = s.prepare(e.value);
				if (t?.length) {
					if (n.defaults) i.element.updateToolProps(n.node.type, t[0].patch.props ?? rt(n.node.props, n.field.key, e.value));
					else {
						o = !0;
						for (let { node: e, patch: r } of t) n.field.value ? i.element.update(e.id, r, { transient: !0 }) : r.props && i.element.updateProps(e.id, r.props, { transient: !0 });
					}
				}
			}
		}), d = H(() => {
			let e = n.field.type === "image" ? {
				...n.field,
				controlProps: {
					...n.field.controlProps,
					compact: !0
				}
			} : n.field;
			return zt(e, f, n.node, r.elements, {
				error: s.error.value,
				mixed: l.value,
				nodes: n.nodes,
				onNumberInput: s.readNumberInput
			}).map((e) => Object.assign({}, e, { props: {
				...e.props,
				"aria-label": n.field.label,
				disabled: c.value || (e.props && "disabled" in e.props ? e.props.disabled : !1)
			} }));
		});
		function f() {
			s.finish(), o &&= (i.history.commit(), !1);
		}
		return ve(f), (n, r) => (I(), U("div", {
			"data-component": "tool-option-field",
			"data-type": e.field.type,
			"data-disabled": c.value,
			class: D(["flex shrink-0 items-center gap-2", [V(t)("tool-option-field"), {
				[V(t)("tool-option-field--image")]: e.field.type === "image",
				[V(t)("tool-option-field--disabled")]: c.value
			}]]),
			"data-tool-option": e.field.key,
			inert: c.value
		}, [K("span", { class: D(["text-compact text-ink-dim", V(t)("tool-option-field__label")]) }, P(e.field.label), 3), (I(), z(gn, {
			key: V(s).revision.value,
			modelValue: u.value,
			"onUpdate:modelValue": r[0] ||= (e) => u.value = e,
			"data-part": "tool-option-field__control",
			class: D(V(t)("tool-option-field__control")),
			schema: d.value,
			"form-props": a
		}, null, 8, [
			"modelValue",
			"class",
			"schema"
		]))], 10, No));
	}
}), [["__scopeId", "data-v-f63491a7"]]), Fo = ["title"], Io = { class: "flex min-w-0 flex-1 items-center gap-2" }, Lo = { class: "w-60 max-w-[calc(100vw-32px)] whitespace-normal" }, Ro = { class: "flex w-60 max-w-[calc(100vw-32px)] flex-col gap-3 p-2" }, zo = /* @__PURE__ */ R({
	__name: "options-bar",
	setup(e) {
		let t = J(), n = { labelWidth: 36 }, r = Z(), i = r.store(), { commands: a } = r, { popupProps: s } = Ir(), { popupProps: c } = Ir(), l = A("snapToGrid"), u = A("snapToGuides"), d = A("snapToMargins"), p = A("snapToElements"), m = A("guidesLocked"), h = A("previewWithData"), g = A("clickToCreate"), _ = H({
			get() {
				return { gridSize: i.view.settings.gridSize };
			},
			set(e) {
				i.view.updateSettings({ gridSize: Number(e.gridSize) || 1 });
			}
		}), v = H(() => [{
			field: "gridSize",
			label: M("designer.optionsBar.gridLabel"),
			props: {
				compact: !0,
				max: 50,
				min: 1,
				suffix: M("designer.optionsBar.distanceUnit"),
				theme: "normal"
			},
			type: "validatedNumber"
		}]), y = H(() => a.get(`tool.use.${i.view.activeTool}`) ? b(i.view.activeTool, r.elements) : void 0), x = H(() => {
			if (y.value?.kind === "element") return y.value.elementType;
			if (y.value?.kind === "select" && i.selection.sameType) return i.selection.primary?.type;
		}), S = er(() => x.value), C = H(() => !x.value || !i.selection.sameType || i.selection.primary?.type !== x.value ? [] : i.selection.nodes.map((e) => Ot(i.document.data, e, r.elements))), w = H(() => {
			if (C.value.length) return C.value[0];
			let e = S.value;
			return e ? ge(e.type, { props: i.element.getToolProps(e.type) }, r.elements) : void 0;
		}), T = H(() => {
			let e = S.value, t = w.value;
			if (!e || !t) return [];
			let n = (C.value.length ? at(e.inspectorSections, i.document.data, t, r.elements) : e.inspectorSections).flatMap((e) => e.fields);
			return (e.toolOptions ?? n.filter((e) => [
				"boolean",
				"color",
				"number",
				"select"
			].includes(e.type)).slice(0, 3).map((e) => e.key)).flatMap((e) => {
				let r = n.find((t) => t.key === e);
				return !r || C.value.length > 1 && !r.batchEditable || ![t, ...C.value].every((e) => r.showIf?.(e.props) ?? !0) ? [] : [r];
			});
		}), E = H(() => S.value ? M(C.value.length ? "designer.optionsBar.selectionContext" : "designer.optionsBar.creationContext", {
			count: C.value.length,
			name: S.value.label
		}) : y.value?.kind === "select" && !i.selection.isEmpty ? M("designer.controlPanel.selectionSummary", { count: i.selection.nodes.length }) : y.value?.label ?? ""), ee = H(() => C.value.length ? C.value.map((e) => e.id).join(",") : i.view.activeTool), te = H({
			get() {
				return { zoom: Math.round(i.view.zoom * 100) };
			},
			set(e) {
				if (typeof e.zoom == "number") {
					let t = e.zoom / 100, n = gt(i).getStageController();
					n?.zoomTo ? n.zoomTo(t) : i.view.setZoom(t);
				}
			}
		}), ne = H(() => [{
			field: "zoom",
			label: M("designer.optionsBar.zoomLabel"),
			props: {
				compact: !0,
				max: 800,
				min: 5,
				suffix: "%",
				theme: "normal"
			},
			type: "validatedNumber"
		}]), re = H(() => [{
			"aria-label": M("designer.optionsBar.undoTitle"),
			disabled: !i.history.canUndo,
			id: "undo",
			onClick: function() {
				O("edit.undo");
			},
			shape: "square",
			slots: { icon: () => [f(Q, {
				class: "h-4 w-4",
				name: "undo"
			})] },
			title: M("designer.optionsBar.undoTitle"),
			variant: "outline"
		}, {
			"aria-label": M("designer.optionsBar.redoTitle"),
			disabled: !i.history.canRedo,
			id: "redo",
			onClick: function() {
				O("edit.redo");
			},
			shape: "square",
			slots: { icon: () => [f(Q, {
				class: "h-4 w-4",
				name: "redo"
			})] },
			title: M("designer.optionsBar.redoTitle"),
			variant: "outline"
		}]);
		function O(e) {
			a.dispatch(e);
		}
		function A(e) {
			return H({
				get: function() {
					return i.view.settings[e];
				},
				set: function(t) {
					i.view.updateSettings({ [e]: t });
				}
			});
		}
		return (e, r) => {
			let a = Zt;
			return I(), U("div", {
				"data-test-part": "options-bar",
				class: D(["flex h-10 min-w-0 shrink-0 items-center gap-2 border-b border-edge bg-panel pl-3 pr-2", V(t)("options-bar")])
			}, [
				K("span", {
					"data-test-part": "options-bar__context",
					class: D(["max-w-44 shrink truncate text-compact text-ink-dim min-w-0", V(t)("options-bar__context")]),
					title: E.value
				}, P(E.value), 11, Fo),
				K("div", Io, [w.value && T.value.length ? (I(), z(jo, {
					key: ee.value,
					class: "flex-1",
					items: T.value,
					"more-label": V(M)("designer.optionsBar.morePropertiesLabel")
				}, {
					default: k(({ item: e }) => [G(Po, {
						defaults: C.value.length === 0,
						field: e,
						node: w.value,
						nodes: C.value
					}, null, 8, [
						"defaults",
						"field",
						"node",
						"nodes"
					])]),
					_: 1
				}, 8, ["items", "more-label"])) : y.value?.kind === "hand" ? (I(), z(gn, {
					key: 1,
					modelValue: te.value,
					"onUpdate:modelValue": r[0] ||= (e) => te.value = e,
					class: "!w-48 shrink-0",
					schema: ne.value,
					"form-props": n
				}, null, 8, ["modelValue", "schema"])) : F("", !0)]),
				K("div", { class: D(["flex shrink-0 items-center gap-2", V(t)("options-bar__actions")]) }, [
					y.value?.kind === "select" && !V(i).selection.isEmpty ? (I(), z(a, o({ key: 0 }, V(s), {
						trigger: "click",
						placement: "bottom-left"
					}), {
						content: k(() => [K("div", Lo, [
							G(Vt, { title: V(M)("designer.controlPanel.alignObjectsSection") }, {
								default: k(() => [G(un)]),
								_: 1
							}, 8, ["title"]),
							G(Vt, { title: V(M)("designer.controlPanel.distributeObjectsSection") }, {
								default: k(() => [G(un, { kind: "distribute" })]),
								_: 1
							}, 8, ["title"]),
							G(Vt, { title: V(M)("designer.controlPanel.distributeSpacingSection") }, {
								default: k(() => [G(un, { kind: "spacing" })]),
								_: 1
							}, 8, ["title"]),
							G(Vt, { title: V(M)("designer.controlPanel.alignToSection") }, {
								default: k(() => [G(Gt)]),
								_: 1
							}, 8, ["title"])
						])]),
						default: k(() => [G(dr, {
							icon: "align-left",
							label: V(M)("designer.optionsBar.moreAlignLabel")
						}, null, 8, ["label"])]),
						_: 1
					}, 16)) : F("", !0),
					G(a, o(V(c), {
						trigger: "click",
						placement: "bottom-right"
					}), {
						content: k(() => [K("div", Ro, [
							G(Mo, {
								modelValue: V(l),
								"onUpdate:modelValue": r[1] ||= (e) => Se(l) ? l.value = e : null,
								label: V(M)("designer.optionsBar.snapToGridLabel")
							}, null, 8, ["modelValue", "label"]),
							G(Mo, {
								modelValue: V(u),
								"onUpdate:modelValue": r[2] ||= (e) => Se(u) ? u.value = e : null,
								label: V(M)("designer.optionsBar.snapToGuidesLabel")
							}, null, 8, ["modelValue", "label"]),
							G(Mo, {
								modelValue: V(p),
								"onUpdate:modelValue": r[3] ||= (e) => Se(p) ? p.value = e : null,
								label: V(M)("designer.optionsBar.snapToElementsLabel")
							}, null, 8, ["modelValue", "label"]),
							G(Mo, {
								modelValue: V(d),
								"onUpdate:modelValue": r[4] ||= (e) => Se(d) ? d.value = e : null,
								label: V(M)("designer.optionsBar.snapToMarginsLabel")
							}, null, 8, ["modelValue", "label"]),
							G(Mo, {
								modelValue: V(m),
								"onUpdate:modelValue": r[5] ||= (e) => Se(m) ? m.value = e : null,
								label: V(M)("designer.optionsBar.lockGuidesLabel")
							}, null, 8, ["modelValue", "label"]),
							G(gn, {
								modelValue: _.value,
								"onUpdate:modelValue": r[6] ||= (e) => _.value = e,
								class: "shrink-0",
								schema: v.value,
								"form-props": n
							}, null, 8, ["modelValue", "schema"])
						])]),
						default: k(() => [G(dr, {
							icon: "sliders",
							label: V(M)("designer.optionsBar.assistLabel")
						}, null, 8, ["label"])]),
						_: 1
					}, 16),
					G(Mo, {
						modelValue: V(h),
						"onUpdate:modelValue": r[7] ||= (e) => Se(h) ? h.value = e : null,
						label: V(M)("designer.optionsBar.dataPreviewLabel"),
						title: V(M)("designer.optionsBar.dataPreviewHint")
					}, null, 8, [
						"modelValue",
						"label",
						"title"
					]),
					y.value?.kind === "element" ? (I(), z(Mo, {
						key: 1,
						modelValue: V(g),
						"onUpdate:modelValue": r[8] ||= (e) => Se(g) ? g.value = e : null,
						label: V(M)("designer.optionsBar.continuousPlacementLabel")
					}, null, 8, ["modelValue", "label"])) : F("", !0)
				], 2),
				G(V(kn), {
					class: "ml-2 shrink-0",
					actions: re.value,
					wrap: !1
				}, null, 8, ["actions"])
			], 2);
		};
	}
}), Bo = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	"aria-hidden": "true",
	focusable: "false"
}, Vo = ["d"], Ho = /* @__PURE__ */ R({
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
		}, r = H(() => n[t.name]);
		return (t, n) => r.value ? (I(), U("svg", Bo, [K("path", {
			d: r.value,
			"fill-rule": "evenodd"
		}, null, 8, Vo)])) : (I(), z(Q, {
			key: 1,
			name: e.name
		}, null, 8, ["name"]));
	}
}), Uo = { class: "flex w-11 shrink-0 flex-nowrap flex-col items-center gap-0.5 overflow-hidden border-r border-edge bg-panel py-1.5" }, Wo = [
	"data-active",
	"data-tutorial",
	"title",
	"aria-label",
	"aria-pressed",
	"onClick"
], Go = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "tool-bar",
	setup(e) {
		let t = J(), n = Z(), r = n.store(), { commands: i } = n, a = Ut((e) => {
			let t = yt(e), n = t.flatMap((e) => {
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
		return (e, n) => (I(), U("aside", Uo, [(I(!0), U(E, null, W(V(a), ({ command: e, tool: n }) => (I(), U("button", {
			key: e.id,
			"data-component": "tool-bar__tool",
			"data-active": V(r).view.activeTool === n.id,
			"data-tutorial": `tool-${n.id}`,
			type: "button",
			class: D(["flex items-center justify-center rounded-xs bg-transparent text-ink cursor-pointer [flex:0_0_auto] w-8 h-8 p-0 [border:1px_solid_transparent] focus-visible:[outline:1px_solid_var(--color-ink-dim)] focus-visible:[outline-offset:1px] hover:bg-edge hover:text-ink", [V(t)("tool-bar__tool"), { [V(t)("tool-bar__tool--active")]: V(r).view.activeTool === n.id }]]),
			title: n.label,
			"aria-label": n.label,
			"aria-pressed": V(r).view.activeTool === n.id,
			onClick: (t) => V(i).dispatch(e.id)
		}, [G(Ho, {
			"data-component": "tool-bar__icon",
			name: n.icon,
			class: D(V(t)("tool-bar__icon"))
		}, null, 8, ["name", "class"])], 10, Wo))), 128))]));
	}
}), [["__scopeId", "data-v-6b90763d"]]), Ko = /* @__PURE__ */ R({
	__name: "apply-template-dialog",
	setup(e) {
		let t = Z(), n = t.store(), r = B({
			endPage: 1,
			startPage: 1,
			templateId: vt
		}), i = B(!1), a = H(() => n.page.list.length), o = H(() => {
			let e = d();
			return n.page.list.filter((t, n) => n >= e.from && n <= e.to);
		}), s = H(() => [{
			label: M("designer.templateBanner.noTemplateLabel"),
			value: O
		}, ...n.template.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), c = H(() => o.value.filter((e) => n.template.effectiveTemplate(e) && e.templateId !== r.value.templateId).length), l = H(() => [
			{
				field: "startPage",
				label: M("designer.applyTemplateDialog.startPageLabel"),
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
				label: M("designer.applyTemplateDialog.endPageLabel"),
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
				label: M("designer.applyTemplateDialog.templateLabel"),
				props: { options: s.value },
				type: "select"
			}
		]), u = H(() => {
			let e = c.value > 0;
			return [{
				id: "cancel",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: M("designer.applyTemplateDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			}, {
				id: "apply",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "check"
				})] },
				text: e ? M("designer.applyTemplateDialog.confirmOverwriteButton", { count: c.value }) : M("designer.applyTemplateDialog.applyButton"),
				theme: e ? "danger" : "primary",
				variant: "base"
			}];
		});
		function d() {
			let e = Math.max(1, a.value), t = p(Number(r.value.startPage) || 1, e), n = p(Number(r.value.endPage) || 1, e);
			return {
				from: Math.min(t, n) - 1,
				to: Math.max(t, n) - 1
			};
		}
		function p(e, t) {
			return Math.min(t, Math.max(1, Math.trunc(e)));
		}
		function m(e) {
			e.id === "cancel" ? n.ui.closeDialog() : e.id === "apply" && h();
		}
		function h() {
			let e = o.value.length;
			if (e === 0) {
				n.ui.toast(M("designer.applyTemplateDialog.emptySelectionHint"));
				return;
			}
			if (c.value > 0 && !i.value) {
				i.value = !0;
				return;
			}
			let a = o.value.map((e) => e.id);
			t.commands.invoke("template.apply", a, String(r.value.templateId)), n.ui.toast(M("designer.applyTemplateDialog.appliedMessage", { count: e }), "success"), n.ui.closeDialog();
		}
		return Zn("values", (e) => {
			e && n.ui.activeDialog.name === "apply-template" && (r.value = {
				...r.value,
				...e
			});
		}), j(() => n.ui.activeDialog.name, (e) => {
			if (e !== "apply-template") return;
			let t = n.ui.activeDialog.pageId, o = t ? n.page.getIndex(t) : n.page.activeIndex, s = o >= 0 ? o + 1 : 1, c = n.ui.activeDialog.applyTemplateTemplateId;
			r.value = {
				endPage: c ? a.value : s,
				startPage: s,
				templateId: c ?? "template-blank"
			}, i.value = !1;
		}, { immediate: !0 }), j(r, () => {
			i.value = !1;
		}, { deep: !0 }), (e, t) => (I(), z(V(pr), {
			key: V(n).ui.restoreRevision,
			visible: V(n).ui.activeDialog.name === "apply-template",
			title: V(M)("designer.applyTemplateDialog.dialogTitle"),
			width: 320,
			onClose: t[1] ||= (e) => V(n).ui.closeDialog()
		}, {
			footer: k(() => [G(V(kn), {
				actions: u.value,
				onClick: m
			}, null, 8, ["actions"])]),
			default: k(() => [G(gn, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: l.value
			}, null, 8, ["modelValue", "schema"]), c.value > 0 ? (I(), U("p", {
				key: 0,
				class: D(["px-3 pt-1 text-compact leading-5", i.value ? "font-medium text-danger" : "text-danger/90"])
			}, P(i.value ? V(M)("designer.applyTemplateDialog.overwriteArmedHint") : V(M)("designer.applyTemplateDialog.overwriteWarning", { count: c.value })), 3)) : F("", !0)]),
			_: 1
		}, 8, ["visible", "title"]));
	}
}), qo = /* @__PURE__ */ R({
	__name: "canvas-color-dialog",
	setup(e) {
		let t = Z(), n = t.store(), r = B({ color: nt }), i = H(() => [{
			field: "color",
			help: M("designer.canvasColorDialog.backgroundHint"),
			label: M("designer.canvasColorDialog.colorLabel"),
			props: { resetValue: nt },
			type: "colorField"
		}]);
		function a() {
			let e = String(r.value.color ?? "").trim();
			e === "" || t.commands.invoke("canvas.setBackground", "custom", e), n.ui.closeDialog();
		}
		return j(() => n.ui.activeDialog.name, (e) => {
			if (e !== "canvas-color") return;
			if (n.view.canvasBackgroundPreset === "custom") {
				r.value.color = n.view.customCanvasColor;
				return;
			}
			let t = n.view.canvasBackground;
			r.value.color = t.startsWith("var(") ? nt : t;
		}, { immediate: !0 }), (e, t) => (I(), z(V(pr), {
			visible: V(n).ui.activeDialog.name === "canvas-color",
			title: V(M)("designer.canvasColorDialog.dialogTitle"),
			width: 300,
			"confirm-on-enter": !0,
			onClose: t[1] ||= (e) => V(n).ui.closeDialog(),
			onConfirm: a
		}, {
			default: k(() => [G(gn, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: i.value
			}, null, 8, ["modelValue", "schema"])]),
			_: 1
		}, 8, ["visible", "title"]));
	}
}), Jo = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "schema-tree-editor",
	props: { fields: {} },
	emits: ["change", "update:fields"],
	setup(e, { emit: t }) {
		let r = J(), i = e, a = t, { onVisibleChange: o, popupProps: s } = Ir({}, "popup"), c = H(() => fe.map((e) => ({
			label: M(`designer.schemaTreeEditor.${e}Type`),
			value: e
		}))), l = H(() => {
			let e = /* @__PURE__ */ new Map();
			function t(n, r = "") {
				n.forEach((n, i) => {
					let a = r ? `${r}.${i}` : String(i);
					e.set(a, n), t(n.children ?? [], a);
				});
			}
			return t(i.fields), e;
		}), u = H((e) => {
			let t = d(i.fields);
			return e && gr(e, t) ? e : t;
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
			a("update:fields", e), a("change");
		}
		function p(e, t) {
			let r = n(i.fields), a = e.split(".").map(Number), o = r;
			for (let [e, n] of a.entries()) {
				let r = o[n];
				if (!r) return;
				e === a.length - 1 ? t(r, o, n) : o = r.children ?? [];
			}
			f(r);
		}
		function m(e, t, n) {
			p(e, (e) => {
				e[t] = n;
			});
		}
		function h(e, t) {
			p(e, (e) => {
				e.type = t, Ce(t) ? e.children ??= [{
					name: "name",
					type: "string"
				}] : delete e.children;
			});
		}
		function g(e) {
			let t = e.length + 1;
			for (; e.some((e) => e.name === `field${t}`);) t += 1;
			e.push({
				name: `field${t}`,
				type: "string"
			});
		}
		function _(e) {
			p(e, (e) => {
				e.children ??= [], g(e.children);
			});
		}
		function v(e) {
			p(e, (e, t, n) => {
				t.splice(n, 1);
			});
		}
		function y() {
			let e = n(i.fields);
			g(e), f(e);
		}
		return (e, t) => {
			let n = yn, i = fr, a = vr, d = Va;
			return I(), U("div", {
				"data-component": "schema-tree-editor",
				class: D(["flex min-w-0 flex-col gap-2", V(r)("schema-tree-editor")])
			}, [K("div", { class: D(["overflow-x-auto", V(r)("schema-tree-editor__scroll")]) }, [G(d, {
				data: u.value,
				"expand-on-click-node": !1,
				transition: !1,
				"expand-all": "",
				line: ""
			}, {
				label: k(({ node: e }) => [K("div", {
					class: D(["grid items-center gap-2 py-2 [grid-template-columns:minmax(100px,_1fr)_minmax(90px,_1fr)_90px]", V(r)("schema-tree-editor__node")]),
					onClick: t[0] ||= q(() => {}, ["stop"])
				}, [
					G(n, {
						"model-value": l.value.get(String(e.value))?.name,
						"aria-label": V(M)("designer.schemaTreeEditor.fieldNamePlaceholder"),
						placeholder: V(M)("designer.schemaTreeEditor.fieldNamePlaceholder"),
						spellcheck: !1,
						onChange: (t) => m(String(e.value), "name", t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"placeholder",
						"onChange"
					]),
					G(n, {
						"model-value": l.value.get(String(e.value))?.label,
						"aria-label": V(M)("designer.schemaTreeEditor.displayNamePlaceholder"),
						placeholder: V(M)("designer.schemaTreeEditor.displayNamePlaceholder"),
						onChange: (t) => m(String(e.value), "label", t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"placeholder",
						"onChange"
					]),
					G(i, {
						"model-value": l.value.get(String(e.value))?.type,
						"aria-label": V(M)("designer.schemaTreeEditor.fieldTypeTitle"),
						"popup-props": V(s),
						options: c.value,
						onPopupVisibleChange: V(o),
						onChange: (t) => h(String(e.value), t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"popup-props",
						"options",
						"onPopupVisibleChange",
						"onChange"
					])
				], 2)]),
				operations: k(({ node: e }) => [K("div", {
					class: D(["flex items-center justify-end w-16 ml-2", V(r)("schema-tree-editor__actions")]),
					onClick: t[1] ||= q(() => {}, ["stop"])
				}, [l.value.get(String(e.value))?.type === "object" || l.value.get(String(e.value))?.type === "array" ? (I(), z(a, {
					key: 0,
					variant: "text",
					shape: "square",
					title: V(M)(l.value.get(String(e.value))?.type === "array" ? "designer.schemaTreeEditor.addItemFieldTitle" : "designer.schemaTreeEditor.addChildFieldTitle"),
					"aria-label": V(M)(l.value.get(String(e.value))?.type === "array" ? "designer.schemaTreeEditor.addItemFieldTitle" : "designer.schemaTreeEditor.addChildFieldTitle"),
					onClick: (t) => _(String(e.value))
				}, {
					default: k(() => [G(Q, {
						name: "plus",
						class: "h-3.5 w-3.5"
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])) : F("", !0), G(a, {
					variant: "text",
					theme: "danger",
					shape: "square",
					title: V(M)("designer.schemaTreeEditor.deleteFieldTitle"),
					"aria-label": V(M)("designer.schemaTreeEditor.deleteFieldTitle"),
					onClick: (t) => v(String(e.value))
				}, {
					default: k(() => [G(Q, {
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
			}, 8, ["data"])], 2), G(a, {
				variant: "outline",
				block: "",
				onClick: y
			}, {
				icon: k(() => [G(Q, {
					name: "plus",
					class: "h-3.5 w-3.5"
				})]),
				default: k(() => [L(" " + P(V(M)("designer.schemaTreeEditor.addFieldButton")), 1)]),
				_: 1
			})], 2);
		};
	}
}), [["__scopeId", "data-v-5ab69f8e"]]), Yo = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "dialog-tabs",
	setup(e) {
		let t = J();
		return (e, n) => {
			let r = Ni;
			return I(), z(r, {
				"data-component": "dialog-tabs",
				class: D(["flex flex-col", V(t)("dialog-tabs")])
			}, {
				default: k(() => [pt(e.$slots, "default", {}, void 0, !0)]),
				_: 3
			}, 8, ["class"]);
		};
	}
}), [["__scopeId", "data-v-898d5b3e"]]), Xo = {
	class: "flex flex-col items-center justify-center gap-2 px-3 py-8 text-center text-xs text-ink-dim",
	role: "status"
}, Zo = /* @__PURE__ */ R({
	__name: "empty-state",
	props: {
		icon: {},
		message: {}
	},
	setup(e) {
		return (t, n) => (I(), U("div", Xo, [G(Q, {
			name: e.icon,
			class: "h-8 w-8 opacity-50"
		}, null, 8, ["name"]), K("span", null, P(e.message), 1)]));
	}
});
function Qo(e) {
	let t = B(""), n = B(""), r = B(""), i = B(""), a = H(() => {
		let n = e.source(), r;
		if (t.value.trim()) try {
			r = JSON.parse(t.value);
		} catch {
			return M("designer.dataSourceDialog.previewInvalidHint");
		}
		else r = n ? Ge(n) : {};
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
		t && (s(Ge(t)), i.value = "designer.dataSourceDialog.sampleGeneratedHint");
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
var $o = { class: "text-xs text-ink" }, es = { class: "flex w-60 shrink-0 flex-col border-r border-edge bg-panel-2" }, ts = { class: "space-y-3 border-b border-edge p-3" }, ns = { class: "flex items-center justify-between gap-2" }, rs = { class: "text-xs font-medium text-ink" }, is = { class: "min-h-0 flex-1 overflow-y-auto p-2" }, as = { class: "flex w-full min-w-0 items-center gap-1.5 text-xs" }, os = { class: "min-w-0 flex-1 truncate" }, ss = { class: "shrink-0 rounded bg-accent/10 px-1 text-caption" }, cs = { class: "flex w-full min-w-0 items-center gap-2 pl-5 text-caption text-ink-dim" }, ls = { class: "min-w-0 flex-1 truncate font-mono" }, us = { class: "shrink-0" }, ds = ["aria-pressed", "onClick"], fs = { class: "flex w-full items-center gap-1.5 text-xs" }, ps = { class: "truncate" }, ms = ["title"], hs = { class: "flex w-full min-w-0 items-center gap-2 pl-5 text-caption text-ink-dim" }, gs = ["title"], _s = { class: "shrink-0" }, vs = {
	key: 0,
	class: "shrink-0 text-accent/80"
}, ys = {
	key: 0,
	class: "flex min-w-0 flex-1 flex-col"
}, bs = { class: "flex items-center gap-2 px-3 pt-3 pb-2" }, xs = { class: "min-w-0 flex-1" }, Ss = { class: "mb-1 text-caption text-ink-dim" }, Cs = { class: "truncate text-base font-semibold text-ink" }, ws = {
	key: 0,
	class: "px-3 pb-2"
}, Ts = { role: "status" }, Es = { "data-dialog-tab": "" }, Ds = { class: "flex h-full flex-col gap-4 overflow-y-auto px-3 py-3" }, Os = { class: "flex items-start gap-2" }, ks = { class: "rounded-md border border-accent/30 bg-accent/5 p-3" }, As = { class: "flex items-start gap-2" }, js = { class: "min-w-0 flex-1" }, Ms = { class: "text-xs font-medium text-ink" }, Ns = { class: "mt-1 text-xs leading-relaxed text-ink-dim" }, Ps = { "data-dialog-tab": "" }, Fs = { class: "h-full overflow-y-auto" }, Is = { "data-dialog-tab": "" }, Ls = { class: "h-full overflow-y-auto" }, Rs = { class: "mb-2 flex flex-wrap items-center gap-2" }, zs = {
	key: 0,
	class: "mt-2 text-xs text-accent",
	"aria-live": "polite"
}, Bs = { "data-dialog-tab": "" }, Vs = { class: "h-full overflow-y-auto text-xs" }, Hs = { class: "px-3 py-2 leading-relaxed text-ink-dim" }, Us = { class: "overflow-auto rounded-md border border-edge bg-panel-2 p-3 text-compact leading-relaxed text-ink" }, Ws = {
	key: 1,
	class: "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 px-12 text-center text-xs text-ink-dim"
}, Gs = { class: "rounded-2xl bg-accent/10 p-5 text-accent" }, Ks = { class: "text-lg font-semibold text-ink" }, qs = { class: "max-w-85 leading-relaxed" }, Js = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "data-source-dialog",
	setup(e) {
		let t = J(), r = {
			maxRows: 12,
			minRows: 6
		}, i = Z(), a = i.store(), o = H(() => a.dataSource.list), s = B("basic"), c = B(null), l = B(null), { clearSampleFeedback: u, generateSample: d, parseSample: p, previewJson: m, resetSample: h, sampleErrorDetail: g, sampleErrorKey: _, sampleFeedback: v, sampleJson: y, validateSample: b } = Qo({ source: () => l.value }), x = B(!0), S = B(!1), C = B(""), w = B(null), T = B(!1), ee = B(""), te = B(null), ne = B(null), re = H(() => {
			let e = ee.value.trim().toLocaleLowerCase();
			return o.value.filter((t) => `${t.label} ${t.key} ${t.description ?? ""}`.toLocaleLowerCase().includes(e));
		}), O = H(() => a.dataSource.get(c.value ?? "")), A = H(() => JSON.stringify([l.value, y.value])), ie = H(() => l.value !== null && A.value !== C.value), ae = H(() => l.value !== null && Ce(l.value.type)), oe = H({
			get() {
				return l.value?.schema ?? [];
			},
			set(e) {
				l.value && ae.value && (l.value.schema = e);
			}
		}), se = H(() => {
			if (l.value) return {
				...l.value,
				key: l.value.key.trim() || "data"
			};
		}), ce = H(() => c.value === null ? {
			messageKey: "designer.dataSourceDialog.newDraftHint",
			theme: "info"
		} : ie.value ? {
			messageKey: "designer.dataSourceDialog.unsavedHint",
			theme: "warning"
		} : {
			messageKey: "designer.dataSourceDialog.savedHint",
			theme: "success"
		}), le = H(() => {
			let e = l.value?.key?.trim() ?? "";
			return e ? qe(e) ? e !== c.value && a.dataSource.has(e) ? "designer.dataSourceDialog.duplicateKeyError" : "" : "designer.dataSourceDialog.invalidKeyError" : "designer.dataSourceDialog.keyRequiredError";
		}), ue = H({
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
				let t = fe.find((t) => t === e.type);
				t && (l.value.type = t);
			}
		}), de = H(() => fe.map((e) => ({
			label: M(`designer.schemaTreeEditor.${e}Type`),
			value: e
		}))), pe = H(() => [
			{
				field: "type",
				label: M("designer.dataSourceDialog.typeLabel"),
				props: { options: de.value },
				type: "select"
			},
			{
				field: "key",
				itemProps: { tips: S.value && le.value ? M(le.value, { sourceKey: l.value?.key.trim() }) : "" },
				label: M("designer.dataSourceDialog.keyLabel"),
				props: {
					onBlur: () => {
						S.value = !0;
					},
					placeholder: M("designer.dataSourceDialog.keyPlaceholder"),
					spellcheck: !1
				},
				status: S.value && le.value ? "error" : void 0,
				type: "input"
			},
			{
				field: "label",
				label: M("designer.dataSourceDialog.nameLabel"),
				props: { placeholder: M("designer.dataSourceDialog.namePlaceholder") },
				type: "input"
			},
			{
				field: "description",
				label: M("designer.dataSourceDialog.descriptionLabel"),
				props: { placeholder: M("designer.dataSourceDialog.descriptionPlaceholder") },
				type: "input"
			}
		]), me = H(() => {
			let e = [{
				id: "close",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: M("designer.dataSourceDialog.closeButton"),
				theme: "default",
				variant: "outline"
			}];
			return l.value && e.push({
				disabled: !l.value || c.value !== null && A.value === C.value,
				id: "save",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: c.value === null ? "plus" : "check"
				})] },
				text: M(c.value === null ? "designer.dataSourceDialog.createButton" : "designer.dataSourceDialog.saveButton"),
				theme: "primary"
			}), e;
		});
		function N(e) {
			ie.value ? te.value = e : e();
		}
		function he(e) {
			let t = te.value;
			te.value = null, (!e || Me()) && t?.();
		}
		function ge() {
			N(() => a.ui.closeDialog());
		}
		function _e() {
			return !ie.value || (ge(), !1);
		}
		function ve(e) {
			c.value !== e && N(() => we(e));
		}
		function ye() {
			N(Te);
		}
		function be() {
			N(() => {
				let e = O.value;
				if (!e) return;
				let t = 1, n = `${e.key}_copy`;
				for (; a.dataSource.has(n);) n = `${e.key}_copy${t++}`;
				Te(), l.value = JSON.parse(JSON.stringify(e)), l.value.key = n, l.value.label = M("designer.dataSourceDialog.copyName", { sourceName: e.label || e.key }), h(e.sampleData);
			});
		}
		function xe() {
			let e = c.value;
			e === null ? Te() : we(e), T.value = !1;
		}
		function we(e) {
			let t = a.dataSource.get(e);
			t && (x.value = !0, s.value = "basic", c.value = e, l.value = JSON.parse(JSON.stringify(t)), h(t.sampleData), S.value = !1, C.value = A.value);
		}
		function Te() {
			x.value = !0, s.value = "basic", c.value = null, l.value = {
				description: "",
				key: "",
				label: "",
				schema: [{
					name: "field1",
					type: "string"
				}],
				type: "object"
			}, h(), S.value = !1, C.value = A.value;
		}
		function Ee(e, t) {
			t ? ne.value = e : e();
		}
		function De() {
			let e = ne.value;
			ne.value = null, e?.();
		}
		function Oe() {
			let e = p();
			if (!l.value || !e) return;
			let t = Ye(e.value);
			Ee(() => ke(t), !!l.value.schema?.length || t.type !== l.value.type);
		}
		function ke(e) {
			l.value && (Object.assign(l.value, e), s.value = ae.value ? "schema" : "basic", a.ui.toast(M("designer.dataSourceDialog.schemaGeneratedMessage"), "success"));
		}
		function Ae() {
			let e = p();
			e && ke(Ye(e.value));
		}
		function je() {
			Ee(d, !!y.value.trim());
		}
		function Me() {
			if (!l.value) return !1;
			if (S.value = !0, le.value) return s.value = "basic", !1;
			let e;
			if (y.value.trim()) {
				let t = p();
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
			ae.value && l.value.schema && (t.schema = n(l.value.schema));
			let r = c.value === null;
			return i.commands.invoke("dataSource.upsert", t, c.value ?? t.key), c.value = t.key, l.value = n(t), C.value = A.value, a.ui.toast(M(r ? "designer.dataSourceDialog.sourceCreatedMessage" : "designer.dataSourceDialog.sourceSavedMessage", { sourceName: t.label }), "success"), !0;
		}
		function Ne() {
			w.value && (i.commands.invoke("dataSource.remove", w.value.key), w.value = null, c.value = null, l.value = null, y.value = "", o.value.length > 0 && we(o.value[0].key), a.ui.toast(M("designer.dataSourceDialog.sourceDeletedMessage"), "success"));
		}
		function Pe(e) {
			e.id === "close" ? ge() : e.id === "save" && Me();
		}
		return Zn("dataSource", (e) => {
			e && a.ui.activeDialog.name === "datasource" && (Te(), l.value = n(e.draft), y.value = e.sampleJson, s.value = e.tab, e.saved && (c.value = e.draft.key, C.value = A.value), ne.value = e.replacement ? Ae : null);
		}), j(() => ce.value.messageKey, () => {
			x.value = !0;
		}), j(() => a.ui.activeDialog.name, (e) => {
			w.value = null, T.value = !1, te.value = null, ne.value = null, e === "datasource" && (c.value = null, ee.value = "", l.value = null, y.value = "", _.value = "", o.value.length > 0 && we(o.value[0].key));
		}, { immediate: !0 }), (e, n) => {
			let i = vr, d = yn, f = bn, p = Pi, h = Yn;
			return I(), U(E, null, [
				(I(), z(V(pr), {
					key: V(a).ui.restoreRevision,
					visible: V(a).ui.activeDialog.name === "datasource",
					title: V(M)("designer.dataSourceDialog.dialogTitle"),
					width: 960,
					height: 660,
					"body-padding": !1,
					"before-close": _e,
					onClose: ge
				}, {
					header: k(() => [G(Q, {
						name: "database",
						class: "h-4 w-4 text-accent"
					}), K("span", $o, P(V(M)("designer.dataSourceDialog.dialogTitle")), 1)]),
					footer: k(() => [G(V(kn), {
						actions: me.value,
						onClick: Pe
					}, null, 8, ["actions"])]),
					default: k(() => [K("div", { class: D(["flex min-h-0 flex-1", V(t)("data-source-manager")]) }, [K("div", es, [K("div", ts, [K("div", ns, [K("span", rs, P(V(M)("designer.dataSourceDialog.sourceCount", { count: o.value.length })), 1), G(i, {
						variant: l.value && c.value === null ? "base" : "outline",
						onClick: ye
					}, {
						icon: k(() => [G(Q, {
							name: "plus",
							class: "h-3.5 w-3.5"
						})]),
						default: k(() => [L(" " + P(V(M)("designer.dataSourceDialog.createSourceButton")), 1)]),
						_: 1
					}, 8, ["variant"])]), G(d, {
						modelValue: ee.value,
						"onUpdate:modelValue": n[0] ||= (e) => ee.value = e,
						clearable: "",
						"aria-label": V(M)("designer.dataSourceDialog.searchPlaceholder"),
						placeholder: V(M)("designer.dataSourceDialog.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), K("div", is, [
						l.value && c.value === null ? (I(), U("div", {
							key: 0,
							"data-test-part": "data-source-manager__draft",
							class: D(["mb-1 flex w-full flex-col items-start gap-0.5 rounded-md border border-dashed border-accent/50 bg-accent/10 px-2 py-2 text-left text-accent", V(t)("data-source-manager__draft")])
						}, [K("span", as, [
							G(Q, {
								name: "database",
								class: "h-3.5 w-3.5 shrink-0"
							}),
							K("span", os, P(l.value.label || l.value.key || V(M)("designer.dataSourceDialog.untitledSource")), 1),
							K("span", ss, P(V(M)("designer.dataSourceDialog.draftBadge")), 1)
						]), K("span", cs, [K("span", ls, P(l.value.key || "—"), 1), K("span", us, P(V(M)(`designer.fieldTree.${l.value.type}`)), 1)])], 2)) : F("", !0),
						(I(!0), U(E, null, W(re.value, (e) => (I(), U("button", {
							key: e.key,
							"data-component": "data-source-manager__source",
							type: "button",
							class: D(["mb-1 flex w-full flex-col items-start gap-0.5 rounded-md border px-2 py-2 text-left focus-visible:[outline:2px_solid_var(--color-accent)] focus-visible:[outline-offset:-2px]", [V(t)("data-source-manager__source"), c.value === e.key ? "border-accent/40 bg-accent/10 text-accent" : "border-transparent text-ink hover:bg-panel-3"]]),
							"aria-pressed": c.value === e.key,
							onClick: (t) => ve(e.key)
						}, [K("span", fs, [
							G(Q, {
								name: "database",
								class: "h-3.5 w-3.5 shrink-0"
							}),
							K("span", ps, P(e.label || e.key), 1),
							c.value === e.key && ie.value ? (I(), U("span", {
								key: 0,
								class: "ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-accent",
								title: V(M)("designer.dataSourceDialog.unsavedHint")
							}, null, 8, ms)) : F("", !0)
						]), K("span", hs, [
							K("span", {
								class: "min-w-0 flex-1 truncate font-mono",
								title: e.key
							}, P(e.key), 9, gs),
							K("span", _s, P(V(M)(`designer.fieldTree.${e.type}`)), 1),
							e.type === "object" && V(Sn)(e) ? (I(), U("span", vs, P(V(M)("designer.dataSourceDialog.containsArrayBadge")), 1)) : F("", !0)
						])], 10, ds))), 128)),
						o.value.length === 0 && !l.value ? (I(), z(Zo, {
							key: 1,
							icon: "database",
							message: V(M)("designer.dataSourceDialog.noSourcesMessage")
						}, null, 8, ["message"])) : o.value.length > 0 && re.value.length === 0 ? (I(), z(Zo, {
							key: 2,
							icon: "database",
							message: V(M)("designer.dataSourceDialog.noSearchResults")
						}, null, 8, ["message"])) : F("", !0)
					])]), l.value ? (I(), U("div", ys, [
						K("div", bs, [
							K("div", xs, [K("div", Ss, P(V(M)(c.value === null ? "designer.dataSourceDialog.createSourceTitle" : "designer.dataSourceDialog.editSourceTitle")), 1), K("div", Cs, P(l.value.label || l.value.key || V(M)(c.value === null ? "designer.dataSourceDialog.createSourceTitle" : "designer.dataSourceDialog.untitledSource")), 1)]),
							G(i, {
								disabled: !ie.value,
								variant: "text",
								onClick: n[1] ||= (e) => T.value = !0
							}, {
								default: k(() => [L(P(V(M)("designer.dataSourceDialog.resetButton")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							O.value ? (I(), z(i, {
								key: 0,
								variant: "outline",
								onClick: be
							}, {
								icon: k(() => [G(Q, {
									name: "copy",
									class: "h-3.5 w-3.5"
								})]),
								default: k(() => [L(" " + P(V(M)("designer.dataSourceDialog.duplicateButton")), 1)]),
								_: 1
							})) : F("", !0),
							O.value ? (I(), z(i, {
								key: 1,
								theme: "danger",
								variant: "text",
								shape: "square",
								"aria-label": V(M)("designer.dataSourceDialog.deleteSourceLabel", { sourceName: O.value.label || O.value.key }),
								title: V(M)("designer.dataSourceDialog.deleteSourceLabel", { sourceName: O.value.label || O.value.key }),
								onClick: n[2] ||= (e) => w.value = O.value
							}, {
								icon: k(() => [G(Q, {
									name: "trash",
									class: "h-3.5 w-3.5"
								})]),
								_: 1
							}, 8, ["aria-label", "title"])) : F("", !0)
						]),
						x.value ? (I(), U("div", ws, [G(f, { theme: ce.value.theme }, {
							operation: k(() => [G(i, {
								"aria-label": V(M)("designer.dataSourceDialog.dismissStatusButton"),
								shape: "square",
								size: "small",
								variant: "text",
								onClick: n[3] ||= (e) => x.value = !1
							}, {
								icon: k(() => [G(Q, { name: "close" })]),
								_: 1
							}, 8, ["aria-label"])]),
							default: k(() => [K("span", Ts, P(V(M)(ce.value.messageKey)), 1)]),
							_: 1
						}, 8, ["theme"])])) : F("", !0),
						G(Yo, {
							modelValue: s.value,
							"onUpdate:modelValue": n[11] ||= (e) => s.value = e,
							class: "min-h-0 flex-1"
						}, {
							default: k(() => [
								G(p, {
									value: "basic",
									label: V(M)("designer.dataSourceDialog.basicInfoTab")
								}, {
									label: k(() => [K("span", Es, P(V(M)("designer.dataSourceDialog.basicInfoTab")), 1)]),
									default: k(() => [K("div", Ds, [
										G(Wr, { class: "shrink-0" }, {
											default: k(() => [L(P(V(M)("designer.dataSourceDialog.basicInfoHint")), 1)]),
											_: 1
										}),
										K("div", Os, [G(gn, {
											modelValue: ue.value,
											"onUpdate:modelValue": n[4] ||= (e) => ue.value = e,
											class: "min-w-0 flex-1",
											schema: pe.value
										}, null, 8, ["modelValue", "schema"]), ae.value ? (I(), z(i, {
											key: 0,
											class: "mt-1 shrink-0",
											variant: "outline",
											size: "small",
											onClick: n[5] ||= (e) => s.value = "schema"
										}, {
											default: k(() => [L(P(V(M)("designer.dataSourceDialog.editSchemaButton")), 1)]),
											_: 1
										})) : F("", !0)]),
										K("div", ks, [K("div", As, [G(Q, {
											name: "file",
											class: "mt-0.5 h-4 w-4 shrink-0 text-accent"
										}), K("div", js, [
											K("div", Ms, P(V(M)("designer.dataSourceDialog.sampleEntryTitle")), 1),
											K("p", Ns, P(V(M)("designer.dataSourceDialog.sampleDataPurpose")), 1),
											G(i, {
												class: "mt-2",
												variant: "outline",
												size: "small",
												onClick: n[6] ||= (e) => s.value = "sample"
											}, {
												default: k(() => [L(P(V(M)("designer.dataSourceDialog.pasteSampleButton")), 1)]),
												_: 1
											})
										])])])
									])]),
									_: 1
								}, 8, ["label"]),
								ae.value ? (I(), z(p, {
									key: 0,
									value: "schema",
									label: V(M)("designer.dataSourceDialog.schemaTab")
								}, {
									label: k(() => [K("span", Ps, P(V(M)("designer.dataSourceDialog.schemaTab")), 1)]),
									default: k(() => [K("div", Fs, [G(Vt, { title: V(M)("designer.dataSourceDialog.schemaLabel") }, {
										default: k(() => [G(Jo, {
											fields: oe.value,
											"onUpdate:fields": n[7] ||= (e) => oe.value = e
										}, null, 8, ["fields"])]),
										_: 1
									}, 8, ["title"])])]),
									_: 1
								}, 8, ["label"])) : F("", !0),
								G(p, {
									value: "sample",
									label: V(M)("designer.dataSourceDialog.sampleTab")
								}, {
									label: k(() => [K("span", Is, P(V(M)("designer.dataSourceDialog.sampleTab")), 1)]),
									default: k(() => [K("div", Ls, [G(Vt, { title: V(M)("designer.dataSourceDialog.sampleDataLabel") }, {
										default: k(() => [
											G(Wr, { class: "mb-2" }, {
												default: k(() => [L(P(V(M)("designer.dataSourceDialog.sampleDataPurpose")), 1)]),
												_: 1
											}),
											K("div", Rs, [
												G(i, {
													variant: "outline",
													onClick: n[8] ||= (e) => V(b)(!1)
												}, {
													default: k(() => [L(P(V(M)("designer.dataSourceDialog.validateButton")), 1)]),
													_: 1
												}),
												G(i, {
													variant: "outline",
													onClick: n[9] ||= (e) => V(b)(!0)
												}, {
													default: k(() => [L(P(V(M)("designer.dataSourceDialog.formatButton")), 1)]),
													_: 1
												}),
												G(i, {
													variant: "text",
													onClick: je
												}, {
													default: k(() => [L(P(V(M)("designer.dataSourceDialog.generateSampleButton")), 1)]),
													_: 1
												}),
												G(i, {
													variant: "outline",
													onClick: Oe
												}, {
													icon: k(() => [G(Q, {
														name: "table",
														class: "h-3.5 w-3.5"
													})]),
													default: k(() => [L(" " + P(V(M)("designer.dataSourceDialog.generateSchemaButton")), 1)]),
													_: 1
												})
											]),
											G(Un, {
												"label-width": 0,
												tips: V(_) ? V(M)(V(_), { errorMessage: V(g) || V(M)("designer.dataSourceDialog.invalidFormatMessage") }) : ""
											}, {
												default: k(() => [G(h, {
													modelValue: V(y),
													"onUpdate:modelValue": n[10] ||= (e) => Se(y) ? y.value = e : null,
													status: V(_) ? "error" : void 0,
													"aria-label": V(M)("designer.dataSourceDialog.sampleDataLabel"),
													autosize: r,
													placeholder: V(M)("designer.dataSourceDialog.sampleDataPlaceholder"),
													spellcheck: !1,
													onChange: V(u)
												}, null, 8, [
													"modelValue",
													"status",
													"aria-label",
													"placeholder",
													"onChange"
												])]),
												_: 1
											}, 8, ["tips"]),
											V(v) ? (I(), U("p", zs, P(V(M)(V(v))), 1)) : F("", !0)
										]),
										_: 1
									}, 8, ["title"])])]),
									_: 1
								}, 8, ["label"]),
								G(p, {
									value: "preview",
									label: V(M)("designer.dataSourceDialog.previewTab")
								}, {
									label: k(() => [K("span", Bs, P(V(M)("designer.dataSourceDialog.previewTab")), 1)]),
									default: k(() => [K("div", Vs, [
										K("p", Hs, P(V(M)("designer.dataSourceDialog.previewHint")), 1),
										G(Vt, { title: V(M)("designer.dataSourceDialog.bindingPathsLabel") }, {
											default: k(() => [l.value.type !== "object" || oe.value.length ? (I(), z(Ln, {
												key: c.value ?? "new",
												source: se.value,
												compact: ""
											}, null, 8, ["source"])) : (I(), z(Wr, { key: 1 }, {
												default: k(() => [L(P(V(M)("designer.dataSourceDialog.noFieldsHint")), 1)]),
												_: 1
											}))]),
											_: 1
										}, 8, ["title"]),
										G(Vt, { title: V(M)("designer.dataSourceDialog.inputPreviewLabel") }, {
											default: k(() => [K("pre", Us, P(V(m)), 1)]),
											_: 1
										}, 8, ["title"])
									])]),
									_: 1
								}, 8, ["label"])
							]),
							_: 1
						}, 8, ["modelValue"])
					])) : (I(), U("div", Ws, [
						K("div", Gs, [G(Q, {
							name: "database",
							class: "h-8 w-8"
						})]),
						K("div", Ks, P(V(M)("designer.dataSourceDialog.welcomeTitle")), 1),
						K("p", qs, P(V(M)("designer.dataSourceDialog.welcomeHint")), 1),
						G(i, { onClick: ye }, {
							icon: k(() => [G(Q, {
								name: "plus",
								class: "h-3.5 w-3.5"
							})]),
							default: k(() => [L(" " + P(V(M)("designer.dataSourceDialog.createSourceTitle")), 1)]),
							_: 1
						})
					]))], 2)]),
					_: 1
				}, 8, ["visible", "title"])),
				T.value ? (I(), z(V(pr), {
					key: 0,
					visible: !0,
					title: V(M)("designer.dataSourceDialog.resetButton"),
					width: 400,
					onConfirm: xe,
					onCancel: n[12] ||= (e) => T.value = !1,
					onClose: n[13] ||= (e) => T.value = !1
				}, {
					default: k(() => [L(P(V(M)("designer.dataSourceDialog.resetMessage")), 1)]),
					_: 1
				}, 8, ["title"])) : F("", !0),
				te.value ? (I(), z(V(pr), {
					key: 1,
					visible: !0,
					title: V(M)("designer.dataSourceDialog.unsavedTitle"),
					width: 440,
					onClose: n[17] ||= (e) => te.value = null
				}, {
					footer: k(() => [
						G(i, {
							variant: "text",
							onClick: n[14] ||= (e) => te.value = null
						}, {
							default: k(() => [L(P(V(M)("designer.dataSourceDialog.keepEditingButton")), 1)]),
							_: 1
						}),
						G(i, {
							variant: "outline",
							onClick: n[15] ||= (e) => he(!1)
						}, {
							default: k(() => [L(P(V(M)("designer.dataSourceDialog.discardButton")), 1)]),
							_: 1
						}),
						G(i, { onClick: n[16] ||= (e) => he(!0) }, {
							default: k(() => [L(P(V(M)("designer.dataSourceDialog.saveContinueButton")), 1)]),
							_: 1
						})
					]),
					default: k(() => [L(P(V(M)("designer.dataSourceDialog.unsavedMessage")) + " ", 1)]),
					_: 1
				}, 8, ["title"])) : F("", !0),
				ne.value ? (I(), z(V(pr), {
					key: 2,
					visible: !0,
					title: V(M)("designer.dataSourceDialog.replaceTitle"),
					width: 400,
					onConfirm: De,
					onCancel: n[18] ||= (e) => ne.value = null,
					onClose: n[19] ||= (e) => ne.value = null
				}, {
					default: k(() => [L(P(V(M)("designer.dataSourceDialog.replaceMessage")), 1)]),
					_: 1
				}, 8, ["title"])) : F("", !0),
				w.value ? (I(), z(V(pr), {
					key: 3,
					visible: !0,
					title: V(M)("designer.dataSourceDialog.deleteConfirmTitle"),
					width: 380,
					"confirm-btn": {
						content: V(M)("designer.dataSourceDialog.deleteButton"),
						theme: "danger"
					},
					onConfirm: Ne,
					onClose: n[20] ||= (e) => w.value = null,
					onCancel: n[21] ||= (e) => w.value = null
				}, {
					default: k(() => [L(P(V(M)("designer.dataSourceDialog.deleteConfirmMessage", { sourceName: w.value.label || w.value.key })), 1)]),
					_: 1
				}, 8, ["title", "confirm-btn"])) : F("", !0)
			], 64);
		};
	}
}), [["__scopeId", "data-v-8164518f"]]), Ys = /* @__PURE__ */ R({
	__name: "dialog-session-host",
	props: { name: {} },
	setup(e) {
		let t = e, n = Z().store();
		return (e, r) => (I(!0), U(E, null, W(V(n).ui.dialogSessions(t.name), (t) => pt(e.$slots, "default", { session: t }, void 0, void 0, t.id)), 128));
	}
});
function Xs(e, t) {
	let n = Z().store().ui, r = H(() => t()?.dialog ?? n.activeDialog), i = H(() => t()?.id ?? n.dialogSessionId), a = H(() => {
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
var Zs = "__basic__";
function Qs(e) {
	return e.tab ?? e.title;
}
function $s(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = Qs(n), r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	return [...t].map(([e, t]) => ({
		name: e,
		sections: t
	}));
}
var ec = ["aria-label"], tc = [
	"data-active",
	"data-settings-group",
	"aria-current"
], nc = [
	"data-active",
	"data-settings-group",
	"aria-current",
	"onClick"
], rc = ["aria-label"], ic = ["data-active", "aria-current"], ac = [
	"data-active",
	"data-settings-section",
	"aria-current",
	"onClick"
], oc = ["innerHTML"], sc = "__overview__", cc = "flex items-center justify-between rounded-[var(--td-radius-default)] p-3 text-left text-ink-dim", lc = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "element-settings-workspace",
	props: /*@__PURE__*/ kt({
		basicTab: {},
		node: {},
		sections: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = J(), n = e, r = Tt(e, "modelValue"), i = Z(), a = i.store(), o = er(() => n.node.type), c = B(""), l = B(""), u = B(100), d = [
			50,
			80,
			100,
			125
		].map((e) => ({
			label: `${e}%`,
			value: e
		})), f = H(() => $s(n.sections)), p = H(() => n.basicTab ?? M("designer.elementDialog.basicTab")), m = H(() => {
			let e = r.value === "__basic__" ? n.basicTab : r.value;
			return f.value.find((t) => t.name === e);
		}), h = H(() => {
			let e = m.value?.sections ?? [];
			return r.value === "__basic__" && (!l.value || l.value === sc) ? sc : e.some((e) => e.title === l.value) ? l.value : e[0]?.title;
		}), g = H(() => {
			let e = c.value.trim().toLocaleLowerCase();
			return e ? n.sections.filter((t) => `${t.tab ?? ""} ${t.title} ${t.fields.map((e) => e.label).join(" ")}`.toLocaleLowerCase().includes(e)) : m.value?.sections.filter((e) => e.title === h.value) ?? [];
		}), _ = H(() => {
			let e = new ne(), t = ue(n.node, {
				...v(Xe(a.document.data)),
				elements: i.elements
			}, e), r = Be(a.document.data).find((e) => e.elements.some((e) => e.id === t.id)), s = "";
			return r && t.visible && o.value && (s = o.value.toHtml({
				document: a.document.data,
				node: t,
				onWarning: (t) => e.add(t),
				page: r,
				props: t.props
			})), {
				height: t.height,
				html: s,
				warnings: e.list(),
				width: t.width
			};
		});
		function y(e) {
			let t = n.node.id, r = a.template.editingTemplate?.id, o = a.scope.active?.id;
			i.commands.invoke(`edit.${e}`), r && a.template.enterEdit(r), o && a.scope.activate(o), a.element.find(t) && a.selection.set([t]);
		}
		function b(e) {
			c.value = "", r.value = e, l.value = "";
		}
		function x(e) {
			c.value = "", l.value = e;
		}
		return Zn("section", (e) => {
			l.value = e ?? "";
		}), (i, o) => {
			let l = yn, v = vr, S = fr;
			return I(), U("div", {
				"data-component": "settings-workspace",
				class: D(["grid flex-1 min-h-0 [grid-template-columns:140px_150px_minmax(320px,_1fr)_minmax(200px,_0.57fr)]", V(t)("settings-workspace")])
			}, [
				K("aside", {
					"data-component": "settings-workspace__navigation",
					class: D(["flex flex-col gap-2 border-r border-edge overflow-y-auto", V(t)("settings-workspace__navigation")]),
					"aria-label": V(M)("designer.elementDialog.defaultTitle")
				}, [K("button", {
					"data-component": "settings-workspace__navigation-button",
					"data-active": r.value === V("__basic__") && !c.value,
					"data-settings-group": p.value,
					class: D([V(t)("settings-workspace__navigation-button"), [cc, { [V(t)("settings-workspace__navigation-button--active")]: r.value === V("__basic__") && !c.value }]]),
					"aria-current": r.value === V("__basic__") && !c.value ? "page" : void 0,
					type: "button",
					onClick: o[0] ||= (e) => b(V("__basic__"))
				}, P(p.value), 11, tc), (I(!0), U(E, null, W(f.value.filter((e) => !n.basicTab || e.name !== p.value), (e) => (I(), U("button", {
					key: e.name,
					"data-component": "settings-workspace__navigation-button",
					"data-active": r.value === e.name && !c.value,
					"data-settings-group": e.name,
					class: D([V(t)("settings-workspace__navigation-button"), [cc, { [V(t)("settings-workspace__navigation-button--active")]: r.value === e.name && !c.value }]]),
					"aria-current": r.value === e.name && !c.value ? "page" : void 0,
					type: "button",
					onClick: (t) => b(e.name)
				}, P(e.name), 11, nc))), 128))], 10, ec),
				K("nav", {
					"data-component": "settings-workspace__secondary",
					class: D(["bg-(--td-bg-color-secondarycontainer) flex flex-col gap-2 border-r border-edge overflow-y-auto", V(t)("settings-workspace__secondary")]),
					"aria-label": V(M)("designer.elementWorkspace.categories")
				}, [r.value === V("__basic__") ? (I(), U("button", {
					key: 0,
					"data-component": "settings-workspace__navigation-button",
					"data-active": h.value === sc && !c.value,
					class: D([V(t)("settings-workspace__navigation-button"), [cc, { [V(t)("settings-workspace__navigation-button--active")]: h.value === sc && !c.value }]]),
					"aria-current": h.value === sc && !c.value ? "page" : void 0,
					type: "button",
					onClick: o[1] ||= (e) => x(sc)
				}, P(V(M)("designer.elementDialog.basicTab")), 11, ic)) : F("", !0), (I(!0), U(E, null, W(m.value?.sections ?? [], (e) => (I(), U("button", {
					key: e.title,
					"data-component": "settings-workspace__navigation-button",
					"data-active": h.value === e.title && !c.value,
					"data-settings-section": e.title,
					class: D([V(t)("settings-workspace__navigation-button"), [cc, { [V(t)("settings-workspace__navigation-button--active")]: h.value === e.title && !c.value }]]),
					"aria-current": h.value === e.title && !c.value ? "page" : void 0,
					type: "button",
					onClick: (t) => x(e.title)
				}, P(e.title), 11, ac))), 128))], 10, rc),
				K("main", { class: D(["flex flex-col min-w-0 min-h-0", V(t)("settings-workspace__editor")]) }, [
					K("div", {
						"data-component": "settings-workspace__toolbar",
						class: D(["flex items-center justify-between gap-2 border-b border-edge min-h-14 [padding:10px_16px]", V(t)("settings-workspace__toolbar")])
					}, [G(l, {
						modelValue: c.value,
						"onUpdate:modelValue": o[2] ||= (e) => c.value = e,
						clearable: "",
						placeholder: V(M)("designer.elementWorkspace.search"),
						"aria-label": V(M)("designer.elementWorkspace.search")
					}, null, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					])], 2),
					K("div", {
						"data-test-part": "settings-workspace__scroll",
						class: D(["flex-1 min-h-0 overflow-auto [padding:6px_12px_24px]", V(t)("settings-workspace__scroll")])
					}, [r.value === V("__basic__") && h.value === sc && !c.value ? pt(i.$slots, "default", {}, void 0, !0, 0) : (I(), U(E, { key: 1 }, [(I(!0), U(E, null, W(g.value, (n) => (I(), z(Vt, {
						key: JSON.stringify([V(Qs)(n), n.title]),
						"data-part": "settings-workspace__section",
						class: D(V(t)("settings-workspace__section")),
						title: n.title,
						hint: n.hint?.(e.node)
					}, {
						default: k(() => [(I(!0), U(E, null, W(n.fields, (t) => (I(), z(qr, {
							key: t.key,
							field: t,
							node: e.node,
							onCommit: o[3] ||= (e) => V(a).history.commit()
						}, null, 8, ["field", "node"]))), 128))]),
						_: 2
					}, 1032, [
						"class",
						"title",
						"hint"
					]))), 128)), g.value.length ? F("", !0) : (I(), U("p", {
						key: 0,
						class: D(["p-6 text-ink-dim", V(t)("settings-workspace__empty")])
					}, P(V(M)("designer.elementWorkspace.empty")), 3))], 64))], 2),
					K("div", {
						"data-component": "settings-workspace__feedback",
						class: D(["flex items-center gap-2 border-t border-edge text-ink-dim text-compact [padding:10px_16px]", V(t)("settings-workspace__feedback")]),
						role: "status"
					}, [
						K("span", null, P(V(M)("designer.elementWorkspace.applied")), 1),
						G(v, {
							size: "small",
							variant: "text",
							disabled: !V(a).history.canUndo,
							onClick: o[4] ||= (e) => y("undo")
						}, {
							default: k(() => [L(P(V(M)("designer.elementWorkspace.undo")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						G(v, {
							size: "small",
							variant: "text",
							disabled: !V(a).history.canRedo,
							onClick: o[5] ||= (e) => y("redo")
						}, {
							default: k(() => [L(P(V(M)("designer.elementWorkspace.redo")), 1)]),
							_: 1
						}, 8, ["disabled"])
					], 2)
				], 2),
				K("aside", {
					"data-component": "settings-workspace__preview",
					class: D(["border-l border-edge flex flex-col min-w-0 min-h-0", V(t)("settings-workspace__preview")])
				}, [
					K("div", {
						"data-component": "settings-workspace__toolbar",
						class: D(["flex items-center justify-between gap-2 border-b border-edge min-h-14 [padding:10px_16px]", V(t)("settings-workspace__toolbar")])
					}, [K("strong", null, P(V(M)("designer.elementWorkspace.preview")), 1), G(S, {
						modelValue: u.value,
						"onUpdate:modelValue": o[6] ||= (e) => u.value = e,
						options: V(d),
						"aria-label": V(M)("designer.elementWorkspace.preview")
					}, null, 8, [
						"modelValue",
						"options",
						"aria-label"
					])], 2),
					K("p", { class: D(["text-ink-dim text-compact [padding:12px_16px] [line-height:1.7]", V(t)("settings-workspace__hint")]) }, P(V(M)("designer.elementWorkspace.previewHint")), 3),
					K("div", { class: D(["flex-1 min-h-0 overflow-auto p-6 bg-(--td-bg-color-secondarycontainer)", V(t)("settings-workspace__canvas")]) }, [K("div", {
						"data-test-part": "settings-workspace__paper",
						class: D(["bg-paper text-paper-ink [box-shadow:0_2px_12px_var(--color-shadow-soft)]", V(t)("settings-workspace__paper")]),
						style: s({
							width: `${_.value.width * V(C)}px`,
							minHeight: `${_.value.height * V(C)}px`,
							zoom: u.value / 100
						}),
						innerHTML: _.value.html
					}, null, 14, oc)], 2),
					_.value.warnings.length ? (I(), U("ul", {
						key: 0,
						"data-test-part": "settings-workspace__warnings",
						class: D(["max-h-35 overflow-auto text-compact [padding:12px_20px] [color:var(--td-warning-color)]", V(t)("settings-workspace__warnings")]),
						role: "status"
					}, [(I(!0), U(E, null, W(_.value.warnings, (e) => (I(), U("li", { key: e }, P(e), 1))), 128))], 2)) : F("", !0)
				], 2)
			], 2);
		};
	}
}), [["__scopeId", "data-v-f53da7ce"]]), uc = { class: "flex w-full items-center gap-2" }, dc = ["title"], fc = { class: "text-caption text-ink-dim/70" }, pc = { class: "flex min-h-0 flex-1 flex-col" }, mc = { class: "h-full overflow-y-auto" }, hc = { "data-dialog-tab": "" }, gc = { class: "h-full overflow-y-auto" }, _c = { "data-dialog-tab": "" }, vc = { class: "h-full overflow-y-auto" }, yc = /* @__PURE__ */ R({
	__name: "element-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Z(), r = n.store(), { cancel: i, confirm: a, isActive: o } = Xs("element", () => t.session), s = H(() => {
			if (!t.session && !o.value) return [];
			let e = r.selection.ids;
			return t.session?.elementIds?.length ? e = t.session.elementIds : t.session?.elementId && (e = [t.session.elementId]), r.element.getMany(e).map((e) => Ot(r.document.data, e, n.elements));
		}), c = H(() => s.value[0] ?? null), l = H(() => s.value.length > 1), u = er(() => c.value?.type), d = H(() => !l.value && u.value?.settingsDialog?.layout === "workspace"), f = B({ name: "" }), p = B(Zs), m = H(() => [{
			field: "name",
			label: M("designer.elementDialog.nameLabel"),
			props: { placeholder: M("designer.elementDialog.namePlaceholder") },
			type: "input"
		}]), h = !1, _ = H(() => Tr(u.value).filter((e) => !l.value || e.batchEditable)), v = H((e) => {
			if (!c.value) return [];
			let t = s.value.map((e) => {
				let t = at(u.value?.inspectorSections ?? [], r.document.data, e, n.elements);
				return l.value ? me(t, e) : He(t, e);
			}), i = t[0].map((e) => ({
				...e,
				fields: e.fields.filter((n) => t.every((t) => t.some((t) => Qs(t) === Qs(e) && t.title === e.title && t.fields.some((e) => e.key === n.key && e.type === n.type))))
			})).filter((e) => e.fields.length > 0);
			return e && gr(e, i) ? e : i;
		}), y = H(() => $s(v.value));
		function b(e) {
			f.value = e, c.value && n.commands.invoke("element.setName", c.value.id, String(e.name ?? ""));
		}
		function x(e) {
			h && (h = !1, r.document.finishPreview(e));
		}
		function S() {
			r.document.resetPreview();
		}
		function C() {
			o.value && (x(!1), i());
		}
		function w() {
			o.value && (r.history.commit(), x(!0), a());
		}
		return It("wide"), Zn("tab", (e) => {
			o.value && e !== void 0 && (p.value = e);
		}), j(() => t.session ? r.ui.dialogSessions("element").some((e) => e.id === t.session?.id) : o.value, (e) => {
			e && !h ? (r.document.beginPreview(), h = !0) : e || x(!1);
		}, {
			flush: "sync",
			immediate: !0
		}), j(() => c.value?.name, (e) => {
			f.value = { name: e ?? "" };
		}, { immediate: !0 }), j([
			s,
			o,
			() => r.selection.ids
		], ([e, t]) => {
			t && (!e.length || !r.selection.sameType || e.length !== r.selection.nodes.length || e.some((e) => !r.selection.has(e.id))) && i();
		}, { immediate: !0 }), ve(() => {
			x(!1);
		}), (t, n) => {
			let i = vr, a = Pi;
			return I(), z(V(pr), {
				key: V(r).ui.restoreRevision,
				visible: V(o) && !!c.value,
				title: l.value ? V(M)("designer.elementDialog.defaultTitle") : c.value?.name,
				width: d.value ? "94%" : 720,
				height: d.value ? "92%" : 640,
				"body-padding": !1,
				"destroy-on-close": !e.session,
				onCancel: C,
				onClose: C,
				onConfirm: w
			}, {
				footer: k(() => [K("div", uc, [
					G(i, {
						variant: "outline",
						onClick: S
					}, {
						default: k(() => [L(P(V(M)("designer.elementDialog.resetButton")), 1)]),
						_: 1
					}),
					n[5] ||= K("div", { class: "flex-1" }, null, -1),
					G(i, {
						variant: "outline",
						onClick: C
					}, {
						default: k(() => [L(P(V(M)("components.baseDialog.cancelButton")), 1)]),
						_: 1
					}),
					G(i, {
						theme: "primary",
						onClick: w
					}, {
						default: k(() => [L(P(V(M)("designer.elementDialog.confirmButton")), 1)]),
						_: 1
					})
				])]),
				header: k(() => [
					G(Q, {
						name: V(u)?.icon ?? "dots",
						class: "h-4 w-4 text-accent"
					}, null, 8, ["name"]),
					K("span", {
						class: "max-w-55 truncate text-xs text-ink",
						title: c.value?.name
					}, P(l.value ? V(M)("designer.controlPanel.selectionSummary", { count: s.value.length }) : c.value?.name), 9, dc),
					K("span", fc, P(V(u)?.label ?? c.value?.type), 1)
				]),
				default: k(() => [g(K("div", pc, [c.value && d.value ? (I(), z(lc, {
					key: 0,
					modelValue: p.value,
					"onUpdate:modelValue": n[1] ||= (e) => p.value = e,
					node: c.value,
					"basic-tab": V(u)?.settingsDialog?.basicTab,
					sections: v.value
				}, {
					default: k(() => [K("div", mc, [l.value ? F("", !0) : (I(), z(Vt, {
						key: 0,
						title: V(M)("designer.elementDialog.nameSection")
					}, {
						default: k(() => [G(gn, {
							"model-value": f.value,
							schema: m.value,
							"onUpdate:modelValue": b
						}, null, 8, ["model-value", "schema"])]),
						_: 1
					}, 8, ["title"])), G(Vt, { title: V(M)("designer.elementDialog.transformSection") }, {
						default: k(() => [(I(!0), U(E, null, W(_.value, (e) => (I(), z(qr, {
							key: e.key,
							field: e,
							node: c.value,
							nodes: s.value,
							onCommit: n[0] ||= (e) => V(r).history.commit()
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
					"sections"
				])) : F("", !0), c.value && !d.value ? (I(), z(Yo, {
					key: 1,
					modelValue: p.value,
					"onUpdate:modelValue": n[4] ||= (e) => p.value = e,
					class: "min-h-0 flex-1"
				}, {
					default: k(() => [G(a, {
						value: V(Zs),
						label: V(M)("designer.elementDialog.basicTab")
					}, {
						label: k(() => [K("span", hc, P(V(M)("designer.elementDialog.basicTab")), 1)]),
						default: k(() => [K("div", gc, [l.value ? F("", !0) : (I(), z(Vt, {
							key: 0,
							title: V(M)("designer.elementDialog.nameSection")
						}, {
							default: k(() => [G(gn, {
								"model-value": f.value,
								schema: m.value,
								"onUpdate:modelValue": b
							}, null, 8, ["model-value", "schema"])]),
							_: 1
						}, 8, ["title"])), G(Vt, { title: V(M)("designer.elementDialog.transformSection") }, {
							default: k(() => [(I(!0), U(E, null, W(_.value, (e) => (I(), z(qr, {
								key: e.key,
								field: e,
								node: c.value,
								nodes: s.value,
								onCommit: n[2] ||= (e) => V(r).history.commit()
							}, null, 8, [
								"field",
								"node",
								"nodes"
							]))), 128))]),
							_: 1
						}, 8, ["title"])])]),
						_: 1
					}, 8, ["value", "label"]), (I(!0), U(E, null, W(y.value, (e) => (I(), z(a, {
						key: e.name,
						value: e.name,
						label: e.name
					}, {
						label: k(() => [K("span", _c, P(e.name), 1)]),
						default: k(() => [K("div", vc, [(I(!0), U(E, null, W(e.sections, (e) => (I(), z(Vt, {
							key: e.title,
							title: e.title,
							hint: e.hint?.(c.value)
						}, {
							default: k(() => [(I(!0), U(E, null, W(e.fields, (e) => (I(), z(qr, {
								key: e.key,
								field: e,
								node: c.value,
								nodes: s.value,
								onCommit: n[3] ||= (e) => V(r).history.commit()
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
				}, 8, ["modelValue"])) : F("", !0)], 512), [[jt, c.value]])]),
				_: 1
			}, 8, [
				"visible",
				"title",
				"width",
				"height",
				"destroy-on-close"
			]);
		};
	}
}), bc = ["aria-label"], xc = ["title"], Sc = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "export-progress-dialog",
	setup(e) {
		let t = J(), n = Z(), r = n.store(), i = H(() => M("designer.exportProgressDialog.exportTitle", { format: r.ui.exportDialog?.format.toUpperCase() ?? "" })), a = H(() => r.rendering.progress), o = H(() => r.ui.exportDialog?.completed ?? !1), s = H(() => o.value ? 100 : a.value.stage !== "render" || a.value.total <= 0 ? 0 : Math.min(100, Math.round(a.value.completed / a.value.total * 100))), c = H(() => o.value ? M("designer.exportProgressDialog.completed") : r.rendering.paused ? M("designer.exportProgressDialog.paused") : M("designer.exportProgressDialog." + a.value.stage)), l = H(() => !o.value && a.value.stage === "render" ? M("designer.exportProgressDialog.pageProgress", a.value) : "");
		function u() {
			r.ui.minimizeExportDialog(!0);
		}
		function d() {
			r.ui.minimizeExportDialog(!1);
		}
		function f() {
			let e = r.rendering.paused ? "export.resume" : "export.pause";
			n.commands.dispatch(e);
		}
		function p() {
			n.commands.dispatch("export.cancel");
		}
		return (e, n) => {
			let m = vr, h = Nn, g = Mr;
			return I(), U(E, null, [G(V(pr), {
				visible: !(!V(r).ui.exportDialog || V(r).ui.exportDialog.minimized),
				title: i.value,
				width: 460,
				footer: !1,
				closable: !1,
				"close-on-esc-keydown": !1,
				"close-on-overlay-click": !1
			}, {
				"header-actions": k(() => [G(m, {
					variant: "text",
					size: "small",
					onClick: u
				}, {
					default: k(() => [L(P(V(M)("designer.exportProgressDialog.minimize")), 1)]),
					_: 1
				})]),
				default: k(() => [K("div", { class: D(["grid gap-2", V(t)("export-progress-dialog")]) }, [
					K("div", {
						class: D(["flex items-center gap-2", V(t)("export-progress-dialog__status")]),
						role: "status",
						"aria-live": "polite"
					}, [!o.value && a.value.stage !== "render" && !V(r).rendering.paused ? (I(), z(h, {
						key: 0,
						size: "small"
					})) : F("", !0), K("span", null, P(c.value), 1)], 2),
					o.value || a.value.stage === "render" ? (I(), z(g, {
						key: 0,
						percentage: s.value,
						label: o.value
					}, null, 8, ["percentage", "label"])) : F("", !0),
					l.value ? (I(), U("div", {
						key: 1,
						"data-component": "export-progress-dialog__detail",
						class: D(["text-ink-dim", V(t)("export-progress-dialog__detail")])
					}, P(l.value), 3)) : F("", !0),
					K("p", {
						"data-component": "export-progress-dialog__hint",
						class: D(["text-ink-dim m-0", V(t)("export-progress-dialog__hint")])
					}, P(V(M)("designer.exportProgressDialog.hint")), 3),
					K("div", { class: D(["flex gap-2 justify-end", V(t)("export-progress-dialog__actions")]) }, [G(m, {
						theme: "default",
						variant: "outline",
						disabled: !V(r).rendering.active || !V(r).rendering.pausable,
						onClick: f
					}, {
						default: k(() => [L(P(V(r).rendering.paused ? V(M)("designer.exportProgressDialog.resume") : V(M)("designer.exportProgressDialog.pause")), 1)]),
						_: 1
					}, 8, ["disabled"]), G(m, {
						theme: "danger",
						variant: "outline",
						disabled: !V(r).rendering.active,
						onClick: p
					}, {
						default: k(() => [L(P(V(M)("designer.exportProgressDialog.cancel")), 1)]),
						_: 1
					}, 8, ["disabled"])], 2)
				], 2)]),
				_: 1
			}, 8, ["visible", "title"]), V(r).ui.exportDialog?.minimized ? (I(), U("aside", {
				key: 0,
				class: D(["fixed right-5 bottom-12 flex items-center gap-3 p-3.5 border border-edge bg-panel text-ink rounded-lg [z-index:var(--z-index-context-menu,_2000)] [box-shadow:0_6px_24px_var(--color-shadow)]", V(t)("export-progress-dialog__minimized")]),
				"aria-label": i.value
			}, [
				K("button", {
					"data-component": "export-progress-dialog__restore",
					type: "button",
					class: D(["grid gap-2 border-0 bg-transparent text-left cursor-pointer p-0 [color:inherit]", V(t)("export-progress-dialog__restore")]),
					title: V(M)("designer.exportProgressDialog.expand"),
					onClick: d
				}, [
					K("strong", null, P(i.value), 1),
					K("span", null, [L(P(c.value) + " " + P(l.value) + " ", 1), o.value ? (I(), U(E, { key: 0 }, [L(P(s.value) + "%", 1)], 64)) : F("", !0)]),
					K("span", null, P(V(M)("designer.exportProgressDialog.expand")), 1)
				], 10, xc),
				G(m, {
					size: "small",
					variant: "outline",
					disabled: !V(r).rendering.active || !V(r).rendering.pausable,
					onClick: f
				}, {
					default: k(() => [L(P(V(r).rendering.paused ? V(M)("designer.exportProgressDialog.resume") : V(M)("designer.exportProgressDialog.pause")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				G(m, {
					size: "small",
					theme: "danger",
					variant: "outline",
					disabled: !V(r).rendering.active,
					onClick: p
				}, {
					default: k(() => [L(P(V(M)("designer.exportProgressDialog.cancel")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 10, bc)) : F("", !0)], 64);
		};
	}
}), [["__scopeId", "data-v-a93a3c1d"]]), Cc = {
	key: 1,
	class: "break-words text-xs leading-4.5"
}, wc = /* @__PURE__ */ R({
	__name: "follow-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Z(), r = n.store(), { cancel: i, confirm: a, dialog: o, isActive: s, sessionId: c } = Xs(["follow", "follow-join"], () => t.session), l = B({
			gap: 2,
			name: "",
			target: ""
		}), u = B({
			elementIds: [],
			id: "",
			pageId: ""
		}), d = B(!1), p = H(() => b(u.value.pageId).map((e) => ({
			label: e.name,
			value: e.id
		}))), m = H(() => o.value.name === "follow-join"), h = H(() => r.followBlock.getJoinable(u.value.elementIds)), g = H(() => m.value ? M("designer.followBlock.joinTitle") : M(u.value.id ? "designer.followBlock.settingsTitle" : "designer.followBlock.createTitle")), _ = H(() => {
			let e = r.document.data, t = r.page.get(u.value.pageId), n = /* @__PURE__ */ new Set([
				...(e.repeatGroups ?? []).flatMap((e) => e.elementIds),
				...(e.followBlocks ?? []).flatMap((e) => e.elementIds),
				...u.value.elementIds
			]);
			return [
				...(t?.elements ?? []).filter((e) => !n.has(e.id)).map((e) => ({
					label: e.name,
					target: {
						id: e.id,
						kind: "element"
					}
				})),
				...r.repeatGroup.getByPage(u.value.pageId).map((e) => ({
					label: `${M("designer.followBlock.repeatTarget")} · ${e.name}`,
					target: {
						id: e.id,
						kind: "repeatGroup"
					}
				})),
				...r.followBlock.getByPage(u.value.pageId).map((e) => ({
					label: `${M("designer.followBlock.defaultName")} · ${e.name}`,
					target: {
						id: e.id,
						kind: "followBlock"
					}
				}))
			].filter((t) => {
				let n = {
					...u.value,
					gap: 2,
					id: u.value.id || "__candidate__",
					name: "",
					target: t.target
				};
				return !Dt(e, n);
			});
		}), v = H(() => m.value ? [{
			field: "group",
			label: M("designer.followBlock.joinGroupLabel"),
			props: { options: h.value.map((e) => ({
				label: e.name,
				value: e.id
			})) },
			type: "select"
		}] : [
			{
				field: "name",
				label: M("designer.followBlock.nameLabel"),
				type: "input"
			},
			{
				field: "target",
				label: M("designer.followBlock.targetLabel"),
				props: {
					onPopupVisibleChange: (e) => {
						d.value = e;
					},
					options: _.value.map((e) => ({
						"data-select-option": "",
						label: e.label,
						value: ot(e.target)
					})),
					popupVisible: d.value
				},
				type: "select"
			},
			{
				field: "gap",
				label: M("designer.followBlock.gapLabel"),
				props: {
					allowEmpty: !0,
					placeholder: "",
					step: .5,
					suffix: "mm",
					theme: "normal"
				},
				type: "validatedNumber"
			}
		]), y = H(() => [
			{
				id: "remove",
				slots: { icon: () => [f(Q, { name: "unlink" })] },
				text: M("designer.followBlock.removeGroupTitle"),
				theme: "danger",
				variant: "outline",
				visible: !!u.value.id
			},
			{
				id: "cancel",
				slots: { icon: () => [f(Q, { name: "close" })] },
				text: M("designer.repeatDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			},
			{
				id: "confirm",
				slots: { icon: () => [f(Q, { name: "check" })] },
				text: M("designer.repeatDialog.confirmButton"),
				theme: "primary"
			}
		]);
		function b(e) {
			let t = /* @__PURE__ */ new Set([...r.repeatGroup.list.flatMap((e) => e.elementIds), ...r.followBlock.list.flatMap((e) => e.elementIds)]);
			return (r.page.get(e)?.elements ?? []).filter((e) => !t.has(e.id) && !e.locked);
		}
		function x() {
			let e = h.value.find((e) => e.id === l.value.group);
			e ? n.commands.invoke("followBlock.addMembers", e.id, u.value.elementIds) && a({
				groupId: e.id,
				operation: "saved"
			}) : r.ui.toast(M("designer.followBlock.joinGroupRequired"), "error");
		}
		function S() {
			let e = h.value, t = r.followBlock.getByElements(u.value.elementIds), n = e.find((e) => t.some((t) => t.id === e.id));
			return n ? n.id : e.length === 1 ? e[0]?.id ?? "" : "";
		}
		async function C(e) {
			if (!s.value) return;
			if (e.id === "cancel" || u.value.id && !r.followBlock.find(u.value.id)) {
				i();
				return;
			}
			if (e.id === "remove") {
				let e = c.value, t = u.value.id;
				await n.commands.execute("data.removeFollow", t), r.ui.dialogs.confirm(e, {
					groupId: t,
					operation: "removed"
				});
				return;
			}
			if (m.value) {
				x();
				return;
			}
			if (!u.value.elementIds.length) {
				r.ui.toast(M("designer.followBlock.membersRequired"), "error");
				return;
			}
			let t = _.value.find((e) => ot(e.target) === l.value.target);
			if (!t) {
				r.ui.toast(M("designer.followBlock.targetRequired"), "error");
				return;
			}
			let o = {
				gap: l.value.gap === "" || l.value.gap == null ? null : Number(l.value.gap),
				name: String(l.value.name ?? "").trim() || M("designer.followBlock.defaultName"),
				target: t.target
			}, d = u.value.id;
			if (d) {
				n.commands.invoke("followBlock.update", d, {
					...o,
					gap: o.gap ?? r.followBlock.find(d)?.gap ?? 0
				}) && a({
					groupId: d,
					operation: "saved"
				});
				return;
			}
			let f = n.commands.invoke("followBlock.create", u.value.pageId, u.value.elementIds, o.target, o.gap, o.name);
			f && a({
				groupId: f.id,
				operation: "saved"
			});
		}
		return Zn("values", (e) => {
			e && s.value && (l.value = {
				...l.value,
				...e
			});
		}), Zn("select", (e) => {
			d.value = s.value && !m.value && e === "target";
		}), j([() => o.value.name, () => o.value.groupId], () => {
			if (o.value.name !== "follow" && !m.value) return;
			let { groupId: e } = o.value, t = r.followBlock.find(e ?? "");
			if (e && !t) {
				i();
				return;
			}
			let n = new Set(b(r.scope.active.id).map((e) => e.id));
			u.value = t ? {
				elementIds: [...t.elementIds],
				id: t.id,
				pageId: t.pageId
			} : {
				elementIds: m.value ? [...r.selection.ids] : r.selection.ids.filter((e) => n.has(e)),
				id: "",
				pageId: r.scope.active.id
			}, l.value = {
				gap: t?.gap ?? (u.value.elementIds.length > 1 ? void 0 : 2),
				name: t?.name ?? M("designer.followBlock.defaultName"),
				target: t ? ot(t.target) : ""
			}, m.value && (l.value = { group: S() });
		}, { immediate: !0 }), j(() => u.value.elementIds.length, (e) => {
			!u.value.id && e > 1 && l.value.gap !== void 0 && (l.value = {
				...l.value,
				gap: void 0
			});
		}), (e, t) => {
			let n = fr;
			return I(), z(V(pr), {
				key: V(r).ui.restoreRevision,
				visible: V(s),
				title: g.value,
				width: 430,
				onClose: V(i)
			}, {
				footer: k(() => [G(V(kn), {
					actions: y.value,
					onClick: C
				}, null, 8, ["actions"])]),
				default: k(() => [m.value ? F("", !0) : (I(), z(Un, {
					key: 0,
					label: V(M)("designer.followBlock.membersLabel")
				}, {
					default: k(() => [u.value.id ? (I(), U("div", Cc, P(V(r).element.getMany(u.value.elementIds).map((e) => e.name).join("、")), 1)) : (I(), z(n, {
						key: 0,
						modelValue: u.value.elementIds,
						"onUpdate:modelValue": t[0] ||= (e) => u.value.elementIds = e,
						multiple: "",
						options: p.value,
						"aria-label": V(M)("designer.followBlock.membersLabel")
					}, null, 8, [
						"modelValue",
						"options",
						"aria-label"
					]))]),
					_: 1
				}, 8, ["label"])), G(gn, {
					modelValue: l.value,
					"onUpdate:modelValue": t[1] ||= (e) => l.value = e,
					schema: v.value
				}, null, 8, ["modelValue", "schema"])]),
				_: 1
			}, 8, [
				"visible",
				"title",
				"onClose"
			]);
		};
	}
}), Tc = { class: "flex min-h-0 flex-1 flex-col" }, Ec = { class: "flex shrink-0 flex-wrap gap-3 border-b border-edge p-3" }, Dc = { class: "min-w-55 flex-1" }, Oc = { class: "mb-1 text-xs text-ink-dim" }, kc = { class: "w-45 max-w-full shrink-0" }, Ac = { class: "mb-1 text-xs text-ink-dim" }, jc = { class: "shrink-0 px-3 py-2 text-xs text-ink-dim" }, Mc = { class: "min-h-0 flex-1 overflow-auto" }, Nc = { class: "sticky top-0 z-10 bg-panel-2 text-ink-dim" }, Pc = { class: "px-3 py-2 font-normal" }, Fc = { class: "w-68 px-3 py-2 font-normal" }, Ic = { class: "flex items-center gap-2" }, Lc = { class: "w-28 px-3 py-2 font-normal" }, Rc = { class: "w-19 px-3 py-2 font-normal" }, zc = { class: "w-32 px-3 py-2 font-normal" }, Bc = { class: "px-3 py-2" }, Vc = ["title"], Hc = ["title"], Uc = { class: "px-3 py-2" }, Wc = { class: "flex flex-col" }, Gc = { class: "flex min-w-0 items-center gap-2 rounded border border-edge bg-panel px-2 py-1.5" }, Kc = { class: "min-w-0 flex-1" }, qc = { class: "flex items-center gap-1 text-caption text-ink-dim" }, Jc = { class: "rounded bg-panel-2 px-1" }, Yc = ["title", "onClick"], Xc = { class: "flex min-w-0 items-center gap-2 rounded border border-accent/30 bg-accent/5 px-2 py-1.5" }, Zc = { class: "min-w-0 flex-1" }, Qc = { class: "text-caption text-ink-dim" }, $c = ["title"], el = { key: 0 }, tl = ["onClick"], nl = ["title"], rl = ["title"], il = { class: "px-3 py-2" }, al = { class: "px-3 py-2" }, ol = { class: "flex gap-1" }, sl = { class: "mr-auto text-xs text-ink-dim" }, cl = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "follow-manager-dialog",
	props: { session: {} },
	setup(e) {
		let t = J(), n = e, r = Z(), i = r.store(), { cancel: a, isActive: o, sessionId: s } = Xs("follow-manager", () => n.session), c = B(""), l = B(""), u = H(() => [{
			label: M("designer.repeatManager.allPagesLabel"),
			value: ""
		}, ...i.page.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), d = H(() => {
			let e = c.value.trim().toLocaleLowerCase();
			return i.followBlock.list.map((e) => ({
				...e,
				targetDisplay: p(e)
			})).filter((t) => (!l.value || t.pageId === l.value) && `${t.name} ${f(t)} ${t.targetDisplay.kind} ${t.targetDisplay.name}`.toLocaleLowerCase().includes(e));
		});
		function f(e) {
			return i.element.getMany(e.elementIds).map((e) => e.name).join("、");
		}
		function p(e) {
			let t = e.target, n = y(i.document.data, e.pageId, t), r = {
				element: () => ({
					icon: "select",
					kind: M("designer.followManager.elementTarget"),
					name: n?.name
				}),
				followBlock: () => ({
					icon: "link",
					kind: M("designer.followBlock.defaultName"),
					name: n?.name
				}),
				repeatGroup: () => ({
					icon: "loop",
					kind: M("designer.followBlock.repeatTarget"),
					name: n?.name
				})
			}[t.kind]();
			return {
				...r,
				name: r.name ?? M("designer.followManager.missingTarget")
			};
		}
		function m(e) {
			let t = y(i.document.data, e.pageId, e.target)?.elementIds ?? [];
			h("data.locateFollowElements", e.pageId, t);
		}
		function h(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		return (e, n) => {
			let r = yn, p = fr, g = vr;
			return I(), z(V(pr), {
				visible: V(o),
				title: V(M)("designer.followManager.dialogTitle"),
				width: 900,
				height: 540,
				"body-padding": !1,
				onClose: n[4] ||= (e) => V(a)()
			}, {
				footer: k(() => [
					K("span", sl, P(V(M)("designer.followManager.countLabel", { count: d.value.length })), 1),
					G(g, { onClick: n[2] ||= (e) => h("data.createFollow", V(s)) }, {
						default: k(() => [L(P(V(M)("designer.followBlock.createTitle")), 1)]),
						_: 1
					}),
					G(g, {
						variant: "outline",
						onClick: n[3] ||= (e) => V(a)()
					}, {
						default: k(() => [L(P(V(M)("designer.repeatManager.closeButton")), 1)]),
						_: 1
					})
				]),
				default: k(() => [K("div", Tc, [
					K("div", Ec, [K("div", Dc, [K("div", Oc, P(V(M)("designer.followManager.searchLabel")), 1), G(r, {
						modelValue: c.value,
						"onUpdate:modelValue": n[0] ||= (e) => c.value = e,
						clearable: "",
						"aria-label": V(M)("designer.followManager.searchPlaceholder"),
						placeholder: V(M)("designer.followManager.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), K("div", kc, [K("div", Ac, P(V(M)("designer.repeatManager.pageLabel")), 1), G(p, {
						modelValue: l.value,
						"onUpdate:modelValue": n[1] ||= (e) => l.value = e,
						"aria-label": V(M)("designer.repeatManager.pageLabel"),
						options: u.value
					}, null, 8, [
						"modelValue",
						"aria-label",
						"options"
					])])]),
					K("p", jc, P(V(M)("designer.followManager.createHint")), 1),
					K("div", Mc, [K("table", {
						"data-component": "block-manager",
						class: D(["w-full table-fixed text-left text-xs", V(t)("block-manager")])
					}, [K("thead", Nc, [K("tr", null, [
						K("th", Pc, P(V(M)("designer.followManager.nameLabel")), 1),
						K("th", Fc, [K("div", Ic, [
							K("span", null, P(V(M)("designer.followManager.targetLabel")), 1),
							G(Q, {
								name: "arrow-right",
								class: "h-4 w-4 shrink-0 text-accent"
							}),
							K("span", null, P(V(M)("designer.followManager.blockLabel")), 1)
						])]),
						K("th", Lc, P(V(M)("designer.repeatManager.pageLabel")), 1),
						K("th", Rc, P(V(M)("designer.followManager.gapLabel")), 1),
						K("th", zc, P(V(M)("designer.repeatManager.actionsLabel")), 1)
					])]), K("tbody", null, [(I(!0), U(E, null, W(d.value, (e) => (I(), U("tr", {
						key: e.id,
						class: "border-b border-edge hover:bg-panel-2"
					}, [
						K("td", Bc, [K("div", {
							class: "truncate",
							title: e.name
						}, P(e.name), 9, Vc), K("div", {
							class: "truncate text-ink-dim",
							title: f(e)
						}, P(f(e)), 9, Hc)]),
						K("td", Uc, [K("div", Wc, [
							K("div", Gc, [G(Q, {
								name: e.targetDisplay.icon,
								class: "h-4 w-4 shrink-0 text-ink-dim"
							}, null, 8, ["name"]), K("div", Kc, [K("div", qc, [K("span", null, P(V(M)("designer.followManager.targetRoleLabel")), 1), K("span", Jc, P(e.targetDisplay.kind), 1)]), K("button", {
								type: "button",
								class: "block truncate text-left text-accent hover:underline",
								title: e.targetDisplay.name,
								onClick: (t) => m(e)
							}, P(e.targetDisplay.name), 9, Yc)])]),
							G(Q, {
								name: "layer-down",
								class: "my-0.5 ml-2 h-4 w-4 shrink-0 text-accent"
							}),
							K("div", Xc, [G(Q, {
								name: "link",
								class: "h-4 w-4 shrink-0 text-accent"
							}), K("div", Zc, [
								K("div", Qc, P(V(M)("designer.followManager.followerRoleLabel")), 1),
								K("div", {
									class: "break-words font-medium text-ink",
									title: f(e)
								}, [(I(!0), U(E, null, W(V(i).element.getMany(e.elementIds), (t, n) => (I(), U(E, { key: t.id }, [n ? (I(), U("span", el, "、")) : F("", !0), K("button", {
									type: "button",
									class: "text-accent hover:underline",
									onClick: (n) => h("data.locateFollowElements", e.pageId, [t.id])
								}, P(t.name), 9, tl)], 64))), 128))], 8, $c),
								K("div", {
									class: "mt-0.5 truncate text-caption text-ink-dim",
									title: e.name
								}, P(V(M)("designer.followManager.blockNameLabel", { name: e.name })), 9, nl)
							])])
						])]),
						K("td", {
							class: "truncate px-3 py-2",
							title: V(i).page.get(e.pageId)?.name
						}, P(V(i).page.get(e.pageId)?.name), 9, rl),
						K("td", il, P(e.gap) + " mm", 1),
						K("td", al, [K("div", ol, [G(g, {
							shape: "square",
							variant: "text",
							title: V(M)("designer.repeatManager.locateLabel"),
							"aria-label": V(M)("designer.repeatManager.locateLabel"),
							onClick: (t) => h("data.locateFollow", e.id)
						}, {
							icon: k(() => [G(Q, {
								name: "locate",
								class: "h-4 w-4"
							})]),
							_: 1
						}, 8, [
							"title",
							"aria-label",
							"onClick"
						]), G(g, {
							shape: "square",
							variant: "text",
							title: V(M)("designer.followBlock.settingsTitle"),
							"aria-label": V(M)("designer.followBlock.settingsTitle"),
							onClick: (t) => h("data.editFollow", e.id, V(s))
						}, {
							icon: k(() => [G(Q, {
								name: "sliders",
								class: "h-4 w-4"
							})]),
							_: 1
						}, 8, [
							"title",
							"aria-label",
							"onClick"
						])])])
					]))), 128))])], 2), d.value.length === 0 ? (I(), z(Zo, {
						key: 0,
						icon: "link",
						message: V(M)(V(i).followBlock.list.length ? "designer.followManager.noResultsMessage" : "designer.followManager.emptyMessage")
					}, null, 8, ["message"])) : F("", !0)])
				])]),
				_: 1
			}, 8, ["visible", "title"]);
		};
	}
}), [["__scopeId", "data-v-6cf0eb70"]]), ll = /* @__PURE__ */ R({
	__name: "guide-dialog",
	setup(e) {
		let t = Z(), n = t.store(), r = B({
			orientation: "horizontal",
			position: 0
		}), i = H(() => {
			let { guideId: e, pageId: t } = n.ui.activeDialog;
			return !e || !t ? null : n.guide.get(t, e) ?? null;
		}), a = H(() => {
			let e = n.ui.activeDialog.pageId;
			return e ? n.scope.get(e) : n.scope.active;
		}), o = H(() => {
			let e = a.value;
			return e ? r.value.orientation === "horizontal" ? e.height : e.width : 0;
		}), s = H(() => [{
			field: "orientation",
			label: M("designer.guideDialog.orientationLabel"),
			props: {
				disabled: !!i.value,
				options: [{
					label: M("designer.guideDialog.horizontalOption"),
					value: "horizontal"
				}, {
					label: M("designer.guideDialog.verticalOption"),
					value: "vertical"
				}]
			},
			type: "select"
		}, {
			field: "position",
			help: M("designer.guideDialog.positionHint", {
				edge: M(r.value.orientation === "horizontal" ? "designer.guideDialog.topEdge" : "designer.guideDialog.leftEdge"),
				maxExtent: o.value
			}),
			label: M("designer.guideDialog.positionLabel"),
			props: {
				max: o.value,
				min: 0,
				step: .5,
				suffix: M("designer.guideDialog.distanceUnit"),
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
		return j(() => n.ui.activeDialog.name, (e) => {
			if (e !== "guide") return;
			let t = i.value;
			t ? (r.value.orientation = t.orientation, r.value.position = t.position) : (r.value.orientation = "horizontal", r.value.position = Math.round(o.value / 2 * 2) / 2);
		}, { immediate: !0 }), (e, t) => (I(), z(V(pr), {
			visible: V(n).ui.activeDialog.name === "guide",
			title: i.value ? V(M)("designer.guideDialog.editTitle") : V(M)("designer.guideDialog.createTitle"),
			width: 300,
			"confirm-on-enter": !0,
			"confirm-btn": i.value ? V(M)("designer.guideDialog.applyButton") : V(M)("designer.guideDialog.addButton"),
			onClose: t[1] ||= (e) => V(n).ui.closeDialog(),
			onConfirm: c
		}, {
			default: k(() => [G(gn, {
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
}), ul = /* @__PURE__ */ R({
	__name: "new-document-dialog",
	setup(e) {
		let t = Z(), n = t.store();
		function r() {
			n.ui.closeDialog();
		}
		function i() {
			t.commands.dispatch("document.create");
		}
		return (e, t) => (I(), z(V(pr), {
			visible: V(n).ui.activeDialog.name === "new-document",
			title: V(M)("designer.builtins.newDocumentTitle"),
			width: 400,
			"confirm-btn": {
				content: V(M)("designer.newDocumentDialog.confirmButton"),
				theme: "danger"
			},
			onConfirm: i,
			onClose: r
		}, {
			default: k(() => [L(P(V(M)("designer.newDocumentDialog.confirmMessage")), 1)]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"confirm-btn"
		]));
	}
}), dl = /* @__PURE__ */ R({
	__name: "page-dialog",
	props: { session: {} },
	setup(e) {
		let t = J(), n = e, r = Z(), i = r.store(), { cancel: a, confirm: o, dialog: s, isActive: c } = Xs("page", () => n.session), l = B(!1), u = B({
			background: "#ffffff",
			height: 297,
			marginBottom: 0,
			marginLeft: 0,
			marginRight: 0,
			marginTop: 0,
			name: "",
			preset: "",
			templateMode: O,
			width: 210
		}), d = H(() => [
			{
				field: "name",
				label: M("designer.pageDialog.nameLabel"),
				type: "input"
			},
			...m.value ? [] : [v.value],
			{
				field: "preset",
				label: M("designer.pageDialog.presetLabel"),
				props: {
					disabled: y.value !== void 0,
					onChange: ee,
					options: [{
						label: M("designer.pageDialog.customPresetOption"),
						value: ""
					}, ...Pe.map((e) => ({
						label: `${e.label}（${e.width} × ${e.height} mm）`,
						value: w(e.width, e.height)
					}))]
				},
				type: "select"
			},
			{
				field: "width",
				label: M("designer.pageDialog.widthLabel"),
				props: {
					disabled: y.value !== void 0,
					max: 2e3,
					min: 10,
					onChange: function(e) {
						return E(Number(e) || 210, u.value.height);
					},
					step: 1,
					suffix: M("designer.pageDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "height",
				label: M("designer.pageDialog.heightLabel"),
				props: {
					disabled: y.value !== void 0,
					max: 2e3,
					min: 10,
					onChange: function(e) {
						return E(u.value.width, Number(e) || 297);
					},
					step: 1,
					suffix: M("designer.pageDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "background",
				label: M("designer.pageDialog.backgroundLabel"),
				props: {
					disabled: y.value !== void 0,
					resetValue: "#ffffff"
				},
				type: "colorField"
			},
			...[
				"top",
				"right",
				"bottom",
				"left"
			].map((e) => ({
				field: `margin${e[0].toUpperCase()}${e.slice(1)}`,
				label: M(`designer.pageDialog.margin${e[0].toUpperCase()}${e.slice(1)}Label`),
				props: {
					disabled: y.value !== void 0,
					min: 0,
					step: .5,
					suffix: M("designer.pageDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			}))
		]), p = H(() => {
			let e = s.value.pageId;
			return e ? i.scope.get(e) ?? i.page.get(e) ?? null : null;
		}), m = H(() => !!p.value && i.template.isContainer(p.value.id)), h = H(() => p.value && !m.value ? i.template.resolveFor(p.value) : void 0), g = H(() => {
			if (!m.value) return h.value ?? i.template.resolveFor({ id: p.value?.id }, p.value ? void 0 : i.document.data.pages.length + 1);
		}), v = H(() => ({
			field: "templateMode",
			label: M("designer.applyTemplateDialog.templateLabel"),
			props: { options: [...g.value ? [{
				label: g.value.name,
				value: g.value.id
			}] : [], {
				label: M("designer.pageDialog.noTemplateOption"),
				value: O
			}] },
			type: "select"
		})), y = H(() => u.value.templateMode === g.value?.id ? g.value : void 0), b = H({
			get() {
				let e = y.value;
				if (!e) return u.value;
				let { height: t, width: n } = e.page, r = Te(e.page.margins);
				return {
					...u.value,
					background: $e(e),
					height: t,
					marginBottom: r.bottom,
					marginLeft: r.left,
					marginRight: r.right,
					marginTop: r.top,
					preset: T(n, t),
					width: n
				};
			},
			set(e) {
				y.value ? u.value = {
					...u.value,
					name: e.name,
					templateMode: e.templateMode
				} : u.value = e;
			}
		}), x = H(() => {
			let e = y.value;
			return {
				height: e?.page.height ?? Math.min(2e3, Math.max(10, Number(u.value.height) || 297)),
				margins: e ? e.page.margins : {
					bottom: Number(u.value.marginBottom ?? 0),
					left: Number(u.value.marginLeft ?? 0),
					right: Number(u.value.marginRight ?? 0),
					top: Number(u.value.marginTop ?? 0)
				},
				width: e?.page.width ?? Math.min(2e3, Math.max(10, Number(u.value.width) || 210))
			};
		}), S = H(() => {
			try {
				return _(x.value), "";
			} catch (e) {
				if (!(e instanceof wt)) throw e;
				return e.userMessage;
			}
		}), C = H(() => [{
			id: "cancel",
			slots: { icon: () => [f(Q, {
				class: "h-3.5 w-3.5",
				name: "close"
			})] },
			text: M("designer.pageDialog.cancelButton"),
			theme: "default",
			variant: "outline"
		}, {
			id: "apply",
			slots: { icon: () => [f(Q, {
				class: "h-3.5 w-3.5",
				name: p.value ? "check" : "plus"
			})] },
			text: p.value ? M("designer.pageDialog.applyButton") : M("designer.pageDialog.addButton"),
			theme: "primary",
			variant: "base"
		}]);
		function w(e, t) {
			return `${Number(e) || 0}x${Number(t) || 0}`;
		}
		function T(e, t) {
			let n = w(e, t);
			return Pe.some((e) => w(e.width, e.height) === n) ? n : "";
		}
		function E(e, t) {
			u.value = {
				...u.value,
				preset: T(e, t)
			};
		}
		function ee(e) {
			let t = Pe.find((t) => w(t.width, t.height) === e);
			t && (u.value = {
				...u.value,
				height: t.height,
				width: t.width
			});
		}
		function te(e) {
			e.id === "cancel" ? a() : e.id === "apply" && re();
		}
		function ne() {
			let e = y.value;
			e && r.commands.dispatch("template.pageSetup", e.page.id);
		}
		function re() {
			if (!c.value) return;
			let e = p.value;
			if (s.value.pageId !== void 0 && !e) {
				a();
				return;
			}
			if (l.value = !0, S.value) return;
			let { height: t, margins: n, width: d } = x.value, f = String(u.value.name ?? "").trim() || M("designer.pageDialog.defaultPageName"), g = y.value ? {} : { background: String(u.value.background || "#ffffff") }, _ = {
				...g,
				height: t,
				margins: n,
				name: f,
				width: d
			};
			e ? !m.value && y.value?.id !== h.value?.id ? r.commands.invoke("page.update", e.id, {
				..._,
				templateId: y.value ? void 0 : O
			}) : i.scope.get(e.id) ? r.commands.invoke("scope.updatePage", e.id, _) : r.commands.invoke("page.update", e.id, _) : r.commands.invoke("page.create", d, t, f, {
				...g,
				margins: n,
				templateId: y.value ? void 0 : O
			}), o();
		}
		return Zn("values", (e) => {
			e && c.value && (u.value = {
				...u.value,
				...e
			}, E(u.value.width, u.value.height));
		}), j([() => s.value.name, () => s.value.pageId], ([e]) => {
			if (e !== "page") return;
			l.value = !1;
			let t = p.value, n = h.value?.page ?? t, r = n ? n.width : 210, a = n ? n.height : 297, o = Te(n?.margins);
			u.value = {
				background: h.value ? $e(h.value) : t?.background ?? "#ffffff",
				height: a,
				marginBottom: o.bottom,
				marginLeft: o.left,
				marginRight: o.right,
				marginTop: o.top,
				name: t ? t.name : M("designer.pageDialog.numberedPageName", { pageNumber: i.document.data.pages.length + 1 }),
				preset: T(r, a),
				templateMode: (t ? h.value?.id : g.value?.id) ?? "template-none",
				width: r
			};
		}, { immediate: !0 }), j([
			c,
			() => s.value.pageId,
			p
		], ([e, t, n]) => {
			e && t !== void 0 && !n && a();
		}, { immediate: !0 }), (e, n) => {
			let r = vr;
			return I(), z(V(pr), {
				key: V(i).ui.restoreRevision,
				visible: V(c),
				title: p.value ? V(M)("designer.pageDialog.editTitle") : V(M)("designer.pageDialog.createTitle"),
				width: 320,
				onClose: V(a)
			}, {
				footer: k(() => [G(V(kn), {
					actions: C.value,
					onClick: te
				}, null, 8, ["actions"])]),
				default: k(() => [
					y.value ? (I(), z(Un, {
						key: 0,
						"data-test-part": "page-dialog__inheritance",
						class: D(V(t)("page-dialog__inheritance")),
						help: V(M)("designer.pageDialog.inheritedLayoutMessage", { templateName: y.value.name })
					}, {
						default: k(() => [G(r, {
							variant: "outline",
							theme: "primary",
							onClick: ne
						}, {
							icon: k(() => [G(Q, {
								name: "template",
								class: "h-3.5 w-3.5"
							})]),
							default: k(() => [L(" " + P(V(M)("designer.pageDialog.editTemplateButton")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["class", "help"])) : F("", !0),
					G(gn, {
						modelValue: b.value,
						"onUpdate:modelValue": n[0] ||= (e) => b.value = e,
						schema: d.value
					}, null, 8, ["modelValue", "schema"]),
					l.value && S.value ? (I(), z(Wr, {
						key: 1,
						class: D(["mt-2", V(t)("page-dialog__validation")]),
						role: "alert",
						variant: "danger",
						text: S.value
					}, null, 8, ["class", "text"])) : F("", !0)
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
function fl(e) {
	let t = e.store(), { renderPreviewHtml: n } = re(e);
	return {
		capture(t) {
			return e.errors.capture(t, { source: "preview.render" });
		},
		close() {
			t.ui.closeDialog();
		},
		getSampleInput() {
			return Xe(t.document.data);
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
var pl = /* @__PURE__ */ R({
	__name: "preview-dialog",
	props: { timeoutMs: {} },
	emits: ["error", "ready"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = fl(Z());
		return (e, t) => (I(), z(yr, {
			source: V(i),
			"timeout-ms": n.timeoutMs,
			onError: t[0] ||= (e) => r("error", e),
			onReady: t[1] ||= (e, t) => r("ready", e, t)
		}, null, 8, ["source", "timeout-ms"]));
	}
}), ml = { class: "ml-1 text-xs text-ink" }, hl = {
	key: 0,
	class: "flex flex-col gap-2.5"
}, gl = /* @__PURE__ */ R({
	__name: "repeat-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Z(), r = n.store(), { cancel: i, confirm: a, dialog: o, isActive: s } = Xs("repeat", () => t.session), c = B(!1), l = B(!1), u = B({
			collection: "",
			columns: 2,
			direction: "vertical",
			gapX: 2,
			gapY: 2,
			name: "",
			positionMode: "fixed"
		}), d = B({
			elementIds: [],
			id: null
		}), p = H(() => [
			{
				label: M("designer.repeatDialog.verticalLayoutOption"),
				value: "vertical"
			},
			{
				label: M("designer.repeatDialog.gridLayoutOption"),
				value: "grid"
			},
			{
				label: M("designer.repeatDialog.pageLayoutOption"),
				value: "page"
			}
		]), m = H(() => [
			{
				field: "name",
				label: M("designer.repeatDialog.nameLabel"),
				type: "input"
			},
			{
				field: "collection",
				label: M("designer.repeatDialog.collectionLabel"),
				props: { onOpen: function() {
					S(!0);
				} },
				type: "collectionPicker"
			},
			{
				field: "direction",
				label: M("designer.repeatDialog.layoutLabel"),
				props: { options: p.value },
				type: "select"
			},
			{
				field: "positionMode",
				hidden: x,
				label: M("designer.repeatDialog.positionModeLabel"),
				props: { options: [{
					label: M("designer.repeatDialog.fixedPositionOption"),
					value: "fixed"
				}, {
					label: M("designer.repeatDialog.flowPositionOption"),
					value: "flow"
				}] },
				type: "select"
			},
			{
				field: "gapX",
				hidden: b,
				label: M("designer.repeatDialog.columnGapLabel"),
				props: {
					max: 200,
					min: 0,
					step: .5,
					suffix: M("designer.repeatDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "gapY",
				hidden: x,
				label: M("designer.repeatDialog.verticalGapLabel"),
				props: {
					max: 200,
					min: 0,
					step: .5,
					suffix: M("designer.repeatDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "columns",
				help: M("designer.repeatDialog.columnsHint"),
				hidden: b,
				label: M("designer.repeatDialog.columnsLabel"),
				props: {
					integer: !0,
					max: 20,
					min: 1,
					step: 1,
					suffix: M("designer.repeatDialog.columnUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			}
		]), h = H(() => d.value.id === null), g = H(() => r.repeatGroup.getApplyTarget(r.page.activeId, d.value.elementIds)), _ = H(() => h.value ? g.value.groups.length > 0 ? M("designer.repeatDialog.batchTitle") : M("designer.repeatDialog.createTitle") : M("designer.repeatDialog.editTitle")), v = H(() => {
			let e = o.value.groupId;
			return e ? r.repeatGroup.find(e) ?? null : null;
		}), y = H(() => [
			{
				id: "ungroup",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "unlink"
				})] },
				text: M("designer.repeatDialog.ungroupButton"),
				theme: "danger",
				variant: "outline",
				visible: !h.value
			},
			{
				id: "cancel",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: M("designer.repeatDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			},
			{
				id: "confirm",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "check"
				})] },
				text: M("designer.repeatDialog.confirmButton"),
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
			c.value = e;
		}
		function C(e) {
			u.value = {
				...u.value,
				collection: e
			}, S(!1);
		}
		function w() {
			if (!String(u.value.collection ?? "").trim()) {
				r.ui.toast(M("designer.repeatDialog.collectionRequiredMessage"), "error");
				return;
			}
			let e = {
				collection: String(u.value.collection ?? "").trim(),
				columns: Math.max(1, Math.trunc(Number(u.value.columns) || 1)),
				direction: u.value.direction,
				gapX: Math.max(0, Number(u.value.gapX) || 0),
				gapY: Math.max(0, Number(u.value.gapY) || 0),
				name: String(u.value.name ?? "").trim() || M("designer.repeatDialog.defaultGroupName"),
				positionMode: u.value.positionMode === "flow" ? "flow" : "fixed"
			}, t = d.value.id;
			if (t) n.commands.invoke("repeatGroup.update", t, e);
			else {
				let i = n.commands.invoke("repeatGroup.applyToSelection", r.page.activeId, d.value.elementIds, e);
				if (!i) return;
				t = i.id;
			}
			r.ui.toast(M("designer.repeatDialog.groupSavedMessage", { groupName: e.name }), "success"), a({
				groupId: t,
				operation: "saved"
			});
		}
		function T(e) {
			if (s.value) {
				if (d.value.id && !v.value) i();
				else if (e.id === "ungroup") {
					let e = d.value.id;
					e && (n.commands.invoke("repeatGroup.remove", e), r.ui.toast(M("designer.repeatDialog.ungroupedMessage"), "success"), a({
						groupId: e,
						operation: "removed"
					}));
				} else e.id === "cancel" ? i() : e.id === "confirm" && w();
			}
		}
		return j([() => o.value.name, () => o.value.groupId], ([e, t]) => {
			if (e !== "repeat") return;
			let n = v.value;
			if (t && !n) i();
			else {
				if (n) u.value = {
					collection: n.collection,
					columns: n.columns,
					direction: n.direction,
					gapX: n.gapX,
					gapY: n.gapY,
					name: n.name,
					positionMode: n.positionMode ?? "fixed"
				}, d.value = {
					elementIds: [...n.elementIds],
					id: n.id
				};
				else if (r.selection.ids.length > 0 && r.page.active) u.value = {
					collection: "",
					columns: 2,
					direction: "vertical",
					gapX: 2,
					gapY: 2,
					name: M("designer.repeatDialog.numberedGroupName", { groupNumber: r.repeatGroup.list.length + 1 }),
					positionMode: "fixed"
				}, d.value = {
					elementIds: [...r.selection.ids],
					id: null
				};
				else {
					l.value = !1, r.ui.toast(M("designer.repeatDialog.selectMembersMessage"), "error"), i();
					return;
				}
				l.value = !0;
			}
		}, { immediate: !0 }), (e, t) => (I(), U(E, null, [G(V(pr), {
			visible: V(s),
			title: _.value,
			width: 430,
			onClose: V(i)
		}, {
			header: k(() => [G(Q, {
				name: "loop",
				class: "h-4 w-4 text-accent"
			}), K("span", ml, P(_.value), 1)]),
			footer: k(() => [G(V(kn), {
				actions: y.value,
				onClick: T
			}, null, 8, ["actions"])]),
			default: k(() => [l.value ? (I(), U("div", hl, [
				G(gn, {
					modelValue: u.value,
					"onUpdate:modelValue": t[0] ||= (e) => u.value = e,
					schema: m.value
				}, null, 8, ["modelValue", "schema"]),
				G(Wr, { text: V(M)("designer.collectionPickerField.relativeBindingHint") }, null, 8, ["text"]),
				G(Wr, { text: V(M)("designer.repeatDialog.memberCount", { count: h.value ? g.value.elementIds.length : d.value.elementIds.length }) }, null, 8, ["text"]),
				h.value && g.value.groups.length > 0 ? (I(), z(Wr, {
					key: 0,
					variant: "danger"
				}, {
					default: k(() => [L(P(V(M)("designer.repeatDialog.mergeHint", { groupNames: g.value.groups.map((e) => e.name).join("、") })), 1)]),
					_: 1
				})) : F("", !0),
				h.value && g.value.elementIds.length > d.value.elementIds.length ? (I(), z(Wr, { key: 1 }, {
					default: k(() => [L(P(V(M)("designer.repeatDialog.expandedHint", {
						selectedCount: d.value.elementIds.length,
						count: g.value.elementIds.length
					})), 1)]),
					_: 1
				})) : F("", !0)
			])) : F("", !0)]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"onClose"
		]), c.value ? (I(), z(fn, {
			key: 0,
			sources: V(r).dataSource.list,
			mode: "collection",
			"initial-path": String(u.value.collection ?? ""),
			title: V(M)("designer.repeatDialog.collectionPickerTitle"),
			onApply: C,
			onClose: t[1] ||= (e) => S(!1)
		}, null, 8, [
			"sources",
			"initial-path",
			"title"
		])) : F("", !0)], 64));
	}
}), _l = { class: "flex min-h-0 flex-1 flex-col" }, vl = { class: "flex gap-2 border-b border-edge p-3" }, yl = { class: "min-w-0 flex-1" }, bl = { class: "w-45 shrink-0" }, xl = { class: "min-h-0 flex-1 overflow-auto" }, Sl = { class: "sticky top-0 z-10 bg-panel-2 text-ink-dim" }, Cl = { class: "px-3 py-2 font-normal" }, wl = { class: "w-35 px-3 py-2 font-normal" }, Tl = { class: "w-18 px-3 py-2 font-normal" }, El = { class: "w-32 px-3 py-2 font-normal" }, Dl = { class: "px-3 py-2" }, Ol = ["title"], kl = ["title"], Al = ["title"], jl = { class: "px-3 py-2" }, Ml = { class: "px-3 py-2" }, Nl = { class: "flex gap-1" }, Pl = { class: "mr-auto text-xs text-ink-dim" }, Fl = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "repeat-manager-dialog",
	props: { session: {} },
	setup(e) {
		let t = J(), n = e, r = Z(), i = r.store(), { cancel: a, isActive: o, sessionId: s } = Xs("repeat-manager", () => n.session), c = B(""), l = B(""), u = B(null), d = B(!1), f = H(() => [{
			label: M("designer.repeatManager.allPagesLabel"),
			value: ""
		}, ...i.page.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), p = H(() => {
			let e = c.value.trim().toLocaleLowerCase();
			return i.repeatGroup.list.filter((t) => (!l.value || t.pageId === l.value) && (!e || `${t.name} ${t.collection}`.toLocaleLowerCase().includes(e)));
		}), m = H(() => i.repeatGroup.find(u.value ?? ""));
		function h(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		async function g() {
			m.value && await r.commands.execute("data.removeRepeatGroup", m.value.id), u.value = null;
		}
		async function _() {
			await r.commands.execute("data.removePageGroups"), d.value = !1;
		}
		return (e, n) => {
			let r = yn, v = fr, y = vr;
			return I(), U(E, null, [
				G(V(pr), {
					visible: V(o),
					title: V(M)("designer.repeatManager.dialogTitle"),
					width: 760,
					height: 540,
					"body-padding": !1,
					onClose: n[4] ||= (e) => V(a)()
				}, {
					footer: k(() => [
						K("span", Pl, P(V(M)("designer.repeatManager.countLabel", { count: p.value.length })), 1),
						G(y, {
							theme: "danger",
							variant: "outline",
							disabled: V(i).repeatGroup.activePageGroups.length === 0,
							onClick: n[2] ||= (e) => d.value = !0
						}, {
							default: k(() => [L(P(V(M)("designer.builtins.deletePageRepeatGroupsTitle")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						G(y, {
							variant: "outline",
							onClick: n[3] ||= (e) => V(a)()
						}, {
							icon: k(() => [G(Q, {
								name: "close",
								class: "h-3.5 w-3.5"
							})]),
							default: k(() => [L(" " + P(V(M)("designer.repeatManager.closeButton")), 1)]),
							_: 1
						})
					]),
					default: k(() => [K("div", _l, [K("div", vl, [K("div", yl, [G(r, {
						modelValue: c.value,
						"onUpdate:modelValue": n[0] ||= (e) => c.value = e,
						clearable: "",
						"aria-label": V(M)("designer.repeatManager.searchPlaceholder"),
						placeholder: V(M)("designer.repeatManager.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), K("div", bl, [G(v, {
						modelValue: l.value,
						"onUpdate:modelValue": n[1] ||= (e) => l.value = e,
						"aria-label": V(M)("designer.repeatManager.pageLabel"),
						options: f.value
					}, null, 8, [
						"modelValue",
						"aria-label",
						"options"
					])])]), K("div", xl, [K("table", {
						"data-component": "block-manager",
						class: D(["w-full table-fixed text-left text-xs", V(t)("block-manager")])
					}, [K("thead", Sl, [K("tr", null, [
						K("th", Cl, P(V(M)("designer.repeatManager.nameLabel")), 1),
						K("th", wl, P(V(M)("designer.repeatManager.pageLabel")), 1),
						K("th", Tl, P(V(M)("designer.repeatManager.membersLabel")), 1),
						K("th", El, P(V(M)("designer.repeatManager.actionsLabel")), 1)
					])]), K("tbody", null, [(I(!0), U(E, null, W(p.value, (e) => (I(), U("tr", {
						key: e.id,
						class: "border-b border-edge hover:bg-panel-2"
					}, [
						K("td", Dl, [K("div", {
							class: "truncate text-ink",
							title: e.name
						}, P(e.name), 9, Ol), K("div", {
							class: "truncate text-ink-dim",
							title: e.collection
						}, P(e.collection || V(M)("designer.repeatManager.unboundLabel")), 9, kl)]),
						K("td", {
							class: "truncate px-3 py-2",
							title: V(i).page.get(e.pageId)?.name
						}, P(V(i).page.get(e.pageId)?.name), 9, Al),
						K("td", jl, P(e.elementIds.length), 1),
						K("td", Ml, [K("div", Nl, [
							G(y, {
								shape: "square",
								variant: "text",
								title: V(M)("designer.repeatManager.locateLabel"),
								"aria-label": V(M)("designer.repeatManager.locateLabel"),
								onClick: (t) => h("data.locateRepeatGroup", e.id)
							}, {
								icon: k(() => [G(Q, {
									name: "locate",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							]),
							G(y, {
								shape: "square",
								variant: "text",
								title: V(M)("designer.repeatManager.editLabel"),
								"aria-label": V(M)("designer.repeatManager.editLabel"),
								onClick: (t) => h("data.editRepeatGroup", e.id, V(s))
							}, {
								icon: k(() => [G(Q, {
									name: "sliders",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							]),
							G(y, {
								shape: "square",
								theme: "danger",
								variant: "text",
								title: V(M)("designer.repeatManager.ungroupLabel"),
								"aria-label": V(M)("designer.repeatManager.ungroupLabel"),
								onClick: (t) => u.value = e.id
							}, {
								icon: k(() => [G(Q, {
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
					]))), 128))])], 2), p.value.length === 0 ? (I(), z(Zo, {
						key: 0,
						icon: "loop",
						message: V(M)(V(i).repeatGroup.list.length ? "designer.repeatManager.noResultsMessage" : "designer.repeatManager.emptyMessage")
					}, null, 8, ["message"])) : F("", !0)])])]),
					_: 1
				}, 8, ["visible", "title"]),
				m.value ? (I(), z(V(pr), {
					key: 0,
					visible: !0,
					title: V(M)("designer.repeatManager.ungroupTitle"),
					width: 380,
					"confirm-btn": {
						content: V(M)("designer.repeatManager.ungroupLabel"),
						theme: "danger"
					},
					onConfirm: g,
					onCancel: n[5] ||= (e) => u.value = null,
					onClose: n[6] ||= (e) => u.value = null
				}, {
					default: k(() => [L(P(V(M)("designer.repeatManager.ungroupMessage", { groupName: m.value.name })), 1)]),
					_: 1
				}, 8, ["title", "confirm-btn"])) : F("", !0),
				G(V(pr), {
					visible: d.value,
					title: V(M)("designer.builtins.deletePageRepeatGroupsTitle"),
					width: 420,
					"confirm-btn": {
						content: V(M)("designer.builtins.deletePageRepeatGroupsTitle"),
						theme: "danger"
					},
					onConfirm: _,
					onCancel: n[7] ||= (e) => d.value = !1,
					onClose: n[8] ||= (e) => d.value = !1
				}, {
					default: k(() => [L(P(V(M)("designer.repeatManager.removePageMessage", {
						pageName: V(i).page.get(V(i).page.activeId)?.name,
						count: V(i).repeatGroup.activePageGroups.length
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
}), [["__scopeId", "data-v-5f967170"]]), Il = ["aria-label"], Ll = [
	"data-active",
	"aria-pressed",
	"onClick"
], Rl = ["data-active", "aria-pressed"], zl = [
	"data-active",
	"aria-pressed",
	"onClick"
], Bl = /*#__PURE__*/ tn(/* @__PURE__ */ R({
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
		let n = t, r = J();
		return (t, i) => (I(), U("aside", {
			"data-component": "template-library__filters",
			class: D(["overflow-auto border-r border-edge bg-panel-2 [flex:0_0_190px] [padding:20px_12px]", V(r)("template-library__filters")]),
			"aria-label": V(M)("designer.templateLibrary.filtersTitle")
		}, [
			K("h3", null, P(V(M)("designer.templateLibrary.filtersTitle")), 1),
			K("div", {
				"data-component": "template-library__filter-group",
				class: D(["mb-6", V(r)("template-library__filter-group")])
			}, [K("h4", null, P(V(M)("designer.templateLibrary.sourcesTitle")), 1), (I(!0), U(E, null, W(e.providerOptions, (t) => (I(), U("button", {
				key: t.value,
				"data-component": "template-library__filter",
				"data-active": e.providerFilter === t.value,
				type: "button",
				class: D(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [V(r)("template-library__filter"), { [V(r)("template-library__filter--active")]: e.providerFilter === t.value }]]),
				"aria-pressed": e.providerFilter === t.value,
				onClick: (e) => n("update:providerFilter", t.value)
			}, [K("span", null, P(t.label), 1), K("span", null, P(t.count), 1)], 10, Ll))), 128))], 2),
			e.categoryOptions.length ? (I(), U("div", {
				key: 0,
				"data-component": "template-library__filter-group",
				class: D(["mb-6", V(r)("template-library__filter-group")])
			}, [
				K("h4", null, P(V(M)("designer.templateLibrary.categoriesTitle")), 1),
				K("button", {
					"data-component": "template-library__filter",
					"data-active": e.categoryFilter === null,
					type: "button",
					class: D(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [V(r)("template-library__filter"), { [V(r)("template-library__filter--active")]: e.categoryFilter === null }]]),
					"aria-pressed": e.categoryFilter === null,
					onClick: i[0] ||= (e) => n("update:categoryFilter", null)
				}, [K("span", null, P(V(M)("designer.templateLibrary.filterAll")), 1), K("span", null, P(e.totalCount), 1)], 10, Rl),
				(I(!0), U(E, null, W(e.categoryOptions, (t) => (I(), U("button", {
					key: t.label,
					"data-component": "template-library__filter",
					"data-active": e.categoryFilter === t.label,
					type: "button",
					class: D(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [V(r)("template-library__filter"), { [V(r)("template-library__filter--active")]: e.categoryFilter === t.label }]]),
					"aria-pressed": e.categoryFilter === t.label,
					onClick: (e) => n("update:categoryFilter", t.label)
				}, [K("span", null, P(t.label), 1), K("span", null, P(t.count), 1)], 10, zl))), 128))
			], 2)) : F("", !0)
		], 10, Il));
	}
}), [["__scopeId", "data-v-12f90d4e"]]), Vl = { key: 0 }, Hl = { key: 1 }, Ul = { key: 2 }, Wl = ["data-view"], Gl = [
	"data-active",
	"aria-pressed",
	"onClick"
], Kl = { key: 0 }, ql = /*#__PURE__*/ tn(/* @__PURE__ */ R({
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
		let n = t, r = J();
		return (t, i) => {
			let a = vr;
			return I(), U("div", { class: D(["flex-1 min-h-0 overflow-auto", V(r)("template-library__items")]) }, [e.loading ? (I(), U("div", {
				key: 0,
				"data-component": "template-library__loading",
				class: D(["flex flex-1 flex-col items-center justify-center gap-2 text-center", V(r)("template-library__loading")]),
				role: "status"
			}, [G(Q, {
				"data-component": "template-library__spinner",
				name: "loop",
				class: D(V(r)("template-library__spinner"))
			}, null, 8, ["class"]), L(" " + P(V(M)("designer.templateLibrary.loading")), 1)], 2)) : (I(), U(E, { key: 1 }, [
				e.sections.length === 0 ? (I(), U("div", {
					key: 0,
					"data-component": "template-library__empty",
					class: D(["flex flex-1 flex-col items-center justify-center gap-2 text-center", V(r)("template-library__empty")])
				}, [
					G(Q, {
						name: "template",
						class: D(["w-9 h-9 opacity-50", V(r)("template-library__empty-icon")])
					}, null, 8, ["class"]),
					e.filtering && e.query.trim() ? (I(), U("p", Vl, P(V(M)("designer.templateLibrary.emptyFiltered", { query: e.query.trim() })), 1)) : e.filtering ? (I(), U("p", Hl, P(V(M)("designer.templateLibrary.emptyFilters")), 1)) : (I(), U("p", Ul, P(V(M)("designer.templateLibrary.empty")), 1)),
					e.filtering ? (I(), z(a, {
						key: 3,
						variant: "text",
						theme: "primary",
						size: "small",
						onClick: i[0] ||= (e) => n("clear")
					}, {
						default: k(() => [L(P(V(M)("designer.templateLibrary.clearFilter")), 1)]),
						_: 1
					})) : F("", !0)
				], 2)) : F("", !0),
				(I(!0), U(E, null, W(e.sections, (t) => (I(), U("div", {
					key: t.providerId,
					class: D(["mb-6", V(r)("template-library__section")])
				}, [K("h4", {
					"data-component": "template-library__section-title",
					class: D(["flex gap-2 items-center [margin:4px_0_10px] [font-size:13px]", V(r)("template-library__section-title")])
				}, [L(P(t.title) + " ", 1), K("span", null, P(t.entries.length), 1)], 2), K("div", {
					"data-component": "template-library__cards",
					"data-view": e.viewMode,
					class: D(["grid gap-2 [grid-template-columns:repeat(auto-fill,_minmax(170px,_1fr))]", [V(r)("template-library__cards"), { [V(r)("template-library__cards--list")]: e.viewMode === "list" }]])
				}, [(I(!0), U(E, null, W(t.entries, (i) => (I(), U("button", {
					key: `${t.providerId}:${i.id}`,
					"data-component": "template-library__card",
					"data-active": e.selectedEntry === i,
					type: "button",
					class: D(["relative flex flex-col min-w-0 overflow-hidden border border-edge rounded-lg bg-panel text-ink text-left cursor-pointer p-0 hover:[border-color:var(--td-brand-color)] hover:[transform:translateY(-2px)] hover:[box-shadow:0_5px_16px_var(--color-shadow-soft)]", [V(r)("template-library__card"), { [V(r)("template-library__card--active")]: e.selectedEntry === i }]]),
					"aria-pressed": e.selectedEntry === i,
					onClick: (e) => n("select", i)
				}, [
					K("span", {
						"data-component": "template-library__card-art",
						class: D(["grid w-full [place-items:center] h-26.5 [color:var(--td-brand-color)]", V(r)("template-library__card-art")])
					}, [G(Q, { name: "template" })], 2),
					K("span", {
						"data-component": "template-library__card-body",
						class: D(["flex flex-1 flex-col min-w-0 gap-1.75 p-3", V(r)("template-library__card-body")])
					}, [
						K("span", { class: D(["font-semibold wrap-anywhere", V(r)("template-library__card-name")]) }, P(i.name), 3),
						i.description ? (I(), U("span", {
							key: 0,
							"data-component": "template-library__card-description",
							class: D(["overflow-hidden text-ink-dim text-compact [display:-webkit-box]", V(r)("template-library__card-description")])
						}, P(i.description), 3)) : F("", !0),
						K("span", {
							"data-component": "template-library__card-meta",
							class: D(["flex flex-wrap gap-2 text-ink-dim text-caption [margin-top:auto]", V(r)("template-library__card-meta")])
						}, [i.category ? (I(), U("span", Kl, P(i.category), 1)) : F("", !0), K("span", null, P(t.title), 1)], 2)
					], 2),
					e.selectedEntry === i ? (I(), U("span", {
						key: 0,
						class: D(["absolute top-2 right-2 text-caption rounded text-on-accent [padding:3px_6px] bg-accent-solid", V(r)("template-library__selected")])
					}, P(V(M)("designer.templateLibrary.selected")), 3)) : F("", !0)
				], 10, Gl))), 128))], 10, Wl)], 2))), 128)),
				(I(!0), U(E, null, W(e.failures, (e) => (I(), U("div", {
					key: e.providerId,
					class: D(["flex items-center justify-between gap-2 text-danger rounded-md [margin:8px_0] [padding:8px_12px] [border:1px_solid_var(--color-danger)]", V(r)("template-library__failure")]),
					role: "alert"
				}, [K("span", null, P(V(M)("designer.templateLibrary.providerFailed", { title: e.title })), 1), G(a, {
					variant: "text",
					theme: "primary",
					size: "small",
					onClick: i[1] ||= (e) => n("refresh")
				}, {
					default: k(() => [L(P(V(M)("designer.templateLibrary.retryLabel")), 1)]),
					_: 1
				})], 2))), 128))
			], 64))], 2);
		};
	}
}), [["__scopeId", "data-v-1422c2ea"]]);
function Jl(e) {
	let n = B({
		failures: [],
		sections: []
	}), r = B(!1), i = 0;
	async function a() {
		i += 1;
		let t = i;
		r.value = !0;
		try {
			let r = await e.templateLibrary.collect();
			if (t !== i) return;
			n.value = r;
			for (let t of r.failures) e.errors.capture(t.error, { source: "templateLibrary" });
		} catch (n) {
			t === i && e.errors.capture(n, { source: "templateLibrary" });
		} finally {
			t === i && (r.value = !1);
		}
	}
	function o() {
		i += 1;
	}
	return t(o), {
		catalog: n,
		invalidate: o,
		load: a,
		loading: r
	};
}
function Yl(e) {
	let t = B(null), n = B(), r = B(), i = /* @__PURE__ */ new WeakMap(), a = kr({
		capture(t) {
			return e.errors.capture(t, { source: "templateLibrary.preview" });
		},
		frame: t,
		render: c
	}), o = or(t);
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
		} : (r.value = o, e.store().rendering.html(o, Xe(o), void 0, i));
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
	return j(a.loading, async (t) => {
		if (t) o.ready.value = !1;
		else if (!a.renderError.value && n.value) try {
			await N(), !a.loading.value && n.value && o.onFrameLoad();
		} catch (t) {
			await e.errors.capture(t, { source: "templateLibrary.preview" });
		}
	}), {
		currentPage: o.currentPage,
		fitMode: o.fitMode,
		frameRef: t,
		loadedDocument: r,
		loading: a.loading,
		pageCount: H(() => o.pages.value.length),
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
var Xl = ["data-mobile-preview"], Zl = { role: "status" }, Ql = ["aria-label"], $l = ["data-active", "aria-pressed"], eu = ["data-active", "aria-pressed"], tu = ["aria-label"], nu = { key: 0 }, ru = { key: 1 }, iu = { key: 2 }, au = { key: 3 }, ou = ["title"], su = ["disabled"], cu = ["disabled"], lu = ["aria-label"], uu = ["aria-label"], du = ["aria-pressed"], fu = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "template-library-dialog",
	setup(e) {
		let n = J(), r = Z(), i = r.store(), a = Ir({}, "popup"), o = Ir({}, "popup"), { catalog: s, invalidate: c, load: l, loading: u } = Jl(r), { currentPage: d, fitMode: p, frameRef: m, loadedDocument: h, loading: _, pageCount: v, renderError: y, reset: b, retry: x, select: S, selectedEntry: C, selectPage: w, setFitMode: T, setZoom: ee, zoom: ne } = Yl(r), re = B(""), O = B("all"), A = B(null), ie = B("grid"), ae = B(!1), oe = B(!1), se = B(!1), ce = r.templateLibrary.list(), le = B(ce.find((e) => e.create)?.id), ue = r.events.on("plugin:registered", Ae), de = r.events.on("plugin:disposed", Ae), fe = r.events.on("plugin:state-changed", ({ status: e }) => {
			(e === "enabled" || e === "disabled" || e === "failed") && Ae();
		}), pe = H(() => [{
			count: he.value,
			label: M("designer.templateLibrary.filterAll"),
			value: "all"
		}, ...s.value.sections.map((e) => ({
			count: e.entries.length,
			label: e.title,
			value: e.providerId
		}))]), me = H(() => pe.value.map((e) => ({
			label: `${e.label} (${e.count})`,
			value: e.value
		}))), N = H(() => {
			let e = re.value.trim().toLowerCase();
			return s.value.sections.filter((e) => O.value === "all" || e.providerId === O.value).map((t) => ({
				entries: t.entries.filter((t) => (!e || t.name.toLowerCase().includes(e) || (t.description ?? "").toLowerCase().includes(e) || (t.category ?? "").toLowerCase().includes(e)) && (A.value === null || t.category === A.value)),
				providerId: t.providerId,
				title: t.title
			})).filter((e) => e.entries.length > 0);
		}), he = H(() => s.value.sections.reduce((e, t) => e + t.entries.length, 0)), ge = H(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of s.value.sections) for (let n of t.entries) n.category && e.set(n.category, (e.get(n.category) ?? 0) + 1);
			return [...e].sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => ({
				count: t,
				label: e
			}));
		}), _e = H({
			get: function() {
				return A.value === null ? "all" : `category:${A.value}`;
			},
			set: function(e) {
				A.value = e === "all" ? null : e.slice(9);
			}
		}), ve = H(() => [{
			label: M("designer.templateLibrary.allCategories"),
			value: "all"
		}, ...ge.value.map((e) => ({
			label: `${e.label} (${e.count})`,
			value: `category:${e.label}`
		}))]), ye = H(() => N.value.reduce((e, t) => e + t.entries.length, 0)), be = H(() => re.value.trim() !== "" || O.value !== "all" || A.value !== null), xe = H(() => {
			let e = C.value;
			if (e && !se.value) return s.value.sections.find((t) => t.entries.includes(e))?.title;
		}), Se = H(() => {
			let e = h.value;
			if (!e || e.pages.length === 0) return;
			let t = e.pages[0];
			return {
				pageCount: e.pages.length,
				pageSize: {
					height: t.height,
					width: t.width
				}
			};
		}), Ce = H(() => [{
			id: "cancel",
			slots: { icon: () => [f(Q, {
				class: "h-3.5 w-3.5",
				name: "close"
			})] },
			text: M("components.baseDialog.cancelButton"),
			theme: "default",
			variant: "outline"
		}, {
			disabled: !C.value,
			id: "apply",
			loading: se.value,
			slots: { icon: () => [f(Q, {
				class: "h-3.5 w-3.5",
				name: "check"
			})] },
			text: M("designer.templateLibrary.applyButton"),
			theme: "primary",
			variant: "base"
		}]);
		function we(e) {
			oe.value = !1, S(e), ae.value = !0;
		}
		function Te() {
			C.value && !se.value && (oe.value = !0);
		}
		async function Ee() {
			let e = C.value;
			if (e && !se.value) {
				oe.value = !1, se.value = !0;
				try {
					await r.commands.dispatch("templateLibrary.apply", e);
				} finally {
					se.value = !1;
				}
				i.ui.activeDialog.name !== "template-library" && i.ui.toast(M("designer.templateLibrary.appliedMessage", { name: e.name }), "success");
			}
		}
		function De(e) {
			e.id === "cancel" ? i.ui.closeDialog() : e.id === "apply" && Te();
		}
		function Oe() {
			let e = r.templateLibrary.list();
			return e.length === ce.length && e.every((e, t) => e === ce[t]) ? !1 : (ce = e, le.value = e.find((e) => e.create)?.id, !0);
		}
		function ke() {
			Oe(), b(), oe.value = !1, l();
		}
		function Ae() {
			Oe() && i.ui.activeDialog.name === "template-library" && ke();
		}
		async function je(e) {
			if (e === "templateLibrary.delete" && !window.confirm(M("designer.templateLibrary.confirmDelete"))) return;
			let t = e === "templateLibrary.create" || e === "templateLibrary.upload" ? le.value : C.value;
			await r.commands.dispatch(e, t), ke();
		}
		function Me() {
			re.value = "", O.value = "all", A.value = null;
		}
		return j(N, (e) => {
			let t = C.value;
			t && !e.some((e) => e.entries.includes(t)) && (b(), oe.value = !1, ae.value = !1);
		}), j([() => i.ui.activeDialog.name, te.global.locale], ([e], t, n) => {
			n(c), e === "template-library" && (Oe(), oe.value = !1, b(), ae.value = !1, l());
		}, { immediate: !0 }), j(ge, (e) => {
			A.value !== null && !e.some((e) => e.label === A.value) && (A.value = null);
		}), j(pe, (e) => {
			e.some((e) => e.value === O.value) || (O.value = "all");
		}), j(() => i.ui.activeDialog.name, (e, t) => {
			t === "template-library" && e !== "template-library" && (oe.value = !1, b());
		}), t(() => {
			ue(), de(), fe();
		}), (e, t) => {
			let r = vr, c = yn, l = fr;
			return I(), U(E, null, [G(V(pr), {
				visible: V(i).ui.activeDialog.name === "template-library",
				title: V(M)("designer.templateLibrary.dialogTitle"),
				width: "94%",
				height: "92%",
				"body-padding": !1,
				onClose: t[17] ||= (e) => V(i).ui.closeDialog()
			}, {
				"header-actions": k(() => [
					le.value ? (I(), z(r, {
						key: 0,
						size: "small",
						variant: "outline",
						onClick: t[0] ||= (e) => je("templateLibrary.create")
					}, {
						default: k(() => [L(P(V(M)("designer.templateLibrary.createTemplate")), 1)]),
						_: 1
					})) : F("", !0),
					le.value ? (I(), z(r, {
						key: 1,
						size: "small",
						variant: "outline",
						onClick: t[1] ||= (e) => je("templateLibrary.upload")
					}, {
						default: k(() => [L(P(V(M)("designer.templateLibrary.uploadTemplate")), 1)]),
						_: 1
					})) : F("", !0),
					V(C)?.update ? (I(), z(r, {
						key: 2,
						size: "small",
						variant: "outline",
						onClick: t[2] ||= (e) => je("templateLibrary.update")
					}, {
						default: k(() => [L(P(V(M)("designer.templateLibrary.updateTemplate")), 1)]),
						_: 1
					})) : F("", !0),
					V(C)?.remove ? (I(), z(r, {
						key: 3,
						size: "small",
						variant: "outline",
						theme: "danger",
						onClick: t[3] ||= (e) => je("templateLibrary.delete")
					}, {
						default: k(() => [L(P(V(M)("designer.templateLibrary.deleteTemplate")), 1)]),
						_: 1
					})) : F("", !0),
					G(r, {
						variant: "outline",
						theme: "default",
						shape: "square",
						size: "small",
						title: V(M)("designer.templateLibrary.refreshTitle"),
						"aria-label": V(M)("designer.templateLibrary.refreshTitle"),
						disabled: V(u),
						onClick: ke
					}, {
						icon: k(() => [G(Q, {
							"data-component": "template-library__spin",
							"data-spinning": V(u),
							name: "loop",
							class: D(["h-3.5 w-3.5", { [V(n)("template-library__spin")]: V(u) }])
						}, null, 8, ["data-spinning", "class"])]),
						_: 1
					}, 8, [
						"title",
						"aria-label",
						"disabled"
					])
				]),
				footer: k(() => [G(V(kn), {
					actions: Ce.value,
					onClick: De
				}, null, 8, ["actions"])]),
				default: k(() => [K("div", {
					"data-component": "template-library",
					"data-mobile-preview": ae.value,
					class: D(["flex flex-1 min-h-0 overflow-hidden", [V(n)("template-library"), { [V(n)("template-library--mobile-preview")]: ae.value }]])
				}, [
					G(Bl, {
						"category-filter": A.value,
						"onUpdate:categoryFilter": t[4] ||= (e) => A.value = e,
						"provider-filter": O.value,
						"onUpdate:providerFilter": t[5] ||= (e) => O.value = e,
						"category-options": ge.value,
						"provider-options": pe.value,
						"total-count": he.value
					}, null, 8, [
						"category-filter",
						"provider-filter",
						"category-options",
						"provider-options",
						"total-count"
					]),
					K("section", {
						"data-component": "template-library__browse",
						class: D(["flex flex-col min-w-0 min-h-0 p-5 [flex:1_1_480px]", V(n)("template-library__browse")])
					}, [
						K("div", { class: D(["flex-none", V(n)("template-library__toolbar")]) }, [
							g((I(), z(c, {
								modelValue: re.value,
								"onUpdate:modelValue": t[6] ||= (e) => re.value = e,
								clearable: "",
								placeholder: V(M)("designer.templateLibrary.searchPlaceholder"),
								"aria-label": V(M)("designer.templateLibrary.searchPlaceholder")
							}, {
								"prefix-icon": k(() => [G(V(Bn), {
									"data-component": "template-library__search-icon",
									class: D(V(n)("template-library__search-icon"))
								}, null, 8, ["class"])]),
								_: 1
							}, 8, [
								"modelValue",
								"placeholder",
								"aria-label"
							])), [[V(wn), { "aria-label": V(M)("designer.templateLibrary.searchPlaceholder") }]]),
							K("div", {
								"data-component": "template-library__compact-filters",
								class: D(["hidden gap-2 mt-2.5", V(n)("template-library__compact-filters")])
							}, [g(G(l, {
								modelValue: O.value,
								"onUpdate:modelValue": t[7] ||= (e) => O.value = e,
								options: me.value,
								"popup-props": V(a).popupProps.value,
								"aria-label": V(M)("designer.templateLibrary.sourcesTitle"),
								onPopupVisibleChange: V(a).onVisibleChange
							}, null, 8, [
								"modelValue",
								"options",
								"popup-props",
								"aria-label",
								"onPopupVisibleChange"
							]), [[V(wn), { "aria-label": V(M)("designer.templateLibrary.sourcesTitle") }]]), g(G(l, {
								modelValue: _e.value,
								"onUpdate:modelValue": t[8] ||= (e) => _e.value = e,
								options: ve.value,
								"popup-props": V(o).popupProps.value,
								"aria-label": V(M)("designer.templateLibrary.categoriesTitle"),
								onPopupVisibleChange: V(o).onVisibleChange
							}, null, 8, [
								"modelValue",
								"options",
								"popup-props",
								"aria-label",
								"onPopupVisibleChange"
							]), [[V(wn), { "aria-label": V(M)("designer.templateLibrary.categoriesTitle") }]])], 2),
							K("div", { class: D(["flex items-center gap-3 min-h-12.5 text-ink-dim text-xs", V(n)("template-library__result-bar")]) }, [
								K("span", Zl, P(V(M)("designer.templateLibrary.resultsCount", { count: ye.value })), 1),
								be.value ? (I(), U("button", {
									key: 0,
									type: "button",
									class: D(["p-0 border-0 bg-transparent cursor-pointer [color:var(--td-brand-color)]", V(n)("template-library__text-button")]),
									onClick: Me
								}, P(V(M)("designer.templateLibrary.clearFilter")), 3)) : F("", !0),
								K("div", {
									"data-component": "template-library__view-switch",
									class: D(["flex border border-edge [margin-left:auto] p-0.75 [border-radius:7px]", V(n)("template-library__view-switch")]),
									"aria-label": V(M)("designer.templateLibrary.viewLabel")
								}, [K("button", {
									"data-component": "template-library__view",
									"data-active": ie.value === "grid",
									type: "button",
									"aria-pressed": ie.value === "grid",
									class: D([V(n)("template-library__view"), { [V(n)("template-library__view--active")]: ie.value === "grid" }]),
									onClick: t[9] ||= (e) => ie.value = "grid"
								}, P(V(M)("designer.templateLibrary.gridView")), 11, $l), K("button", {
									"data-component": "template-library__view",
									"data-active": ie.value === "list",
									type: "button",
									"aria-pressed": ie.value === "list",
									class: D([V(n)("template-library__view"), { [V(n)("template-library__view--active")]: ie.value === "list" }]),
									onClick: t[10] ||= (e) => ie.value = "list"
								}, P(V(M)("designer.templateLibrary.listView")), 11, eu)], 10, Ql)
							], 2)
						], 2),
						G(ql, {
							failures: V(s).failures,
							filtering: be.value,
							loading: V(u),
							query: re.value,
							sections: N.value,
							"selected-entry": V(C),
							"view-mode": ie.value,
							onClear: Me,
							onRefresh: ke,
							onSelect: we
						}, null, 8, [
							"failures",
							"filtering",
							"loading",
							"query",
							"sections",
							"selected-entry",
							"view-mode"
						]),
						!V(u) && he.value > 0 ? (I(), U("p", {
							key: 0,
							"data-component": "template-library__summary",
							class: D(V(n)("template-library__summary"))
						}, P(V(M)("designer.templateLibrary.summary", {
							count: he.value,
							sources: V(s).sections.length
						})), 3)) : F("", !0)
					], 2),
					K("section", {
						"data-component": "template-library__preview",
						class: D(["flex flex-col gap-2 min-h-0 border-l border-edge bg-panel-2 [flex:0_1_42%] min-w-75 p-5", V(n)("template-library__preview")]),
						"aria-label": V(M)("designer.templateLibrary.previewTitle")
					}, [K("button", {
						"data-component": "template-library__back",
						type: "button",
						class: D(["border-0 bg-transparent cursor-pointer hidden [align-self:flex-start] [padding:5px_0] [color:var(--td-brand-color)]", V(n)("template-library__back")]),
						onClick: t[11] ||= (e) => ae.value = !1
					}, P(V(M)("designer.templateLibrary.backToResults")), 3), V(C) ? (I(), U(E, { key: 0 }, [
						K("header", { class: D(["flex-none overflow-auto [max-height:35%]", V(n)("template-library__preview-header")]) }, [
							K("span", { class: D(["text-ink-dim text-compact", V(n)("template-library__eyebrow")]) }, P(V(M)("designer.templateLibrary.previewTitle")), 3),
							K("h4", { class: D(["wrap-anywhere [margin:6px_0] [font-size:17px]", V(n)("template-library__preview-name")]) }, P(V(C).name), 3),
							V(C).description ? (I(), U("p", {
								key: 0,
								class: D(["text-ink-dim text-xs [margin:0_0_10px]", V(n)("template-library__preview-description")])
							}, P(V(C).description), 3)) : F("", !0),
							K("div", {
								"data-component": "template-library__preview-meta",
								class: D(["flex flex-wrap gap-2 text-ink-dim text-compact", V(n)("template-library__preview-meta")])
							}, [
								xe.value ? (I(), U("span", nu, P(xe.value), 1)) : F("", !0),
								V(C).category ? (I(), U("span", ru, P(V(C).category), 1)) : F("", !0),
								Se.value ? (I(), U("span", iu, P(V(M)("designer.templateLibrary.pageCount", { count: Se.value.pageCount })), 1)) : F("", !0),
								Se.value ? (I(), U("span", au, P(V(M)("designer.templateLibrary.pageSize", {
									height: Se.value.pageSize.height,
									width: Se.value.pageSize.width
								})), 1)) : F("", !0)
							], 2)
						], 2),
						K("div", { class: D(["relative flex flex-1 min-h-0 overflow-hidden border border-edge bg-panel rounded-lg", V(n)("template-library__viewport")]) }, [g(K("iframe", {
							ref_key: "frameRef",
							ref: m,
							title: V(C).name,
							class: D(["w-full h-full border-0 [background:var(--color-canvas)]", V(n)("template-library__frame")]),
							tabindex: "-1",
							sandbox: "allow-same-origin allow-modals"
						}, null, 10, ou), [[jt, !V(_) && !V(y)]]), V(_) ? (I(), U("div", {
							key: 0,
							"data-component": "template-library__state",
							class: D(["flex flex-1 flex-col items-center justify-center gap-2 text-center", V(n)("template-library__state")]),
							role: "status"
						}, [G(Q, {
							"data-component": "template-library__spinner",
							name: "loop",
							class: D(V(n)("template-library__spinner"))
						}, null, 8, ["class"]), K("span", null, P(V(M)("designer.templateLibrary.previewLoading")), 1)], 2)) : V(y) ? (I(), U("div", {
							key: 1,
							"data-component": "template-library__state",
							class: D(["text-danger flex flex-1 flex-col items-center justify-center gap-2 text-center", [V(n)("template-library__state"), V(n)("template-library__state--error")]]),
							role: "alert"
						}, [K("span", null, P(V(M)("designer.templateLibrary.previewFailed")), 1), G(r, {
							variant: "outline",
							size: "small",
							onClick: V(x)
						}, {
							default: k(() => [L(P(V(M)("designer.templateLibrary.previewRetry")), 1)]),
							_: 1
						}, 8, ["onClick"])], 2)) : F("", !0)], 2),
						!V(_) && !V(y) && V(v) ? (I(), U("div", {
							key: 0,
							"data-component": "template-library__preview-controls",
							class: D(["flex flex-wrap items-center gap-2 text-ink-dim text-compact", V(n)("template-library__preview-controls")])
						}, [
							K("button", {
								type: "button",
								disabled: V(d) <= 1,
								onClick: t[12] ||= (e) => V(w)(V(d) - 1)
							}, P(V(M)("designer.templateLibrary.previousPage")), 9, su),
							K("span", null, P(V(d)) + " / " + P(V(v)), 1),
							K("button", {
								type: "button",
								disabled: V(d) >= V(v),
								onClick: t[13] ||= (e) => V(w)(V(d) + 1)
							}, P(V(M)("designer.templateLibrary.nextPage")), 9, cu),
							K("span", { class: D(["flex-1", V(n)("template-library__control-spacer")]) }, null, 2),
							K("button", {
								type: "button",
								"aria-label": V(M)("designer.templateLibrary.zoomOut"),
								onClick: t[14] ||= (e) => V(ee)(V(ne) / 1.2)
							}, " − ", 8, lu),
							K("span", null, P(Math.round(V(ne) * 100)) + "%", 1),
							K("button", {
								type: "button",
								"aria-label": V(M)("designer.templateLibrary.zoomIn"),
								onClick: t[15] ||= (e) => V(ee)(V(ne) * 1.2)
							}, " + ", 8, uu),
							K("button", {
								type: "button",
								"aria-pressed": V(p) === "page",
								onClick: t[16] ||= (e) => V(T)("page")
							}, P(V(M)("designer.templateLibrary.fitPage")), 9, du)
						], 2)) : F("", !0)
					], 64)) : (I(), U("div", {
						key: 1,
						"data-component": "template-library__state",
						class: D(["flex flex-1 flex-col items-center justify-center gap-2 text-center", V(n)("template-library__state")])
					}, [G(Q, {
						name: "template",
						class: D(["w-9 h-9 opacity-50", V(n)("template-library__empty-icon")])
					}, null, 8, ["class"]), K("p", null, P(V(M)("designer.templateLibrary.previewEmptyHint")), 1)], 2))], 10, tu)
				], 10, Xl)]),
				_: 1
			}, 8, ["visible", "title"]), oe.value ? (I(), z(V(pr), {
				key: 0,
				visible: !0,
				title: V(M)("designer.templateLibrary.applyConfirmButton"),
				width: 400,
				"confirm-btn": {
					content: V(M)("designer.templateLibrary.applyConfirmButton"),
					theme: "danger"
				},
				onConfirm: Ee,
				onCancel: t[18] ||= (e) => oe.value = !1,
				onClose: t[19] ||= (e) => oe.value = !1
			}, {
				default: k(() => [L(P(V(M)("designer.templateLibrary.dirtyWarning")), 1)]),
				_: 1
			}, 8, ["title", "confirm-btn"])) : F("", !0)], 64);
		};
	}
}), [["__scopeId", "data-v-597ff933"]]);
function pu(e, t, n, r) {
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
function mu(e, t, n) {
	if (n.id) {
		let r = pu(e, t, n, new AbortController().signal), i = n.input && r ? lr(r)?.element : r;
		return i && hu(i) ? i : void 0;
	}
	let r = t.ownerDocument, i = e.store(), a = n.selector;
	if (!a) return;
	let o = t;
	if (a.startsWith("$dialog")) {
		let e = [...r.querySelectorAll("[data-dialog-host][data-dialog-active=\"true\"] [data-dialog-panel]")].filter(hu).at(-1);
		if (!e) return;
		if (a = a.slice(7).trim(), !a) return e;
		o = e;
	} else a === "$page" ? a = `[data-page-surface="${i.scope.active.id}"]` : a === "$pageRow" ? a = `[data-page-row="${i.page.activeId}"]` : a === "$templateRow" ? a = `[data-template-id="${i.template.list.find((e) => !e.builtin)?.id}"]` : a === "$evenPage" ? a = `[data-page-surface="${i.template.editingTemplate?.evenPage?.id}"]` : (a.startsWith("[data-select-option]") || a.startsWith("[data-context-menu]") || a.startsWith("[data-command=")) && (o = r);
	let s = [...o.querySelectorAll(a)];
	return o === t && t.matches(a) && s.unshift(t), (n.input ? s.flatMap((e) => lr(e)?.element ?? []) : s).find((e) => hu(e) && (!n.text || e.textContent?.trim() === n.text));
}
function hu(e) {
	return e instanceof Element && e.isConnected && !e.closest("[data-dialog-host][data-dialog-active=\"false\"]") && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function gu(e, t) {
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
async function _u(e, t, n, r, i = 60) {
	let a = n.target.id ? e.guides.get(n.target.id) : void 0, o = {
		editor: e,
		params: n.target.params ?? {},
		root: t,
		signal: r
	};
	if (a && !mu(e, t, n.target)) {
		let s = a.ensureMounted;
		if (!pu(e, t, n.target, r)?.isConnected && s && await vu((e) => s({
			...o,
			signal: e
		}), r, i * 50) === void 0 && !r.aborted) throw new wt(M("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
		let c = a.ensureVisible;
		if (!r.aborted && !mu(e, t, n.target) && c && await vu((e) => c({
			...o,
			signal: e
		}), r, i * 50) === void 0 && !r.aborted) throw new wt(M("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
		if (!r.aborted) {
			await N();
			let s = a.waitForElement;
			if (!mu(e, t, n.target) && s) {
				let e = await vu((e) => s({
					...o,
					signal: e
				}), r, i * 50), t = n.target.input && e ? lr(e)?.element : e;
				if (t && hu(t)) return t.scrollIntoView({
					block: "nearest",
					inline: "nearest"
				}), t;
			}
		}
	}
	for (let a = 0; a < i; a += 1) {
		if (r.aborted) return;
		let i = mu(e, t, n.target);
		if (i) return i.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		}), i;
		await gu(50, r);
	}
	throw new wt(M("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
}
async function vu(e, t, n) {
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
async function yu(e, t = "") {
	let n = lr(e);
	if (!n || !n.editable()) throw new wt(M("designer.tutorialPlayback.inputUnavailable"), { code: "tutorial.input-unavailable" });
	let r = n.element;
	bu(r, !0), n.write(t), r.dispatchEvent(new Event("input", { bubbles: !0 })), r.dispatchEvent(new Event("change", { bubbles: !0 })), await N(), bu(r, !1);
}
function bu(e, t) {
	let [n, r] = t ? ["focus", "focusin"] : ["blur", "focusout"], i = !1, a = () => {
		i = !0;
	};
	e.addEventListener(n, a, { once: !0 }), t ? e.focus() : e.blur(), e.removeEventListener(n, a), i || (e.dispatchEvent(new FocusEvent(n)), e.dispatchEvent(new FocusEvent(r, { bubbles: !0 })));
}
function xu(e) {
	if (e.matches(":disabled, [aria-disabled=\"true\"]")) throw new wt(M("designer.tutorialPlayback.inputUnavailable"), { code: "tutorial.control-disabled" });
	let t = e.querySelector("input[type=\"checkbox\"]");
	t ? t.click() : e.click();
}
async function Su(e, t, n, r, i) {
	for (let a of n.inputs ?? []) {
		let o = await _u(e, t, {
			...n,
			target: a.target
		}, r, i);
		if (!o || r.aborted) return;
		a.value === void 0 ? (xu(o), await N()) : await yu(o, a.value);
	}
}
function Cu(e, t) {
	return e.store().element.find(t) !== null;
}
async function wu(e, t) {
	let { elementId: n } = t;
	if (t.command && !(n && Cu(e, n)) && await e.commands.execute(t.command, ...t.args?.(e) ?? []), n && Cu(e, n)) {
		await e.commands.execute("selection.set", [n]);
		let t = e.store().element.get(n);
		t && be(e.store(), t.type);
	}
}
async function Tu(e, t, n, r, i = {}) {
	let a = i.replay === !0, o = (e) => a ? Promise.resolve() : gu(e, r), s = await _u(e, t, n, r, a ? 20 : 60);
	if (s && !r.aborted && (await o(350), !r.aborted)) {
		if (n.action === "input") n.inputs ? await Su(e, t, n, r, a ? 20 : 60) : await yu(s, n.value);
		else if (n.action === "contextmenu") {
			let e = s.getBoundingClientRect();
			s.dispatchEvent(new MouseEvent("contextmenu", {
				bubbles: !0,
				button: 2,
				cancelable: !0,
				clientX: e.left + Math.min(e.width / 2, 50),
				clientY: e.top + Math.min(e.height / 2, 20)
			}));
		} else n.action === "click" ? xu(s) : n.action === "draw" ? (await o(650), r.aborted || await wu(e, n)) : n.action === "command" && !r.aborted && n.command && await e.commands.execute(n.command, ...n.args?.(e) ?? []);
		await N(), await o(300);
	}
}
async function Eu(e, t, n, r, i) {
	let a = n[r];
	if (!a) return;
	let o = e.store().ui;
	async function s(r, a) {
		for (let o = r; o < a && !i.aborted; o += 1) {
			let r = n[o];
			r.action !== "inspect" && await Tu(e, t, r, i, { replay: !0 });
		}
	}
	async function c() {
		o.closeDialog(), o.closeContextMenu(), await N();
	}
	async function l() {
		if (!(a.requires !== "template-edit" || e.store().template.editingTemplate)) {
			for (let [e, t] of n.entries()) t.provides === a.requires && await s(e, e + 1);
			await c();
		}
	}
	let u = n.findIndex((e) => e.group === a.group), d = a.target.id === "canvas.element" ? String(a.target.params?.id ?? "") : void 0, f = d ? n.findIndex((e) => e.elementId === d) : -1;
	if (await c(), await l(), d && f >= 0 && f < u && !Cu(e, d)) {
		let e = n[f].group, t = n.findIndex((t) => t.group === e), r = t;
		for (; n[r + 1]?.group === e;) r += 1;
		await s(t, r + 1), await c();
	}
	await s(u, r);
}
var Du = "[data-tutorial-transport], [data-tutorial-popup]", Ou = /* @__PURE__ */ "auxclick.click.dblclick.mousedown.mousemove.mouseup.pointerdown.pointermove.pointerup.touchend.touchmove.touchstart.beforeinput.compositionstart.compositionupdate.compositionend.input.change.copy.cut.keydown.keypress.keyup.paste.contextmenu.drag.dragstart.dragover.drop.selectstart.wheel".split(".");
function ku(e) {
	return e.composedPath().some((e) => e instanceof Element && e.closest(Du) !== null);
}
function Au(e, t) {
	let n = e.store().tutorial, r;
	function i(e) {
		if (n.phase !== "running") return;
		let t = (e.type === "input" || e.type === "change") && e.target instanceof Element && e.target.matches("input[type=\"checkbox\"], input[type=\"radio\"]");
		n.executing && (!e.isTrusted || t) || ku(e) || (e.preventDefault(), e.stopImmediatePropagation());
	}
	function a(e) {
		let t = e.defaultView;
		if (t && r !== t) {
			o(), r = t;
			for (let e of Ou) t.addEventListener(e, i, {
				capture: !0,
				passive: !1
			});
		}
	}
	function o() {
		for (let e of Ou) r?.removeEventListener(e, i, !0);
		r = void 0;
	}
	j(() => ({
		phase: n.phase,
		root: t()
	}), ({ phase: e, root: t }) => {
		e === "running" && t ? a(t.ownerDocument) : o();
	}, {
		flush: "sync",
		immediate: !0
	}), ve(o);
}
function ju(e, t) {
	let n = e.store().tutorial, r = B(), i = B({
		height: 0,
		left: 0,
		top: 0,
		width: 0
	}), a = new AbortController(), o = 0, s, c = 0, l = !1, u = {
		attempts: 0,
		index: -1
	}, d = H(() => ({
		height: `${i.value.height}px`,
		left: `${i.value.left}px`,
		top: `${i.value.top}px`,
		width: `${i.value.width}px`
	})), f = H(() => {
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
		let s = mu(e, a, o.target), u = s?.getBoundingClientRect();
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
		c ? e - c > 1200 && (c = 0, h().catch(T)) : c = e;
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
				await T(new wt(M("designer.tutorialPlayback.targetUnavailable", { action: e?.title ?? "" }), { code: "tutorial.target-unavailable" }));
			}
		} else await _(async (t) => {
			let a = n.operations[i];
			try {
				await _u(e, r, a, t, 20);
				return;
			} catch (e) {
				if (t.aborted || !(e instanceof wt) || e.code !== "tutorial.target-unavailable") throw e;
			}
			a.restore ? await g(t) : await Eu(e, r, n.operations, i, t), await _u(e, r, a, t, 20);
		});
	}
	async function g(t) {
		let r = n.operation;
		if (!r?.restore || t.aborted) return;
		let i = n.playing;
		n.setExecuting(!1), n.seek(n.current, !0), n.setExecuting(!0), await N(), t.aborted || n.phase !== "running" || (r.restore(e), await N(), n.setPlaying(i));
	}
	function _(e) {
		let t = a.signal;
		n.setExecuting(!0);
		let r = e(t).catch(async (e) => {
			t.aborted || await T(e);
		}).finally(() => {
			s === r && (s = void 0, n.setExecuting(!1));
		});
		return s = r, r;
	}
	async function v() {
		let r = t(), i = n.operation;
		if (!r || !i || n.executing || n.transition !== "idle" || n.phase !== "running") return;
		let a = n.current;
		await _(async (t) => {
			try {
				await Tu(e, r, i, t);
			} catch (a) {
				if (t.aborted || !(a instanceof wt) || a.code !== "tutorial.target-unavailable") throw a;
				i.restore ? await g(t) : await Eu(e, r, n.operations, n.current, t), await Tu(e, r, i, t);
			}
			!t.aborted && n.phase === "running" && n.current === a && n.next();
		});
	}
	async function y() {
		let e = ++o, t = a.signal;
		for (; n.playing && n.phase === "running" && !t.aborted && e === o && (await gu(n.interval, t), n.playing && !t.aborted && e === o);) await v();
	}
	function b(e) {
		n.transition === e && n.setTransition("idle");
	}
	async function x(r) {
		let i = t();
		if (!i || n.transition === "seeking" || n.phase !== "running" || !Number.isInteger(r) || r < 0 || r >= n.operations.length || r === n.current) return;
		n.setTransition("seeking"), n.setPlaying(!1), o += 1;
		let c = a.signal;
		a.abort();
		try {
			if (await s, a.signal !== c || n.phase !== "running" || (a = new AbortController(), n.seek(r), n.phase !== "running")) return;
			await _(async (t) => {
				if (await N(), t.aborted || n.phase !== "running") return;
				let a = n.operation;
				if (a?.restore) a.restore(e), await N();
				else for (let a of n.operations.slice(0, r)) {
					if (t.aborted) return;
					a.action !== "inspect" && (await Tu(e, i, a, t, { replay: !0 }), await gu(350, t));
				}
			});
		} catch (e) {
			await T(e);
		} finally {
			b("seeking");
		}
	}
	async function S() {
		if (n.setPlaying(!1), o += 1, s && n.transition === "idle") {
			n.setTransition("stopping");
			try {
				await s;
			} finally {
				b("stopping");
			}
		}
	}
	function C() {
		n.playing ? S().catch(T) : n.transition === "idle" && n.setPlaying(!0);
	}
	async function w() {
		await x(n.current - 1);
	}
	async function T(t) {
		n.setPlaying(!1), t instanceof wt && t.code === "tutorial.target-unavailable" && n.setUnavailable(n.operation?.title ?? ""), await e.errors.capture(t, { source: "tutorial.playback" });
	}
	return Au(e, t), Gr(p), j(() => n.current, () => {
		r.value = void 0;
	}, { flush: "sync" }), j(() => n.playing, (e) => {
		e ? y().catch(T) : o += 1;
	}, { immediate: !0 }), j(() => n.phase, (e) => {
		a.abort(), a = new AbortController(), o += 1, e !== "running" && (n.setPlaying(!1), n.setTransition("idle"));
	}, { flush: "sync" }), ve(() => {
		a.abort(), n.setPlaying(!1);
	}), {
		demonstrate: v,
		drawingStyle: f,
		pause: S,
		previous: w,
		ringStyle: d,
		seek: x,
		target: r,
		togglePlaying: C
	};
}
var Mu = ["data-right"], Nu = ["data-active"], Pu = ["aria-busy", "aria-label"], Fu = {
	key: 0,
	role: "alert"
}, Iu = /* @__PURE__ */ R({
	__name: "tutorial-dialog",
	setup(e) {
		let t = J(), n = oe(Mt, void 0), r = Z(), i = r.store().tutorial, a = B(), o = B(), c = B(), l = On(c), u = Rt(), d = ju(r, () => a.value?.closest("[data-designer-shell]") ?? void 0), f = H(() => {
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
		}), p = H(() => i.operations.map((e, t) => ({
			label: M("designer.tutorialPlayback.stepOption", {
				description: e.body,
				number: t + 1,
				title: e.title
			}),
			value: t
		}))), m = H(() => [
			{
				label: M("designer.tutorialPlayback.slow"),
				value: 2400
			},
			{
				label: M("designer.tutorialPlayback.normal"),
				value: 1200
			},
			{
				label: M("designer.tutorialPlayback.fast"),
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
		return j([
			d.ringStyle,
			f,
			() => d.target.value
		], async () => {
			await N(), o.value?.getPopper?.()?.setOptions({ modifiers: f.value.modifiers }), o.value?.update?.();
		}, { flush: "post" }), (e, r) => {
			let l = vr, u = Zt, x = fr, S = Nn;
			return I(), U("div", {
				ref_key: "host",
				ref: a,
				class: D(V(t)("tutorial-guide"))
			}, [
				G(V(pr), {
					visible: V(i).phase === "list",
					title: V(M)("designer.tutorial.menuItem"),
					width: 520,
					"confirm-btn": V(M)("designer.tutorial.start"),
					onConfirm: r[0] ||= (e) => _("tutorial.start", "delivery"),
					onCancel: r[1] ||= (e) => V(i).close(),
					onClose: r[2] ||= (e) => V(i).close()
				}, {
					default: k(() => [K("p", {
						"data-component": "tutorial-guide__intro",
						class: D(V(t)("tutorial-guide__intro"))
					}, P(V(M)("designer.tutorial.intro")), 3)]),
					_: 1
				}, 8, [
					"visible",
					"title",
					"confirm-btn"
				]),
				V(i).phase === "running" && V(i).transition !== "seeking" && V(d).target.value ? (I(), z(u, {
					key: V(i).current,
					ref_key: "popup",
					ref: o,
					visible: !0,
					"trigger-element": "[data-tutorial-focus]",
					placement: "bottom-left",
					attach: V(n) ?? "body",
					"overlay-class-name": V(t)("tutorial-guide__popup"),
					"popper-options": f.value,
					"z-index": 20003
				}, {
					content: k(() => [K("div", {
						"data-component": "tutorial-guide__popup",
						"data-part": "tutorial-guide__content",
						class: D(V(t)("tutorial-guide__content")),
						"data-tutorial-popup": "",
						"data-menu-keep-open": "",
						onKeydown: r[6] ||= q(() => {}, ["stop"]),
						onKeypress: r[7] ||= q(() => {}, ["stop"]),
						onKeyup: r[8] ||= q(() => {}, ["stop"])
					}, [
						K("strong", null, P(V(i).operation?.title), 1),
						K("p", null, P(V(i).operation?.body), 1),
						K("div", {
							"data-component": "tutorial-guide__actions",
							class: D(V(t)("tutorial-guide__actions"))
						}, [
							G(l, {
								variant: "text",
								onClick: v
							}, {
								default: k(() => [L(P(V(M)("designer.tutorial.exit")), 1)]),
								_: 1
							}),
							G(l, {
								variant: "outline",
								"aria-pressed": V(i).playing,
								loading: V(i).transition === "stopping",
								disabled: V(i).transition !== "idle",
								onClick: r[3] ||= (e) => V(d).togglePlaying()
							}, {
								default: k(() => [L(P(V(M)(V(i).playing ? "designer.tutorialPlayback.pause" : "designer.tutorialPlayback.play")), 1)]),
								_: 1
							}, 8, [
								"aria-pressed",
								"loading",
								"disabled"
							]),
							G(l, {
								variant: "outline",
								disabled: V(i).current === 0 || V(i).transition !== "idle",
								onClick: r[4] ||= (e) => V(d).previous()
							}, {
								default: k(() => [L(P(V(M)("designer.tutorialPlayback.previous")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							G(l, {
								loading: V(i).executing || V(i).transition !== "idle",
								onClick: r[5] ||= (e) => V(d).demonstrate()
							}, {
								default: k(() => [L(P(V(M)("designer.tutorialPlayback.demonstrate")), 1)]),
								_: 1
							}, 8, ["loading"])
						], 2)
					], 34)]),
					_: 1
				}, 8, [
					"attach",
					"overlay-class-name",
					"popper-options"
				])) : F("", !0),
				(I(), z(xe, { to: V(n)?.() ?? "body" }, [V(i).phase === "running" ? (I(), U(E, { key: 0 }, [
					K("div", {
						"data-component": "tutorial-guide__shield",
						class: D(V(t)("tutorial-guide__shield")),
						"data-menu-keep-open": "",
						"aria-hidden": "true"
					}, null, 2),
					V(d).target.value ? (I(), U("div", {
						key: V(i).current,
						"data-component": "tutorial-guide__focus",
						class: D(V(t)("tutorial-guide__focus")),
						"data-tutorial-focus": "",
						style: s(V(d).ringStyle.value),
						"aria-hidden": "true"
					}, [K("span", {
						"data-component": "tutorial-guide__pulse",
						"data-right": V(i).operation?.action === "contextmenu",
						class: D([V(t)("tutorial-guide__pulse"), { [V(t)("tutorial-guide__pulse--right")]: V(i).operation?.action === "contextmenu" }])
					}, null, 10, Mu), K("span", {
						"data-component": "tutorial-guide__gesture",
						class: D(V(t)("tutorial-guide__gesture"))
					}, P(V(M)(`designer.tutorialPlayback.${V(i).operation?.action}Gesture`)), 3)], 6)) : F("", !0),
					V(i).operation?.drawing && V(d).target.value ? (I(), U("div", {
						key: 1,
						"data-component": "tutorial-guide__drawing",
						"data-active": V(i).executing,
						class: D([V(t)("tutorial-guide__drawing"), { [V(t)("tutorial-guide__drawing--active")]: V(i).executing }]),
						style: s(V(d).drawingStyle.value),
						"aria-hidden": "true"
					}, [(I(), U("svg", {
						"data-component": "tutorial-guide__cursor",
						class: D(V(t)("tutorial-guide__cursor")),
						width: "24",
						height: "28",
						viewBox: "0 0 24 28"
					}, [...r[18] ||= [K("path", {
						d: "M2 2 21 17 12 18 8 26Z",
						fill: "currentColor",
						stroke: "var(--color-handle)",
						"stroke-width": "2"
					}, null, -1)]], 2))], 14, Nu)) : F("", !0),
					K("div", {
						ref_key: "transport",
						ref: c,
						"data-component": "tutorial-guide__transport",
						class: D(V(t)("tutorial-guide__transport")),
						"data-tutorial-transport": "",
						"data-menu-keep-open": "",
						role: "region",
						"aria-busy": V(i).executing || V(i).transition !== "idle",
						"aria-label": V(M)("designer.tutorialPlayback.transportLabel"),
						onKeydown: r[13] ||= q(() => {}, ["stop"]),
						onKeypress: r[14] ||= q(() => {}, ["stop"]),
						onKeyup: r[15] ||= q(() => {}, ["stop"])
					}, [
						V(i).unavailable ? (I(), U("span", Fu, P(V(M)("designer.tutorialPlayback.targetUnavailable", { action: V(i).unavailable })), 1)) : F("", !0),
						K("strong", null, P(V(i).course ? V(st)(V(i).course.id, "title") : ""), 1),
						K("span", null, P(V(M)("designer.tutorialPlayback.progress", {
							current: V(i).current + 1,
							total: V(i).operations.length
						})), 1),
						r[19] ||= K("div", { "data-tutorial-step-options": "" }, null, -1),
						G(S, {
							loading: V(i).transition === "seeking",
							size: "small"
						}, {
							default: k(() => [G(x, {
								"data-component": "tutorial-guide__step-select",
								class: D(V(t)("tutorial-guide__step-select")),
								value: V(i).current,
								options: p.value,
								"popup-props": g,
								"data-tutorial-step-select": "",
								disabled: V(i).transition === "seeking",
								"aria-label": V(M)("designer.tutorialPlayback.jumpToStep"),
								onFocus: r[9] ||= (e) => V(d).pause(),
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
						G(l, {
							variant: "outline",
							"aria-pressed": V(i).playing,
							loading: V(i).transition === "stopping",
							disabled: V(i).transition === "seeking",
							onClick: r[10] ||= (e) => V(d).togglePlaying()
						}, {
							default: k(() => [L(P(V(M)(V(i).playing ? "designer.tutorialPlayback.pause" : "designer.tutorialPlayback.play")), 1)]),
							_: 1
						}, 8, [
							"aria-pressed",
							"loading",
							"disabled"
						]),
						G(l, {
							variant: "outline",
							disabled: V(i).current === 0 || V(i).transition !== "idle",
							onClick: r[11] ||= (e) => V(d).previous()
						}, {
							default: k(() => [L(P(V(M)("designer.tutorialPlayback.previous")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						G(l, {
							variant: "outline",
							loading: V(i).executing || V(i).transition !== "idle",
							onClick: r[12] ||= (e) => V(d).demonstrate()
						}, {
							default: k(() => [L(P(V(M)(V(i).unavailable ? "designer.tutorialPlayback.retry" : "designer.tutorialPlayback.demonstrate")), 1)]),
							_: 1
						}, 8, ["loading"]),
						G(x, {
							"data-component": "tutorial-guide__speed-select",
							class: D(V(t)("tutorial-guide__speed-select")),
							value: V(i).interval,
							options: m.value,
							"popup-props": h,
							"aria-label": V(M)("designer.tutorialPlayback.speed"),
							onChange: y
						}, null, 8, [
							"class",
							"value",
							"options",
							"aria-label"
						]),
						K("button", { onClick: v }, P(V(M)("designer.tutorial.exit")), 1)
					], 42, Pu)
				], 64)) : F("", !0)], 8, ["to"])),
				G(V(pr), {
					visible: V(i).phase === "finish",
					title: V(M)("designer.tutorial.resultTitle"),
					"close-on-esc-keydown": !1,
					"before-close": () => !1,
					"confirm-btn": V(M)("designer.tutorial.keep"),
					"cancel-btn": V(M)("designer.tutorial.restore"),
					onConfirm: r[16] ||= (e) => _("tutorial.finish", !0),
					onCancel: r[17] ||= (e) => _("tutorial.finish", !1)
				}, {
					default: k(() => [K("p", null, P(V(M)("designer.tutorial.resultBody")), 1)]),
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
}), Lu = { class: "flex h-7 shrink-0 flex-nowrap items-center border-t border-edge bg-panel pl-3 pr-2 text-compact text-ink-dim" }, Ru = { class: "flex min-w-0 flex-1 flex-nowrap items-center gap-4 overflow-hidden whitespace-nowrap" }, zu = { class: "flex shrink-0 items-center gap-2" }, Bu = { class: "text-ink-dim/70" }, Vu = { class: "w-14 tabular-nums" }, Hu = { class: "text-ink-dim/70" }, Uu = { class: "w-14 tabular-nums" }, Wu = { class: "text-ink-dim/60" }, Gu = ["title"], Ku = { class: "w-16 tabular-nums" }, qu = { class: "flex shrink-0 items-center gap-1" }, Ju = { class: "text-accent" }, Yu = { key: 1 }, Xu = ["title"], Zu = { class: "text-ink-dim/70" }, Qu = /* @__PURE__ */ R({
	__name: "info-bar",
	emits: ["fit"],
	setup(e, { emit: t }) {
		let n = t, { onVisibleChange: r, popupProps: i } = Ir({}, "popup"), a = Z().store(), { commands: o } = Z(), s = H({
			get: function() {
				return a.view.settings.pageLayoutMode;
			},
			set: function(e) {
				o.dispatch(`view.pageLayout.${e}`);
			}
		}), c = H(() => a.page.activeIndex), l = H(() => {
			let e = a.view.cursorContent, t = e && a.view.toLocal(a.page.activeId, e);
			return t ? {
				x: t.x,
				y: t.y
			} : {
				x: null,
				y: null
			};
		}), d = H(() => {
			let e = a.selection.bounds;
			if (!e || a.selection.nodes.length === 0) return {
				key: "designer.infoBar.unavailableValue",
				parameters: {}
			};
			if (a.selection.nodes.length === 1) {
				let e = a.selection.nodes[0];
				return u(e) && e.points && e.points.length >= 2 ? {
					key: "designer.infoBar.lineLength",
					parameters: { length: p(e.points).toFixed(1) }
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
					count: a.selection.nodes.length,
					height: e.height.toFixed(0),
					width: e.width.toFixed(0)
				}
			};
		}), m = H(() => [
			{
				label: M("designer.infoBar.verticalLayoutOption"),
				value: "vertical"
			},
			{
				label: M("designer.infoBar.horizontalLayoutOption"),
				value: "horizontal"
			},
			{
				label: M("designer.infoBar.gridLayoutOption"),
				value: "grid"
			}
		]), h = H(() => [
			{
				id: "zoom-out",
				onClick: _,
				shape: "square",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "minus"
				})] },
				title: M("designer.infoBar.zoomOutTitle"),
				variant: "outline"
			},
			{
				class: "min-w-20 tabular-nums text-center hover:text-ink",
				id: "zoom-reset",
				onClick: v,
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "zoom"
				})] },
				text: M("designer.infoBar.zoomPercentage", { percent: Math.round(a.view.zoom * 100) }),
				title: M("designer.infoBar.resetZoomTitle"),
				variant: "outline"
			},
			{
				id: "zoom-in",
				onClick: g,
				shape: "square",
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "plus"
				})] },
				title: M("designer.infoBar.zoomInTitle"),
				variant: "outline"
			},
			{
				id: "zoom-fit",
				onClick: function() {
					n("fit");
				},
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "fit"
				})] },
				text: M("designer.infoBar.fitToWindowButton"),
				title: M("designer.infoBar.fitToWindowTitle"),
				variant: "outline"
			},
			{
				id: "zoom-actual",
				onClick: v,
				slots: { icon: () => [f(Q, {
					class: "h-3.5 w-3.5",
					name: "zoom"
				})] },
				text: M("designer.infoBar.actualSizeButton"),
				title: M("designer.infoBar.actualSizeTitle"),
				variant: "outline"
			}
		]);
		function g() {
			o.dispatch("view.zoomIn");
		}
		function _() {
			o.dispatch("view.zoomOut");
		}
		function v() {
			o.dispatch("view.zoomActual");
		}
		return (e, t) => {
			let n = fr;
			return I(), U("footer", Lu, [
				K("div", Ru, [
					K("div", zu, [
						K("span", Bu, P(V(M)("designer.infoBar.xLabel")), 1),
						K("span", Vu, P(l.value.x === null ? V(M)("designer.infoBar.unavailableValue") : l.value.x.toFixed(1)), 1),
						K("span", Hu, P(V(M)("designer.infoBar.yLabel")), 1),
						K("span", Uu, P(l.value.y === null ? V(M)("designer.infoBar.unavailableValue") : l.value.y.toFixed(1)), 1),
						K("span", Wu, P(V(M)("designer.infoBar.distanceUnit")), 1)
					]),
					t[1] ||= K("div", { class: "h-3.5 w-px shrink-0 bg-edge" }, null, -1),
					K("div", {
						class: "flex shrink-0 items-center gap-2",
						title: V(M)("designer.infoBar.selectionDimensionsTitle")
					}, [K("span", Ku, P(V(M)(d.value.key, d.value.parameters)), 1)], 8, Gu),
					t[2] ||= K("div", { class: "h-3.5 w-px shrink-0 bg-edge" }, null, -1),
					K("div", qu, [V(a).template.editingTemplate ? (I(), U(E, { key: 0 }, [G(Q, {
						name: "template",
						class: "h-3.5 w-3.5 text-accent"
					}), K("span", Ju, P(V(M)("designer.infoBar.templateEditing", { templateName: V(a).template.editingTemplate.name })), 1)], 64)) : (I(), U("span", Yu, P(V(M)("designer.infoBar.pageProgress", {
						pageNumber: c.value + 1,
						pageCount: V(a).document.data.pages.length
					})), 1))])
				]),
				K("label", {
					class: "ml-2 flex shrink-0 items-center gap-1.5",
					title: V(M)("designer.infoBar.pageLayoutTitle")
				}, [K("span", Zu, P(V(M)("designer.infoBar.pageLayoutLabel")), 1), G(n, {
					modelValue: s.value,
					"onUpdate:modelValue": t[0] ||= (e) => s.value = e,
					"popup-props": V(i),
					class: "!w-20",
					options: m.value,
					onPopupVisibleChange: V(r)
				}, null, 8, [
					"modelValue",
					"popup-props",
					"options",
					"onPopupVisibleChange"
				])], 8, Xu),
				t[3] ||= K("div", { class: "mx-2 h-3.5 w-px shrink-0 bg-edge" }, null, -1),
				G(V(kn), {
					class: "shrink-0",
					actions: h.value,
					gap: 1,
					wrap: !1,
					size: "small"
				}, null, 8, ["actions"])
			]);
		};
	}
}), $u = ["data-collapsed", "data-dock-group"], ed = [
	"data-active",
	"data-dock-tab",
	"title",
	"aria-label",
	"aria-selected",
	"aria-expanded",
	"tabindex",
	"onPointerdown",
	"onClick"
], td = ["data-panel-popout"], nd = ["role"], rd = [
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
], id = ["title"], ad = [
	"id",
	"role",
	"aria-labelledby"
], od = /*#__PURE__*/ tn(/* @__PURE__ */ R({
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
		let t = J(), n = e, r = Z(), i = r.store().panel, a = B(null), { height: c, width: u } = Rt(), d = H(() => n.group.panelIds.flatMap((e) => {
			let t = i.definitions[e];
			return t ? [t] : [];
		})), f = H(() => d.value.some((e) => e.id === n.group.activeId) ? n.group.activeId : d.value[0]?.id), p = H(() => !n.collapsed && n.group.collapsed === !0), m = H(() => d.value.find((e) => e.id === f.value)?.sectionTitle?.()), h = H(() => n.collapsed && i.openGroupId === n.group.id), _ = H(() => {
			if (!h.value || !a.value) return {};
			let e = a.value.getBoundingClientRect(), t = Math.min(n.column.width, u.value - 16), r = Math.min(540, c.value - 48), i = e.left - t;
			return i < 8 && (i = Math.min(e.right, u.value - t - 8)), {
				height: `${r}px`,
				left: `${Math.max(8, i)}px`,
				top: `${Math.max(8, Math.min(e.top, c.value - r - 8))}px`,
				width: `${t}px`
			};
		});
		Or([{
			run: v,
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
			target: a
		});
		function v(e) {
			let t = d.value.findIndex((e) => e.id === f.value), r = t;
			r = e.key === "Home" ? 0 : e.key === "End" ? d.value.length - 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (t + d.value.length - 1) % d.value.length : (t + 1) % d.value.length;
			let o = d.value[r];
			if (!o) return;
			i.activate(n.group.id, o.id, n.collapsed && !h.value);
			let s = a.value?.querySelectorAll("[role=\"tab\"][data-dock-tab]");
			Array.from(s ?? []).find((e) => e.dataset.dockTab === o.id && e.offsetParent !== null)?.focus();
		}
		function y(e) {
			i.activate(n.group.id, e, n.collapsed);
		}
		function b(e, t) {
			n.interactions.startDrag(e, {
				columnId: n.column.id,
				groupId: n.group.id,
				panelId: t
			});
		}
		function x(e) {
			n.interactions.startDrag(e, {
				columnId: n.column.id,
				groupId: n.group.id
			});
		}
		function S(e) {
			!n.collapsed && d.value.length === 1 ? i.toggleGroup(n.column.id, n.group.id) : i.activate(n.group.id, e);
		}
		function C() {
			i.movePanels({
				columnId: n.column.id,
				groupId: n.group.id
			}, { placement: "after" });
		}
		return (n, c) => d.value.length ? (I(), U("section", o({ key: 0 }, n.$attrs, {
			ref_key: "root",
			ref: a,
			"data-component": "panel-group",
			"data-collapsed": e.collapsed,
			class: ["flex flex-col min-w-0 overflow-hidden", [V(t)("panel-group"), e.collapsed ? [V(t)("panel-group--collapsed")] : "min-h-9 rounded-md border border-edge"]],
			"data-dock-group": e.group.id
		}), [e.collapsed ? (I(), U("div", {
			key: 0,
			class: D(["flex flex-col", V(t)("panel-group__rail")]),
			role: "tablist",
			"aria-orientation": "vertical"
		}, [(I(!0), U(E, null, W(d.value, (n) => (I(), U("button", {
			key: n.id,
			"data-component": "panel-group__rail-tab",
			"data-active": h.value && f.value === n.id,
			class: D(["flex items-center gap-2 shrink-0 cursor-pointer text-left text-ink-dim h-8.5 [padding:0_8px] border border-transparent hover:bg-panel-3 hover:text-navigation-hover-ink", [V(t)("panel-group__rail-tab"), { [V(t)("panel-group__rail-tab--active")]: h.value && f.value === n.id }]]),
			type: "button",
			role: "tab",
			"data-dock-tab": n.id,
			title: n.title(),
			"aria-label": n.title(),
			"aria-selected": h.value && f.value === n.id,
			"aria-expanded": h.value && f.value === n.id,
			tabindex: f.value === n.id ? 0 : -1,
			onPointerdown: q((e) => b(e, n.id), ["stop"]),
			onClick: (e) => y(n.id)
		}, [G(Q, {
			name: n.icon,
			class: "h-4 w-4 shrink-0"
		}, null, 8, ["name"]), e.iconsOnly ? F("", !0) : (I(), U("span", {
			key: 0,
			"data-test-part": "panel-group__label",
			class: D(["overflow-hidden whitespace-nowrap text-ellipsis", V(t)("panel-group__label")])
		}, P(n.title()), 3))], 42, ed))), 128))], 2)) : F("", !0), !e.collapsed || h.value ? (I(), U("div", {
			key: 1,
			"data-component": "panel-group__surface",
			class: D(["flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden bg-panel", [V(t)("panel-group__surface"), { [V(t)("panel-group__surface--popout")]: e.collapsed }]]),
			style: s(e.collapsed ? _.value : void 0),
			"data-panel-surface": "",
			"data-panel-popout": e.collapsed
		}, [K("header", {
			"data-test-part": "panel-group__header",
			class: D(["flex items-center h-8.5 shrink-0 bg-panel-2 border-b border-edge cursor-move", V(t)("panel-group__header")]),
			"data-panel-header": "",
			onPointerdown: q(x, ["self"])
		}, [
			K("div", {
				"data-component": "panel-group__tabs",
				class: D(["flex min-w-0 overflow-x-auto [align-self:stretch]", [V(t)("panel-group__tabs"), !e.collapsed && d.value.length === 1 ? "flex-1" : "gap-0.5 p-0.5"]]),
				role: e.collapsed || d.value.length > 1 ? "tablist" : void 0
			}, [(I(!0), U(E, null, W(d.value, (n) => (I(), U("button", {
				id: `panel-tab-${e.group.id}-${n.id}`,
				key: n.id,
				"data-component": "panel-group__tab",
				"data-active": f.value === n.id,
				type: "button",
				role: e.collapsed || d.value.length > 1 ? "tab" : void 0,
				class: D(["flex items-center gap-1.5 shrink-0 cursor-pointer px-2 text-xs text-ink-dim hover:bg-panel-3 hover:text-navigation-hover-ink", [V(t)("panel-group__tab"), {
					[V(t)("panel-group__tab--active")]: f.value === n.id,
					"flex-1": !e.collapsed && d.value.length === 1,
					"rounded border border-transparent": e.collapsed || d.value.length > 1
				}]]),
				"aria-expanded": e.collapsed || d.value.length > 1 ? void 0 : !p.value,
				"data-dock-tab": n.id,
				title: !e.collapsed && d.value.length === 1 ? m.value ?? n.title() : n.title(),
				"aria-selected": e.collapsed || d.value.length > 1 ? f.value === n.id : void 0,
				"aria-controls": `panel-content-${e.group.id}-${n.id}`,
				tabindex: f.value === n.id ? 0 : -1,
				onPointerdown: q((e) => b(e, n.id), ["stop"]),
				onClick: (e) => S(n.id)
			}, [
				!e.collapsed && d.value.length === 1 ? (I(), z(Q, {
					key: 0,
					name: "chevron-down",
					class: D(["size-3 shrink-0 text-ink-dim", { "-rotate-90": p.value }])
				}, null, 8, ["class"])) : F("", !0),
				G(Q, {
					name: n.icon,
					class: "size-4 shrink-0 text-ink-dim"
				}, null, 8, ["name"]),
				L(" " + P(!e.collapsed && d.value.length === 1 ? m.value ?? n.title() : n.title()), 1)
			], 42, rd))), 128))], 10, nd),
			K("div", {
				"data-test-part": "panel-group__grip",
				class: D(["flex items-center justify-end min-w-6 pr-1.5 h-full text-ink-dim", [V(t)("panel-group__grip"), { "flex-1": e.collapsed || d.value.length > 1 }]]),
				title: V(M)("designer.panelDock.moveGroupTitle"),
				onPointerdown: x
			}, [G(Q, {
				name: "drag",
				class: "h-3 w-3"
			})], 42, id),
			!e.collapsed && d.value.length > 1 ? (I(), z(Yt, {
				key: 0,
				icon: p.value ? "chevron-right" : "chevron-down",
				label: V(M)(p.value ? "designer.panelFrame.expandTitle" : "designer.panelFrame.collapseTitle"),
				"aria-expanded": !p.value,
				onClick: c[0] ||= (t) => V(i).toggleGroup(e.column.id, e.group.id)
			}, null, 8, [
				"icon",
				"label",
				"aria-expanded"
			])) : F("", !0),
			e.column.floating ? (I(), z(Yt, {
				key: 1,
				icon: "panel-dock",
				label: V(M)("designer.panelFrame.dockTitle"),
				onClick: C
			}, null, 8, ["label"])) : F("", !0),
			e.collapsed ? (I(), z(Yt, {
				key: 2,
				icon: "close",
				label: V(M)("designer.panelDock.closeTitle"),
				onClick: V(i).closePopout
			}, null, 8, ["label", "onClick"])) : F("", !0)
		], 34), (I(!0), U(E, null, W(d.value, (n) => g((I(), U("div", {
			key: n.id,
			id: `panel-content-${e.group.id}-${n.id}`,
			class: D(["flex flex-1 min-h-0 min-w-0 overflow-hidden", V(t)("panel-group__content")]),
			role: e.collapsed || d.value.length > 1 ? "tabpanel" : "region",
			"aria-labelledby": `panel-tab-${e.group.id}-${n.id}`
		}, [G(V(Sr), { runtime: V(r).errors }, {
			fallback: k(({ error: e, reset: t }) => [G(Fr, {
				detail: V(l)(e),
				title: V(M)("designer.designerShell.panelRenderFailed"),
				onRetry: t
			}, null, 8, [
				"detail",
				"title",
				"onRetry"
			])]),
			default: k(() => [(I(), z(_t(n.component)))]),
			_: 2
		}, 1032, ["runtime"])], 10, ad)), [[jt, !p.value && f.value === n.id]])), 128))], 14, td)) : F("", !0)], 16, $u)) : F("", !0);
	}
}), [["__scopeId", "data-v-9a49d3bb"]]), sd = [
	"data-floating",
	"data-dock-column",
	"data-dock-collapsed"
], cd = ["title"], ld = { class: "ml-2 truncate text-xs font-semibold text-ink" }, ud = [
	"title",
	"aria-label",
	"aria-expanded"
], dd = [
	"aria-label",
	"title",
	"onPointerdown",
	"onDblclick"
], fd = ["aria-label", "title"], pd = ["title"], md = /*#__PURE__*/ tn(/* @__PURE__ */ R({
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
		let t = J(), n = e, { commands: r, store: i } = Z(), { panel: a } = i(), c = H(() => n.column.groups.filter((e) => e.panelIds.some((e) => !!a.definitions[e]))), l = H(() => c.value.filter((e) => !e.collapsed)), u = H(() => l.value.some((e) => e.height === void 0 && !f(e))), d = H(() => l.value.every(f));
		function f(e) {
			return !n.sectionPreview && e.height === void 0 && c.value.length > 1 && e.panelIds.every((e) => {
				let t = a.definitions[e];
				return !t || t.sizing === "content";
			});
		}
		function p(e) {
			if (!n.collapsed) return e.collapsed ? "0 0 auto" : n.sectionPreview || l.value.length === 1 ? "1 0 0px" : e.height === void 0 ? f(e) ? d.value ? "1 1 auto" : "0 1 auto" : `${e.weight} 1 0px` : `${+!u.value} 1 ${e.height}px`;
		}
		function m(e) {
			n.interactions.startDrag(e, { columnId: n.column.id });
		}
		function h(e) {
			let t = e.clientX, r = n.width;
			n.interactions.startResize(e, (e) => {
				a.resizeColumn(n.column.id, r + t - e.clientX, n.collapsed);
			});
		}
		function _() {
			a.resizeColumn(n.column.id, n.collapsed ? 112 : 320, n.collapsed), a.persist();
		}
		function v(e, t) {
			let r = e.currentTarget, i = r.previousElementSibling?.getBoundingClientRect(), o = y(t);
			if (!i || !o) return;
			let s = Array.from(r.parentElement?.children ?? []).find((e) => e.getAttribute("data-dock-group") === o.id)?.getBoundingClientRect();
			if (!s) return;
			let c = e.clientY, l = Math.round(i.height + s.height), u = Math.min(120, Math.floor(i.height)), d = Math.min(120, Math.floor(s.height));
			n.interactions.startResize(e, (e) => {
				let r = i.height + e.clientY - c, s = Ze(Math.round(r), u, l - d);
				a.resizeGroups(n.column.id, {
					[t.id]: s,
					[o.id]: l - s
				});
			});
		}
		function y(e) {
			let t = l.value.indexOf(e);
			return l.value[t + 1] ?? l.value[t - 1];
		}
		function b(e) {
			let t = y(e), r = { [e.id]: null };
			t && (r[t.id] = null), a.resizeGroups(n.column.id, r), a.persist();
		}
		function x(e) {
			let t = e.clientX, r = e.clientY, i = n.column.width, o = n.column.height;
			n.interactions.startResize(e, (e) => {
				a.resizeFloating(n.column.id, i + e.clientX - t, o + e.clientY - r);
			});
		}
		function S() {
			a.toggleColumn(n.column.id);
		}
		function C() {
			n.column.floating && a.bringToFront(n.column.id);
		}
		return (n, i) => c.value.length ? (I(), U("aside", o({
			key: 0,
			"data-test-part": "panel-column"
		}, n.$attrs, {
			"data-component": "panel-column",
			"data-floating": e.column.floating,
			class: ["relative flex flex-col shrink-0 min-h-0 h-full border-l border-edge bg-panel", [V(t)("panel-column"), {
				[V(t)("panel-column--collapsed")]: e.collapsed,
				[V(t)("panel-column--floating")]: e.column.floating
			}]],
			style: { width: `${e.width}px` },
			"data-dock-column": e.column.id,
			"data-dock-collapsed": e.collapsed,
			onPointerdownCapture: C
		}), [
			e.sectionPreview ? F("", !0) : (I(), U("div", {
				key: 0,
				"data-test-part": "panel-column__bar",
				class: D(["flex items-center shrink-0 bg-panel border-b border-edge cursor-move", [V(t)("panel-column__bar"), e.collapsed ? "h-4.5" : "h-10 px-2 gap-1"]]),
				onPointerdown: q(m, ["self"])
			}, [
				K("div", {
					"data-test-part": "panel-column__grip",
					class: D(["flex items-center flex-1 h-full min-w-0 text-ink-dim pl-1.5", V(t)("panel-column__grip")]),
					title: V(M)("designer.panelDock.moveColumnTitle"),
					onPointerdown: m
				}, [e.collapsed ? (I(), z(Q, {
					key: 1,
					name: "drag",
					class: "h-3 w-3"
				})) : (I(), U(E, { key: 0 }, [G(Q, {
					name: "grid",
					class: "h-4 w-4 shrink-0 text-accent"
				}), K("span", ld, P(V(M)("designer.controlPanel.panelTitle")), 1)], 64))], 42, cd),
				e.collapsed ? F("", !0) : g((I(), z(Yt, {
					key: 0,
					icon: "template",
					label: V(M)("designer.templateLibrary.menuItem"),
					onClick: i[0] ||= (e) => V(r).dispatch("file.templateLibrary")
				}, null, 8, ["label"])), [[jt, V(r).has("file.templateLibrary")]]),
				K("button", {
					"data-component": "panel-column__toggle",
					class: D(["flex items-center justify-center shrink-0 cursor-pointer rounded-sm hover:bg-panel-3", [V(t)("panel-column__toggle"), e.collapsed ? "h-4.25 w-6.25" : "size-7 text-ink-dim"]]),
					type: "button",
					title: e.collapsed ? V(M)("designer.panelDock.expandColumnTitle") : V(M)("designer.panelDock.collapseColumnTitle"),
					"aria-label": e.collapsed ? V(M)("designer.panelDock.expandColumnTitle") : V(M)("designer.panelDock.collapseColumnTitle"),
					"aria-expanded": !e.collapsed,
					onClick: S
				}, [G(Q, {
					name: "chevron-right",
					class: D(["h-3 w-3", { "rotate-180": e.collapsed }])
				}, null, 8, ["class"]), G(Q, {
					name: "chevron-right",
					class: D(["-ml-2 h-3 w-3", { "rotate-180": e.collapsed }])
				}, null, 8, ["class"])], 10, ud)
			], 34)),
			K("div", {
				"data-component": "panel-column__groups",
				class: D(["flex flex-col flex-1 min-h-0 overflow-y-auto", [V(t)("panel-column__groups"), { "gap-0.5 bg-app p-1.5": !e.collapsed && !e.sectionPreview }]])
			}, [(I(!0), U(E, null, W(c.value, (n) => (I(), U(E, { key: n.id }, [G(od, {
				"data-content-sized": !e.collapsed && !n.collapsed && l.value.length > 1 && f(n) && !d.value,
				column: e.column,
				group: n,
				collapsed: e.collapsed,
				"icons-only": e.width < 76,
				interactions: e.interactions,
				class: D({ [V(t)("panel-column__content-sized")]: !e.collapsed && !n.collapsed && l.value.length > 1 && f(n) && !d.value }),
				style: s({ flex: p(n) })
			}, null, 8, [
				"data-content-sized",
				"column",
				"group",
				"collapsed",
				"icons-only",
				"interactions",
				"class",
				"style"
			]), !e.collapsed && !e.sectionPreview && !n.collapsed && l.value.length > 1 ? (I(), U("div", {
				key: 0,
				"data-test-part": "panel-column__row-resize",
				class: D(["flex h-1.5 shrink-0 cursor-row-resize touch-none items-center justify-center before:h-px before:w-6 before:rounded-full before:bg-edge-2 hover:bg-accent-soft hover:before:bg-accent", V(t)("panel-column__row-resize")]),
				role: "separator",
				"aria-orientation": "horizontal",
				"aria-label": V(M)("designer.panelDock.resizeGroupTitle"),
				title: V(M)("designer.panelDock.resizeGroupTitle"),
				onPointerdown: (e) => v(e, n),
				onDblclick: (e) => b(n)
			}, null, 42, dd)) : F("", !0)], 64))), 128))], 2),
			e.column.floating ? F("", !0) : (I(), U("div", {
				key: 1,
				class: D(["absolute [z-index:var(--z-index-panel-handle)] top-0 bottom-0 -left-0.75 w-1.5 cursor-col-resize hover:bg-accent", V(t)("panel-column__resize")]),
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": V(M)("designer.designerShell.resizePanelTitle"),
				title: V(M)("designer.designerShell.resizePanelTitle"),
				onPointerdown: h,
				onDblclick: _
			}, null, 42, fd)),
			e.column.floating && !e.collapsed && !e.sectionPreview ? (I(), U("div", {
				key: 2,
				"data-test-part": "panel-column__corner",
				class: D(["absolute right-0 bottom-0 w-3.5 h-3.5 [cursor:nwse-resize] [background:linear-gradient(135deg,_transparent_60%,_var(--color-edge-2)_60%)]", V(t)("panel-column__corner")]),
				title: V(M)("designer.panelDock.resizeFloatingTitle"),
				onPointerdown: x
			}, null, 42, pd)) : F("", !0)
		], 16, sd)) : F("", !0);
	}
}), [["__scopeId", "data-v-b720d4f0"]]);
function hd(e, t, n, r) {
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
function gd(e) {
	let t = B(null);
	function n(n, r, i, a) {
		let o = document.elementFromPoint(n, r), s = o?.closest("[data-dock-column]"), c = s?.dataset.dockColumn === e() ? null : o;
		if (s && c) {
			let e = hd(s, c, n, r);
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
function _d(e) {
	let { preview: t, resolveTarget: n } = gd(() => e.panel.drag?.columnId), r = null, i = !1;
	function a() {
		let n = r;
		r = null, n?.(), t.value = null, e.panel.cancelDrag();
	}
	function o(n, i, o, s = 0, c = "panel-resize") {
		a(), r = rr({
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
	return Rn(window, "pointerdown", u, { capture: !0 }), ve(a), {
		cancel: a,
		captureClick: l,
		preview: t,
		startDrag: s,
		startResize: c
	};
}
var vd = ["data-insertion"], yd = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "panel-dock",
	setup(e) {
		let t = J(), n = Z().store().panel, r = oe(Mt, void 0), i = _d(Z().store()), { height: a, width: o } = Rt(), c = H(() => {
			let e = Math.max(36, o.value - 460);
			return [...n.dockedColumns].reverse().map((t) => {
				let r = t.groups.some((e) => e.panelIds.some((e) => !!n.definitions[e])), i = t.collapsed || t.width > e, a = t.width;
				return i && (a = o.value < 1100 ? 36 : t.railWidth), r && (e -= a), {
					collapsed: i,
					column: t,
					width: a
				};
			}).reverse();
		});
		function l(e) {
			let t = e.collapsed ? e.railWidth : e.width, r = n.drag?.columnId === e.id ? n.drag.sectionHeight : void 0;
			return {
				height: e.collapsed ? "auto" : `${Math.min(r ?? e.height, a.value - 32)}px`,
				left: `${Math.max(0, Math.min(e.x, o.value - t))}px`,
				top: `${Math.max(0, Math.min(e.y, a.value - 180))}px`
			};
		}
		function u(e) {
			e.target instanceof Element && !e.target.closest("[data-panel-surface], [data-dock-tab]") && n.closePopout();
		}
		function d() {
			i.cancel(), n.closePopout();
		}
		return xn(H(() => n.drag ? "body, body * { cursor: grabbing !important; }" : "")), Or([{
			run: d,
			shortcut: "Escape"
		}], { enabled: () => !!(n.drag || n.openGroupId) }), Rn(window, "pointerdown", u, { capture: !0 }), Rn(window, "blur", d), Rn(window, "resize", n.closePopout), Rn(window, "click", i.captureClick, { capture: !0 }), (e, a) => (I(), U("div", {
			class: D(["relative flex shrink-0 min-h-0 h-full [z-index:var(--z-index-panel-dock)] min-w-1.5", V(t)("panel-dock")]),
			"data-panel-workspace": ""
		}, [(I(!0), U(E, null, W(c.value, (e) => (I(), z(md, {
			key: e.column.id,
			column: e.column,
			collapsed: e.collapsed,
			width: e.width,
			interactions: V(i)
		}, null, 8, [
			"column",
			"collapsed",
			"width",
			"interactions"
		]))), 128)), (I(), z(xe, { to: V(r)?.() ?? "body" }, [K("div", { class: D(["fixed pointer-events-none [inset:0] [z-index:var(--z-index-panel-float)]", V(t)("panel-dock__floating-layer")]) }, [(I(!0), U(E, null, W(V(n).floatingColumns, (e) => (I(), z(md, {
			key: e.id,
			"data-part": "panel-dock__floating",
			"data-dragging": V(n).drag?.columnId === e.id,
			class: D([V(t)("panel-dock__floating"), { [V(t)("panel-dock__floating--dragging")]: V(n).drag?.columnId === e.id }]),
			style: s(l(e)),
			column: e,
			collapsed: e.collapsed,
			width: e.collapsed ? e.railWidth : e.width,
			"section-preview": V(n).drag?.columnId === e.id && V(n).drag.sectionHeight !== void 0,
			interactions: V(i)
		}, null, 8, [
			"data-dragging",
			"class",
			"style",
			"column",
			"collapsed",
			"width",
			"section-preview",
			"interactions"
		]))), 128)), V(i).preview.value ? (I(), U("div", {
			key: 0,
			"data-component": "panel-dock__preview",
			"data-insertion": V(i).preview.value.insertion,
			class: D(["fixed pointer-events-none", [V(t)("panel-dock__preview"), { [V(t)("panel-dock__preview--insertion")]: V(i).preview.value.insertion }]]),
			style: s({
				left: `${V(i).preview.value.left}px`,
				top: `${V(i).preview.value.top}px`,
				width: `${V(i).preview.value.width}px`,
				height: `${V(i).preview.value.height}px`
			})
		}, null, 14, vd)) : F("", !0)], 2)], 8, ["to"]))], 2));
	}
}), [["__scopeId", "data-v-d301deed"]]), bd = ["title"], xd = /* @__PURE__ */ R({
	__name: "status-hints",
	setup(e) {
		let t = Z(), n = t.store(), r = H(() => b(n.view.activeTool, t.elements)), i = H(() => {
			for (let e of t.extensions.list("designer.tool.hint")) {
				let t = e.value();
				if (t !== void 0) return t;
			}
			if (r.value?.kind === "hand" || n.view.spacePanning) return M("designer.optionsBar.panHint");
			if (r.value?.kind === "element") {
				let e = r.value;
				return e.hints?.create ?? M(n.view.settings.clickToCreate ? "designer.optionsBar.continuousPlacementHint" : "designer.optionsBar.drawingHint", { toolName: t.elements.get(e.elementType ?? "")?.label ?? e.label });
			}
			return r.value?.kind === "select" ? a() : "";
		});
		function a() {
			let e = n.selection.nodes;
			if (e.length === 0) return "";
			if (e.every((e) => e.locked)) return M("designer.statusHints.lockedSelection");
			if (e.length > 1) return M("designer.statusHints.multipleSelection");
			let r = e[0], i = t.elements.get(r.type), a = b(`element:${r.type}`, t.elements)?.hints?.edit;
			if (a !== void 0 && r.visible && !n.view.settings.previewWithData) return a;
			let o = M(u(r) ? "designer.statusHints.pointSelection" : "designer.statusHints.selection");
			return i?.inlineEditable && i.inlineEditable.enabled?.(r) !== !1 && !n.view.settings.previewWithData ? `${o} ${M("designer.statusHints.inlineEdit")}` : o;
		}
		return (e, t) => i.value ? (I(), U("span", {
			key: 0,
			class: "min-w-0 truncate",
			title: i.value
		}, P(i.value), 9, bd)) : F("", !0);
	}
});
function Sd(e, t) {
	let n, r, i = 0, a = !1, o = t.onShiftChange, s = o ? Rn(window, ["keydown", "keyup"], (e) => {
		e.key !== "Shift" || e.repeat || a || (l(), o(e.shiftKey), n && (r = n, l()));
	}) : void 0, c = j(() => [
		e.view.zoom,
		e.view.scrollPos.left,
		e.view.scrollPos.top
	], async () => {
		await N(), !a && n && (r = n, l("drag.viewport"));
	}, { flush: "post" });
	function l(n = "drag.move") {
		i &&= (cancelAnimationFrame(i), 0);
		let o = r;
		if (r = void 0, o && !a) try {
			t.onMove?.(o);
		} catch (r) {
			le(e).capture(r, {
				metadata: { tag: t.tag },
				source: n
			});
		}
	}
	function u() {
		l(), a = !0, c(), s?.();
	}
	return rr({
		...t,
		onCancel(e, n) {
			u(), t.onCancel ? t.onCancel(e, n) : t.onEnd?.(e, n);
		},
		onEnd(e, n) {
			u(), t.onEnd?.(e, n);
		},
		onMove(e) {
			n = e, r = e, i ||= requestAnimationFrame(() => {
				i = 0, l();
			});
		}
	});
}
function Cd(e, t) {
	return [...e.view.pageLayouts].reverse().find((e) => m({
		height: e.page.height,
		width: e.page.width,
		x: e.x,
		y: e.y
	}, t))?.page;
}
function wd(e, t, n) {
	let r = t.shiftKey;
	r || e.selection.clear();
	let i = r ? [...e.selection.ids] : [], a = t.currentTarget, o = e.view.zoom, s = gt(e).contentMmFromClient(t.clientX, t.clientY, o), c = n, l, f = /* @__PURE__ */ new Set();
	Sd(e, {
		onEnd(t, n) {
			e.view.setMarquee(null), !n && !r && e.selection.clear(), c && e.scope.activate(c.id);
		},
		onMove(t) {
			let n = gt(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom);
			if (c ||= Cd(e, n), !c) return;
			let a = e.view.originOf(c.id);
			if (!a) return;
			if (!l) {
				let t = d(a, s);
				l = {
					x: Ze(t.x, 0, c.width),
					y: Ze(t.y, 0, c.height)
				};
				for (let t of e.element.getByPage(c.id, {
					locked: !1,
					visible: !0
				})) f.add(t.id);
			}
			let o = d(a, n), p = Ze(o.x, 0, c.width), m = Ze(o.y, 0, c.height), h = {
				height: Math.abs(m - l.y),
				width: Math.abs(p - l.x),
				x: Math.min(l.x, p),
				y: Math.min(l.y, m)
			};
			e.view.setMarquee({
				pageId: c.id,
				rect: h
			});
			let g = (e.canvas.getPage(c.id) ?? c).elements.filter((e) => {
				if (!f.has(e.id)) return !1;
				if (u(e)) return De(e.points, h);
				let t = Ct({
					height: e.height,
					width: e.width,
					x: e.x,
					y: e.y
				}, e.rotation);
				return Ke(h, t);
			}).map((e) => e.id);
			e.selection.set(r ? [.../* @__PURE__ */ new Set([...i, ...g])] : g);
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: s,
		tag: "marquee",
		target: a,
		threshold: 3
	});
}
var Td = {
	key: 0,
	class: "pointer-events-none absolute inset-0 z-canvas-guide overflow-hidden"
}, Ed = /* @__PURE__ */ R({
	__name: "guides-drag-layer",
	setup(e) {
		let t = Z().store(), n = H(() => {
			let e = t.view.draggingGuide;
			if (!e || !t.view.settings.showGuides) return null;
			let n = t.view.getLayout(e.pageId), r = t.guide.get(e.pageId, e.guideId);
			return !r || !n ? null : {
				guide: r,
				layout: n
			};
		}), r = H(() => {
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
		return (e, t) => n.value ? (I(), U("div", Td, [K("div", {
			class: "absolute bg-guide/80",
			style: s(r.value)
		}, null, 4)])) : F("", !0);
	}
});
function Dd(e) {
	return 4 / (96 / 25.4 * e);
}
function Od(e, t, n) {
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
		let t = _(e);
		r.push(t.x, t.x + t.width), i.push(t.y, t.y + t.height);
	}
	if (n.snapElements) for (let a of e.elements) {
		if (t.has(a.id) || !a.visible) continue;
		let e = ae(a, n.elements);
		r.push(e.x, e.x + e.width / 2, e.x + e.width), i.push(e.y, e.y + e.height / 2, e.y + e.height);
	}
	if (n.snapGuides) for (let t of e.guides) t.orientation === "vertical" ? r.push(t.position) : i.push(t.position);
	return {
		h: i,
		v: r
	};
}
function kd(e, t, n) {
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
function Ad(e, t) {
	return !t.snapGrid || t.gridSize <= 0 ? 0 : Math.round(e / t.gridSize) * t.gridSize - e;
}
function jd(e, t, n, r) {
	let { h: i, v: a } = Od(t, n, r), o = kd([
		e.x,
		e.x + e.width / 2,
		e.x + e.width
	], a, r.threshold), s = kd([
		e.y,
		e.y + e.height / 2,
		e.y + e.height
	], i, r.threshold), c = o?.delta ?? 0, l = s?.delta ?? 0, u = o ? [o.line] : [], d = s ? [s.line] : [];
	return o || (c = Ad(e.x, r)), s || (l = Ad(e.y, r)), {
		dx: c,
		dy: l,
		hLines: d,
		vLines: u
	};
}
function Md(e, t, n, r, i) {
	let { h: a, v: o } = Od(n, r, i), s = e === null ? null : kd([e], o, i.threshold), c = t === null ? null : kd([t], a, i.threshold);
	return {
		dx: s?.delta ?? (e === null ? 0 : Ad(e, i)),
		dy: c?.delta ?? (t === null ? 0 : Ad(t, i)),
		hLines: c ? [c.line] : [],
		vLines: s ? [s.line] : []
	};
}
function Nd(e, t, n, r) {
	let { h: i, v: a } = Od(t, n, r), o = kd([e.x], a, r.threshold), s = kd([e.y], i, r.threshold);
	return {
		hLines: s ? [s.line] : [],
		vLines: o ? [o.line] : [],
		x: Et(e.x + (o?.delta ?? Ad(e.x, r))),
		y: Et(e.y + (s?.delta ?? Ad(e.y, r)))
	};
}
function Pd(e, t) {
	let n = /* @__PURE__ */ new Set();
	function r(r) {
		return Nd(r, e.canvas.getPage(t.id) ?? t, n, {
			elements: dt(e),
			gridSize: e.view.settings.gridSize,
			snapElements: e.view.settings.snapToElements,
			snapGrid: e.view.settings.snapToGrid,
			snapGuides: e.view.settings.snapToGuides,
			snapMargins: e.view.settings.snapToMargins,
			threshold: Dd(e.view.zoom)
		});
	}
	function i(n) {
		let i = r(n), a = {
			x: Ze(i.x, 0, t.width),
			y: Ze(i.y, 0, t.height)
		};
		return e.view.setSnapLines({
			h: a.y === i.y ? i.hLines : [],
			pageId: t.id,
			v: a.x === i.x ? i.vLines : []
		}), a;
	}
	function a() {
		e.view.setSnapLines({
			h: [],
			pageId: "",
			v: []
		});
	}
	return {
		clearSnapLines: a,
		snapEnd: i,
		snapPoint: r
	};
}
function Fd(e, t, n, r, i) {
	let a = i.elements, o = a.getCreatable(n);
	if (!o) return;
	let s = t.currentTarget, c = e.view.originOf(r.id);
	if (!c) return;
	let l = (e) => d(c, e), u = e.view.zoom, f = gt(e).contentMmFromClient(t.clientX, t.clientY, u), { clearSnapLines: p, snapEnd: m, snapPoint: h } = Pd(e, r), g = h({
		x: Ze(l(f).x, 0, r.width),
		y: Ze(l(f).y, 0, r.height)
	}), _ = Ze(g.x, 0, r.width), v = Ze(g.y, 0, r.height), y = {
		x: _,
		y: v
	}, b = !1, x = () => {};
	function S() {
		b = !0, x(), p(), e.element.cancelDraft();
	}
	function C(t) {
		let r = Sd(e, t);
		function o() {
			a.getCreatable(n) || (b = !0, r.cancel());
		}
		x = i.events.on("elements:changed", o), o();
	}
	let w = o.pointBased;
	if (w) {
		let i = (t) => {
			e.element.draftElement || e.element.setDraft(e.element.createToolElement(n), r.id);
			let i = e.element.draftElement;
			i && e.element.updateDraft(ft(i, t));
		};
		C({
			onCancel: S,
			onEnd(t, r) {
				if (x(), !b) {
					if (p(), !r) {
						if (!e.view.settings.clickToCreate) return;
						let t = {
							x: _ + o.defaultSize.width,
							y: v
						};
						i(w.createPoints(y, t));
					}
					e.element.commitDraft() && be(e, n);
				}
			},
			onMove(t) {
				if (b) return;
				let n = gt(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), a = {
					x: Ze(l(n).x, 0, r.width),
					y: Ze(l(n).y, 0, r.height)
				};
				a = m(a), a = t.event.shiftKey ? ce(y, a, 45) : Ae(y, a, Dd(e.view.zoom)), e.view.setSnapLines({
					h: e.view.snapLines.h.filter((e) => e === a.y),
					pageId: r.id,
					v: e.view.snapLines.v.filter((e) => e === a.x)
				}), i(w.createPoints(y, a));
			},
			pointerId: t.pointerId,
			startClient: {
				x: t.clientX,
				y: t.clientY
			},
			startPoint: f,
			tag: "create",
			target: s,
			threshold: 3
		});
		return;
	}
	let T = (t, i, a, o) => {
		if (e.element.draftElement) e.element.updateDraft({
			height: Et(Math.max(o, 1)),
			width: Et(Math.max(a, 1)),
			x: Et(t),
			y: Et(i)
		});
		else {
			let s = e.element.createToolElement(n);
			Object.assign(s, {
				height: Et(Math.max(o, 1)),
				width: Et(Math.max(a, 1)),
				x: Et(t),
				y: Et(i)
			}), e.element.setDraft(s, r.id);
		}
	};
	C({
		onCancel: S,
		onEnd(t, i) {
			if (x(), !b) {
				if (p(), !i) {
					if (!e.view.settings.clickToCreate) return;
					let t = e.element.createToolElement(n);
					t.x = Et(Ze(_ - t.width / 2, 0, Math.max(0, r.width - t.width))), t.y = Et(Ze(v - t.height / 2, 0, Math.max(0, r.height - t.height))), e.element.setDraft(t, r.id);
				}
				e.element.commitDraft(i ? y : void 0) && be(e, n);
			}
		},
		onMove(t) {
			if (b) return;
			let n = gt(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), i = m({
				x: Ze(l(n).x, 0, r.width),
				y: Ze(l(n).y, 0, r.height)
			});
			T(Math.min(_, i.x), Math.min(v, i.y), Math.abs(i.x - _), Math.abs(i.y - v));
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: f,
		tag: "create",
		target: s,
		threshold: 3
	});
}
function Id(e, t) {
	let n = new Map(t.elements.map((e) => [e.id, Oe(e)])), r = /* @__PURE__ */ new Set();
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
function Ld(e, t, n, r, i = {}) {
	let o = t.shiftKey, s = e.selection.has(n), c = i.selectKeyObject !== !1 && s && !o && !t.altKey && e.selection.ids.length > 1;
	s || e.selection.set([n], o && e.selection.ids.length > 0);
	let l = t.currentTarget, u = gt(e).contentMmFromClient(t.clientX, t.clientY, e.view.zoom), d = e.selection.unlockedNodes, f = d.map((e) => ({
		geometry: Oe(e),
		id: e.id
	}));
	if (f.length === 0) return;
	let p = f, m = dt(e), h = p.map((e) => e.id), g = new Map((e.canvas.getPage(r.id) ?? r).elements.map((e) => [e.id, e])), _ = [], v = a(d.map((e) => g.get(e.id) ?? e), m);
	if (!v) return;
	let y = new Set(f.map((e) => e.id)), b = Id(e, r);
	function x(t, n) {
		if (_.length > 0 && !t.event.altKey) {
			let t = _.flatMap((t, n) => {
				let r = e.element.get(t), i = p[n];
				return !r || !i ? [] : [{
					id: i.id,
					patch: Oe(r)
				}];
			});
			e.element.removeIds(_, { transient: !0 }), b(t), e.selection.set(h);
		}
		n && (e.view.setSnapLines({
			h: [],
			pageId: "",
			v: []
		}), e.history.commit());
	}
	Sd(e, {
		onCancel: x,
		onEnd(t, r) {
			x(t, r), !r && c && (e.selection.setKeyId(n), e.view.updateAlignPanel({ target: "key" })), r || i.onClick?.();
		},
		onMove(t) {
			if (t.event.altKey && _.length === 0) {
				b(p.map(({ geometry: e, id: t }) => ({
					id: t,
					patch: e
				}))), e.element.duplicate(h, 0, { transient: !0 }), _ = [...e.selection.ids], f = _.flatMap((e, t) => {
					let n = p[t];
					return n ? [{
						geometry: n.geometry,
						id: e
					}] : [];
				});
				for (let e of _) y.add(e);
				b = Id(e, r);
			}
			let n = gt(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), i = n.x - t.startPoint.x, o = n.y - t.startPoint.y, s = {
				height: v.height,
				width: v.width,
				x: v.x + i,
				y: v.y + o
			}, c = jd(s, e.canvas.getPage(r.id) ?? r, y, {
				elements: m,
				gridSize: e.view.settings.gridSize,
				snapElements: e.view.settings.snapToElements,
				snapGrid: e.view.settings.snapToGrid,
				snapGuides: e.view.settings.snapToGuides,
				snapMargins: e.view.settings.snapToMargins,
				threshold: Dd(e.view.zoom)
			}), l = i + c.dx, u = o + c.dy;
			b(f.map((e) => ({
				id: e.id,
				patch: we(e.geometry, l, u)
			})));
			let d = e.canvas.getPage(r.id), g = a(e.selection.unlockedNodes.map((e) => d?.elements.find((t) => t.id === e.id) ?? e), m);
			e.view.setSnapLines({
				h: g && Math.abs(g.y - (s.y + c.dy)) < .02 ? c.hLines : [],
				pageId: r.id,
				v: g && Math.abs(g.x - (s.x + c.dx)) < .02 ? c.vLines : []
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: u,
		tag: "move",
		target: l,
		threshold: 2
	});
}
async function Rd(e, t, n, r) {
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
function zd(e, t, n = 0) {
	return {
		transform: `scale(${e / C}) translateY(calc(-100% - ${n}px))`,
		transformOrigin: `top ${t}`
	};
}
var Bd = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "variable-text-canvas-editor",
	props: /*@__PURE__*/ kt({
		elementId: {},
		pxPerMm: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ kt(["leave"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		let r = J(), i = n, a = Tt(e, "modelValue"), o = B();
		function s(e) {
			o.value?.focusEnd(e);
		}
		return t({ focusEnd: s }), (t, n) => (I(), z(Br, {
			ref_key: "fieldRef",
			ref: o,
			modelValue: a.value,
			"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
			"data-part": "variable-text-canvas-editor",
			"actions-style": V(zd)(e.pxPerMm, "right"),
			class: D(V(r)("variable-text-canvas-editor")),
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
}), [["__scopeId", "data-v-8a48e8a5"]]), Vd = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "inline-text-editor",
	props: /*@__PURE__*/ kt({
		editPoint: {},
		elementId: {},
		pxPerMm: {},
		variableText: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ kt(["leave"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, r = t, i = Tt(e, "modelValue"), a = B(), o = B();
		function s() {
			let e = a.value?.$el.querySelector("textarea");
			if (e) {
				e.focus({ preventScroll: !0 });
				let t = e.value.length;
				e.setSelectionRange(t, t), e.scrollTop = e.scrollHeight;
			} else o.value?.focusEnd(n.editPoint);
		}
		return T(s), (t, n) => {
			let s = Yn;
			return e.variableText ? (I(), z(Bd, {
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
			])) : g((I(), z(s, {
				key: 1,
				ref_key: "textareaRef",
				ref: a,
				modelValue: i.value,
				"onUpdate:modelValue": n[2] ||= (e) => i.value = e,
				class: "absolute inset-0 h-full w-full",
				spellcheck: "false",
				onBlur: n[3] ||= (e) => r("leave")
			}, null, 8, ["modelValue"])), [[V(wn), { spellcheck: "false" }]]);
		};
	}
}), [["__scopeId", "data-v-0b762b76"]]);
function Hd(e, t) {
	let n = {
		height: `${e.height * t}px`,
		left: "0px",
		top: "0px",
		transform: `translate3d(${e.x * t}px, ${e.y * t}px, 0)`,
		width: `${e.width * t}px`
	};
	return e.rotation && (n.transform += ` rotate(${e.rotation}deg)`), n;
}
var Ud = [
	"data-element-id",
	"data-draft-frame",
	"data-interaction-disabled"
], Wd = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "element-renderer",
	props: {
		index: {},
		isDraft: { type: Boolean },
		node: {},
		page: {},
		pxPerMm: {},
		readOnly: { type: Boolean }
	},
	setup(e) {
		let t = J(), n = e, r = Z(), i = r.store(), a = er(() => n.node.type), o = H(() => a.value?.previewComponent), c = H(() => i.selection.editingId === n.node.id), l = H(() => Array.isArray(n.node.points) && n.node.points.length > 0), u = H(() => !n.node.locked && !n.isDraft && !n.readOnly && (i.view.activeTool === "select" || i.selection.has(n.node.id) || Qe(i.view.activeTool, n.node.type, i.view.settings.previewWithData, r.elements))), d = H(() => u.value && i.selection.hoverId === n.node.id && i.view.activeTool === "select"), f = H(() => i.selection.has(n.node.id)), p = Ut((e) => {
			let t = x(n.node, e);
			return {
				height: `${t.height * n.pxPerMm}px`,
				left: `${(t.x - n.node.x) * n.pxPerMm}px`,
				top: `${(t.y - n.node.y) * n.pxPerMm}px`,
				width: `${t.width * n.pxPerMm}px`
			};
		}), m = H(() => {
			let e = {
				...Hd(n.node, n.pxPerMm),
				zIndex: n.isDraft ? "var(--z-index-canvas-draft)" : String(n.index + 1)
			};
			return n.node.opacity < 1 && (e.opacity = String(n.node.opacity)), e;
		}), h = H(() => {
			let e = [];
			return n.isDraft && !l.value && e.push(t("element-draft-frame")), u.value ? l.value ? e.push("pointer-events-none") : e.push(i.view.activeTool === "hand" ? "cursor-grab" : "cursor-move") : e.push(t("element-interaction-disabled"), "pointer-events-none"), e;
		}), g = B(), _ = B(""), v = B(), y = "", b, S = H(() => ({
			...a.value?.inlineEditable?.style?.(n.node, n.pxPerMm),
			background: "transparent"
		}));
		function C(e) {
			u.value && e.button === 0 && !c.value && i.view.activeTool !== "hand" && (e.stopPropagation(), i.scope.activate(n.page.id), Ld(i, e, n.node.id, n.page));
		}
		function w(e) {
			u.value && (i.view.activeTool === "select" || Qe(i.view.activeTool, n.node.type, i.view.settings.previewWithData, r.elements)) && a.value?.inlineEditable && !i.view.settings.previewWithData && te({
				clientX: e.clientX,
				clientY: e.clientY
			});
		}
		function T(e) {
			u.value && (i.selection.has(n.node.id) || i.selection.set([n.node.id]), i.scope.activate(n.page.id), i.ui.openContextMenu(e.clientX, e.clientY, k()));
		}
		function E() {
			u.value && i.view.activeTool === "select" && i.selection.setHoverId(n.node.id);
		}
		function ee() {
			i.selection.hoverId === n.node.id && i.selection.setHoverId(null);
		}
		function te(e) {
			let t = a.value?.inlineEditable, r = i.element.get(n.node.id);
			t && r && t.enabled?.(r) !== !1 && (b = r, v.value = e, y = t.read(r), _.value = y, i.selection.setEditingId(n.node.id));
		}
		function ne() {
			b = void 0, _.value = y, i.selection.setEditingId(null);
		}
		function re() {
			let e = b;
			if (b = void 0, !e || i.element.get(e.id) !== e) return;
			let t = _.value;
			if (t === y) return;
			let n = a.value?.inlineEditable;
			n && i.element.update(e.id, n.write(e, t));
		}
		function O() {
			re(), c.value && i.selection.setEditingId(null);
		}
		function k() {
			function e(e, ...t) {
				r.commands.dispatch(e, ...t);
			}
			let t = i.selection.ids.length > 1 ? [Hr(), ...mn(r.commands, [{
				args: [n.node.id],
				id: "element.setKeyObject"
			}, "element.clearKeyObject"], e)] : [];
			return [
				...mn(r.commands, [
					"element.openSettings",
					"edit.copy",
					"edit.cut",
					"edit.delete"
				], e),
				...t,
				Hr(),
				...A(),
				Hr(),
				...mn(r.commands, [
					"element.bringFront",
					"element.bringForward",
					"element.sendBackward",
					"element.sendBack"
				], e),
				Hr(),
				...mn(r.commands, [
					"element.toggleLock",
					"element.toggleVisibility",
					"edit.duplicate"
				], e)
			];
		}
		function A() {
			function e(e, ...t) {
				r.commands.dispatch(e, ...t);
			}
			let t = i.followBlock.selected;
			if (t) return mn(r.commands, [{
				args: [t.id],
				id: "data.editFollow"
			}, { id: "data.removeFollowMembers" }], e);
			if (i.followBlock.getByElements(i.selection.ids).length > 0) return mn(r.commands, ["data.removeFollowMembers", "data.joinFollow"], e);
			let n = i.repeatGroup.selected;
			if (n) return mn(r.commands, [{
				args: [n.id],
				id: "data.editRepeatGroup",
				label: M("designer.elementRenderer.repeatGroupSettingsLabel", { groupName: n.name })
			}, {
				args: [n.id],
				id: "data.removeRepeatGroup"
			}], e);
			let a = i.repeatGroup.getByElements(i.selection.ids)[0];
			return a && i.selection.ids.length === 1 ? mn(r.commands, [{
				args: [a.id],
				id: "data.editRepeatGroup",
				label: M("designer.elementRenderer.memberGroupSettingsLabel", { groupName: a.name })
			}, {
				args: [a.id],
				id: "data.removeRepeatGroup"
			}], e) : mn(r.commands, [
				"data.createRepeat",
				"data.createFollow",
				"data.joinFollow"
			], e);
		}
		return Or([{
			run: ne,
			shortcut: "Escape"
		}, {
			run: O,
			shortcut: "Ctrl+Enter"
		}], {
			enabled: c,
			isolate: !0,
			target: g
		}), j(c, (e) => {
			e ? te() : re();
		}), (n, r) => e.node.visible ? (I(), U("div", {
			key: 0,
			"data-element-id": e.node.id,
			"data-component": "element-renderer",
			"data-draft-frame": e.isDraft && !l.value,
			"data-interaction-disabled": !u.value,
			class: D(["absolute", h.value]),
			style: s(m.value),
			onPointerdown: C,
			onDblclick: q(w, ["stop"]),
			onContextmenu: q(T, ["stop", "prevent"]),
			onPointerenter: E,
			onPointerleave: ee
		}, [
			o.value && !c.value ? (I(), z(_t(o.value), {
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
			])) : F("", !0),
			c.value ? (I(), U("div", {
				key: 1,
				ref_key: "editHostRef",
				ref: g,
				class: "absolute inset-0",
				onPointerdown: r[1] ||= q(() => {}, ["stop"]),
				onDblclick: r[2] ||= q(() => {}, ["stop"])
			}, [G(Vd, {
				modelValue: _.value,
				"onUpdate:modelValue": r[0] ||= (e) => _.value = e,
				"edit-point": v.value,
				"element-id": e.node.id,
				"variable-text": V(a)?.inlineEditable?.variableText,
				"px-per-mm": e.pxPerMm,
				style: s(S.value),
				onLeave: O
			}, null, 8, [
				"modelValue",
				"edit-point",
				"element-id",
				"variable-text",
				"px-per-mm",
				"style"
			])], 544)) : F("", !0),
			d.value && !l.value && !f.value ? (I(), U("div", {
				key: 2,
				"data-test-part": "element-renderer__hover",
				class: D(["pointer-events-none absolute outline outline-1 outline-accent/60 -outline-offset-1", V(t)("element-renderer__hover")]),
				style: s(V(p))
			}, null, 6)) : F("", !0)
		], 46, Ud)) : F("", !0);
	}
}), [["__scopeId", "data-v-8727bf5f"]]);
function Gd(e, t) {
	return {
		left: `${e.x * t}px`,
		top: `${e.y * t}px`,
		...zd(t, "left", 2)
	};
}
var Kd = [
	"title",
	"onPointerdown",
	"onContextmenu"
], qd = { class: "min-w-0 truncate whitespace-nowrap" }, Jd = /* @__PURE__ */ R({
	__name: "follow-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = J(), n = e, r = Z(), i = Ut((e) => r.store().followBlock.getByPage(n.page.id).map((t) => ({
			block: t,
			bounds: a(n.page.elements.filter((e) => t.elementIds.includes(e.id)), e)
		})));
		function o(e) {
			let t = y(r.store().document.data, e.pageId, e.target), i = new Set(t?.elementIds ?? []);
			return n.page.elements.filter((e) => i.has(e.id));
		}
		function c(e) {
			return y(r.store().document.data, e.pageId, e.target)?.name ?? M("designer.followBlock.missingTarget");
		}
		function l(e) {
			return e.elementIds.some((e) => r.store().selection.has(e));
		}
		function u(e) {
			function t(e, ...t) {
				r.commands.dispatch(e, ...t);
			}
			return mn(r.commands, [{
				args: [e.id],
				id: "data.editFollow",
				label: M("designer.followBlock.groupSettingsTitle")
			}, {
				args: [e.id],
				id: "data.removeFollow",
				label: M("designer.followBlock.cancelGroupTitle")
			}], t);
		}
		function d(e, t) {
			e.preventDefault(), e.stopPropagation(), r.store().ui.openContextMenu(e.clientX, e.clientY, u(t));
		}
		function f(e, t) {
			if (e.button !== 0 || r.store().view.activeTool !== "select") return;
			let i = r.store();
			if (i.element.getMany(t.elementIds).some((e) => e.locked)) return;
			i.scope.activate(n.page.id), i.selection.set([...t.elementIds]);
			let a = t.elementIds[0];
			a && Ld(i, e, a, n.page, { selectKeyObject: !1 });
		}
		return (n, r) => (I(!0), U(E, null, W(V(i), ({ block: n, bounds: i }) => (I(), U(E, { key: n.id }, [
			i ? (I(), U("div", {
				key: 0,
				class: D(["pointer-events-none absolute border-dashed", [V(t)("follow-overlay__bounds"), l(n) ? "z-canvas-selection-member border-2 border-accent" : "z-canvas-repeat border border-follow/60"]]),
				style: s({
					left: `${i.x * e.pxPerMm}px`,
					top: `${i.y * e.pxPerMm}px`,
					width: `${i.width * e.pxPerMm}px`,
					height: `${i.height * e.pxPerMm}px`
				})
			}, null, 6)) : F("", !0),
			(I(!0), U(E, null, W(l(n) ? o(n) : [], (t) => (I(), U("div", {
				key: t.id,
				class: "pointer-events-none absolute z-canvas-repeat outline outline-2 outline-warning",
				style: s({
					left: `${t.x * e.pxPerMm}px`,
					top: `${t.y * e.pxPerMm}px`,
					width: `${t.width * e.pxPerMm}px`,
					height: `${t.height * e.pxPerMm}px`,
					transform: `rotate(${t.rotation}deg)`
				})
			}, null, 4))), 128)),
			i ? (I(), U("div", {
				key: 1,
				class: D(["cursor-move absolute z-canvas-repeat-label flex h-4.5 max-w-90 items-center gap-1 rounded-sm bg-follow px-1.5 text-caption text-on-follow", V(t)("follow-overlay__badge")]),
				style: s(V(Gd)(i, e.pxPerMm)),
				title: `${n.name} · ${V(M)("designer.followBlock.targetBadge", { name: c(n) })} — ${V(M)("designer.followBlock.selectGroupTitle")}`,
				onPointerdown: q((e) => f(e, n), ["stop"]),
				onClick: r[0] ||= q(() => {}, ["stop"]),
				onContextmenu: q((e) => d(e, n), ["stop", "prevent"])
			}, [G(Q, {
				name: "link",
				class: "h-3 w-3 shrink-0"
			}), K("span", qd, P(V(M)("designer.followBlock.groupBadge", {
				group: n.name,
				target: c(n)
			})), 1)], 46, Kd)) : F("", !0)
		], 64))), 128));
	}
});
function Yd(e, t, n, r, i = {}) {
	if (e.view.settings.guidesLocked) return;
	let a = t.currentTarget, o = e.view.originOf(n.id);
	if (!o) return;
	let s = e.view.zoom, c = r.orientation === "horizontal", l = c ? n.height : n.width;
	e.view.setDraggingGuide({
		guideId: r.id,
		pageId: n.id
	}), Sd(e, {
		onEnd(t, a) {
			if (e.view.setDraggingGuide(null), i.discardIfUnmoved && !a) {
				e.guide.remove(n.id, r.id, { transient: !0 });
				return;
			}
			let o = e.guide.get(n.id, r.id);
			o && (o.position < 0 || o.position > l) ? e.guide.remove(n.id, r.id, { transient: !0 }) : o && e.guide.move(n.id, r.id, Ze(o.position, 0, l), { transient: !0 }), e.history.commit();
		},
		onMove(t) {
			let i = gt(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), a = d(o, i), s = c ? a.y : a.x;
			t.event.shiftKey && e.view.settings.gridSize > 0 && (s = Math.round(s / e.view.settings.gridSize) * e.view.settings.gridSize), e.guide.move(n.id, r.id, s, { transient: !0 });
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: gt(e).contentMmFromClient(t.clientX, t.clientY, s),
		tag: "guide",
		target: a,
		threshold: 1
	});
}
var Xd = {
	key: 0,
	class: "pointer-events-none absolute inset-0 z-canvas-guide overflow-hidden"
}, Zd = [
	"data-guide-id",
	"title",
	"onPointerdown",
	"onDblclick",
	"onContextmenu"
], Qd = /* @__PURE__ */ R({
	__name: "guides-layer",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = Z().store(), { commands: r } = Z();
		function i(e) {
			let r = n.view.draggingGuide, i = n.view.settings.guidesLocked;
			return {
				"cursor-default": i,
				"cursor-ew-resize": !i && e.orientation === "vertical",
				"cursor-ns-resize": !i && e.orientation === "horizontal",
				invisible: r?.pageId === t.page.id && r.guideId === e.id
			};
		}
		function a(e, r) {
			n.view.activeTool === "hand" || n.view.settings.guidesLocked || e.button === 0 && (e.preventDefault(), e.stopPropagation(), n.scope.activate(t.page.id), n.selection.selectGuide(r.id), Yd(n, e, t.page, r));
		}
		function o(e) {
			l("guide.edit", t.page.id, e.id);
		}
		function c(e, i) {
			n.view.settings.guidesLocked || (e.preventDefault(), e.stopPropagation(), n.scope.activate(t.page.id), n.selection.selectGuide(i.id), n.ui.openContextMenu(e.clientX, e.clientY, mn(r, [{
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
		return (t, r) => V(n).view.settings.showGuides ? (I(), U("div", Xd, [(I(!0), U(E, null, W(e.page.guides, (e) => (I(), U("div", {
			key: e.id,
			"data-guide-id": e.id,
			class: D(["pointer-events-auto absolute", i(e)]),
			style: s(u(e)),
			title: V(n).view.settings.guidesLocked ? V(M)("designer.guidesLayer.lockedHint") : V(M)("designer.guidesLayer.interactionHint"),
			onPointerdown: (t) => a(t, e),
			onDblclick: (t) => o(e),
			onContextmenu: (t) => c(t, e)
		}, [K("div", {
			class: D(["absolute", V(n).selection.selectedGuideId === e.id ? "bg-accent" : "bg-guide/80"]),
			style: s(d(e))
		}, null, 6)], 46, Zd))), 128))])) : F("", !0);
	}
}), $d = /* @__PURE__ */ R({
	__name: "marquee-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = Z().store(), r = H(() => {
			let e = n.view.marquee;
			return e && e.pageId === t.page.id ? e.rect : null;
		});
		return (t, n) => r.value ? (I(), U("div", {
			key: 0,
			class: "pointer-events-none absolute z-canvas-marquee border border-accent bg-accent/10",
			style: s({
				left: `${r.value.x * e.pxPerMm}px`,
				top: `${r.value.y * e.pxPerMm}px`,
				width: `${r.value.width * e.pxPerMm}px`,
				height: `${r.value.height * e.pxPerMm}px`
			})
		}, null, 4)) : F("", !0);
	}
}), ef = [
	"data-selected",
	"title",
	"onPointerdown",
	"onClick"
], tf = { class: "max-w-40 truncate" }, nf = /* @__PURE__ */ R({
	__name: "repeat-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = J(), n = e, r = Z().store(), i = Ut((e) => r.repeatGroup.getByPage(n.page.id).map((t) => ({
			bounds: a(r.repeatGroup.getMembers(t.id), e),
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
		function c(e) {
			return e ? Gd(e, n.pxPerMm) : { display: "none" };
		}
		function l(e) {
			return r.repeatGroup.selected?.id === e.id;
		}
		function u(e) {
			r.selection.set([...e.elementIds]);
		}
		function d(e, t) {
			if (e.button !== 0 || r.view.activeTool !== "select" || r.repeatGroup.getMembers(t.id).some((e) => e.locked)) return;
			r.scope.activate(n.page.id), r.selection.set([...t.elementIds]);
			let i = t.elementIds[0];
			i && Ld(r, e, i, n.page, { selectKeyObject: !1 });
		}
		return (e, n) => (I(!0), U(E, null, W(V(i), ({ bounds: e, group: n }) => (I(), U(E, { key: n.id }, [K("div", {
			class: D(["pointer-events-none absolute z-canvas-repeat rounded-sm border border-dashed", l(n) ? "border-accent bg-accent/5" : "border-accent/40"]),
			style: s(o(e))
		}, null, 6), K("button", {
			"data-component": "repeat-overlay__label",
			"data-selected": l(n),
			type: "button",
			class: D(["absolute z-canvas-repeat-label flex h-4.5 cursor-move items-center gap-1 rounded-sm px-1.5 text-caption shadow-sm", [V(t)("repeat-overlay__label"), l(n) ? "repeat-overlay__label--selected bg-accent text-on-accent" : "bg-accent/85 text-on-accent hover:bg-accent"]]),
			style: s(c(e)),
			title: V(M)("designer.repeatOverlay.moveMembersTitle"),
			onPointerdown: q((e) => d(e, n), ["stop"]),
			onClick: q((e) => u(n), ["stop"])
		}, [
			G(Q, {
				name: "loop",
				class: "h-3 w-3"
			}),
			K("span", tf, P(n.name), 1),
			K("span", {
				"data-component": "repeat-overlay__collection",
				class: D(["max-w-30 truncate opacity-80", V(t)("repeat-overlay__collection")])
			}, P(n.collection || V(M)("designer.repeatOverlay.unboundCollection")), 3)
		], 46, ef)], 64))), 128));
	}
});
function rf(e, t, n, r, i) {
	let a = e.element.find(n), o = a?.node.points;
	if (!a || a.node.locked || !o) return;
	let s = a.node, c = t.currentTarget, l = e.view.originOf(i.id);
	if (!l) return;
	let u = e.view.zoom, f = gt(e).contentMmFromClient(t.clientX, t.clientY, u), p = o.map((e) => ({
		x: e.x,
		y: e.y
	})), m = Id(e, i), h = p[+(r === 0)] ?? p[r], g = /* @__PURE__ */ new Set([n]), _ = {
		elements: dt(e),
		gridSize: e.view.settings.gridSize,
		snapElements: e.view.settings.snapToElements,
		snapGrid: e.view.settings.snapToGrid,
		snapGuides: e.view.settings.snapToGuides,
		snapMargins: e.view.settings.snapToMargins,
		get threshold() {
			return Dd(e.view.zoom);
		}
	}, v = (e) => p.map((t, n) => n === r ? e : t);
	Sd(e, {
		onEnd(t, n) {
			e.view.setSnapLines({
				h: [],
				pageId: "",
				v: []
			}), n && e.history.commit();
		},
		onMove(r) {
			let a = gt(e).contentMmFromClient(r.event.clientX, r.event.clientY, e.view.zoom), o = d(l, a);
			t.shiftKey && h && (o = ce(h, o, 45));
			let c = Nd(o, e.canvas.getPage(i.id) ?? i, g, _), u = m([{
				id: n,
				patch: ft(s, v(c))
			}]).some((e) => e.id === n);
			e.view.setSnapLines({
				h: u ? [] : c.hLines,
				pageId: i.id,
				v: u ? [] : c.vLines
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: f,
		tag: "point-drag",
		target: c,
		threshold: 1
	});
}
function af(e, t, n) {
	let r = lt[t.handle], i = null, a = null;
	r.u !== 0 && (i = r.u === 1 ? e.x + e.width : e.x), r.v !== 0 && (a = r.v === 1 ? e.y + e.height : e.y);
	let o = Md(i, a, t.page, t.excludeIds, {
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
			height: Et(s.height),
			width: Et(s.width),
			x: Et(s.x),
			y: Et(s.y)
		},
		vLines: o.vLines
	};
}
function of(e, t) {
	let n = S(e), i = S(t), a = r({
		x: n.x - i.x,
		y: n.y - i.y
	}, -e.rotation), o = t.width / e.width, s = t.height / e.height;
	function c(n) {
		let i = S(n), c = n.width / o, l = n.height / s, u = r({
			x: a.x * (n.width / t.width),
			y: a.y * (n.height / t.height)
		}, e.rotation);
		return {
			height: l,
			width: c,
			x: i.x + u.x - c / 2,
			y: i.y + u.y - l / 2
		};
	}
	return {
		heightFactor: s,
		toNodeRect: c,
		widthFactor: o
	};
}
function sf(e, t) {
	let n = At(e, t.elements), i = (t.elements ?? se).get(e.type), a = w(e, t.elements), o = a === e ? void 0 : of(e, a), s = o?.widthFactor ?? 1, c = o?.heightFactor ?? 1, l = i?.aspectRatio && i.aspectRatio * s / c, u = {
		height: n.height * c,
		width: n.width * s
	};
	return function(n, d, f = t.keepRatio) {
		let p = Le(a, e.rotation, t.handle, n, d, {
			aspectRatio: l,
			keepRatio: f,
			minHeight: u.height,
			minWidth: u.width
		}), m = e.rotation === 0 ? af(p, t, u) : {
			hasVerticalSnap: !1,
			hLines: [],
			rect: p,
			vLines: []
		};
		if (e.rotation === 0 && lt[t.handle].v === 1 && !l && !f && !m.hasVerticalSnap && i?.snapResizeHeight) {
			let n = t.snap.threshold, r = i.snapResizeHeight({
				height: p.height / c,
				node: e,
				page: t.page,
				threshold: n,
				width: m.rect.width / s
			});
			if (r !== void 0) {
				let e = Et(r) * c;
				Number.isFinite(e) && e >= u.height && Math.abs(e - p.height) <= n && (m.rect.height = e);
			}
		}
		if ((l || f) && e.rotation === 0) {
			let e = lt[t.handle];
			m.rect = Le(a, 0, t.handle, {
				x: d.x + e.u * (m.rect.width - a.width),
				y: d.y + e.v * (m.rect.height - a.height)
			}, d, {
				aspectRatio: l,
				keepRatio: f,
				minHeight: u.height,
				minWidth: u.width
			});
		}
		let h = o?.toNodeRect(m.rect) ?? m.rect, g = mt(e, { ...h }, t.elements), _ = lt[t.handle];
		if (o) {
			let t = (g.width ?? h.width) - h.width, n = (g.height ?? h.height) - h.height, i = r({
				x: _.u * t * s / 2,
				y: _.v * n * c / 2
			}, e.rotation), a = o.toNodeRect({
				height: m.rect.height + n * c,
				width: m.rect.width + t * s,
				x: m.rect.x + i.x - t * s / 2,
				y: m.rect.y + i.y - n * c / 2
			});
			g.x = a.x, g.y = a.y;
		} else if (_.v === -1 && typeof g.height == "number") {
			let t = g.height - h.height, n = r({
				x: 0,
				y: -t / 2
			}, e.rotation);
			g.x = h.x + n.x, g.y = h.y + n.y - t / 2;
		}
		return {
			hLines: m.hLines,
			patches: [{
				id: e.id,
				patch: g
			}],
			vLines: m.vLines
		};
	};
}
function cf(e, t) {
	let n = e.map((e) => ({
		geometry: Oe(e),
		node: e
	})), r = a(e, t.elements);
	if (!r) return;
	let i = lt[t.handle], o = {
		x: r.x + (1 - i.u) / 2 * r.width,
		y: r.y + (1 - i.v) / 2 * r.height
	}, s = uf(e, t.elements);
	return function(e, i, a = t.keepRatio) {
		let c = af(Le(r, 0, t.handle, e, i, { minSize: 2 }), t, {
			height: 2,
			width: 2
		}), l = lf(c.rect.width, r.width, s.x), u = lf(c.rect.height, r.height, s.y);
		if (a) {
			let e = Math.max(l, u);
			l = Math.max(e, s.x), u = Math.max(e, s.y);
		}
		return {
			hLines: c.hLines,
			patches: n.map(({ geometry: e, node: n }) => ({
				id: n.id,
				patch: mt(n, A(e, o, l, u), t.elements)
			})),
			vLines: c.vLines
		};
	};
}
function lf(e, t, n) {
	return Math.max(t > 0 ? e / t : 1, n);
}
function uf(e, t = se) {
	let n = 0, r = 0;
	for (let i of e) {
		let e = At(i, t);
		n = Math.max(n, i.width > 0 ? e.width / i.width : 0), r = Math.max(r, i.height > 0 ? e.height / i.height : 0);
	}
	return {
		x: n,
		y: r
	};
}
function df(e, t) {
	return e.length === 1 ? sf(e[0], t) : cf(e, t);
}
function ff(e, t, n, r) {
	return pf(t, e.event.clientX, e.event.clientY, n, r);
}
function pf(e, t, n, r, i) {
	let a = gt(e).contentMmFromClient(t, n, i);
	return d(r, a);
}
function mf(e, t, n, r) {
	let i = e.canvas.getPage(r.id) ?? r, a = new Map(i.elements.map((e) => [e.id, e])), o = e.selection.unlockedNodes.map((e) => a.get(e.id) ?? e), s = e.view.originOf(r.id);
	if (o.length === 0 || !s) return;
	let c = e.view.zoom, l = df(o, {
		elements: dt(e),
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
				return Dd(e.view.zoom);
			}
		}
	});
	if (!l) return;
	let u = Id(e, r);
	Sd(e, {
		onEnd(t, n) {
			e.view.setSnapLines({
				h: [],
				pageId: "",
				v: []
			}), n && e.history.commit();
		},
		onMove(t) {
			let n = ff(t, e, s, e.view.zoom), i = l(n, t.startPoint, t.event.shiftKey), a = u(i.patches).some((e) => i.patches.some((t) => t.id === e.id));
			e.view.setSnapLines({
				h: a ? [] : i.hLines,
				pageId: r.id,
				v: a ? [] : i.vLines
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: pf(e, t.clientX, t.clientY, s, c),
		tag: "resize",
		target: t.currentTarget,
		threshold: 1
	});
}
function hf(e, t, n, i) {
	let a = e.element.find(n);
	if (!a || a.node.locked) return;
	let o = e.canvas.getPage(i.id)?.elements.find((e) => e.id === n) ?? a.node, s = t.currentTarget, c = e.view.originOf(i.id);
	if (!c) return;
	let l = e.view.zoom, u = pf(e, t.clientX, t.clientY, c, l), d = w(o, dt(e)), f = S(d), p = Math.atan2(u.y - f.y, u.x - f.x), m = o.rotation, h = S(o), g = o.width, _ = o.height, v = {
		x: h.x - f.x,
		y: h.y - f.y
	}, y = Id(e, i), b = t.shiftKey, x;
	Sd(e, {
		onEnd(t, n) {
			n && e.history.commit();
		},
		onMove(t) {
			t.event !== x && (x = t.event, b = t.event.shiftKey);
			let i = ff(t, e, c, e.view.zoom), a = Math.atan2(i.y - f.y, i.x - f.x), o = m + (a - p) * 180 / Math.PI;
			b && (o = Math.round(o / 15) * 15);
			let s = Et(ut(o), 1), l = { rotation: s };
			if (v.x !== 0 || v.y !== 0) {
				let e = r(v, s - m);
				l.x = Et(f.x + e.x - g / 2), l.y = Et(f.y + e.y - _ / 2);
			}
			y([{
				id: n,
				patch: l
			}]);
		},
		onShiftChange(e) {
			b = e;
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: u,
		tag: "rotate",
		target: s,
		threshold: 1
	});
}
var gf = [
	"x1",
	"y1",
	"x2",
	"y2"
], _f = /* @__PURE__ */ R({
	__name: "selection-member",
	props: {
		isKey: { type: Boolean },
		node: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = Ut((e) => w(t.node, e)), r = H(() => ({
			height: `${t.page.height * t.pxPerMm}px`,
			left: "0px",
			top: "0px",
			width: `${t.page.width * t.pxPerMm}px`
		}));
		function i(e) {
			return Hd({
				...n.value,
				rotation: e.rotation
			}, t.pxPerMm);
		}
		return (t, n) => V(u)(e.node) && e.node.points ? (I(), U("svg", {
			key: 0,
			class: "pointer-events-none absolute z-canvas-selection-member overflow-visible",
			style: s(r.value)
		}, [K("line", {
			x1: e.node.points[0].x * e.pxPerMm,
			y1: e.node.points[0].y * e.pxPerMm,
			x2: e.node.points[1].x * e.pxPerMm,
			y2: e.node.points[1].y * e.pxPerMm,
			stroke: "var(--color-accent)",
			"stroke-opacity": "0.5",
			"stroke-width": "1.5"
		}, null, 8, gf)], 4)) : (I(), U("div", {
			key: 1,
			class: D(["pointer-events-none absolute z-canvas-selection-member", e.isKey ? "border-2 border-accent" : "border border-accent/50"]),
			style: s(i(e.node))
		}, null, 6));
	}
}), vf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"pointer-events"
], yf = ["title", "onPointerdown"], bf = { class: "absolute inset-0 h-full w-full overflow-visible" }, xf = ["pointer-events"], Sf = ["onPointerdown"], Cf = {
	class: "pointer-events-none absolute left-1/2 h-px w-px",
	style: {
		top: 0,
		marginLeft: "-0.5px"
	}
}, wf = ["title"], Tf = { class: "absolute inset-0 h-full w-full overflow-visible" }, Ef = ["pointer-events"], Df = ["onPointerdown"], Of = /* @__PURE__ */ R({
	__name: "selection-overlay",
	props: {
		displayNodes: {},
		layer: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = J(), n = e, r = Z().store(), i = ke, o = [
			"nw",
			"ne",
			"se",
			"sw"
		], c = H(() => r.view.activeTool === "hand"), l = H(() => {
			let e = r.selection.getNodesOnPage(n.page.id, { visible: !0 });
			if (!n.displayNodes) return e;
			let t = new Map(n.displayNodes.map((e) => [e.id, e]));
			return e.map((e) => t.get(e.id) ?? e).filter((e) => e.visible);
		}), d = Ut((e) => {
			let [t] = l.value;
			return l.value.length !== 1 || !t ? {} : Hd({
				...w(t, e),
				rotation: t.rotation
			}, n.pxPerMm);
		}), f = H(() => r.selection.keyId), p = H(() => l.value.find((e) => !e.locked)), m = H(() => {
			let e = l.value[0];
			return e && u(e) ? e : null;
		}), h = H(() => m.value?.points ?? null), g = H(() => ({
			height: `${n.page.height * n.pxPerMm}px`,
			left: "0px",
			top: "0px",
			width: `${n.page.width * n.pxPerMm}px`
		})), _ = Ut((e) => {
			if (l.value.length < 2) return {};
			let t = a(l.value, e);
			return t ? Hd(t, n.pxPerMm) : {};
		}), v = {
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
		function y(e) {
			return {
				cursor: "move",
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				transform: "translate(-50%, -50%)"
			};
		}
		function b(e, t) {
			let i = m.value;
			i && rf(r, e, i.id, t, n.page);
		}
		function x(e) {
			if (e.button !== 0 || c.value || r.view.spacePanning) return;
			let t = p.value;
			t && (e.stopPropagation(), e.preventDefault(), r.scope.activate(n.page.id), Ld(r, e, t.id, n.page, { selectKeyObject: !1 }));
		}
		function S(e) {
			let t = v[e];
			return {
				cursor: t.cursor,
				left: t.left,
				top: t.top,
				transform: "translate(-50%, -50%)"
			};
		}
		function C(e, t) {
			mf(r, e, t, n.page);
		}
		function T(e) {
			let t = l.value[0];
			t && hf(r, e, t.id, n.page);
		}
		return (n, a) => e.layer === "move" ? (I(), U(E, { key: 0 }, [p.value && !c.value && !V(r).view.spacePanning && (l.value.length > 1 || !m.value) ? (I(), U("div", {
			key: 0,
			"data-test-part": "selection-overlay__move",
			class: D(["absolute -z-1 cursor-move", V(t)("selection-overlay__move")]),
			style: s(l.value.length > 1 ? V(_) : V(d)),
			onPointerdown: x
		}, null, 38)) : F("", !0)], 64)) : l.value.length === 1 && l.value[0] ? (I(), U(E, { key: 1 }, [m.value && h.value ? (I(), U(E, { key: 0 }, [(I(), U("svg", {
			class: "pointer-events-none absolute z-canvas-selection overflow-visible",
			style: s(g.value)
		}, [K("line", {
			x1: h.value[0].x * e.pxPerMm,
			y1: h.value[0].y * e.pxPerMm,
			x2: h.value[1].x * e.pxPerMm,
			y2: h.value[1].y * e.pxPerMm,
			stroke: "var(--color-accent)",
			"stroke-width": "1.5",
			class: "cursor-move",
			"pointer-events": m.value.locked || c.value ? "none" : "stroke",
			onPointerdown: x
		}, null, 40, vf)], 4)), !m.value.locked && V(r).view.activeTool !== "hand" ? (I(!0), U(E, { key: 0 }, W(h.value, (e, t) => (I(), U("div", {
			key: t,
			class: "pointer-events-auto absolute z-canvas-selection-handle h-2.5 w-2.5 border border-accent bg-handle hover:bg-accent/20",
			style: s(y(e)),
			title: V(M)("designer.selectionOverlay.dragEndpointTitle"),
			onPointerdown: q((e) => b(e, t), ["stop", "prevent"])
		}, null, 44, yf))), 128)) : F("", !0)], 64)) : (I(), U("div", {
			key: 1,
			class: "pointer-events-none absolute z-canvas-selection",
			style: s(V(d))
		}, [(I(), U("svg", bf, [K("rect", {
			width: "100%",
			height: "100%",
			fill: "none",
			stroke: "var(--color-accent)",
			class: "cursor-move",
			"pointer-events": l.value[0].locked || c.value ? "none" : "stroke",
			onPointerdown: x
		}, null, 40, xf)])), !l.value[0].locked && V(r).view.activeTool !== "hand" ? (I(), U(E, { key: 0 }, [(I(!0), U(E, null, W(V(i), (e) => (I(), U("div", {
			key: e,
			class: "pointer-events-auto absolute h-2 w-2 border border-accent bg-handle",
			style: s(S(e)),
			onPointerdown: q((t) => C(t, e), ["stop", "prevent"])
		}, null, 44, Sf))), 128)), K("div", Cf, [K("div", {
			class: "pointer-events-auto absolute h-4 w-4 -translate-x-1/2 -translate-y-6 cursor-grab rounded-full border border-accent bg-handle hover:bg-accent/20",
			style: {
				left: 0,
				top: 0
			},
			title: V(M)("designer.selectionOverlay.rotateTitle"),
			onPointerdown: q(T, ["stop", "prevent"])
		}, null, 40, wf)])], 64)) : F("", !0)], 4))], 64)) : l.value.length > 1 ? (I(), U(E, { key: 2 }, [(I(!0), U(E, null, W(l.value, (t) => (I(), z(_f, {
			key: t.id,
			"is-key": t.id === f.value,
			node: t,
			page: e.page,
			"px-per-mm": e.pxPerMm
		}, null, 8, [
			"is-key",
			"node",
			"page",
			"px-per-mm"
		]))), 128)), K("div", {
			class: "pointer-events-none absolute z-canvas-selection",
			style: s(V(_))
		}, [(I(), U("svg", Tf, [K("rect", {
			width: "100%",
			height: "100%",
			fill: "none",
			stroke: "var(--color-accent)",
			"stroke-dasharray": "4 3",
			class: "cursor-move",
			"pointer-events": c.value ? "none" : "stroke",
			onPointerdown: x
		}, null, 40, Ef)])), (I(!0), U(E, null, W(c.value ? [] : o, (e) => (I(), U("div", {
			key: e,
			class: "pointer-events-auto absolute h-2 w-2 border border-accent bg-handle",
			style: s(S(e)),
			onPointerdown: q((t) => C(t, e), ["stop", "prevent"])
		}, null, 44, Df))), 128))], 4)], 64)) : F("", !0);
	}
});
function kf(e, t, n) {
	return {
		x: e.x + (t.x - e.x) * n,
		y: e.y + (t.y - e.y) * n
	};
}
function Af(e, t, n) {
	let r = kf(e.point, e.outgoing, n), i = kf(e.outgoing, t.incoming, n), a = kf(t.incoming, t.point, n);
	return kf(kf(r, i, n), kf(i, a, n), n);
}
function jf(e, t, n) {
	let r, i = 1e400, a = t ? e.length : e.length - 1;
	for (let t = 0; t < a; t++) {
		let a = e[t], o = e[(t + 1) % e.length];
		if ([
			a.outgoing,
			o.incoming,
			o.point
		].every((e) => e.x === a.point.x && e.y === a.point.y)) continue;
		function s(e) {
			let t = Af(a, o, e);
			return (t.x - n.x) ** 2 + (t.y - n.y) ** 2;
		}
		function c(e, n) {
			n < i && (i = n, r = {
				index: t,
				point: Af(a, o, e),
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
function Mf(e, t, n) {
	let r = (t + 1) % e.length, i = e[t], a = e[r], o = kf(i.point, i.outgoing, n), s = kf(i.outgoing, a.incoming, n), c = kf(a.incoming, a.point, n), l = kf(o, s, n), u = kf(s, c, n), d = kf(l, u, n), f = [...e];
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
function Nf(e, t) {
	let n = xt(e.props), r = e.rotation * Math.PI / 180, i = t.x - e.x - e.width / 2, a = t.y - e.y - e.height / 2;
	return {
		x: ((i * Math.cos(r) + a * Math.sin(r)) / e.width + .5) * n.viewWidth,
		y: ((-i * Math.sin(r) + a * Math.cos(r)) / e.height + .5) * n.viewHeight
	};
}
function Pf(e, t, n, r) {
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
function Ff(e) {
	let { incoming: t, outgoing: n, point: r } = e;
	return t.x === r.x && t.y === r.y && n.x === r.x && n.y === r.y ? e : ye(r);
}
function If(e, t) {
	let n = xt(e.props), r = i(t, n.closed), { toPage: a } = de(e, n), o = a({
		x: r.x + r.width / 2,
		y: r.y + r.height / 2
	}), s = r.width / n.viewWidth * e.width, c = r.height / n.viewHeight * e.height;
	return {
		height: c,
		props: {
			...e.props,
			anchors: r.props.anchors,
			viewHeight: r.height,
			viewWidth: r.width
		},
		width: s,
		x: o.x - s / 2,
		y: o.y - c / 2
	};
}
function Lf(e) {
	return M(`elements.penElement.${e}`);
}
var Rf = ["data-dragging", "aria-label"], zf = ["transform"], Bf = ["d", "stroke-width"], Vf = ["d", "stroke-width"], Hf = [
	"cx",
	"cy",
	"r",
	"stroke-width"
], Uf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], Wf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], Gf = [
	"data-pen-control",
	"data-anchor-index",
	"cx",
	"cy",
	"r",
	"stroke-width",
	"onPointerdown"
], Kf = [
	"x",
	"y",
	"width",
	"height",
	"stroke-width"
], qf = [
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
], Jf = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "pen-edit-surface",
	props: {
		node: {},
		surface: {}
	},
	setup(e) {
		let t = J(), r = e, i = Z(), a = i.store(), { alt: o } = Ur(), c = B(), l = B(), u = ht(), d = ht(), f = H(() => a.view.pxPerMm), p = H(() => {
			if (d.value) return d.value.pullHandles ? "cell" : d.value.control === "point" ? "move" : o.value ? "crosshair" : "grabbing";
		}), m = H(() => xt(r.node.props)), h = H(() => {
			let e = m.value, { toPage: t } = de(r.node, e);
			return e.anchors.map((e) => ({
				incoming: t(e.incoming),
				outgoing: t(e.outgoing),
				point: t(e.point)
			}));
		}), g = H(() => bt(h.value, m.value.closed)), _ = `pen.edit.${r.node.id}`, v;
		Or([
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
			enabled: () => !!d.value || l.value !== void 0,
			target: c
		});
		function y(e) {
			i.commands.dispatch(`${_}.${e}`);
		}
		function b(e) {
			return p.value ? p.value : e === "point" ? o.value ? "cell" : "move" : o.value ? "crosshair" : "grab";
		}
		function x(e) {
			return We(r.surface.getBoundingClientRect(), {
				x: e.clientX,
				y: e.clientY
			}, f.value);
		}
		function S(e) {
			let t = d.value;
			if (t) {
				d.value = void 0;
				try {
					e ? t.edit.finish() : t.edit.cancel();
				} finally {
					t.captureTarget.hasPointerCapture(t.pointerId) && t.captureTarget.releasePointerCapture(t.pointerId);
				}
			}
		}
		function C(e, t, i) {
			let o = e.currentTarget;
			if (e.button !== 0 || !(o instanceof SVGElement) || a.view.spacePanning || d.value) return;
			e.preventDefault(), e.stopPropagation(), i === "point" && (l.value = t), u.value = void 0;
			let s = ct(a, r.node.id);
			if (!s) return;
			let f = i === "point" && e.altKey;
			d.value = {
				anchors: xt(r.node.props).anchors,
				captureTarget: o,
				control: f ? "outgoing" : i,
				edit: s,
				index: t,
				node: n(r.node),
				origin: Nf(r.node, x(e)),
				pointerId: e.pointerId,
				pullHandles: f
			}, c.value?.focus({ preventScroll: !0 }), o.setPointerCapture(e.pointerId);
		}
		function w(e) {
			let t = jf(h.value, m.value.closed, x(e));
			if (t && t.t > 0 && t.t < 1) return t;
		}
		function ee(e) {
			!d.value && !a.view.spacePanning && (u.value = w(e));
		}
		function te(e) {
			if (e.button !== 0 || a.view.spacePanning || d.value) return;
			let t = a.element.find(r.node.id)?.page;
			if (!t) return;
			let n = m.value, i = h.value, o = e.altKey || e.shiftKey || e.ctrlKey || e.metaKey ? void 0 : w(e);
			e.stopPropagation(), u.value = void 0, Ld(a, e, r.node.id, t, { onClick: () => {
				o && h.value === i && j(() => ne(n.anchors, o));
			} });
		}
		function ne(e, { index: t, t: n }) {
			let i = ct(a, r.node.id);
			if (i) try {
				i.update(If(r.node, Mf(e, t, n))) && (i.finish(), l.value = t + 1, c.value?.focus({ preventScroll: !0 }));
			} finally {
				i.cancel();
			}
		}
		function re() {
			let e = l.value, t = xt(r.node.props);
			if (e === void 0 || !t.anchors[e] || d.value) return;
			if (t.anchors.length <= (t.closed ? 3 : 2)) {
				a.ui.toast(Lf(t.closed ? "closedAnchorMinimum" : "openAnchorMinimum"));
				return;
			}
			let n = ct(a, r.node.id);
			if (n) try {
				let i = t.anchors.filter((t, n) => n !== e);
				n.update(If(r.node, i)) && (n.finish(), l.value = void 0);
			} finally {
				n.cancel();
			}
		}
		function O(e) {
			if (d.value || a.view.spacePanning) return;
			let { anchors: t } = xt(r.node.props), n = t[e];
			if (!n) return;
			let i = Ff(n);
			if (i === n) return;
			let o = ct(a, r.node.id);
			if (o) try {
				if (t[e] = i, !o.update(If(r.node, t))) return;
				o.finish();
			} finally {
				o.cancel();
			}
		}
		function k(e) {
			let t = d.value;
			if (!t || e.pointerId !== t.pointerId || a.view.spacePanning) return;
			let n = Nf(t.node, x(e)), r = t.anchors[t.index], i = {
				x: r[t.control].x + n.x - t.origin.x,
				y: r[t.control].y + n.y - t.origin.y
			}, o = t.anchors.map((n, r) => r === t.index ? Pf(n, t.control, i, e.altKey && !t.pullHandles) : n);
			t.edit.update(If(t.node, o)) || S(!1);
		}
		function A(e) {
			e.pointerId === d.value?.pointerId && j(() => S(!0));
		}
		function ie(e) {
			e.pointerId === d.value?.pointerId && j(() => S(!1));
		}
		function j(e) {
			try {
				e();
			} catch (e) {
				try {
					S(!1);
				} finally {
					i.errors.capture(e, { source: "canvas.pen.edit" });
				}
			}
		}
		return T(() => {
			v = i.commands.registerScoped([
				{
					id: `${_}.cancel`,
					run: () => {
						d.value ? S(!1) : l.value = void 0;
					},
					get title() {
						return Lf("cancelEdit");
					}
				},
				{
					id: `${_}.deleteAnchor`,
					run: re,
					get title() {
						return Lf("deleteAnchor");
					}
				},
				{
					id: `${_}.finish`,
					run: () => S(!0),
					get title() {
						return Lf("finishEdit");
					}
				}
			]);
		}), ve(() => {
			try {
				S(!1);
			} finally {
				v?.();
			}
		}), (e, n) => (I(), U("svg", {
			ref_key: "svg",
			ref: c,
			"data-component": "pen-edit-surface",
			"data-dragging": !!d.value,
			"data-pen-edit-overlay": "",
			class: D([V(t)("pen-edit-surface"), { [V(t)("pen-edit-surface--dragging")]: d.value }]),
			style: s({ cursor: p.value }),
			width: "100%",
			height: "100%",
			tabindex: "-1",
			"aria-label": V(Lf)("editHelp"),
			onBlur: n[1] ||= (e) => l.value = void 0,
			onPointermove: n[2] ||= (e) => j(() => k(e)),
			onPointerup: A,
			onPointercancel: ie,
			onLostpointercapture: ie
		}, [K("title", null, P(V(Lf)("editHelp")), 1), K("g", { transform: `scale(${f.value})` }, [
			K("path", {
				d: g.value,
				fill: "none",
				stroke: "var(--color-pen-control)",
				"stroke-width": 1 / f.value
			}, null, 8, Bf),
			K("path", {
				"data-test-part": "pen-path-hit",
				class: "touch-none cursor-crosshair [pointer-events:stroke]",
				d: g.value,
				fill: "none",
				stroke: "transparent",
				"stroke-width": 14 / f.value,
				onPointermove: ee,
				onPointerleave: n[0] ||= (e) => u.value = void 0,
				onPointerdown: te
			}, null, 40, Vf),
			u.value ? (I(), U("circle", {
				key: 0,
				cx: u.value.point.x,
				cy: u.value.point.y,
				r: 4 / f.value,
				fill: "var(--color-handle)",
				stroke: "var(--color-pen-control)",
				"stroke-width": 1 / f.value,
				class: "pointer-events-none"
			}, null, 8, Hf)) : F("", !0),
			(I(!0), U(E, null, W(h.value, (e, n) => (I(), U("g", { key: n }, [
				K("line", {
					x1: e.incoming.x,
					y1: e.incoming.y,
					x2: e.point.x,
					y2: e.point.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value
				}, null, 8, Uf),
				K("line", {
					x1: e.point.x,
					y1: e.point.y,
					x2: e.outgoing.x,
					y2: e.outgoing.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value
				}, null, 8, Wf),
				(I(), U(E, null, W(["incoming", "outgoing"], (r) => K("circle", {
					key: r,
					"data-component": "pen-edit-surface__control",
					"data-pen-control": r,
					"data-anchor-index": n,
					class: D(V(t)("pen-edit-surface__control")),
					style: s({ cursor: b(r) }),
					cx: e[r].x,
					cy: e[r].y,
					r: 4 / f.value,
					fill: "var(--color-handle)",
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value,
					onPointerdown: (e) => j(() => C(e, n, r))
				}, null, 46, Gf)), 64)),
				l.value === n ? (I(), U("rect", {
					key: 0,
					class: "pointer-events-none",
					x: e.point.x - 7 / f.value,
					y: e.point.y - 7 / f.value,
					width: 14 / f.value,
					height: 14 / f.value,
					fill: "none",
					stroke: "var(--color-pen-anchor-selected)",
					"stroke-width": 2 / f.value
				}, null, 8, Kf)) : F("", !0),
				K("rect", {
					"data-component": "pen-edit-surface__control",
					"data-pen-control": "point",
					"data-anchor-index": n,
					"data-selected": l.value === n,
					class: D(V(t)("pen-edit-surface__control")),
					style: s({ cursor: b("point") }),
					x: e.point.x - 4 / f.value,
					y: e.point.y - 4 / f.value,
					width: 8 / f.value,
					height: 8 / f.value,
					fill: l.value === n ? "var(--color-pen-anchor-selected)" : "var(--color-pen-control)",
					stroke: l.value === n ? "var(--color-pen-anchor-selected-border)" : "var(--color-handle)",
					"stroke-width": (l.value === n ? 2 : 1) / f.value,
					onDblclick: q((e) => j(() => O(n)), ["stop", "prevent"]),
					onPointerdown: (e) => j(() => C(e, n, "point"))
				}, null, 46, qf)
			]))), 128))
		], 8, zf)], 46, Rf));
	}
}), [["__scopeId", "data-v-0339dd39"]]), Yf = [
	"data-panning",
	"data-closing",
	"aria-label"
], Xf = ["transform"], Zf = [
	"d",
	"stroke",
	"stroke-width"
], Qf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], $f = [
	"cx",
	"cy",
	"r"
], ep = [
	"cx",
	"cy",
	"r"
], tp = [
	"x",
	"y",
	"width",
	"height",
	"stroke-width"
], np = /* @__PURE__ */ new Map([[Ee, {
	create: /* @__PURE__ */ tn(/* @__PURE__ */ R({
		__name: "pen-surface",
		props: {
			pageId: {},
			surface: {}
		},
		setup(e) {
			let t = J(), n = e, r = Z(), a = r.store(), o = B(), s = B([]), c = B(), l = B(), u = B(), d = B(!1), f = H(() => a.view.pxPerMm), p = H(() => a.view.spacePanning), m = H(() => a.element.getToolProps(Ee)), g = H(() => {
				let e = [...s.value];
				return c.value && l.value === void 0 && !d.value && e.push(ye(c.value)), bt(e, d.value);
			}), _ = `pen.${n.pageId}`, v;
			Or([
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
				r.commands.dispatch(`${_}.${e}`);
			}
			function b(e) {
				return We(n.surface.getBoundingClientRect(), {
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
			function C() {
				S(), s.value = [], c.value = void 0, d.value = !1;
			}
			function w(e = !1) {
				if (s.value.length < 2) C();
				else try {
					_e(a, Ee, i(s.value, e, m.value), n.pageId);
				} finally {
					C();
				}
			}
			function ee() {
				S(), s.value.pop(), d.value = !1, s.value.length === 0 && C();
			}
			function te(e) {
				if (e.button !== 0 || p.value || u.value !== void 0) return;
				e.preventDefault(), e.stopPropagation(), o.value?.focus({ preventScroll: !0 }), a.scope.activate(n.pageId), a.ui.closeContextMenu();
				let t = b(e);
				if (x(t)) {
					w(!0);
					return;
				}
				let r = s.value.at(-1)?.point;
				r && Math.hypot(t.x - r.x, t.y - r.y) * f.value < 2 || (s.value.push(ye(t)), l.value = s.value.length - 1, u.value = e.pointerId, o.value?.setPointerCapture(e.pointerId), c.value = void 0);
			}
			function ne(e) {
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
			function re(e) {
				e.pointerId === u.value && S();
			}
			function O(e) {
				e.pointerId === u.value && C();
			}
			function k() {
				l.value === void 0 && (c.value = void 0, d.value = !1);
			}
			function A(e) {
				r.errors.capture(e, { source: "canvas.pen" });
			}
			function ie(e) {
				try {
					e();
				} catch (e) {
					C(), A(e);
				}
			}
			return T(() => {
				v = r.commands.registerScoped([
					{
						id: `${_}.finish`,
						run: () => w(),
						get title() {
							return Lf("finish");
						}
					},
					{
						id: `${_}.cancel`,
						run: () => C(),
						get title() {
							return Lf("cancel");
						}
					},
					{
						id: `${_}.removeAnchor`,
						run: () => ee(),
						get title() {
							return Lf("removeAnchor");
						}
					}
				]);
			}), ve(() => {
				C(), v?.();
			}), (e, n) => (I(), U("svg", {
				ref_key: "svg",
				ref: o,
				"data-component": "pen-surface",
				"data-panning": p.value,
				"data-closing": d.value,
				"data-pen-overlay": "",
				class: D([V(t)("pen-surface"), {
					[V(t)("pen-surface--panning")]: p.value,
					[V(t)("pen-surface--closing")]: d.value
				}]),
				width: "100%",
				height: "100%",
				tabindex: "-1",
				"aria-label": V(Lf)("help"),
				onPointerdown: n[0] ||= (e) => ie(() => te(e)),
				onPointermove: ne,
				onPointerup: re,
				onPointercancel: O,
				onLostpointercapture: O,
				onPointerleave: k,
				onDblclick: n[1] ||= q((e) => y("finish"), ["stop", "prevent"]),
				onContextmenu: n[2] ||= q((e) => y("cancel"), ["stop", "prevent"])
			}, [K("title", null, P(V(Lf)("help")), 1), K("g", {
				transform: `scale(${f.value})`,
				"pointer-events": "none"
			}, [K("path", {
				d: g.value,
				fill: "none",
				stroke: String(m.value.stroke ?? "#333333"),
				"stroke-width": V(h)(m.value)
			}, null, 8, Zf), (I(!0), U(E, null, W(s.value, (e, t) => (I(), U("g", { key: t }, [
				K("line", {
					x1: e.incoming.x,
					y1: e.incoming.y,
					x2: e.outgoing.x,
					y2: e.outgoing.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value
				}, null, 8, Qf),
				K("circle", {
					cx: e.incoming.x,
					cy: e.incoming.y,
					r: 2 / f.value,
					fill: "var(--color-pen-control)"
				}, null, 8, $f),
				K("circle", {
					cx: e.outgoing.x,
					cy: e.outgoing.y,
					r: 2 / f.value,
					fill: "var(--color-pen-control)"
				}, null, 8, ep),
				K("rect", {
					x: e.point.x - 3 / f.value,
					y: e.point.y - 3 / f.value,
					width: 6 / f.value,
					height: 6 / f.value,
					fill: "var(--color-handle)",
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / f.value
				}, null, 8, tp)
			]))), 128))], 8, Xf)], 42, Yf));
		}
	}), [["__scopeId", "data-v-17856cde"]]),
	edit: Jf
}]]);
function rp(e) {
	let t = Z(), n = t.store();
	return {
		creationSurface: Ut((e) => {
			let t = n.view.activeTool;
			if (!t.startsWith("element:")) return;
			let r = t.slice(8), i = np.get(r)?.create;
			if (i && e.getCreatable(r)) return {
				component: i,
				type: r
			};
		}),
		editSurface: H(() => {
			if (n.view.activeTool !== "select" || n.view.settings.previewWithData || n.view.spacePanning) return;
			let { nodes: r } = t.getSelection(), i = r.length === 1 ? r[0] : void 0;
			if (!i?.visible || i.locked) return;
			let a = np.get(i.type)?.edit;
			if (a && n.element.find(i.id)?.page.id === e().id) return {
				component: a,
				node: i
			};
		})
	};
}
var ip = ["title"], ap = {
	key: 0,
	class: "shrink-0 whitespace-nowrap text-accent"
}, op = ["data-page-surface"], sp = {
	key: 1,
	class: "pointer-events-none absolute inset-0 isolate"
}, cp = { class: "absolute inset-0 isolate z-canvas-content" }, lp = 17, up = 2, dp = /* @__PURE__ */ R({
	__name: "page-view",
	props: {
		offsetX: {},
		offsetY: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = J(), n = e, r = Z(), i = r.store(), { commands: a } = r, o = B(), { creationSurface: c, editSurface: l } = rp(() => n.page), u = {
			bottom: `calc(100% + ${up}px)`,
			height: `${lp}px`,
			lineHeight: `${lp}px`
		}, d = H(() => {
			let { offsetX: e, offsetY: t, page: r } = n, a = t;
			for (let n of i.view.pageLayouts) n.y >= t || n.x >= e + r.width || n.x + n.page.width <= e || (a = Math.min(a, t - n.y - n.page.height));
			return a;
		}), f = H(() => d.value * n.pxPerMm >= 21), p = H(() => i.canvas.getPage(n.page.id)?.elements ?? i.canvas.resolve(n.page, n.page.elements)), m = H(() => i.template.editingId !== null), h = H(() => n.page.id === i.template.editingTemplate?.evenPage?.id ? 2 : 1), g = H(() => {
			if (i.template.editingTemplate?.facingPages) {
				let e = h.value === 2 ? "evenPages" : "oddPages";
				return `${n.page.name} · ${M(`designer.templateBanner.${e}`)}`;
			}
			return n.page.name;
		}), v = H(() => {
			let e = i.template.resolveFor(n.page);
			if (m.value) {
				let t = i.template.editingTemplate;
				e = t ? he(i.document.data, t, h.value) : void 0;
			}
			return !e || e.page.elements.length === 0 ? [] : i.canvas.resolve(n.page, e.page.elements);
		}), y = H(() => {
			let e = i.template.resolveEditingPage(n.page.id);
			return e ? $e(e) : i.template.effectiveBackground(n.page) || "#ffffff";
		}), x = H(() => i.scope.active?.id === n.page.id), S = H(() => i.element.draftPageId === n.page.id ? i.element.draftElement : null), C = H(() => i.view.snapLines.pageId === n.page.id ? i.view.snapLines : null), w = H(() => {
			let e = i.view.settings.gridSize * n.pxPerMm;
			return {
				backgroundImage: "linear-gradient(to right, var(--color-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--color-grid) 1px, transparent 1px)",
				backgroundSize: `${e}px ${e}px`
			};
		}), T = H(() => {
			let e = _(n.page);
			return {
				height: `${e.height * n.pxPerMm}px`,
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				width: `${e.width * n.pxPerMm}px`
			};
		});
		function ee(e) {
			return Math.round(e * 100) / 100;
		}
		function te(e) {
			if (e.button === 1 || i.view.spacePanning || (i.scope.activate(n.page.id), i.ui.closeContextMenu(), e.button !== 0)) return;
			if (i.view.activeTool === "select") {
				wd(i, e, n.page);
				return;
			}
			let t = b(i.view.activeTool, r.elements);
			if (t?.kind === "element" && t.elementType) {
				if (c.value) return;
				let a = ne().find((t) => ie(t, re(e), r.elements));
				if (a) {
					Ld(i, e, a.id, n.page);
					return;
				}
				Fd(i, e, t.elementType, n.page, r);
			}
		}
		function ne() {
			return p.value.filter((e) => e.visible && i.selection.has(e.id));
		}
		function re(e) {
			let t = e.currentTarget.getBoundingClientRect();
			return We(t, {
				x: e.clientX,
				y: e.clientY
			}, n.pxPerMm);
		}
		function O(e) {
			i.scope.activate(n.page.id);
			let t = gt(i).contentMmFromClient(e.clientX, e.clientY, i.view.zoom), r = mn(a, [...Me(t), "edit.selectAll"], k);
			i.template.isContainer(n.page.id) ? i.ui.openContextMenu(e.clientX, e.clientY, [
				...r,
				{ type: "divider" },
				...mn(a, [{
					args: [n.page.id],
					id: "template.pageSetup"
				}], k)
			]) : i.ui.openContextMenu(e.clientX, e.clientY, [
				...r,
				{ type: "divider" },
				...mn(a, [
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
				], k)
			]);
		}
		function k(e, ...t) {
			a.dispatch(e, ...t);
		}
		function A(e) {
			e.button === 0 && !i.view.spacePanning && i.view.activeTool !== "hand" && e.stopPropagation();
		}
		async function j(e) {
			let t = e.dataTransfer?.files?.[0];
			t && (e.preventDefault(), await Rd(r, t, n.page, re(e)));
		}
		return (n, r) => (I(), U("div", {
			class: "absolute",
			style: s({
				left: `${e.offsetX * e.pxPerMm}px`,
				top: `${e.offsetY * e.pxPerMm}px`,
				width: `${e.page.width * e.pxPerMm}px`,
				height: `${e.page.height * e.pxPerMm}px`
			})
		}, [f.value ? (I(), U("div", {
			key: 0,
			class: "absolute inset-x-0 flex cursor-pointer items-center justify-between gap-2 overflow-hidden px-0.5 text-[14px] text-ink-dim select-none",
			style: u,
			title: g.value,
			onPointerdown: A,
			onDblclick: r[0] ||= q((t) => k(m.value ? "template.pageSetup" : "file.pageSetup", e.page.id), ["stop"])
		}, [K("span", { class: D(["min-w-0 truncate", { "text-accent": x.value }]) }, P(V(M)("designer.pageView.pageSummary", {
			pageName: g.value,
			width: ee(e.page.width),
			height: ee(e.page.height)
		})), 3), m.value ? (I(), U("span", ap, P(V(M)("designer.pageView.templateEditingBadge")), 1)) : F("", !0)], 40, ip)) : F("", !0), K("div", {
			ref_key: "surface",
			ref: o,
			"data-test-part": "page-surface",
			class: D(["absolute inset-0 isolate [box-shadow:0_2px_18px_var(--color-shadow)]", [V(t)("page-surface"), { "outline outline-1 outline-selection-border": x.value }]]),
			"data-page-surface": e.page.id,
			style: s({ background: V(Fe)(y.value) }),
			onPointerdown: te,
			onContextmenu: q(O, ["prevent"]),
			onDragover: r[1] ||= q(() => {}, ["prevent"]),
			onDrop: j
		}, [
			G(Of, {
				layer: "move",
				"display-nodes": p.value,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"display-nodes",
				"page",
				"px-per-mm"
			]),
			K("div", {
				"data-test-part": "page-view__content",
				class: D(["absolute inset-0 overflow-hidden", V(t)("page-view__content")])
			}, [
				V(i).view.settings.showGrid ? (I(), U("div", {
					key: 0,
					class: "pointer-events-none absolute inset-0",
					style: s(w.value)
				}, null, 4)) : F("", !0),
				v.value.length > 0 ? (I(), U("div", sp, [(I(!0), U(E, null, W(v.value, (t, n) => (I(), z(Wd, {
					key: `template-${t.id}`,
					"read-only": "",
					node: t,
					index: n,
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, [
					"node",
					"index",
					"page",
					"px-per-mm"
				]))), 128))])) : F("", !0),
				K("div", cp, [(I(!0), U(E, null, W(p.value, (t, n) => (I(), z(Wd, {
					key: t.id,
					node: t,
					index: n,
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, [
					"node",
					"index",
					"page",
					"px-per-mm"
				]))), 128))]),
				S.value ? (I(), z(Wd, {
					key: 2,
					node: S.value,
					index: -1,
					page: e.page,
					"px-per-mm": e.pxPerMm,
					"is-draft": ""
				}, null, 8, [
					"node",
					"page",
					"px-per-mm"
				])) : F("", !0),
				G(Qd, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				V(i).view.settings.showMargins && e.page.margins ? (I(), U("div", {
					key: 3,
					"data-test-part": "page-view__margins",
					class: D(["pointer-events-none absolute z-canvas-guide border border-dashed border-accent/60", V(t)("page-view__margins")]),
					style: s(T.value)
				}, null, 6)) : F("", !0),
				G(nf, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				G(Jd, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				C.value ? (I(), U(E, { key: 4 }, [(I(!0), U(E, null, W(C.value.v, (t, n) => (I(), U("div", {
					key: `v-${n}`,
					class: "pointer-events-none absolute z-canvas-snap",
					style: s({
						left: `${t * e.pxPerMm}px`,
						top: 0,
						bottom: 0,
						width: "1px",
						background: "var(--color-snap)"
					})
				}, null, 4))), 128)), (I(!0), U(E, null, W(C.value.h, (t, n) => (I(), U("div", {
					key: `h-${n}`,
					class: "pointer-events-none absolute z-canvas-snap",
					style: s({
						top: `${t * e.pxPerMm}px`,
						left: 0,
						right: 0,
						height: "1px",
						background: "var(--color-snap)"
					})
				}, null, 4))), 128))], 64)) : F("", !0),
				G($d, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"])
			], 2),
			G(Of, {
				"display-nodes": p.value,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"display-nodes",
				"page",
				"px-per-mm"
			]),
			o.value ? (I(), U(E, { key: 0 }, [V(c) ? (I(), z(_t(V(c).component), {
				key: V(c).type,
				"page-id": e.page.id,
				surface: o.value
			}, null, 8, ["page-id", "surface"])) : V(l) ? (I(), z(_t(V(l).component), {
				key: V(l).node.id,
				node: V(l).node,
				surface: o.value
			}, null, 8, ["node", "surface"])) : F("", !0)], 64)) : F("", !0)
		], 46, op)], 4));
	}
}), fp = ["data-orientation"], pp = /* @__PURE__ */ R({
	__name: "ruler",
	props: { orientation: {} },
	setup(e) {
		let t = e, n = Z().store(), r = B(null), i = null, a = null;
		function o() {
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
		function s(e) {
			if (e.button !== 0 || n.view.settings.guidesLocked) return;
			let r = gt(n).contentMmFromClient(e.clientX, e.clientY, n.view.zoom), i = t.orientation === "horizontal", a = n.view.pageLayouts.find((e) => i ? r.x >= e.x && r.x <= e.x + e.page.width : r.y >= e.y && r.y <= e.y + e.page.height) ?? n.view.getLayout(n.scope.active?.id ?? "");
			if (!a) return;
			let o = n.view.toLocal(a.page.id, r);
			if (!o) return;
			let s = i ? o.y : o.x, c = n.guide.add(a.page.id, i ? "horizontal" : "vertical", s, { transient: !0 });
			c && (n.scope.activate(a.page.id), Yd(n, e, a.page, c, { discardIfUnmoved: !0 }));
		}
		return Je(() => {
			n.view.scrollPos.left, n.view.scrollPos.top, n.view.zoom, n.view.cursorContent?.x, n.view.cursorContent?.y, o();
		}), T(() => {
			a = new MutationObserver(o), a.observe(document.documentElement, {
				attributeFilter: ["theme-mode"],
				attributes: !0
			});
			let e = r.value;
			e && (i = new ResizeObserver(() => {
				o();
			}), i.observe(e));
		}), ve(() => {
			a?.disconnect(), a = null, i?.disconnect(), i = null;
		}), (t, n) => (I(), U("canvas", {
			ref_key: "canvasRef",
			ref: r,
			class: D(["block bg-panel", e.orientation === "horizontal" ? "h-(--ruler-thickness) w-full" : "h-full w-(--ruler-thickness)"]),
			"data-component": "ruler",
			"data-orientation": e.orientation,
			onPointerdown: s
		}, null, 42, fp));
	}
}), mp = { class: "flex w-full items-center gap-3" }, hp = { class: "shrink-0 text-compact text-ink-dim" }, gp = { class: "min-w-0 flex-1" }, _p = { class: "flex w-full flex-wrap items-center gap-x-3 gap-y-2" }, vp = ["title"], yp = { class: "flex shrink-0 items-center gap-1 text-compact text-ink-dim" }, bp = { class: "w-32 shrink-0" }, xp = /* @__PURE__ */ R({
	__name: "template-editing-banner",
	setup(e) {
		let t = Z(), n = t.store(), r = B(""), i = H({
			get() {
				let e = n.template.editingPage?.id, t = e ? n.template.resolveEditingPage(e) : void 0;
				return t ? $e(t) : "#ffffff";
			},
			set(e) {
				let r = n.template.editingId;
				r && t.commands.invoke("template.update", r, { background: e }, { transient: !0 });
			}
		}), a = H(() => [{
			label: M("designer.templateBanner.noTemplateLabel"),
			value: ""
		}, ...n.template.list.filter((e) => e.id !== n.template.editingId).map((e) => ({
			label: e.name,
			value: e.id
		}))]);
		function o() {
			t.commands.dispatch("template.pageSetup");
		}
		function s() {
			let e = n.template.editingId;
			e && r.value.trim() && t.commands.invoke("template.rename", e, r.value);
		}
		function c() {
			n.history.commit();
		}
		function l(e) {
			let r = n.template.editingId;
			r && t.commands.invoke("template.update", r, { facingPages: e });
		}
		function u(e) {
			let r = n.template.editingId;
			r && typeof e == "string" && t.commands.invoke("template.update", r, { baseTemplateId: e });
		}
		return j(() => n.template.editingTemplate?.name ?? "", (e) => {
			r.value = e;
		}, { immediate: !0 }), (e, d) => {
			let f = yn, p = vr, m = Pr, h = fr;
			return I(), U(E, null, [K("div", mp, [
				G(Q, {
					name: "template",
					class: "h-4 w-4 shrink-0 text-accent"
				}),
				K("span", hp, P(V(M)("designer.templateBanner.editingLabel")), 1),
				K("div", gp, [G(f, {
					modelValue: r.value,
					"onUpdate:modelValue": d[0] ||= (e) => r.value = e,
					"data-tutorial-control": "template-name",
					size: "small",
					"aria-label": V(M)("designer.templateBanner.nameLabel"),
					onBlur: s,
					onEnter: s
				}, null, 8, ["modelValue", "aria-label"])]),
				G(p, {
					"data-tutorial-control": "template-settings",
					size: "small",
					variant: "outline",
					onClick: o
				}, {
					icon: k(() => [G(Q, {
						name: "sliders",
						class: "h-3.5 w-3.5"
					})]),
					default: k(() => [L(" " + P(V(M)("designer.pageView.pageSettingsLabel")), 1)]),
					_: 1
				}),
				G(p, {
					"data-tutorial-control": "template-done",
					size: "small",
					theme: "primary",
					variant: "base",
					onClick: d[1] ||= (e) => V(t).commands.dispatch("template.exitEdit")
				}, {
					icon: k(() => [G(Q, {
						name: "check",
						class: "h-3.5 w-3.5"
					})]),
					default: k(() => [L(" " + P(V(M)("designer.templateBanner.doneButton")), 1)]),
					_: 1
				})
			]), K("div", _p, [
				K("div", {
					class: "flex shrink-0 items-center gap-1 text-compact text-ink-dim",
					title: V(M)("designer.templateBanner.backgroundHint")
				}, [L(P(V(M)("designer.templateBanner.backgroundLabel")) + " ", 1), G(Kn, {
					modelValue: i.value,
					"onUpdate:modelValue": d[2] ||= (e) => i.value = e,
					"reset-value": "",
					onCommit: c
				}, null, 8, ["modelValue"])], 8, vp),
				V(n).template.editingTemplate?.owner ? F("", !0) : (I(), z(m, {
					key: 0,
					"data-tutorial-control": "facing-pages",
					checked: V(n).template.editingTemplate?.facingPages === !0,
					onChange: d[3] ||= (e) => l(!!e)
				}, {
					default: k(() => [L(P(V(M)("designer.templateBanner.facingPages")), 1)]),
					_: 1
				}, 8, ["checked"])),
				K("label", yp, [L(P(V(M)("designer.templateBanner.baseTemplateLabel")) + " ", 1), K("div", bp, [G(h, {
					size: "small",
					value: V(n).template.editingTemplate?.baseTemplateId ?? "",
					options: a.value,
					"aria-label": V(M)("designer.templateBanner.baseTemplateLabel"),
					onChange: u
				}, null, 8, [
					"value",
					"options",
					"aria-label"
				])])])
			])], 64);
		};
	}
});
function Sp(e, t) {
	let n = B(!1), r, i = H(() => n.value ? "cursor-grabbing select-none" : e.spacePanning || e.activeTool === "hand" ? "cursor-grab" : "");
	function a(i) {
		if (!e.spacePanning && e.activeTool !== "hand" && i.button !== 1) return;
		i.preventDefault(), i.stopPropagation();
		let a = t.value;
		if (!a) return;
		r?.(), n.value = !0;
		let o = i.clientX, s = i.clientY, c = a.scrollLeft, l = a.scrollTop;
		r = rr({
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
	return ve(() => r?.()), {
		onStagePointerDown: a,
		panningClass: i
	};
}
function Cp(e) {
	let { bannerHeight: t, contentEl: n, isTemplateEditing: r, scrollEl: i, store: a } = e, o = null;
	In(i, () => {
		i.value && a.view.setViewportSize({
			height: i.value.clientHeight,
			width: i.value.clientWidth
		});
	});
	function s() {
		return a.view.settings.showRulers ? 20 : 0;
	}
	function c() {
		return r.value ? t.value + 40 : 0;
	}
	function l() {
		let e = i.value;
		e && (a.view.setScrollPos({
			left: e.scrollLeft,
			top: e.scrollTop
		}), g());
	}
	function u(e) {
		if (!(e.ctrlKey || e.metaKey)) return;
		e.preventDefault();
		let t = i.value;
		if (!t) return;
		let n = t.getBoundingClientRect(), r = e.clientX - n.left, o = e.clientY - n.top;
		d(a.view.zoom * Math.exp(-e.deltaY * .0018), {
			x: r,
			y: o
		});
	}
	function d(e, t) {
		let r = i.value;
		if (!r || !n.value) {
			a.view.setZoom(e);
			return;
		}
		let o = s(), l = o + c(), u = r.getBoundingClientRect(), d = gt(a), f = (e) => d.contentMmFromClient(u.left + e.x, u.top + e.y, a.view.zoom), p = t ?? {
			x: (o + r.clientWidth) / 2,
			y: (l + r.clientHeight) / 2
		}, m = f(p);
		if (!t) {
			let e = a.view.pageLayouts, t = a.view.getLayout(a.page.activeId) ?? e[0];
			if (!e.some(({ page: e, x: t, y: n }) => m.x >= t && m.x <= t + e.width && m.y >= n && m.y <= n + e.height) && t) {
				let n = f({
					x: o,
					y: l
				}), i = f({
					x: r.clientWidth,
					y: r.clientHeight
				}), s = [t, ...e].find(({ page: e, x: t, y: r }) => t < i.x && t + e.width > n.x && r < i.y && r + e.height > n.y);
				if (s) {
					let { page: e, x: t, y: r } = s, o = {
						x: (Math.max(t, n.x) + Math.min(t + e.width, i.x)) / 2,
						y: (Math.max(r, n.y) + Math.min(r + e.height, i.y)) / 2
					};
					p = {
						x: p.x + (o.x - m.x) * a.view.pxPerMm,
						y: p.y + (o.y - m.y) * a.view.pxPerMm
					}, m = o;
				} else m = {
					x: t.x + t.page.width / 2,
					y: t.y + t.page.height / 2
				};
			}
		}
		let h = a.view.zoom;
		a.view.setZoom(e), h !== a.view.zoom && N(() => d.scrollToContentPoint(m, p.x, p.y, a.view.zoom));
	}
	function f() {
		let e = i.value, t = a.view.pagesBoundsMm;
		if (!e || !t) return;
		let n = (t.width + 80) * C, r = (t.height + 80) * C, o = e.clientWidth - s(), l = e.clientHeight - s() - c();
		a.view.setZoom(Ze(Math.min(o / n, l / r), .05, 4)), N(() => {
			let n = a.view.pxPerMm;
			e.scrollLeft = (t.x + t.width / 2) * n + s() - e.clientWidth / 2, e.scrollTop = (t.y + t.height / 2) * n + s() - (e.clientHeight + c()) / 2;
		});
	}
	function p() {
		a.view.setZoom(1), N(() => m(a.page.active, "instant"));
	}
	function m(e, t = "smooth") {
		let n = i.value, r = e ? a.view.getLayout(e.id) : null, o = r ? {
			...r,
			height: r.page.height,
			width: r.page.width
		} : a.view.pagesBoundsMm;
		n && o && n.scrollTo({
			behavior: t,
			left: (o.x + o.width / 2) * a.view.pxPerMm + s() - n.clientWidth / 2,
			top: (o.y + o.height / 2) * a.view.pxPerMm + s() - n.clientHeight / 2
		});
	}
	function h(e) {
		let t = a.view.getLayout(e.id);
		t && i.value && i.value.scrollTo({
			behavior: "smooth",
			left: (t.x - 10) * a.view.pxPerMm,
			top: (t.y - 10) * a.view.pxPerMm
		});
	}
	function g() {
		o && a.view.setCursorContent(gt(a).contentMmFromClient(o.x, o.y, a.view.zoom));
	}
	function _(e) {
		o = {
			x: e.clientX,
			y: e.clientY
		}, g();
	}
	function v() {
		o = null, a.view.setCursorContent(null);
	}
	return j(() => [a.view.zoom, a.view.settings.showRulers], g, { flush: "post" }), j(() => [
		a.scope.id,
		a.template.editingTemplate?.facingPages,
		t.value
	], () => {
		N(f);
	}), T(() => {
		gt(a).registerStageElements(i.value, n.value), gt(a).registerStageController({
			centerPages: m,
			fitToViewport: f,
			scrollToPage: h,
			zoomReset: p,
			zoomTo: d
		});
		let e = i.value;
		e && a.view.setViewportSize({
			height: e.clientHeight,
			width: e.clientWidth
		});
	}), ve(() => {
		a.view.setViewportSize({
			height: 0,
			width: 0
		}), v(), gt(a).registerStageElements(null, null), gt(a).registerStageController(null);
	}), {
		onScroll: l,
		onStagePointerLeave: v,
		onStagePointerMove: _,
		onWheel: u
	};
}
var wp = ["title"], Tp = ["title"], Ep = ["onClick"], Dp = { class: "flex-1 truncate text-left" }, Op = {
	key: 0,
	class: "text-caption text-accent"
}, kp = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "canvas-stage",
	setup(e) {
		let t = J(), n = Z().store(), { commands: r } = Z(), i = B(null), a = B(null), o = B(null), c = B(!1), l = B(null), { height: u } = Mn(l);
		Or([{
			run: C,
			shortcut: "Escape"
		}], {
			enabled: () => c.value,
			target: () => document
		});
		let d = H(() => ({
			height: `${n.view.contentSizeMm.height * n.view.pxPerMm}px`,
			width: `${n.view.contentSizeMm.width * n.view.pxPerMm}px`
		})), f = H(() => n.template.editingTemplate !== void 0), { onStagePointerDown: p, panningClass: m } = Sp(n.view, i), { onScroll: h, onStagePointerLeave: g, onStagePointerMove: _, onWheel: v } = Cp({
			bannerHeight: u,
			contentEl: a,
			isTemplateEditing: f,
			scrollEl: i,
			store: n
		}), y = H(() => n.view.settings.showRulers ? "pt-(--ruler-thickness) pl-(--ruler-thickness)" : "");
		Xn(o, C);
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
			e.button !== 0 || n.view.spacePanning || n.view.activeTool === "hand" || e.target instanceof Element && e.target.closest("[data-page-surface]") || (n.view.activeTool === "select" ? (n.ui.closeContextMenu(), wd(n, e)) : n.selection.clear()), p(e);
		}
		function T(e) {
			e.target instanceof Element && e.target.closest("[data-page-surface]") || (e.preventDefault(), n.ui.openContextMenu(e.clientX, e.clientY, ee()));
		}
		function ee() {
			return [
				...mn(r, St.map((e) => `canvas.background.${e.id}`), b),
				Hr(),
				...mn(r, ["canvas.background.custom"], b)
			];
		}
		return (e, r) => (I(), U("div", {
			class: "relative flex-1 overflow-hidden",
			style: s({
				"--ruler-thickness": `${V(20)}px`,
				background: V(n).view.canvasBackground
			})
		}, [
			V(n).view.settings.showRulers ? (I(), U(E, { key: 0 }, [
				G(pp, {
					orientation: "horizontal",
					class: "absolute inset-x-0 top-0 z-canvas-tools"
				}),
				G(pp, {
					orientation: "vertical",
					class: "absolute inset-y-0 left-0 z-canvas-tools"
				}),
				r[6] ||= K("div", {
					"aria-hidden": "true",
					class: "absolute top-0 left-0 z-canvas-tools size-(--ruler-thickness) bg-panel",
					"data-component": "ruler-corner"
				}, null, -1),
				r[7] ||= K("div", {
					"aria-hidden": "true",
					class: "pointer-events-none absolute top-(--ruler-thickness) right-0 bottom-0 left-(--ruler-thickness) z-canvas-tools",
					"data-component": "ruler-shadow"
				}, null, -1)
			], 64)) : F("", !0),
			f.value ? (I(), U("div", {
				key: 1,
				ref_key: "bannerRef",
				ref: l,
				class: "absolute left-8 top-7 z-canvas-tools flex w-120 max-w-[calc(100%-44px)] flex-wrap items-center gap-x-3 gap-y-2 rounded border border-edge bg-panel-2 px-3 py-2 [box-shadow:0_6px_20px_var(--color-shadow)]"
			}, [G(xp)], 512)) : F("", !0),
			f.value ? F("", !0) : (I(), U("div", {
				key: 2,
				ref_key: "locateGroupRef",
				ref: o,
				"data-component": "canvas-locator",
				class: D(["absolute bottom-3 right-3 z-canvas-tools flex items-stretch [border-radius:3px] border border-edge bg-floating-panel", V(t)("canvas-locator")])
			}, [
				K("button", {
					"data-test-part": "canvas-locator__button",
					type: "button",
					class: D(["flex h-7 w-7 items-center justify-center text-ink-dim hover:bg-panel-3 hover:text-ink", V(t)("canvas-locator__button")]),
					title: V(M)("designer.canvasStage.locateCurrentPageTitle"),
					onClick: r[0] ||= (e) => b("view.centerPages")
				}, [G(Q, {
					name: "locate",
					class: "h-4 w-4"
				})], 10, wp),
				K("div", { class: D(["w-px [margin:5px_0] [background:var(--color-edge)]", V(t)("canvas-locator__divider")]) }, null, 2),
				K("button", {
					"data-test-part": "canvas-locator__button",
					type: "button",
					class: D(["flex h-7 w-7 items-center justify-center text-ink-dim hover:bg-panel-3 hover:text-ink", V(t)("canvas-locator__button")]),
					title: V(M)("designer.canvasStage.selectPageTitle"),
					onClick: r[1] ||= (e) => S(!c.value)
				}, [G(Q, {
					name: "chevron-down",
					class: "h-3.5 w-3.5"
				})], 10, Tp),
				c.value ? (I(), U("div", {
					key: 0,
					class: D(["absolute right-0 min-w-52.5 max-h-60 overflow-y-auto border border-edge bg-panel-2 [bottom:calc(100%_+_6px)] [padding:4px_0] [border-radius:3px] [box-shadow:0_8px_24px_var(--color-shadow)]", V(t)("canvas-locator__menu")])
				}, [(I(!0), U(E, null, W(V(n).view.pageLayouts, (e, r) => (I(), U("button", {
					key: e.page.id,
					"data-component": "canvas-locator__item",
					type: "button",
					class: D(["flex w-full items-center gap-1.5 [padding:5px_10px] text-xs text-left text-ink whitespace-nowrap hover:bg-menu-hover hover:text-menu-foreground", V(t)("canvas-locator__item")]),
					onClick: (t) => x(e.page)
				}, [
					G(Q, {
						name: "locate",
						class: "h-3.5 w-3.5 shrink-0"
					}),
					K("span", Dp, P(V(M)("designer.canvasStage.pageSummary", {
						pageName: e.page.name || V(M)("designer.canvasStage.numberedPageName", { pageNumber: r + 1 }),
						width: e.page.width,
						height: e.page.height
					})), 1),
					e.page.id === V(n).page.activeId ? (I(), U("span", Op, P(V(M)("designer.canvasStage.currentPageIndicator")), 1)) : F("", !0)
				], 10, Ep))), 128))], 2)) : F("", !0)
			], 2)),
			K("div", {
				ref_key: "scrollEl",
				ref: i,
				"data-tutorial-control": "canvas-background",
				class: D(["absolute inset-0 overflow-auto", [V(m), y.value]]),
				onScroll: r[2] ||= (...e) => V(h) && V(h)(...e),
				onWheel: r[3] ||= (...e) => V(v) && V(v)(...e),
				onPointerdown: w,
				onPointermove: r[4] ||= (...e) => V(_) && V(_)(...e),
				onPointerleave: r[5] ||= (...e) => V(g) && V(g)(...e),
				onContextmenu: T
			}, [K("div", {
				ref_key: "contentEl",
				ref: a,
				class: "relative",
				style: s(d.value)
			}, [(I(!0), U(E, null, W(V(n).view.pageLayouts, (e) => (I(), z(dp, {
				key: e.page.id,
				page: e.page,
				"offset-x": e.x,
				"offset-y": e.y,
				"px-per-mm": V(n).view.pxPerMm
			}, null, 8, [
				"page",
				"offset-x",
				"offset-y",
				"px-per-mm"
			]))), 128)), G(Ed)], 4)], 34)
		], 4));
	}
}), [["__scopeId", "data-v-3be278d0"]]), Ap = 8, jp = /* @__PURE__ */ R({
	__name: "context-menu",
	setup(e) {
		let t = Z().store(), n = oe(Mt, void 0), { isTop: r, zIndex: i } = Nt(() => t.ui.contextMenu.open), a = B(null);
		Or([{
			run: t.ui.closeContextMenu,
			shortcut: "Escape"
		}], {
			enabled: () => t.ui.contextMenu.open && r.value,
			target: () => document
		});
		let o = H(() => {
			let e = t.ui.contextMenu.items.length * 30 + 10, n = t.ui.contextMenu.x, r = t.ui.contextMenu.y;
			return n + 200 > window.innerWidth && (n = window.innerWidth - 200 - Ap), r + e > window.innerHeight && (r = window.innerHeight - e - Ap), {
				x: Math.max(Ap, n),
				y: Math.max(Ap, r)
			};
		});
		function c(e) {
			e.disabled || (e.keepOpen || t.ui.closeContextMenu(), e.action());
		}
		function l(e) {
			if (io(e)) return;
			let n = a.value;
			n && e.target instanceof Node && n.contains(e.target) || t.ui.contextMenu.open && t.ui.closeContextMenu();
		}
		return T(() => {
			window.addEventListener("pointerdown", l, !0);
		}), ve(() => {
			window.removeEventListener("pointerdown", l, !0);
		}), (e, r) => (I(), z(xe, { to: V(n)?.() ?? "body" }, [V(t).ui.contextMenu.open ? (I(), U("div", {
			key: 0,
			ref_key: "menuRef",
			ref: a,
			"data-context-menu": "",
			class: "fixed min-w-45 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]",
			style: s({
				left: `${o.value.x}px`,
				top: `${o.value.y}px`,
				zIndex: V(i)
			}),
			onPointerdown: r[0] ||= q(() => {}, ["stop"]),
			onContextmenu: r[1] ||= q(() => {}, ["prevent"])
		}, [G(ho, {
			items: V(t).ui.contextMenu.items,
			onSelect: c
		}, null, 8, ["items"])], 36)) : F("", !0)], 8, ["to"]));
	}
}), Mp = /* @__PURE__ */ R({
	__name: "extension-slot",
	props: { name: {} },
	setup(e) {
		let t = e, n = Z(), r = H(() => n.extensions.list(t.name));
		return (e, t) => (I(!0), U(E, null, W(r.value, (e) => (I(), z(V(Sr), {
			key: `${e.pluginId}:${e.id}`,
			runtime: V(n).errors
		}, {
			default: k(() => [(I(), z(_t(e.value.component), o({ ref_for: !0 }, e.value.props), null, 16))]),
			_: 2
		}, 1032, ["runtime"]))), 128));
	}
}), Np = [
	"data-kind",
	"onMouseenter",
	"onMouseleave",
	"onFocusin",
	"onFocusout"
], Pp = ["aria-label"], Fp = ["aria-label"], Ip = /*#__PURE__*/ tn(/* @__PURE__ */ R({
	__name: "toast-host",
	setup(e) {
		let t = J(), n = oe(Mt, void 0), r = Z(), i = r.store(), a = H(() => r.zIndex.currentZIndex + 1);
		function o(e, t) {
			let n = t.currentTarget;
			n instanceof HTMLElement && n.matches(":hover, :focus-within") || i.ui.resumeToast(e);
		}
		return (e, r) => {
			let c = eo, l = Ha;
			return I(), z(xe, { to: V(n)?.() ?? "body" }, [g(K("div", {
				"data-component": "designer-feedback",
				class: D(["fixed inset-0 flex items-start justify-center box-border overflow-hidden pointer-events-none px-4 py-6", V(t)("designer-feedback")]),
				style: s({ zIndex: a.value })
			}, [G(Pt, {
				name: "designer-feedback",
				tag: "div",
				class: D(["flex flex-col items-center gap-2 box-border w-full max-w-110 max-h-full overflow-y-auto p-2 pointer-events-auto", V(t)("designer-feedback__list")])
			}, {
				default: k(() => [(I(!0), U(E, null, W(V(i).ui.toasts, (e) => (I(), U("div", {
					key: e.id,
					"data-component": "designer-feedback__item",
					"data-kind": e.kind,
					class: D(["shrink-0 max-w-full", [V(t)("designer-feedback__item"), V(t)(`designer-feedback__item--${e.kind}`)]]),
					onMouseenter: (t) => V(i).ui.pauseToast(e.id),
					onMouseleave: (t) => o(e.id, t),
					onFocusin: (t) => V(i).ui.pauseToast(e.id),
					onFocusout: (t) => o(e.id, t)
				}, [e.kind === "error" ? (I(), z(c, {
					key: 0,
					"data-component": "designer-feedback__notification",
					class: D(V(t)("designer-feedback__notification")),
					theme: "error",
					title: V(M)("designer.toastHost.errorTitle"),
					content: e.text,
					duration: 0,
					role: "alert",
					onCloseBtnClick: (t) => V(i).ui.dismissToast(e.id)
				}, {
					"close-btn": k(() => [K("button", {
						type: "button",
						class: D(["inline-flex items-center justify-center border-0 rounded-[var(--td-radius-default)] bg-transparent text-ink-dim cursor-pointer w-5.5 h-5.5 p-0 focus-visible:[outline:1px_solid_var(--color-accent)] hover:bg-panel-3 hover:text-ink", V(t)("designer-feedback__close")]),
						"aria-label": V(M)("components.baseDialog.closeLabel")
					}, [G(V(mr))], 10, Pp)]),
					_: 1
				}, 8, [
					"class",
					"title",
					"content",
					"onCloseBtnClick"
				])) : (I(), z(l, {
					key: 1,
					"data-component": "designer-feedback__message",
					class: D(V(t)("designer-feedback__message")),
					theme: e.kind,
					content: e.text,
					duration: 0,
					"close-btn": "",
					role: "status",
					onCloseBtnClick: (t) => V(i).ui.dismissToast(e.id)
				}, {
					"close-btn": k(() => [K("button", {
						type: "button",
						class: D(["inline-flex items-center justify-center border-0 rounded-[var(--td-radius-default)] bg-transparent text-ink-dim cursor-pointer w-5.5 h-5.5 p-0 focus-visible:[outline:1px_solid_var(--color-accent)] hover:bg-panel-3 hover:text-ink", V(t)("designer-feedback__close")]),
						"aria-label": V(M)("components.baseDialog.closeLabel")
					}, [G(V(mr))], 10, Fp)]),
					_: 1
				}, 8, [
					"class",
					"theme",
					"content",
					"onCloseBtnClick"
				]))], 42, Np))), 128))]),
				_: 1
			}, 8, ["class"])], 6), [[jt, V(i).ui.toasts.length > 0]])], 8, ["to"]);
		};
	}
}), [["__scopeId", "data-v-7e35576e"]]), Lp = {
	"data-designer-shell": "",
	class: "flex h-full flex-col overflow-hidden bg-app text-ink",
	style: { minHeight: "var(--designer-min-height)" }
}, Rp = { class: "flex min-h-0 flex-1 flex-nowrap" }, zp = { class: "flex min-w-0 flex-1 flex-col" }, Bp = { class: "flex h-7 shrink-0 items-center overflow-hidden border-t border-edge bg-panel px-3 text-compact text-ink-dim" }, Vp = /* @__PURE__ */ R({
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
		let n = Z(), r = e, { commands: i, errors: a } = n, o = [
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
		}, c = H(() => o.map((e) => ({
			icon: s[e],
			items: cn(i.byGroup(e), d),
			label: to[e]
		})));
		function u(e) {
			(e.ctrlKey || e.metaKey) && e.preventDefault();
		}
		function d(e, ...t) {
			i.dispatch(e, ...t);
		}
		function f() {
			d("view.zoomFit");
		}
		return zn(() => n.store().ui.themeMode, (e) => n.errors.capture(e, { source: "theme.transition" })), no(n), Rn(window, "wheel", u, {
			capture: !0,
			passive: !1
		}), T(() => {
			if (window === window.top) {
				let e = Yr(window, () => n.store().document.dirty);
				t(e);
			}
			requestAnimationFrame(() => {
				f();
			});
		}), (e, t) => (I(), U("div", Lp, [
			r.menuBar ? (I(), z(Oo, {
				key: 0,
				"data-tutorial": "menu",
				menus: c.value
			}, null, 8, ["menus"])) : F("", !0),
			G(Mp, { name: "designer.shell.before" }),
			K("div", Rp, [
				r.toolBar ? (I(), z(Go, { key: 0 })) : F("", !0),
				K("div", zp, [r.optionsBar ? (I(), z(zo, { key: 0 })) : F("", !0), G(V(Sr), { runtime: V(a) }, {
					fallback: k(({ error: e, reset: t }) => [G(Fr, {
						detail: V(l)(e),
						class: "min-h-0 flex-1",
						title: V(M)("designer.designerShell.canvasRenderFailed"),
						onRetry: t
					}, null, 8, [
						"detail",
						"title",
						"onRetry"
					])]),
					default: k(() => [G(kp, { "data-tutorial": "canvas" })]),
					_: 1
				}, 8, ["runtime"])]),
				r.panels ? (I(), z(yd, { key: 1 })) : F("", !0)
			]),
			K("div", Bp, [G(xd)]),
			r.infoBar ? (I(), z(Qu, {
				key: 1,
				onFit: f
			})) : F("", !0),
			G(Mp, { name: "designer.shell.after" }),
			G(jp),
			G(Ip),
			G(pl),
			G(Ys, { name: "page" }, {
				default: k(({ session: e }) => [G(dl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(Ko),
			G(ul),
			G(Js),
			G(Sc),
			G(Ys, { name: "repeat" }, {
				default: k(({ session: e }) => [G(gl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(Ys, { name: "follow" }, {
				default: k(({ session: e }) => [G(wc, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(Ys, { name: "follow-join" }, {
				default: k(({ session: e }) => [G(wc, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(Ys, { name: "follow-manager" }, {
				default: k(({ session: e }) => [G(cl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(Ys, { name: "repeat-manager" }, {
				default: k(({ session: e }) => [G(Fl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(Ys, { name: "element" }, {
				default: k(({ session: e }) => [G(yc, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			G(ll),
			G(qo),
			G(fu),
			G(Iu)
		]));
	}
});
export { Vp as default };
