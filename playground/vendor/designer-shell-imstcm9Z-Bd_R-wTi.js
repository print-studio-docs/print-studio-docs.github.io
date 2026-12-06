import { $ as e, $r as t, $t as n, Ar as r, Bn as i, Br as a, Bt as o, Cr as s, Di as c, Do as l, Dr as u, Ei as d, Eo as f, Er as p, Fa as m, Fi as h, Fs as g, Gn as _, Gr as v, Ha as y, Ii as b, Ir as x, Ji as S, Jo as C, Jr as w, K as T, Ka as E, Kt as ee, La as D, Lr as O, Ma as k, Mr as A, Mt as j, N as te, Nn as ne, No as M, Nt as re, O as ie, Oi as ae, Pr as oe, Q as se, Qa as N, R as ce, Ra as le, Rr as ue, Rs as P, Si as de, Sr as fe, T as pe, Tn as me, Tr as he, Un as ge, Va as _e, Vn as ve, Vr as ye, W as be, Wi as F, Wr as xe, Xr as Se, Yn as Ce, Yr as we, Za as Te, Zo as Ee, Zr as De, _i as Oe, _t as ke, ai as Ae, an as je, ao as Me, as as Ne, br as Pe, c as Fe, ci as Ie, co as Le, cr as Re, ct as ze, da as I, dn as Be, dr as Ve, ea as L, eo as He, es as Ue, fr as We, fs as R, ft as Ge, gi as Ke, gn as qe, gr as Je, gt as Ye, hi as Xe, hr as Ze, ia as z, io as B, it as Qe, jn as $e, jo as V, ki as et, ls as tt, lt as nt, mr as rt, na as H, ns as U, oi as it, oo as at, or as ot, p as st, pa as W, pr as ct, qr as lt, ra as G, rs as ut, ta as K, tn as dt, tt as ft, ua as q, ur as pt, vi as mt, vo as ht, vr as gt, wa as _t, wi as vt, wr as yt, xa as bt, xi as xt, y as St, yi as Ct, yo as wt, yr as Tt, yt as Et, za as Dt, zr as Ot, zs as J } from "./types-B8tu2Vnx-DanZ2vha.js";
import { E as kt, I as Y, P as At, a as jt, c as Mt, m as Nt, p as Pt, t as Ft } from "./inspector-layout-DQvF25oa-C9otg9eB.js";
import { $ as It, $t as Lt, A as Rt, At as zt, B as Bt, Bt as Vt, C as Ht, Ct as Ut, D as Wt, Dt as Gt, E as Kt, Et as qt, F as Jt, Ft as Yt, G as Xt, Gt as Zt, H as Qt, Ht as $t, I as en, It as tn, J as nn, Jt as rn, K as an, Kt as on, L as sn, Lt as cn, M as ln, Mt as un, N as dn, Nt as fn, O as pn, Ot as mn, P as hn, Pt as gn, Q as _n, Qt as vn, R as yn, Rt as bn, S as xn, St as Sn, T as Cn, Tt as X, U as wn, Ut as Tn, V as En, Vt as Dn, W as On, Wt as kn, X as An, Xt as jn, Y as Mn, Yt as Nn, Z as Pn, Zt as Fn, _ as Z, _t as In, a as Ln, an as Rn, at as zn, b as Q, bt as Bn, c as Vn, cn as Hn, ct as Un, d as Wn, dn as Gn, dt as Kn, en as qn, et as Jn, f as Yn, fn as Xn, ft as Zn, g as Qn, gt as $n, h as er, hn as tr, ht as nr, i as rr, in as ir, it as ar, j as or, jt as sr, k as cr, kt as lr, l as ur, ln as dr, lt as fr, m as pr, mn as mr, mt as hr, n as gr, nn as _r, nt as vr, o as yr, on as br, ot as xr, p as Sr, pn as Cr, pt as $, q as wr, qt as Tr, r as Er, rn as Dr, rt as Or, s as kr, sn as Ar, st as jr, t as Mr, tn as Nr, tt as Pr, u as Fr, un as Ir, ut as Lr, v as Rr, vt as zr, w as Br, wt as Vr, x as Hr, xt as Ur, y as Wr, yt as Gr, z as Kr, zt as qr } from "./standalone-D-CL79vM-CZn8FMwy.js";
import { t as Jr } from "./document-unload-guard-DiyKeiVr-yl_KPSgY.js";
// ../node_modules/.pnpm/tdesign-icons-vue-next@0.4.12_vue@3.5.46_typescript@5.9.3_/node_modules/tdesign-icons-vue-next/esm/components/caret-right-small.js
function Yr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Xr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Yr(Object(n), !0).forEach(function(t) {
			tr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Yr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Zr = {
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
}, Qr = W({
	name: "CaretRightSmallIcon",
	props: {
		size: { type: String },
		onClick: { type: Function },
		fillColor: { type: [Array, String] },
		strokeColor: { type: [Array, String] },
		strokeWidth: { type: Number }
	},
	setup(e, t) {
		var { attrs: n } = t, r = ht, i = (r ? r() : `${bt()?.uid ?? "unknown"}`).replace(/[^a-zA-Z0-9_]/g, ""), a = L(() => e.size), o = L(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[0] : e.strokeColor : "currentColor"), s = L(() => e.strokeColor ? Array.isArray(e.strokeColor) ? e.strokeColor[1] ?? e.strokeColor[0] : e.strokeColor : "currentColor"), c = L(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "transparent"), l = L(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[1] ?? e.fillColor[0] : e.fillColor : "transparent"), u = L(() => e.fillColor ? Array.isArray(e.fillColor) ? e.fillColor[0] : e.fillColor : "currentColor"), { className: d, style: f } = Cr(a), p = L(() => [
			"t-icon",
			"t-icon-caret-right-small",
			d.value
		]), m = L(() => Xr(Xr({ fill: "none" }, f.value), n.style)), h = L(() => ({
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
		return () => mr(Zr, h.value);
	}
}), $r = 200;
function ei(e, t, n, r) {
	var i = -1, a = nr, o = !0, s = e.length, c = [], l = t.length;
	if (!s) return c;
	n && (t = Pr(t, Gr(n))), r ? (a = Dr, o = !1) : t.length >= $r && (a = En, o = !1, t = new Or(t));
	e: for (; ++i < s;) {
		var u = e[i], d = n == null ? u : n(u);
		if (u = r || u !== 0 ? u : 0, o && d === d) {
			for (var f = l; f--;) if (t[f] === d) continue e;
			c.push(u);
		} else a(t, d, r) || c.push(u);
	}
	return c;
}
var ti = Un(function(e, t) {
	return xr(e) ? ei(e, wn(t, 1, xr, !0)) : [];
}), ni = 0;
function ri(e) {
	var t = ++ni;
	return cn(e) + t;
}
var ii = {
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
}, ai = "32px", oi = [
	"info",
	"success",
	"warning",
	"error",
	"question",
	"loading"
], si = Object.keys({
	center: {
		left: "50%",
		top: "50%",
		transform: "translateX(-50%) translateY(-50%)"
	},
	left: {
		left: ai,
		top: "50%",
		transform: "translateY(-50%)"
	},
	bottom: {
		bottom: ai,
		left: "50%",
		transform: "translateX(-50%)"
	},
	right: {
		right: ai,
		top: "50%",
		transform: "translateY(-50%)"
	},
	top: {
		top: ai,
		left: "50%",
		transform: "translateX(-50%)"
	},
	"top-left": {
		left: ai,
		top: ai
	},
	"top-right": {
		right: ai,
		top: ai
	},
	"bottom-left": {
		left: ai,
		bottom: ai
	},
	"bottom-right": {
		right: ai,
		bottom: ai
	}
}), ci = {
	duration: 200,
	easing: "linear"
};
function li(e, t) {
	for (var n = Object.keys(t), r = 0; r < n.length; r += 1) {
		var i = n[r];
		e.style[i] = t[i];
	}
}
function ui(e, t, n) {
	return si.includes(e) ? [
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
function di(e, t) {
	return si.includes(e) ? [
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
function fi(e, t) {
	var n;
	if (e) {
		var r = ui(t, e?.offsetWidth || 0, e?.offsetHeight || 0);
		r && (li(e, r[r.length - 1]), (n = e.animate) == null || n.call(e, r, ci));
	}
}
function pi(e, t, n) {
	if (e) {
		var r = di(t, e.offsetHeight || 0);
		if (!r) n();
		else {
			li(e, r[r.length - 1]);
			var i = e.animate && e.animate(r, ci);
			i ? i.onfinish = function() {
				e.style.display = "none", n();
			} : (e.style.display = "none", n());
		}
	}
}
function mi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function hi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? mi(Object(n), !0).forEach(function(t) {
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : mi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var gi = W({
	name: "TMessage",
	props: hi(hi({}, ii), {}, {
		placement: String,
		className: String
	}),
	setup: function(e, t) {
		var n = t.slots, r = t.expose, i = Bn("message"), a = qt({
			InfoCircleFilledIcon: Rn,
			CheckCircleFilledIcon: Gn,
			ErrorCircleFilledIcon: Ar,
			HelpCircleFilledIcon: br,
			CloseIcon: Hn
		}), o = a.InfoCircleFilledIcon, s = a.CheckCircleFilledIcon, c = a.ErrorCircleFilledIcon, l = a.HelpCircleFilledIcon, u = a.CloseIcon, d = Bn(), f = Tn(), p = Gt(), m = U(null), h = U(null), g = L(function() {
			var t = {};
			return oi.forEach(function(n) {
				return t[`${d.value}-is-${n}`] = e.theme === n;
			}), [
				i.value,
				t,
				$({}, `${d.value}-is-closable`, e.closeBtn || n.closeBtn),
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
				v(), pi(m.value, e.placement, function() {
					var t, n;
					(t = e.onClose) == null || t.call(e, { trigger: "duration-end" }), (n = e.onDurationEnd) == null || n.call(e);
				});
			}, e.duration)));
		}, b = function() {
			var e = I(u, null, null);
			return I("span", {
				class: `${i.value}__close`,
				onClick: _
			}, [f("closeBtn", e)]);
		}, x = function() {
			if (e.icon !== !1) {
				if (It(e.icon)) return e.icon(_t);
				if (n.icon) return n.icon(null);
				var t = {
					info: o,
					success: s,
					warning: c,
					error: c,
					question: l,
					loading: Mn
				}[e.theme];
				return I(t, null, null);
			}
		};
		return _e(function() {
			e.duration && y();
		}), E(function() {
			fi(m.value, e.placement);
		}), r({ close: _ }), function() {
			return I("div", {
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
}), _i = {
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
}, vi = W({
	name: "TTabPanel",
	props: _i,
	setup: function(e) {
		var t = Bn("tab-panel"), n = un().STATUS, r = Gt();
		Yt();
		var i = k("tabs"), a = L(function() {
			return e.value === i.value.value;
		}), o = U(!e.lazy || a.value);
		f(a, function() {
			a.value ? o.value ||= !0 : e.destroyOnHide && (o.value = !1);
		}, { immediate: !0 });
		var s = L(function() {
			return [t.value, $({}, n.value.hidden, !a.value)];
		});
		return function() {
			return o.value ? I("div", {
				key: e.value,
				class: s.value
			}, [r("default", "panel")]) : null;
		};
	}
}), yi = {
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
}, bi = W({
	name: "TTabNavItem",
	props: {
		index: Number,
		active: { type: Boolean },
		theme: yi.theme,
		size: yi.size,
		placement: yi.placement,
		label: { type: null },
		disabled: _i.disabled,
		removable: _i.removable,
		value: _i.value,
		draggable: _i.draggable,
		onClick: Function,
		onTabRemove: Function,
		onTabPanelRemove: Function
	},
	setup: function(e) {
		var t = U();
		Ut(t);
		var n = Bn("tabs__nav-item"), r = qt({ CloseIcon: Hn }).CloseIcon, i = Bn(), a = un(), o = a.STATUS, s = a.SIZE, c = function(t) {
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
		}, u = L(function() {
			return $($($($($($($($({}, n.value, !0), `${i.value}-tabs__nav--card`, e.theme === "card"), o.value.disabled, e.disabled), o.value.active, e.active), `${i.value}-is-left`, e.placement === "left"), `${i.value}-is-right`, e.placement === "right"), s.value.medium, e.size === "medium"), s.value.large, e.size === "large");
		}), d = function() {
			return e.removable && !e.disabled ? I("span", {
				onClick: function(e) {
					return c({ e });
				},
				class: "remove-btn"
			}, [I(r, null, null)]) : null;
		}, f = function() {
			return I("div", {
				class: u.value,
				onClick: l,
				ref: t,
				draggable: e.draggable
			}, [I("span", { class: `${n.value}-text-wrapper` }, [e.label]), d()]);
		}, p = function() {
			return I("div", {
				class: u.value,
				onClick: l,
				draggable: e.draggable
			}, [I("div", {
				class: [`${n.value}-wrapper`, $($({}, o.value.disabled, e.disabled), o.value.active, e.active)],
				ref: t
			}, [I("span", { class: `${n.value}-text-wrapper` }, [e.label])]), d()]);
		};
		return function() {
			return e.theme === "card" ? f() : p();
		};
	}
}), xi = W({
	props: {
		navs: { type: Array },
		placement: yi.placement,
		value: yi.value
	},
	setup: function(e) {
		var t = Bn("tabs"), n = Bn(), r = U(), i = L(function() {
			return [`${t.value}__bar`, `${n.value}-is-${e.placement}`];
		}), a = U(null), o = function() {
			for (var t = ["left", "right"].includes(e.placement.toLowerCase()) ? ["height", "top"] : ["width", "left"], n = on(t, 2), r = n[0], i = n[1], a = 0, o = 0; o < e.navs.length; o++) {
				var s;
				if (e.navs[o].props.value === e.value) break;
				if ((s = e.navs[o]) != null && s.el) {
					var c = getComputedStyle(e.navs[o].el)[r];
					a += parseFloat(c);
				}
			}
			return e.navs[o] ? $($({}, i, `${a}px`), r, e.navs[o].el ? getComputedStyle(e.navs[o].el)[r] : "0px") : {};
		}, s = function() {
			return a.value = o();
		};
		return E(function() {
			Dt(function() {
				s();
			});
		}), f([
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
			Dt(function() {
				s();
			});
		}), An(r, vr(function() {
			s();
		}, 35)), function() {
			return I("div", {
				class: i.value,
				style: a.value,
				ref: r
			}, null);
		};
	}
}), Si = function(e) {
	return e?.offsetWidth || 0;
}, Ci = function(e) {
	return e?.offsetLeft || 0;
};
function wi(e, t, n) {
	var r = e.navsContainer, i = e.activeTab, a = e.rightOperations, o = e.leftOperations, s = Si(i), c = Si(r), l = Ci(i), u = Si(a), d = Si(o);
	if (n === "auto") {
		if (l - d < t) return l - d;
		if (l + s > t + c - u) return l + s - c + u;
	} else if (n === "start") return l - d;
	else if (n === "center") return l + (s - c) / 2;
	else if (n === "end") return l + s - c + u;
	return t;
}
function Ti(e, t, n) {
	var r = e.navsContainer, i = e.activeTab, a = Si(r), o = Si(i), s = Math.abs(a - o);
	return n === "next" ? t + s : t - s;
}
function Ei(e) {
	var t = e.navsWrap, n = e.navsContainer, r = e.rightOperations, i = e.toRightBtn, a = Si(t), o = Si(n), s = Si(r), c = Si(i);
	return a - o + s - c;
}
function Di(e, t) {
	return Math.max(0, Math.min(e, t));
}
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Oi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Ai = W({
	name: "TTabNav",
	resizeObserver: null,
	props: {
		theme: yi.theme,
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
		value: yi.value,
		placement: yi.placement,
		scrollPosition: yi.scrollPosition,
		size: yi.size,
		disabled: yi.disabled,
		addable: yi.addable,
		onChange: yi.onChange,
		onAdd: yi.onAdd,
		onRemove: yi.onRemove,
		dragSort: yi.dragSort,
		onDragSort: yi.onDragSort
	},
	setup: function(e) {
		var t = Bn("tabs"), n = qt({
			ChevronLeftIcon: Ir,
			ChevronRightIcon: dr,
			AddIcon: Xn
		}), r = n.ChevronLeftIcon, i = n.ChevronRightIcon, a = n.AddIcon, o = Bn(), s = un().SIZE, c = U(0), l = U(), u = U(), d = U(), p = U(), m = U(), h = U(), g = U(0), _ = L(function() {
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
		}, y = L(function() {
			return ["left", "right"].includes(e.placement.toLowerCase());
		}), b = L(function() {
			return c.value > 1;
		}), x = L(function() {
			return c.value < g.value - 1;
		}), S = L(function() {
			return y.value ? {} : { transform: `translate3d(${-c.value}px, 0, 0)` };
		}), C = L(function() {
			return e.addable ? { "min-height": "48px" } : null;
		}), w = L(function() {
			return $($($({}, `${t.value}__btn`, !0), s.value.medium, e.size === "medium"), s.value.large, e.size === "large");
		}), T = L(function() {
			return ki($({}, `${t.value}__btn--left`, !0), w.value);
		}), ee = L(function() {
			return ki($({}, `${t.value}__btn--right`, !0), w.value);
		}), D = L(function() {
			return ki($({}, `${t.value}__add-btn`, !0), w.value);
		}), O = L(function() {
			return $($($($({}, `${t.value}__nav-container`, !0), `${t.value}__nav--card`, e.theme === "card"), `${o.value}-is-${e.placement}`, !0), `${o.value}-is-addable`, e.addable);
		}), k = L(function() {
			return $($({}, `${t.value}__nav-scroll`, !0), `${o.value}-is-scrollable`, b.value || x.value);
		}), A = L(function() {
			return [
				`${t.value}__nav-wrap`,
				`${o.value}-is-smooth`,
				$({}, `${o.value}-is-vertical`, y.value)
			];
		}), j = function(e) {
			c.value = Di(e, g.value);
		}, te = function(e) {
			j(Ti(v(), c.value, e));
		}, ne = function(e) {
			if (b.value || x.value) {
				e.preventDefault();
				var t = e.deltaX, n = e.deltaY;
				j(Math.abs(t) > Math.abs(n) ? c.value + t : c.value + n);
			}
		}, M = function() {
			setTimeout(function() {
				j(wi(v(), c.value, e.scrollPosition));
			}, 0);
		}, re = function() {
			Dt(function() {
				g.value = Ei(v()), g.value - c.value <= 0 && j(g.value);
			});
		};
		f([function() {
			return e.placement;
		}, function() {
			return e.panels;
		}], re), f([function() {
			return e.scrollPosition;
		}], M), zn(vr(re), l.value);
		var ie = function(t) {
			var n;
			(n = e.onAdd) == null || n.call(e, { e: t });
		}, ae = function(t, n) {
			var r = n.value;
			if (n.disabled || e.value === r) return !1;
			e.onChange(r);
		}, oe = function(t) {
			var n = t.e, r = t.value, i = t.index;
			e.onRemove({
				e: n,
				value: r,
				index: i
			});
		}, se = function(t) {
			t != null && t.$el && t?.value === e.value && h.value !== t.$el && (h.value = t.$el, M());
		}, N = _r(e).setNavsWrap;
		E(function() {
			N(u.value), re(), M();
		});
		var ce = function() {
			return e.panels.map(function(t, n) {
				var r, i = t != null && (r = t.children) != null && r.label ? t.children.label() : It(t.label) ? t.label(_t) : t.label || `选项卡${n + 1}`, a = e.dragSort;
				return a && t.draggable === !1 && (a = t.draggable), I(bi, {
					ref: se,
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
						return ae(e, t);
					},
					onTabRemove: oe,
					onTabPanelRemove: t.onRemove
				}, null);
			});
		}, le = function() {
			return [I("div", {
				ref: d,
				class: [`${t.value}__operations`, `${t.value}__operations--left`]
			}, [I(Pt, {
				name: "fade",
				mode: "out-in",
				appear: !0
			}, { default: function() {
				return [b.value ? I("div", {
					class: T.value,
					onClick: function() {
						return te("prev");
					}
				}, [I(r, null, null)]) : null];
			} })]), I("div", {
				ref: p,
				class: [`${t.value}__operations`, `${t.value}__operations--right`]
			}, [
				I(Pt, {
					name: "fade",
					mode: "out-in",
					appear: !0
				}, { default: function() {
					return [x.value ? I("div", {
						ref: m,
						class: ee.value,
						onClick: function() {
							return te("next");
						}
					}, [I(i, null, null)]) : null];
				} }),
				e.addable ? I("div", {
					class: D.value,
					onClick: ie
				}, [I(a, null, null)]) : null,
				_.value && e.action
			])];
		}, ue = function() {
			var t = ce();
			return I("div", { class: O.value }, [I("div", {
				class: k.value,
				onWheel: ne
			}, [I("div", {
				ref: u,
				class: A.value,
				style: S.value
			}, [e.theme !== "card" && I(xi, {
				placement: e.placement,
				value: e.value,
				navs: t
			}, null), t])])]);
		};
		return function() {
			return I("div", {
				ref: l,
				class: [`${t.value}__nav`],
				style: C.value
			}, [le(), ue()]);
		};
	}
}), ji = W({
	name: "TTabs",
	props: yi,
	setup: function(e) {
		var t = Bn("tabs"), n = Bn(), r = Tn(), i = tt(e), a = i.value, o = i.modelValue, s = i.onChange, c = fr(a, o, e.defaultValue ?? "", s), l = on(c, 2), u = l[0], d = l[1];
		He("tabs", { value: u });
		var f = function(t) {
			var n;
			(n = e.onAdd) == null || n.call(e, { e: t.e });
		}, p = function(e) {
			d(e);
		}, m = function(t) {
			var n, r = t.e, i = t.value, a = t.index;
			(n = e.onRemove) == null || n.call(e, {
				value: i,
				index: a,
				e: r
			});
		}, h = function() {
			var e = r("default");
			if (!e) return [];
			var t = function(e) {
				return e.map(function(e) {
					return e.children && $n(e.children) ? t(e.children) : e;
				}).flat().filter(function(e) {
					return e.type.name === "TTabPanel";
				});
			};
			return t(e);
		}, g = function() {
			var t, i = ((t = e.list) != null && t.length ? e.list : h()) || [], a = r("action"), o = i.map(function(e) {
				var t = e;
				return e.props && Object.keys(e.props).forEach(function(n) {
					t[n] = e.props[n];
				}), t;
			}), s = {
				theme: e.theme,
				value: u.value,
				size: e.size,
				disabled: e.disabled,
				placement: e.placement,
				scrollPosition: e.scrollPosition,
				addable: e.addable,
				panels: o,
				dragSort: e.dragSort,
				action: a
			};
			return I("div", { class: $($({}, `${n.value}-tabs__header`, !0), `${n.value}-is-${e.placement}`, !0) }, [I(Ai, le(s, {
				onDragSort: e.onDragSort,
				onChange: p,
				onAdd: f,
				onRemove: m
			}), null)]);
		}, _ = function() {
			var t, r = h();
			if ((t = e.list) != null && t.length) return e.list.map(function(e) {
				return I(vi, le(e, { onRemove: m }), null);
			});
			if (r && r.length) return I("div", { class: [`${n.value}-tabs__content`] }, [r]);
		};
		return function() {
			return I("div", { class: [t.value] }, [e.placement === "bottom" ? [_(), g()] : [g(), _()]]);
		};
	}
}), Mi = Pn(ji), Ni = Pn(vi), Pi = "__tdesign_tree-node__", Fi = /*#__PURE__*/ function() {
	function e(t) {
		_n(this, e), $(this, Pi, void 0), this[Pi] = t;
	}
	return rn(e, [
		{
			key: "value",
			get: function() {
				return this[Pi].value;
			}
		},
		{
			key: "label",
			get: function() {
				return this[Pi].label;
			}
		},
		{
			key: "data",
			get: function() {
				return this[Pi].data;
			}
		},
		{
			key: "actived",
			get: function() {
				return this[Pi].actived;
			}
		},
		{
			key: "expanded",
			get: function() {
				return this[Pi].expanded;
			}
		},
		{
			key: "checked",
			get: function() {
				return this[Pi].checked;
			}
		},
		{
			key: "indeterminate",
			get: function() {
				return this[Pi].indeterminate;
			}
		},
		{
			key: "loading",
			get: function() {
				return this[Pi].loading;
			}
		},
		{
			key: "disabled",
			get: function() {
				return this[Pi].isDisabled();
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
				return this[Pi].getLevel();
			}
		},
		{
			key: "getIndex",
			value: function() {
				return this[Pi].getIndex();
			}
		},
		{
			key: "isFirst",
			value: function() {
				return this[Pi].isFirst();
			}
		},
		{
			key: "isLast",
			value: function() {
				return this[Pi].isLast();
			}
		},
		{
			key: "isLeaf",
			value: function() {
				return this[Pi].isLeaf();
			}
		},
		{
			key: "insertBefore",
			value: function(e) {
				return this[Pi].insertBefore(e);
			}
		},
		{
			key: "insertAfter",
			value: function(e) {
				return this[Pi].insertAfter(e);
			}
		},
		{
			key: "appendData",
			value: function(e) {
				return this[Pi].append(e);
			}
		},
		{
			key: "getPath",
			value: function() {
				return this[Pi].getPath().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getParent",
			value: function() {
				return this[Pi].parent?.getModel();
			}
		},
		{
			key: "getParents",
			value: function() {
				return this[Pi].getParents().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getRoot",
			value: function() {
				return this[Pi].getRoot()?.getModel();
			}
		},
		{
			key: "getSiblings",
			value: function() {
				return this[Pi].getSiblings().map(function(e) {
					return e.getModel();
				});
			}
		},
		{
			key: "getChildren",
			value: function(e) {
				var t = this[Pi], n = !1, r = t.children;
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
				} else zt(r) && (n = r);
				return n;
			}
		},
		{
			key: "remove",
			value: function(e) {
				var t = this[Pi];
				if (tn(e)) t.remove();
				else {
					var n = t.tree.getNode(e);
					n ? n.getParents().map(function(e) {
						return e.value;
					}).indexOf(t.value) < 0 ? ar.warnOnce("Tree", `\`${e}\` is not a childNode of current node`) : n.remove() : ar.warnOnce("Tree", `\`${e}\` is not exist`);
				}
			}
		},
		{
			key: "setData",
			value: function(e) {
				var t = this[Pi], n = [
					"value",
					"label",
					"disabled"
				], r = Qt(e, ["children"].concat(n)), i = t.tree.config.keys;
				n.forEach(function(t) {
					var n = nn(e, i?.[t] || t);
					tn(n) || (r[t] = n);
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
			$(e, t, n[t]);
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
		_n(this, e), $(this, "tree", void 0), $(this, Ui, void 0), $(this, "value", void 0), $(this, "label", void 0), $(this, "data", void 0), $(this, "parent", void 0), $(this, "children", void 0), $(this, "model", void 0), $(this, "vmIsLeaf", void 0), $(this, "vmIsFirst", void 0), $(this, "vmIsLast", void 0), $(this, "vmIsRest", void 0), $(this, "vmIsLocked", void 0), $(this, "expanded", void 0), $(this, "expandMutex", void 0), $(this, "actived", void 0), $(this, "activable", void 0), $(this, "checkable", void 0), $(this, "vmCheckable", void 0), $(this, "checked", void 0), $(this, "indeterminate", void 0), $(this, "disabled", void 0), $(this, "disableManually", void 0), $(this, "draggable", void 0), $(this, "visible", void 0), $(this, "level", void 0), $(this, "loading", void 0), this.data = n, this.tree = t;
		var a = t.config || {}, o = a.prefix || "t", s = a.keys || {}, c = s.children || "children", l = s.label || "label", u = s.value || "value";
		this.model = null, this.children = null, this.level = 0, this.vmCheckable = !1, this.vmIsLeaf = !1, this.vmIsFirst = !1, this.vmIsLast = !1, this.vmIsRest = !1, this.vmIsLocked = !1, this.visible = !1, this.actived = !1, this.checked = !1, this.indeterminate = !1, this.loading = !1, this.expanded = a.expandAll, this.activable = null, this.checkable = null, this.expandMutex = null, this.draggable = null, this.disableManually = null, this[Ui] = ri(o), this.value = Zt(nn(n, u)) ? this[Ui] : nn(n, u);
		var d = t.nodeMap, f = t.privateMap;
		d.get(this.value) && ar.warn("Tree", `Dulplicate value: ${this.value}`), d.set(this.value, this), f.set(this[Ui], this), this.label = nn(n, l) || "";
		var p = n[c];
		p === !0 && (this.children = p), this.parent = r && r instanceof e ? r : null, Hi.forEach(function(e) {
			n[e] !== void 0 && (i[e] = n[e]);
		}), this.initActived(), this.initExpanded(), Array.isArray(p) ? this.append(p) : p === !0 && !a.lazy && this.loadChildren(), this.isLeaf() && (this.expanded = !1, this.tree.expandedMap.delete(this.value)), this.initChecked(), this.updateChecked(), this.update(), t.reflow(this);
	}
	return rn(e, [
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
				mn(n.expandLevel) && this.getLevel() < n.expandLevel && (e.expandedMap.set(this.value, !0), t = !0), this.children === !0 && n.lazy && (t = !1), t ? e.expandedMap.set(this.value, !0) : e.expandedMap.delete(this.value), this.expanded = t;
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
				if (Array.isArray(t) ? r.push.apply(r, wr(t)) : r.push(t), !(r.length <= 0)) {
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
				if (mn(r) && (o = r), (a?.getParents() || []).some(function(e) {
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
				if (this.remove(), mn(r)) {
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
				t instanceof e ? (o = t, o.appendTo(r, i, n)) : t && (o = new e(r, t, i), mn(n) && a.splice(n, 0, o), a.forEach(function(e) {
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
				var e = zr(/*#__PURE__*/ sr.mark(function e() {
					var t, n;
					return sr.wrap(function(e) {
						for (;;) switch (e.prev = e.next) {
							case 0:
								if (t = nn(this, "tree.config") || {}, this.children !== !0 || this.loading || !It(t.load)) {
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
				} else zt(n) && (t = n);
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
				var c = s.disabled || "disabled", l = nn(this.data, c);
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
				var e = !!nn(this, "tree.config.draggable");
				return typeof this.draggable == "boolean" && (e = this.draggable), e;
			}
		},
		{
			key: "isExpandMutex",
			value: function() {
				var e = !!nn(this, "tree.config.expandMutex");
				return typeof this.expandMutex == "boolean" && (e = this.expandMutex), e;
			}
		},
		{
			key: "isActivable",
			value: function() {
				var e = !!nn(this, "tree.config.activable");
				return typeof this.activable == "boolean" && (e = this.activable), e;
			}
		},
		{
			key: "isCheckable",
			value: function() {
				var e = !!nn(this, "tree.config.checkable");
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
					return a !== "all" && e.isDisabled() ? !1 : !!(e.isIndeterminate() || (qr(o) && (o = e.isChecked()), o !== e.isChecked()));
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
			$(e, t, n[t]);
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
	return Nn(e) || mn(e) || typeof e == "bigint";
}
var Yi = /*#__PURE__*/ function() {
	function e(t) {
		_n(this, e), $(this, "children", void 0), $(this, "nodes", void 0), $(this, "nodeMap", void 0), $(this, "privateMap", void 0), $(this, "config", void 0), $(this, "activedMap", void 0), $(this, "updatedMap", void 0), $(this, "checkedMap", void 0), $(this, "expandedMap", void 0), $(this, "filterMap", void 0), $(this, "hasFilter", void 0), $(this, "emitter", void 0), $(this, "updateTick", void 0), $(this, "shouldReflow", void 0), $(this, "prevFilter", void 0);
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
		this.config = n, this.nodes = [], this.children = [], this.nodeMap = /* @__PURE__ */ new Map(), this.privateMap = /* @__PURE__ */ new Map(), this.activedMap = /* @__PURE__ */ new Map(), this.expandedMap = /* @__PURE__ */ new Map(), this.checkedMap = /* @__PURE__ */ new Map(), this.updatedMap = /* @__PURE__ */ new Map(), this.filterMap = /* @__PURE__ */ new Map(), this.prevFilter = null, this.updateTick = null, this.shouldReflow = !1, this.hasFilter = It(n.filter), this.emitter = st();
	}
	return rn(e, [
		{
			key: "setConfig",
			value: function(e) {
				var t = this, n = this.config, r = e.checkAllAffectedBy !== void 0 && e.checkAllAffectedBy !== n.checkAllAffectedBy, i = !1;
				Object.keys(e).forEach(function(t) {
					var r = e[t];
					r !== n[t] && (i = !0, n[t] = r);
				}), this.hasFilter = It(n.filter), i && (r && !n.checkStrictly && (this.nodeMap.forEach(function(e) {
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
					mn(a.level) && a.level !== 1e400 && (n = n.filter(function(e) {
						return e.level <= a.level;
					})), It(a.filter) && (n = n.filter(function(e) {
						var t = e.getModel();
						return a.filter(t);
					})), Sn(a.props) && (n = n.filter(function(e) {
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
				n.data && (n.node ? (n.data instanceof Wi ? n.data.appendTo(this, n.node) : $n(n.data) ? n.node.append(n.data) : n.node.append([n.data]), n.node.updateRelated()) : n.data instanceof Wi ? n.data.appendTo(this) : Array.isArray(n.data) ? this.append(n.data) : this.append([n.data]));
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
				var t = this.getExpanded(), n = ti(e, t), r = ti(t, e);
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
				var n = this.config, r = this.emitter, i = n[Nr(`on-${e}`)];
				It(i) && i(t), r.emit(e, t);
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
				n && It(n) && (this.prevFilter = e.filter, t.reverse().forEach(function(e) {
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
	return Pn(e);
}
function Qi(e) {
	return _t;
}
function $i(e) {
	return e.$slots;
}
function ea(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "value", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "defaultValue", i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : "onChange";
	!(arguments.length > 5 && arguments[5] !== void 0) || arguments[5];
	var a = t.modelValue;
	return n === "value" ? fr(t[n], a, e[r], t[i], n) : kn(t[n], e[r], t[i], n);
}
var ta = /* @__PURE__ */ function(e) {
	return e[e.Before = -1] = "Before", e[e.Inside = 0] = "Inside", e[e.After = 1] = "After", e;
}(ta || {});
function na(e) {
	var t = e.treeItemRef, n = Ue({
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
	}, u = gn(function(e) {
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ra(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function aa(e, t, n) {
	var r = Nr(`on-${n}`);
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
	].includes(fn(e));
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
	var t = e, n = t.store, r = Bn("tree").value, i = on(e.vmValue, 2), a = i[0], o = i[1], s = on(e.vmActived, 2), c = s[0], l = s[1], u = on(e.vmExpanded, 2), d = u[0], f = u[1], p = function(e, i) {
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
	var n = tt(e), r = U(null), i = e.treeScope, a = i.store.privateMap.get(e.itemKey);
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
	var t = e.context, n = Bn().value, r = function(n, r) {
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
	var t = Bn().value, n = Bn("tree").value, r = function(e) {
		var t = qt({ CaretRightSmallIcon: Qr }).CaretRightSmallIcon;
		return I(t, null, null);
	}, i = function(e) {
		e.preventDefault();
	};
	return { renderIcon: function(a) {
		var o = e.node, s = e.treeScope, c = s.scopedSlots, l = (s?.treeProps || {}).icon, u = !1, d = null;
		return l === !0 ? c != null && c.icon ? d = c.icon({ node: o?.getModel() }) : o.vmIsLeaf ? d = "" : (u = !0, d = r(a), o.loading && o.expanded && (d = I(Mn, null, null))) : l && (d = ua(l, {
			createElement: a,
			node: o
		})), I("span", {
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
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !m(e);
}
function ya(e) {
	var t = Bn().value, n = Bn("tree").value, r = ga(e).handleChange;
	return { renderLabel: function(i) {
		var a = e.node, o = e.treeScope, s = o.scopedSlots, c = o.treeProps, l = c === void 0 ? {} : c, u = l.label, d = l.expandOnClickNode, f = l?.checkProps || {}, p = null;
		p = u === !0 ? s != null && s.label ? s.label({ node: a?.getModel() }) : a.label || "" : ua(u, {
			createElement: i,
			node: a
		});
		var m = [`${n}__label`, $({}, `${t}-is-active`, a.isActivable() ? a.actived : !1)], h = L(function() {
			var e = Array.isArray(a.children) && a.children?.length > 0, t = zt(a.children) && a.children;
			return d && (e || t);
		});
		if (a.vmCheckable) {
			var g = !1;
			a.vmIsLocked && !a.vmIsRest && (g = !0), a.isDisabled() && (g = !0);
			var _ = function() {
				return p;
			}();
			p = I(jr, le({
				class: m,
				checked: a.checked,
				indeterminate: a.indeterminate,
				name: String(a.value),
				onChange: r,
				stopLabelTrigger: h.value
			}, f, {
				disabled: g,
				title: a.label
			}), va(p) ? p : { default: function() {
				return [_];
			} });
		} else {
			var v = I("span", { style: "position: relative" }, [p]);
			p = a.isActivable() ? I("span", {
				key: "1",
				ref: "label",
				class: m,
				title: a.label
			}, [v]) : I("span", {
				key: "2",
				class: m,
				title: a.label
			}, [v]);
		}
		return p;
	} };
}
function ba(e) {
	var t = Bn("tree").value;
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
				l = I("span", {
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
	var t = Bn("tree").value;
	return { renderOperations: function(n) {
		var r = e.node, i = e.treeScope, a = i.scopedSlots, o = (i?.treeProps || {}).operations, s = null;
		return s = a != null && a.operations ? a.operations({ node: r?.getModel() }) : ua(o, {
			createElement: n,
			node: r
		}), s &&= I("span", {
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Sa(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function wa(e) {
	var t = e.treeScope, n = e.treeItemRef, r = t.virtualConfig, i = t.treeContentRef, a = t.scrollProps, o = Bn().value, s = Bn("tree").value, c = ga(e).handleClick, l = _a(e).renderIcon, u = ya(e).renderLabel, d = ba(e).renderLine, f = xa(e).renderOperations, p = na(e), m = p.dragStates, h = p.handleDragStart, g = p.handleDragEnd, _ = p.handleDragOver, v = p.handleDragLeave, y = p.handleDrop, b = an(i, n, Ue(Ca({}, a?.value))), x = b.hasLazyLoadHolder, S = b.tRowHeight;
	function C() {
		var t = e.node;
		if (r?.isVirtualScroll.value) var i = setTimeout(function() {
			r.handleRowMounted({
				ref: n,
				data: t
			}), clearTimeout(i);
		}, 100);
	}
	E(function() {
		C();
	}), Te(function() {
		C();
	});
	var w = function() {
		return `--level: ${e.node.level};`;
	}, T = function() {
		var t = e.node, n = m.isDragOver, r = m.isDragging, i = m.dropPosition, a = [];
		return a.push(`${s}__item`), a.push($($($({}, `${s}__item--open`, t.expanded), `${o}-is-active`, t.isActivable() ? t.actived : !1), `${o}-is-disabled`, t.isDisabled())), a.push($({}, `${s}__item--draggable`, !t.isDisabled() && t.isDraggable())), t.visible ? a.push(`${s}__item--visible`) : a.push(`${s}__item--hidden`), t.vmIsLocked && a.push(`${s}__item--locked`), t.vmIsRest && a.push(`${s}__item--matched`), a.push($($($($({}, `${s}__item--dragging`, r), `${s}__item--tip-top`, n && i < 0), `${s}__item--tip-bottom`, n && i > 0), `${s}__item--tip-highlight`, !r && n && i === 0)), a;
	}, ee = function(e) {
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
			return l.stateId = r.stateId, I("div", {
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
			}, [x.value ? [I("div", null, null)] : ee(t)]);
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ta(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Da = W(Ea(Ea({ props: {
	stateId: { type: String },
	itemKey: { type: String },
	rowIndex: { type: Number },
	treeScope: { type: Object }
} }, Xi), {}, {
	setup: function(e, t) {
		var n = ha(e, t).state, r = n.treeItemRef;
		return U(), {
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
	var t = e.store, n = e.scope, r = e.allNodes, i = e.nodes, a = e.virtualConfig, o = Oa(e), s = o.handleClick, c = o.handleChange, l = U(!1), u = /* @__PURE__ */ new Map(), d = function() {
		r.value = t.getNodes();
	}, p = function() {
		if (!a?.isVirtualScroll.value) {
			var e = [], n = !1;
			r.value.forEach(function(t) {
				t.visible && (n = !0, u.set(t.value, t.value)), u.has(t.value) && e.push(t);
			}), u.forEach(function(e) {
				t.getNode(e) || u.delete(e);
			}), i.value = e, l.value = !n;
		}
	}, m = function() {
		if (a?.isVirtualScroll.value) {
			var e = a.visibleData.value;
			i.value = e, l.value = e.length <= 0;
		}
	}, h = function(e, t, r, i) {
		var a = t.VIRTUAL_SCROLL_INDEX || r, o = t[Ui];
		return I(Da, {
			key: o,
			rowIndex: a,
			stateId: i,
			itemKey: o,
			treeScope: n,
			onClick: s,
			onChange: c
		}, null);
	};
	return f(r, p), f(a.visibleData, m), d(), p(), m(), t.emitter.on("update", d), {
		nodesEmpty: l,
		renderTreeNodes: function(e) {
			var t = `render-${(/* @__PURE__ */ new Date()).getTime()}`;
			return i.value.map(function(n, r) {
				return h(e, n, r, t);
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Aa(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ma(e) {
	var t = e, n = t.props, r = t.context, i = t.allNodes, a = t.nodes, o = t.scope, s = t.treeContentRef, c = t.isScrolling, l = L(function() {
		return ja({ rowHeight: 34 }, n.scroll);
	});
	o.scrollProps = l;
	var u = L(function() {
		return {
			data: i.value.filter(function(e) {
				return e.visible;
			}),
			scroll: l.value,
			preventResizeRefresh: !0
		};
	}), d = Vt(s, u);
	o.virtualConfig = d, t.virtualConfig = d, E(function() {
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
					ar.error("Tree", "scrollToElement: one of `index` or `key` must exist.");
					return;
				}
				if (t = i.value?.findIndex(function(t) {
					return [nn(t.data, "key"), nn(t.data, n.keys?.value || "value")].includes(e.key);
				}), t < 0) {
					ar.error("Tree", `${e.key} does not exist in data, check \`key\` or \`data\` please.`);
					return;
				}
			}
			d.scrollToElement(ja(ja({}, e), {}, { index: t - 1 }));
		}
	};
}
function Na(e, t) {
	var n = U(), r = U([]), i = U([]), a = U(!1), o = tt(e), s = ea(e, o, "value", "defaultValue", "onChange", "change"), c = ea(e, o, "actived", "defaultActived", "onActive", "active"), l = ea(e, o, "expanded", "defaultExpanded", "onExpand", "expand");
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
		var e = $t(t, [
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
	}, p = function() {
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
	}, m = !1, h = null, g = function() {
		if (t.allowFoldNodeOnFilter && m) {
			if (m = !1, t.filter) {
				h ||= s.getExpanded();
				var e = [];
				s.getNodes().forEach(function(t) {
					t.vmIsLocked && e.push(t.value);
				}), s.setExpanded(e);
			} else h &&= (s.replaceExpanded(h), null);
		}
	}, _ = function(e, n) {
		t.allowFoldNodeOnFilter && (m = e !== n);
	}, v = function(e) {
		var r = { node: e.node.getModel() };
		Array.isArray(c.value) && c.value.length > 0 && s.replaceChecked(c.value), Array.isArray(u.value) && u.value.length > 0 && s.replaceExpanded(u.value), Array.isArray(l.value) && l.value.length > 0 && s.replaceActived(l.value), t != null && t.onLoad && t?.onLoad(r), n.emit("load", r);
	}, y = function(e) {
		s.reload(e || []), s.refreshNodes(), Array.isArray(c.value) && s.setChecked(c.value), p(), Array.isArray(l.value) && s.setActived(l.value), s.refreshState();
	};
	function b() {
		s.setConfig({ keys: o }), d(), s.append(t.data || []), s.refreshNodes(), Array.isArray(c.value) && s.setChecked(c.value), p(), Array.isArray(l.value) && s.setActived(l.value), s.emitter.on("load", v), s.emitter.on("update", g);
	}
	return b(), e.setStore(s), f(function() {
		return wr(c.value || []);
	}, function(e) {
		s.replaceChecked(e);
	}), f(function() {
		return wr(u.value || []);
	}, function(e) {
		s.replaceExpanded(e);
	}), f(function() {
		return wr(l.value || []);
	}, function(e) {
		s.replaceActived(e);
	}), f(r.filter, function(e, t) {
		_(e, t);
	}), f(r.keys, function(e) {
		s.setConfig({ keys: e });
	}), f(r.expandAll, function(e) {
		if (e) {
			var t = s.getNodes().filter(function(e) {
				return Array.isArray(e.children) && e.children.length;
			}).map(function(e) {
				return e.value;
			});
			s.setExpanded(t);
		} else s.replaceExpanded(h), h = null;
	}), {
		store: s,
		rebuild: y,
		checkFilterExpand: _,
		updateStoreConfig: d,
		updateExpanded: p,
		expandFilterPath: g
	};
}
function Fa(e) {
	return e && (isNaN(Number(e)) ? e : `${e}px`);
}
function Ia(e) {
	var t = e.props, n = Bn("tree").value, r = Bn().value, i = e.virtualConfig, a = e.isScrolling, o = e.refProps, s = o.height, c = o.maxHeight;
	return {
		treeClasses: L(function() {
			var e = [n], o = t.disabled, s = t.hover, c = t.transition, l = t.checkable, u = t.draggable, d = t.expandOnClickNode, f = t.scroll;
			return o && e.push(`${r}-is-disabled`), s && e.push(`${n}--hoverable`), l && e.push(`${n}--checkable`), u && e.push(`${n}--draggable`), c && e.push(`${n}--transition`), d && e.push(`${n}--block-node`), i?.isVirtualScroll.value ? (e.push(`${n}__vscroll`), a.value && e.push(`${n}--scrolling`)) : f && f.type === "lazy" && e.push(`${n}__lazyload`), e;
		}),
		treeContentStyles: L(function() {
			return {
				height: Fa(s.value),
				maxHeight: Fa(c.value),
				overflowY: Fa(s.value) || Fa(c.value) ? "auto" : void 0
			};
		}),
		scrollStyles: L(function() {
			var e = `translateY(${i?.isVirtualScroll.value ? i?.translateY.value : 0}px)`;
			return {
				transform: e,
				"-ms-transform": e,
				"-moz-transform": e,
				"-webkit-transform": e
			};
		}),
		cursorStyles: L(function() {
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ra(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ba(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Object]" && !m(e);
}
var Va = Zi(W({
	name: "TTree",
	model: {
		prop: "value",
		event: "change"
	},
	props: La,
	setup: function(e, t) {
		var n = Kn("tree"), r = n.t, i = n.global, a = Bn(), o = Bn("tree"), s = Tn(), c = Zn().keepExpand, l = Na(e, t).state, u = l.treeContentRef, d = l.isScrolling, f = Pa(l), p = f.store, m = f.updateStoreConfig, h = f.rebuild;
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
					var o = n[`set${Lr(e)}`];
					It(o) && o.call(n, r, t);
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
			v = I("div", { class: `${g}__empty` }, [y]);
		} else h.length <= 0 && (v = I("div", null, null));
		var b = this.$props.transition, x = null;
		x = !b || !this.keepExpand || _ && o ? I("div", {
			class: `${g}__list`,
			style: l
		}, [h]) : I(Nt, {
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
		}, C = I("div", { style: S }, null);
		return I("div", {
			class: n,
			ref: "treeContentRef",
			onScroll: this.onInnerVirtualScroll,
			style: c
		}, [
			_ && I("div", {
				class: `${g}__vscroll-cursor`,
				style: u
			}, null),
			v || x,
			_ && C
		]);
	}
})), Ha = Pn(gi), Ua = {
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
			$(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Za(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var $a = W({
	name: "TNotification",
	props: Qa(Qa({}, Ua), {}, {
		placement: String,
		className: String
	}),
	setup: function(e, t) {
		var n = t.slots, r = t.expose, i = Bn("notification"), a = Kn("classPrefix").classPrefix, o = qt({
			InfoCircleFilledIcon: Rn,
			CheckCircleFilledIcon: Gn,
			CloseIcon: Hn
		}), s = o.InfoCircleFilledIcon, c = o.CheckCircleFilledIcon, l = o.CloseIcon, u = Tn(), d = Gt(), f = U(null), p = U(null), m = function(t) {
			Xa(p.value, e.placement, function() {
				var n;
				(n = e.onCloseBtnClick) == null || n.call(e, { e: t });
			});
		}, h = function() {
			Xa(p.value, e.placement, function() {
				var t;
				(t = e.onClose) == null || t.call(e);
			});
		}, g = function() {
			var t;
			if (e.icon === !1) return null;
			if (It(e.icon)) t = e.icon(_t);
			else if (n.icon) t = n.icon(null);
			else if (e.theme) {
				var r = e.theme === "success" ? I(c, { class: `${a.value}-is-${e.theme}` }, null) : I(s, { class: `${a.value}-is-${e.theme}` }, null);
				t = I("div", { class: `${a.value}-notification__icon` }, [r]);
			}
			return t;
		}, _ = function() {
			var e = I(l, null, null);
			return I("span", {
				class: `${a.value}-message__close`,
				onClick: m
			}, [u("closeBtn", e)]);
		}, v = function() {
			return I("div", { class: `${i.value}__content` }, [d("default", "content")]);
		}, y = function() {
			e.duration && clearTimeout(f.value);
		}, b = function() {
			e.duration && (f.value = Number(setTimeout(function() {
				y(), Xa(p.value, e.placement, function() {
					var t;
					(t = e.onDurationEnd) == null || t.call(e);
				});
			}, e.duration)));
		};
		return _e(function() {
			e.duration && b();
		}), E(function() {
			Ya(p.value, e.placement);
		}), r({ close: h }), function() {
			return I("div", {
				ref: p,
				class: [i.value, e.className],
				onMouseenter: y,
				onMouseleave: b
			}, [g(), I("div", { class: `${i.value}__main` }, [
				I("div", { class: `${i.value}__title__wrap` }, [I("span", { class: `${i.value}__title` }, [u("title")]), _()]),
				v(),
				u("footer")
			])]);
		};
	}
}), eo = Pn($a), to = {
	get data() {
		return b("designer.types.data");
	},
	get edit() {
		return b("designer.types.edit");
	},
	get export() {
		return b("designer.types.export");
	},
	get file() {
		return b("designer.types.file");
	},
	get help() {
		return b("designer.types.help");
	},
	get layout() {
		return b("designer.types.layout");
	},
	get page() {
		return b("designer.types.page");
	},
	get view() {
		return b("designer.types.view");
	}
};
function no(e) {
	let t = e.store(), n = L(() => [{
		exact: !1,
		run: () => t.view.setSpacePanning(!0),
		shortcut: "Space"
	}, ...e.commands.list().map((t) => ({
		preventDefault: t.preventDefault,
		run: (n) => {
			e.commands.dispatch(t.id, n);
		},
		shortcut: t.shortcut ?? []
	}))]), { space: r } = Tr(n, { filter: i });
	function i(n) {
		if (t.tutorial.phase === "running") return !1;
		let r = n.target, i = e.root?.();
		return i && (!(r instanceof Node) || !i.contains(r)) ? !1 : !(r instanceof HTMLElement && ([
			"INPUT",
			"SELECT",
			"TEXTAREA"
		].includes(r.tagName) || r.isContentEditable || r.closest("[contenteditable]:not([contenteditable=\"false\"])") !== null) || Array.from((i ?? document).querySelectorAll("[data-dialog-host]")).some((e) => e.getClientRects().length > 0));
	}
	f(r, (e) => {
		e || t.view.setSpacePanning(!1);
	}, { flush: "sync" }), Ee(() => t.view.setSpacePanning(!1));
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
}, po = { class: "flex-1" }, mo = { class: "invisible absolute left-full top-0 z-10 min-w-48 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)] group-hover/menu:visible group-has-[:focus-visible]/menu:visible" }, ho = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "menu-items",
	props: { items: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = X(), r = t;
		function i(e) {
			return e.disabled ? "cursor-not-allowed text-(--td-text-color-disabled)" : e.danger ? "text-danger hover:bg-menu-danger-hover hover:text-menu-danger-ink" : "text-ink hover:bg-menu-hover hover:text-menu-foreground";
		}
		function a(e) {
			e.disabled || r("select", e);
		}
		return (t, r) => {
			let o = at("menu-items", !0);
			return N(!0), z(F, null, B(e.items, (e, t) => (N(), z(F, { key: t }, [e.type === "divider" ? (N(), z("div", ao)) : e.type === "segment" ? (N(), z("div", {
				key: 1,
				class: g(["flex items-center gap-2 px-2 py-2 whitespace-nowrap", R(n)("menu-items__segment")]),
				"data-menu-keep-open": ""
			}, [
				I(Z, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				K("span", null, J(e.label), 1),
				K("div", {
					class: g(["inline-flex ml-auto p-0.5 border border-edge bg-panel-2 rounded", R(n)("menu-items__segments")]),
					role: "group",
					"aria-label": e.label
				}, [(N(!0), z(F, null, B(e.items, (e) => (N(), z("button", {
					key: e.commandId,
					"data-component": "menu-items__option",
					"data-checked": e.checked,
					type: "button",
					"data-command": e.commandId,
					disabled: e.disabled,
					"aria-pressed": e.checked,
					class: g(["rounded-xs border border-transparent text-ink-dim disabled:text-ink-disabled [padding:3px_7px] focus-visible:[outline:2px_solid_var(--color-accent)] focus-visible:[outline-offset:2px] hover:bg-panel-3 hover:text-ink", [R(n)("menu-items__option"), { [R(n)("menu-items__option--checked")]: e.checked }]]),
					onClick: (t) => a(e)
				}, J(e.label), 11, so))), 128))], 10, oo)
			], 2)) : e.type === "item" ? (N(), z("button", {
				key: 2,
				"data-component": "menu-items__item",
				"data-command": e.commandId,
				class: g(["flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs", [R(n)("menu-items__item"), i(e)]]),
				title: e.help,
				disabled: e.disabled,
				onClick: (t) => a(e)
			}, [
				I(Z, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				K("span", lo, J(e.label), 1),
				e.checked === void 0 ? e.shortcut ? (N(), z("span", {
					key: 1,
					"data-component": "menu-items__shortcut",
					class: g(["text-caption text-ink-muted", R(n)("menu-items__shortcut")])
				}, J(e.shortcut), 3)) : G("", !0) : (N(), z("span", {
					key: 0,
					"data-component": "menu-items__check",
					class: g(["text-caption text-accent", R(n)("menu-items__check")])
				}, J(e.checked ? R(b)("designer.menuBar.checkedIndicator") : ""), 3))
			], 10, co)) : (N(), z("div", uo, [K("button", fo, [
				I(Z, {
					name: e.icon ?? "dots",
					class: "h-3.5 w-3.5 shrink-0"
				}, null, 8, ["name"]),
				K("span", po, J(e.label), 1),
				r[0] ||= K("span", { "aria-hidden": "true" }, "›", -1)
			]), K("div", mo, [I(o, {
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
], yo = { class: "flex-1" }, bo = /* @__PURE__ */ W({
	__name: "theme-selector",
	setup(e) {
		let t = Q(), n = U(), r = U(), i = U(), a = U(!1), { isTop: o, zIndex: s } = Mt(a), c = L(() => ie.flatMap(({ mode: e }) => {
			let n = t.commands.get(ke(e));
			return n ? [Cn(n, (e, ...n) => {
				t.commands.dispatch(e, ...n);
			})] : [];
		})), l = L(() => c.value.find((e) => e.checked)), u = L(() => b("designer.theme.groupLabel")), d = L(() => l.value ? `${u.value}: ${l.value.label}` : u.value);
		function f() {
			a.value = !1;
		}
		function p() {
			f(), r.value?.focus();
		}
		async function m(e = "first") {
			a.value = !0, await Dt(), _(e);
		}
		function h() {
			a.value ? p() : m();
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
			e.disabled || (p(), e.action());
		}
		function y(e) {
			e.stopPropagation();
		}
		function x(e) {
			e.relatedTarget instanceof Node && n.value?.contains(e.relatedTarget) || f();
		}
		function S(e) {
			n.value && !e.composedPath().includes(n.value) && f();
		}
		return Tr([
			{
				run: () => void m("first"),
				shortcut: "ArrowDown"
			},
			{
				run: () => void m("last"),
				shortcut: "ArrowUp"
			},
			{
				preventDefault: !1,
				run: y,
				shortcut: "Space"
			}
		], { target: r }), Tr([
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
		], { target: i }), Tr([{
			run: p,
			shortcut: "Escape"
		}], {
			enabled: () => a.value && o.value,
			target: () => document
		}), In(window, "click", S, { capture: !0 }), (e, t) => c.value.length ? (N(), z("div", {
			key: 0,
			ref_key: "root",
			ref: n,
			class: "relative shrink-0",
			onFocusout: x
		}, [K("button", {
			ref_key: "trigger",
			ref: r,
			type: "button",
			class: "flex h-7 items-center gap-1.5 rounded-sm border border-edge px-2 text-xs text-ink-dim hover:bg-edge hover:text-ink focus-visible:outline-2 focus-visible:outline-accent",
			"aria-label": d.value,
			"aria-expanded": a.value,
			"aria-haspopup": "menu",
			onClick: h
		}, [
			I(Z, {
				name: l.value?.icon ?? "palette",
				class: "h-4 w-4"
			}, null, 8, ["name"]),
			K("span", null, J(l.value?.label ?? u.value), 1),
			I(Z, {
				name: "chevron-down",
				class: "h-3 w-3"
			})
		], 8, go), a.value ? (N(), z("div", {
			key: 0,
			ref_key: "menu",
			ref: i,
			role: "menu",
			"aria-label": u.value,
			style: P({ zIndex: R(s) }),
			class: "absolute right-0 top-full mt-1 min-w-32 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]"
		}, [(N(!0), z(F, null, B(c.value, (e) => (N(), z("button", {
			key: e.commandId,
			type: "button",
			role: "menuitemradio",
			tabindex: "-1",
			"data-command": e.commandId,
			"aria-checked": e.checked ?? !1,
			class: g([{ "bg-menu-selected text-menu-selected-ink": e.checked }, "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-ink enabled:hover:bg-menu-hover enabled:hover:text-menu-foreground focus-visible:bg-menu-hover focus-visible:text-menu-foreground disabled:cursor-not-allowed disabled:text-ink-disabled"]),
			disabled: e.disabled,
			onClick: (t) => v(e)
		}, [
			I(Z, {
				name: e.icon ?? "palette",
				class: "h-4 w-4"
			}, null, 8, ["name"]),
			K("span", yo, J(e.label), 1),
			e.checked ? (N(), H(Z, {
				key: 0,
				name: "check",
				class: "h-3.5 w-3.5"
			})) : G("", !0)
		], 10, vo))), 128))], 12, _o)) : G("", !0)], 544)) : G("", !0);
	}
}), xo = { class: "relative flex h-9 shrink-0 items-center gap-1 border-b border-edge bg-app px-2" }, So = ["src", "alt"], Co = {
	key: 1,
	class: "mr-2 shrink-0 select-none text-xs font-semibold tracking-wide text-ink"
}, wo = { class: "flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-hidden" }, To = [
	"data-menu-label",
	"data-active",
	"onClick",
	"onMouseenter"
], Eo = ["title"], Do = "Print Studio", Oo = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "menu-bar",
	props: { menus: {} },
	setup(e) {
		let t = e, n = L(() => b("designer.menuBar.brandName") !== Do), r = Q().store(), i = U([]), a = U(null), { isTop: o, zIndex: s } = Mt(() => a.value !== null), c = U([]), l = U({
			left: "0px",
			top: "0px"
		});
		function u() {
			a.value = null;
		}
		function d(e, t) {
			c.value[e] = t;
		}
		function f(e) {
			let t = c.value[e];
			if (!t) return;
			let n = t.getBoundingClientRect();
			l.value = {
				left: `${Math.round(n.left)}px`,
				top: `${Math.round(n.bottom) + 4}px`
			};
		}
		function p(e) {
			a.value === e ? a.value = null : (a.value = e, f(e));
		}
		function m(e) {
			a.value !== null && a.value !== e && (a.value = e, f(e));
		}
		function h(e) {
			e.disabled || (e.keepOpen || (a.value = null), e.action());
		}
		function _(e) {
			if (io(e)) return;
			let t = e.composedPath();
			i.value.some((e) => t.includes(e)) || u();
		}
		return sn("menu", (e) => {
			let n = t.menus.findIndex((t) => t.label === e);
			a.value = n < 0 ? null : n, n >= 0 && f(n);
		}), Tr([{
			run: u,
			shortcut: "Escape"
		}], {
			enabled: () => a.value !== null && o.value,
			target: () => document
		}), In(window, "click", _, { capture: !0 }), (t, o) => (N(), z("div", xo, [
			n.value ? (N(), z("span", Co, J(R(b)("designer.menuBar.brandName")), 1)) : (N(), z("img", {
				key: 0,
				"data-brand-logo": "",
				src: R(ro),
				alt: R(b)("app.app.logoAccessibleLabel"),
				class: "mr-2 h-5.5 w-5.5 shrink-0 self-center rounded-sm"
			}, null, 8, So)),
			K("div", wo, [(N(!0), z(F, null, B(e.menus, (e, t) => (N(), z("div", {
				key: e.label,
				ref_for: !0,
				ref_key: "menuGroupEls",
				ref: i,
				class: "relative shrink-0"
			}, [K("button", {
				ref_for: !0,
				ref: (e) => d(t, e),
				"data-menu-label": e.label,
				"data-active": a.value === t,
				class: g(["flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs", a.value === t ? "bg-menu-hover text-menu-foreground" : "text-ink-dim hover:bg-menu-hover hover:text-menu-foreground"]),
				onClick: (e) => p(t),
				onMouseenter: (e) => m(t)
			}, [I(Z, {
				name: e.icon ?? "dots",
				class: "h-3.5 w-3.5 shrink-0"
			}, null, 8, ["name"]), q(" " + J(e.label), 1)], 42, To), a.value === t ? (N(), z("div", {
				key: 0,
				class: "fixed min-w-48 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]",
				style: P({
					...l.value,
					zIndex: R(s)
				})
			}, [I(ho, {
				items: e.items,
				onSelect: h
			}, null, 8, ["items"])], 4)) : G("", !0)]))), 128))]),
			K("span", {
				class: "max-w-48 shrink truncate select-none text-compact text-ink-dim/60",
				title: R(r).document.data.name
			}, J(R(r).document.data.name), 9, Eo),
			I(bo, { class: "ml-2" })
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
], jo = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "overflow-row",
	props: {
		items: {},
		moreLabel: {}
	},
	setup(e) {
		let t = X(), n = e, r = U(), i = U(), a = ut(/* @__PURE__ */ new Map()), o = ut(/* @__PURE__ */ new Map()), s = U({}), c = U(0), l = U(0), u = U(!1), d, { popupProps: p } = qn({ onVisibleChange: v }, "popupProps", u), m = L(() => [
			r.value,
			i.value,
			...o.values()
		].filter((e) => !!e)), h = L(() => {
			let e = n.items.map((e) => s.value[e.key]);
			if (e.some((e) => e === void 0)) return n.items.length;
			if (e.reduce((e, t) => e + t, 0) + Math.max(0, e.length - 1) * 8 <= c.value) return e.length;
			let t = l.value, r = 0;
			for (let n of e) {
				if (t += n + 8, t > c.value) break;
				r++;
			}
			return r;
		});
		function _(e, t) {
			t instanceof HTMLElement ? o.set(e, t) : o.delete(e);
		}
		function v(e) {
			u.value = e;
		}
		function b(e, t) {
			t instanceof HTMLElement ? a.set(e, t) : a.delete(e);
		}
		function x() {
			let e = r.value?.clientWidth ?? 0, t = i.value?.getBoundingClientRect().width ?? 0, n = { ...s.value }, a = !1;
			for (let [e, t] of o) {
				let r = t.getBoundingClientRect().width;
				r > 0 && r !== n[e] && (n[e] = r, a = !0);
			}
			c.value !== e && (c.value = e), l.value !== t && (l.value = t), a && (s.value = n);
		}
		function C() {
			d === void 0 && (d = requestAnimationFrame(() => {
				d = void 0, x();
			}));
		}
		return f(h, (e) => {
			e === n.items.length && (u.value = !1);
		}), jn(m, C), y(() => {
			d !== void 0 && cancelAnimationFrame(d);
		}), (n, o) => {
			let s = hr, c = Xt;
			return N(), z("div", {
				ref_key: "root",
				ref: r,
				"data-component": "overflow-row",
				class: g(R(t)("overflow-row"))
			}, [(N(!0), z(F, null, B(e.items, (e, i) => (N(), H(S, {
				key: e.key,
				to: R(a).get(e.key) ?? r.value ?? "body",
				disabled: i < h.value || !R(a).has(e.key)
			}, [K("div", {
				ref_for: !0,
				ref: (t) => _(e.key, t),
				"data-component": "overflow-row__item",
				"data-measuring": i >= h.value && !R(a).has(e.key),
				class: g([R(t)("overflow-row__item"), { [R(t)("overflow-row__item--measuring")]: i >= h.value && !R(a).has(e.key) }]),
				inert: i >= h.value && !R(a).has(e.key),
				"aria-hidden": i >= h.value && !R(a).has(e.key) || void 0
			}, [Me(n.$slots, "default", { item: e }, void 0, !0)], 10, ko)], 8, ["to", "disabled"]))), 128)), K("div", {
				ref_key: "trigger",
				ref: i,
				"data-component": "overflow-row__trigger",
				"data-measuring": h.value === e.items.length,
				class: g([R(t)("overflow-row__trigger"), { [R(t)("overflow-row__trigger--measuring")]: h.value === e.items.length }]),
				inert: h.value === e.items.length,
				"aria-hidden": h.value === e.items.length || void 0
			}, [I(c, le(R(p), {
				visible: u.value,
				"destroy-on-close": !1,
				trigger: "click",
				placement: "bottom-left"
			}), {
				content: V(() => [K("div", {
					"data-component": "overflow-row__popup",
					class: g(["flex flex-col items-start gap-3 overflow-auto p-2", R(t)("overflow-row__popup")])
				}, [(N(!0), z(F, null, B(e.items, (e) => (N(), z("div", {
					key: e.key,
					ref_for: !0,
					ref: (t) => b(e.key, t),
					"data-component": "overflow-row__host",
					class: g(R(t)("overflow-row__host"))
				}, null, 2))), 128))], 2)]),
				default: V(() => [I(s, {
					variant: "outline",
					"aria-label": e.moreLabel
				}, {
					default: V(() => [q(J(e.moreLabel), 1)]),
					_: 1
				}, 8, ["aria-label"])]),
				_: 1
			}, 16, ["visible"])], 10, Ao)], 2);
		};
	}
}), [["__scopeId", "data-v-86838d03"]]), Mo = /* @__PURE__ */ W({
	__name: "check-toggle",
	props: /*@__PURE__*/ D({ label: {} }, {
		modelValue: { type: Boolean },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = wt(e, "modelValue");
		return (n, r) => {
			let i = jr;
			return N(), H(i, {
				modelValue: t.value,
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e
			}, {
				default: V(() => [q(J(e.label), 1)]),
				_: 1
			}, 8, ["modelValue"]);
		};
	}
}), No = [
	"data-type",
	"data-disabled",
	"data-tool-option",
	"inert"
], Po = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "tool-option-field",
	props: {
		defaults: { type: Boolean },
		field: {},
		node: {},
		nodes: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), a = { labelWidth: 0 }, o = !1, s = ln(() => n.field, () => n.defaults ? [n.node] : n.nodes, () => n.defaults ? `defaults:${n.node.type}` : JSON.stringify(n.nodes.map(({ id: e }) => e))), c = L(() => [n.node, ...n.nodes].some((e) => e.locked || n.field.disabledIf?.(e.props))), l = L(() => n.nodes.some((e) => !Fr(yt(e, n.field), yt(n.node, n.field)))), u = L({
			get() {
				return { value: l.value ? void 0 : yt(n.node, n.field) };
			},
			set(e) {
				if (c.value || n.field.type !== "number" && (e.value === void 0 || e.value === null)) return;
				let t = s.prepare(e.value);
				if (t?.length) {
					if (n.defaults) i.element.updateToolProps(n.node.type, t[0].patch.props ?? w(n.node.props, n.field.key, e.value));
					else {
						o = !0;
						for (let { node: e, patch: r } of t) n.field.value ? i.element.update(e.id, r, { transient: !0 }) : r.props && i.element.updateProps(e.id, r.props, { transient: !0 });
					}
				}
			}
		}), d = L(() => {
			let e = n.field.type === "image" ? {
				...n.field,
				controlProps: {
					...n.field.controlProps,
					compact: !0
				}
			} : n.field;
			return hn(e, f, n.node, r.elements, {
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
		return y(f), (n, r) => (N(), z("div", {
			"data-component": "tool-option-field",
			"data-type": e.field.type,
			"data-disabled": c.value,
			class: g(["flex shrink-0 items-center gap-2", [R(t)("tool-option-field"), {
				[R(t)("tool-option-field--image")]: e.field.type === "image",
				[R(t)("tool-option-field--disabled")]: c.value
			}]]),
			"data-tool-option": e.field.key,
			inert: c.value
		}, [K("span", { class: g(["text-compact text-ink-dim", R(t)("tool-option-field__label")]) }, J(e.field.label), 3), (N(), H(Br, {
			key: R(s).revision.value,
			modelValue: u.value,
			"onUpdate:modelValue": r[0] ||= (e) => u.value = e,
			"data-part": "tool-option-field__control",
			class: g(R(t)("tool-option-field__control")),
			schema: d.value,
			"form-props": a
		}, null, 8, [
			"modelValue",
			"class",
			"schema"
		]))], 10, No));
	}
}), [["__scopeId", "data-v-f63491a7"]]), Fo = ["title"], Io = { class: "flex min-w-0 flex-1 items-center gap-2" }, Lo = { class: "w-60 max-w-[calc(100vw-32px)] whitespace-normal" }, Ro = { class: "flex w-60 max-w-[calc(100vw-32px)] flex-col gap-3 p-2" }, zo = /* @__PURE__ */ W({
	__name: "options-bar",
	setup(e) {
		let t = X(), n = { labelWidth: 36 }, r = Q(), i = r.store(), { commands: a } = r, { popupProps: o } = qn(), { popupProps: s } = qn(), c = j("snapToGrid"), l = j("snapToGuides"), u = j("snapToMargins"), d = j("snapToElements"), f = j("guidesLocked"), p = j("previewWithData"), m = j("clickToCreate"), h = L({
			get() {
				return { gridSize: i.view.settings.gridSize };
			},
			set(e) {
				i.view.updateSettings({ gridSize: Number(e.gridSize) || 1 });
			}
		}), _ = L(() => [{
			field: "gridSize",
			label: b("designer.optionsBar.gridLabel"),
			props: {
				compact: !0,
				max: 50,
				min: 1,
				suffix: b("designer.optionsBar.distanceUnit"),
				theme: "normal"
			},
			type: "validatedNumber"
		}]), v = L(() => a.get(`tool.use.${i.view.activeTool}`) ? Qe(i.view.activeTool, r.elements) : void 0), y = L(() => {
			if (v.value?.kind === "element") return v.value.elementType;
			if (v.value?.kind === "select" && i.selection.sameType) return i.selection.primary?.type;
		}), x = Wn(() => y.value), S = L(() => !y.value || !i.selection.sameType || i.selection.primary?.type !== y.value ? [] : i.selection.nodes.map((e) => Xe(i.document.data, e, r.elements))), w = L(() => {
			if (S.value.length) return S.value[0];
			let e = x.value;
			return e ? ye(e.type, { props: i.element.getToolProps(e.type) }, r.elements) : void 0;
		}), T = L(() => {
			let e = x.value, t = w.value;
			if (!e || !t) return [];
			let n = (S.value.length ? rt(e.inspectorSections, i.document.data, t, r.elements) : e.inspectorSections).flatMap((e) => e.fields);
			return (e.toolOptions ?? n.filter((e) => [
				"boolean",
				"color",
				"number",
				"select"
			].includes(e.type)).slice(0, 3).map((e) => e.key)).flatMap((e) => {
				let r = n.find((t) => t.key === e);
				return !r || S.value.length > 1 && !r.batchEditable || ![t, ...S.value].every((e) => r.showIf?.(e.props) ?? !0) ? [] : [r];
			});
		}), E = L(() => x.value ? b(S.value.length ? "designer.optionsBar.selectionContext" : "designer.optionsBar.creationContext", {
			count: S.value.length,
			name: x.value.label
		}) : v.value?.kind === "select" && !i.selection.isEmpty ? b("designer.controlPanel.selectionSummary", { count: i.selection.nodes.length }) : v.value?.label ?? ""), ee = L(() => S.value.length ? S.value.map((e) => e.id).join(",") : i.view.activeTool), D = L({
			get() {
				return { zoom: Math.round(i.view.zoom * 100) };
			},
			set(e) {
				if (typeof e.zoom == "number") {
					let t = e.zoom / 100, n = Ge(i).getStageController();
					n?.zoomTo ? n.zoomTo(t) : i.view.setZoom(t);
				}
			}
		}), O = L(() => [{
			field: "zoom",
			label: b("designer.optionsBar.zoomLabel"),
			props: {
				compact: !0,
				max: 800,
				min: 5,
				suffix: "%",
				theme: "normal"
			},
			type: "validatedNumber"
		}]), k = L(() => [{
			"aria-label": b("designer.optionsBar.undoTitle"),
			disabled: !i.history.canUndo,
			id: "undo",
			onClick: function() {
				A("edit.undo");
			},
			shape: "square",
			slots: { icon: () => [_t(Z, {
				class: "h-4 w-4",
				name: "undo"
			})] },
			title: b("designer.optionsBar.undoTitle"),
			variant: "outline"
		}, {
			"aria-label": b("designer.optionsBar.redoTitle"),
			disabled: !i.history.canRedo,
			id: "redo",
			onClick: function() {
				A("edit.redo");
			},
			shape: "square",
			slots: { icon: () => [_t(Z, {
				class: "h-4 w-4",
				name: "redo"
			})] },
			title: b("designer.optionsBar.redoTitle"),
			variant: "outline"
		}]);
		function A(e) {
			a.dispatch(e);
		}
		function j(e) {
			return L({
				get: function() {
					return i.view.settings[e];
				},
				set: function(t) {
					i.view.updateSettings({ [e]: t });
				}
			});
		}
		return (e, r) => {
			let a = Xt;
			return N(), z("div", {
				"data-test-part": "options-bar",
				class: g(["flex h-10 min-w-0 shrink-0 items-center gap-2 border-b border-edge bg-panel pl-3 pr-2", R(t)("options-bar")])
			}, [
				K("span", {
					"data-test-part": "options-bar__context",
					class: g(["max-w-44 shrink truncate text-compact text-ink-dim min-w-0", R(t)("options-bar__context")]),
					title: E.value
				}, J(E.value), 11, Fo),
				K("div", Io, [w.value && T.value.length ? (N(), H(jo, {
					key: ee.value,
					class: "flex-1",
					items: T.value,
					"more-label": R(b)("designer.optionsBar.morePropertiesLabel")
				}, {
					default: V(({ item: e }) => [I(Po, {
						defaults: S.value.length === 0,
						field: e,
						node: w.value,
						nodes: S.value
					}, null, 8, [
						"defaults",
						"field",
						"node",
						"nodes"
					])]),
					_: 1
				}, 8, ["items", "more-label"])) : v.value?.kind === "hand" ? (N(), H(Br, {
					key: 1,
					modelValue: D.value,
					"onUpdate:modelValue": r[0] ||= (e) => D.value = e,
					class: "!w-48 shrink-0",
					schema: O.value,
					"form-props": n
				}, null, 8, ["modelValue", "schema"])) : G("", !0)]),
				K("div", { class: g(["flex shrink-0 items-center gap-2", R(t)("options-bar__actions")]) }, [
					v.value?.kind === "select" && !R(i).selection.isEmpty ? (N(), H(a, le({ key: 0 }, R(o), {
						trigger: "click",
						placement: "bottom-left"
					}), {
						content: V(() => [K("div", Lo, [
							I(Kr, { title: R(b)("designer.controlPanel.alignObjectsSection") }, {
								default: V(() => [I(cr)]),
								_: 1
							}, 8, ["title"]),
							I(Kr, { title: R(b)("designer.controlPanel.distributeObjectsSection") }, {
								default: V(() => [I(cr, { kind: "distribute" })]),
								_: 1
							}, 8, ["title"]),
							I(Kr, { title: R(b)("designer.controlPanel.distributeSpacingSection") }, {
								default: V(() => [I(cr, { kind: "spacing" })]),
								_: 1
							}, 8, ["title"]),
							I(Kr, { title: R(b)("designer.controlPanel.alignToSection") }, {
								default: V(() => [I(Wt)]),
								_: 1
							}, 8, ["title"])
						])]),
						default: V(() => [I(or, {
							icon: "align-left",
							label: R(b)("designer.optionsBar.moreAlignLabel")
						}, null, 8, ["label"])]),
						_: 1
					}, 16)) : G("", !0),
					I(a, le(R(s), {
						trigger: "click",
						placement: "bottom-right"
					}), {
						content: V(() => [K("div", Ro, [
							I(Mo, {
								modelValue: R(c),
								"onUpdate:modelValue": r[1] ||= (e) => C(c) ? c.value = e : null,
								label: R(b)("designer.optionsBar.snapToGridLabel")
							}, null, 8, ["modelValue", "label"]),
							I(Mo, {
								modelValue: R(l),
								"onUpdate:modelValue": r[2] ||= (e) => C(l) ? l.value = e : null,
								label: R(b)("designer.optionsBar.snapToGuidesLabel")
							}, null, 8, ["modelValue", "label"]),
							I(Mo, {
								modelValue: R(d),
								"onUpdate:modelValue": r[3] ||= (e) => C(d) ? d.value = e : null,
								label: R(b)("designer.optionsBar.snapToElementsLabel")
							}, null, 8, ["modelValue", "label"]),
							I(Mo, {
								modelValue: R(u),
								"onUpdate:modelValue": r[4] ||= (e) => C(u) ? u.value = e : null,
								label: R(b)("designer.optionsBar.snapToMarginsLabel")
							}, null, 8, ["modelValue", "label"]),
							I(Mo, {
								modelValue: R(f),
								"onUpdate:modelValue": r[5] ||= (e) => C(f) ? f.value = e : null,
								label: R(b)("designer.optionsBar.lockGuidesLabel")
							}, null, 8, ["modelValue", "label"]),
							I(Br, {
								modelValue: h.value,
								"onUpdate:modelValue": r[6] ||= (e) => h.value = e,
								class: "shrink-0",
								schema: _.value,
								"form-props": n
							}, null, 8, ["modelValue", "schema"])
						])]),
						default: V(() => [I(or, {
							icon: "sliders",
							label: R(b)("designer.optionsBar.assistLabel")
						}, null, 8, ["label"])]),
						_: 1
					}, 16),
					I(Mo, {
						modelValue: R(p),
						"onUpdate:modelValue": r[7] ||= (e) => C(p) ? p.value = e : null,
						label: R(b)("designer.optionsBar.dataPreviewLabel"),
						title: R(b)("designer.optionsBar.dataPreviewHint")
					}, null, 8, [
						"modelValue",
						"label",
						"title"
					]),
					v.value?.kind === "element" ? (N(), H(Mo, {
						key: 1,
						modelValue: R(m),
						"onUpdate:modelValue": r[8] ||= (e) => C(m) ? m.value = e : null,
						label: R(b)("designer.optionsBar.continuousPlacementLabel")
					}, null, 8, ["modelValue", "label"])) : G("", !0)
				], 2),
				I(R(On), {
					class: "ml-2 shrink-0",
					actions: k.value,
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
}, Vo = ["d"], Ho = /* @__PURE__ */ W({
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
		}, r = L(() => n[t.name]);
		return (t, n) => r.value ? (N(), z("svg", Bo, [K("path", {
			d: r.value,
			"fill-rule": "evenodd"
		}, null, 8, Vo)])) : (N(), H(Z, {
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
], Go = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "tool-bar",
	setup(e) {
		let t = X(), n = Q(), r = n.store(), { commands: i } = n, a = xn((e) => {
			let t = nt(e), n = t.flatMap((e) => {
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
		return (e, n) => (N(), z("aside", Uo, [(N(!0), z(F, null, B(R(a), ({ command: e, tool: n }) => (N(), z("button", {
			key: e.id,
			"data-component": "tool-bar__tool",
			"data-active": R(r).view.activeTool === n.id,
			"data-tutorial": `tool-${n.id}`,
			type: "button",
			class: g(["flex items-center justify-center rounded-xs bg-transparent text-ink cursor-pointer [flex:0_0_auto] w-8 h-8 p-0 [border:1px_solid_transparent] focus-visible:[outline:1px_solid_var(--color-ink-dim)] focus-visible:[outline-offset:1px] hover:bg-edge hover:text-ink", [R(t)("tool-bar__tool"), { [R(t)("tool-bar__tool--active")]: R(r).view.activeTool === n.id }]]),
			title: n.label,
			"aria-label": n.label,
			"aria-pressed": R(r).view.activeTool === n.id,
			onClick: (t) => R(i).dispatch(e.id)
		}, [I(Ho, {
			"data-component": "tool-bar__icon",
			name: n.icon,
			class: g(R(t)("tool-bar__icon"))
		}, null, 8, ["name", "class"])], 10, Wo))), 128))]));
	}
}), [["__scopeId", "data-v-6b90763d"]]), Ko = /* @__PURE__ */ W({
	__name: "apply-template-dialog",
	setup(e) {
		let t = Q(), n = t.store(), r = U({
			endPage: 1,
			startPage: 1,
			templateId: ct
		}), i = U(!1), a = L(() => n.page.list.length), o = L(() => {
			let e = d();
			return n.page.list.filter((t, n) => n >= e.from && n <= e.to);
		}), s = L(() => [{
			label: b("designer.templateBanner.noTemplateLabel"),
			value: et
		}, ...n.template.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), c = L(() => o.value.filter((e) => n.template.effectiveTemplate(e) && e.templateId !== r.value.templateId).length), l = L(() => [
			{
				field: "startPage",
				label: b("designer.applyTemplateDialog.startPageLabel"),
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
				label: b("designer.applyTemplateDialog.endPageLabel"),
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
				label: b("designer.applyTemplateDialog.templateLabel"),
				props: { options: s.value },
				type: "select"
			}
		]), u = L(() => {
			let e = c.value > 0;
			return [{
				id: "cancel",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: b("designer.applyTemplateDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			}, {
				id: "apply",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "check"
				})] },
				text: e ? b("designer.applyTemplateDialog.confirmOverwriteButton", { count: c.value }) : b("designer.applyTemplateDialog.applyButton"),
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
				n.ui.toast(b("designer.applyTemplateDialog.emptySelectionHint"));
				return;
			}
			if (c.value > 0 && !i.value) {
				i.value = !0;
				return;
			}
			let a = o.value.map((e) => e.id);
			t.commands.invoke("template.apply", a, String(r.value.templateId)), n.ui.toast(b("designer.applyTemplateDialog.appliedMessage", { count: e }), "success"), n.ui.closeDialog();
		}
		return sn("values", (e) => {
			e && n.ui.activeDialog.name === "apply-template" && (r.value = {
				...r.value,
				...e
			});
		}), f(() => n.ui.activeDialog.name, (e) => {
			if (e !== "apply-template") return;
			let t = n.ui.activeDialog.pageId, o = t ? n.page.getIndex(t) : n.page.activeIndex, s = o >= 0 ? o + 1 : 1, c = n.ui.activeDialog.applyTemplateTemplateId;
			r.value = {
				endPage: c ? a.value : s,
				startPage: s,
				templateId: c ?? "template-blank"
			}, i.value = !1;
		}, { immediate: !0 }), f(r, () => {
			i.value = !1;
		}, { deep: !0 }), (e, t) => (N(), H(R(ur), {
			key: R(n).ui.restoreRevision,
			visible: R(n).ui.activeDialog.name === "apply-template",
			title: R(b)("designer.applyTemplateDialog.dialogTitle"),
			width: 320,
			onClose: t[1] ||= (e) => R(n).ui.closeDialog()
		}, {
			footer: V(() => [I(R(On), {
				actions: u.value,
				onClick: m
			}, null, 8, ["actions"])]),
			default: V(() => [I(Br, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: l.value
			}, null, 8, ["modelValue", "schema"]), c.value > 0 ? (N(), z("p", {
				key: 0,
				class: g(["px-3 pt-1 text-compact leading-5", i.value ? "font-medium text-danger" : "text-danger/90"])
			}, J(i.value ? R(b)("designer.applyTemplateDialog.overwriteArmedHint") : R(b)("designer.applyTemplateDialog.overwriteWarning", { count: c.value })), 3)) : G("", !0)]),
			_: 1
		}, 8, ["visible", "title"]));
	}
}), qo = /* @__PURE__ */ W({
	__name: "canvas-color-dialog",
	setup(e) {
		let t = Q(), n = t.store(), r = U({ color: be }), i = L(() => [{
			field: "color",
			help: b("designer.canvasColorDialog.backgroundHint"),
			label: b("designer.canvasColorDialog.colorLabel"),
			props: { resetValue: be },
			type: "colorField"
		}]);
		function a() {
			let e = String(r.value.color ?? "").trim();
			e === "" || t.commands.invoke("canvas.setBackground", "custom", e), n.ui.closeDialog();
		}
		return f(() => n.ui.activeDialog.name, (e) => {
			if (e !== "canvas-color") return;
			if (n.view.canvasBackgroundPreset === "custom") {
				r.value.color = n.view.customCanvasColor;
				return;
			}
			let t = n.view.canvasBackground;
			r.value.color = t.startsWith("var(") ? be : t;
		}, { immediate: !0 }), (e, t) => (N(), H(R(ur), {
			visible: R(n).ui.activeDialog.name === "canvas-color",
			title: R(b)("designer.canvasColorDialog.dialogTitle"),
			width: 300,
			"confirm-on-enter": !0,
			onClose: t[1] ||= (e) => R(n).ui.closeDialog(),
			onConfirm: a
		}, {
			default: V(() => [I(Br, {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				schema: i.value
			}, null, 8, ["modelValue", "schema"])]),
			_: 1
		}, 8, ["visible", "title"]));
	}
}), Jo = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "schema-tree-editor",
	props: { fields: {} },
	emits: ["change", "update:fields"],
	setup(e, { emit: n }) {
		let r = X(), i = e, a = n, { onVisibleChange: o, popupProps: s } = qn({}, "popup"), c = L(() => p.map((e) => ({
			label: b(`designer.schemaTreeEditor.${e}Type`),
			value: e
		}))), l = L(() => {
			let e = /* @__PURE__ */ new Map();
			function t(n, r = "") {
				n.forEach((n, i) => {
					let a = r ? `${r}.${i}` : String(i);
					e.set(a, n), t(n.children ?? [], a);
				});
			}
			return t(i.fields), e;
		}), u = L((e) => {
			let t = d(i.fields);
			return e && Fr(e, t) ? e : t;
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
		function m(e, n) {
			let r = t(i.fields), a = e.split(".").map(Number), o = r;
			for (let [e, t] of a.entries()) {
				let r = o[t];
				if (!r) return;
				e === a.length - 1 ? n(r, o, t) : o = r.children ?? [];
			}
			f(r);
		}
		function h(e, t, n) {
			m(e, (e) => {
				e[t] = n;
			});
		}
		function _(e, t) {
			m(e, (e) => {
				e.type = t, Se(t) ? e.children ??= [{
					name: "name",
					type: "string"
				}] : delete e.children;
			});
		}
		function v(e) {
			let t = e.length + 1;
			for (; e.some((e) => e.name === `field${t}`);) t += 1;
			e.push({
				name: `field${t}`,
				type: "string"
			});
		}
		function y(e) {
			m(e, (e) => {
				e.children ??= [], v(e.children);
			});
		}
		function x(e) {
			m(e, (e, t, n) => {
				t.splice(n, 1);
			});
		}
		function S() {
			let e = t(i.fields);
			v(e), f(e);
		}
		return (e, t) => {
			let n = Fn, i = lr, a = hr, d = Va;
			return N(), z("div", {
				"data-component": "schema-tree-editor",
				class: g(["flex min-w-0 flex-col gap-2", R(r)("schema-tree-editor")])
			}, [K("div", { class: g(["overflow-x-auto", R(r)("schema-tree-editor__scroll")]) }, [I(d, {
				data: u.value,
				"expand-on-click-node": !1,
				transition: !1,
				"expand-all": "",
				line: ""
			}, {
				label: V(({ node: e }) => [K("div", {
					class: g(["grid items-center gap-2 py-2 [grid-template-columns:minmax(100px,_1fr)_minmax(90px,_1fr)_90px]", R(r)("schema-tree-editor__node")]),
					onClick: t[0] ||= Y(() => {}, ["stop"])
				}, [
					I(n, {
						"model-value": l.value.get(String(e.value))?.name,
						"aria-label": R(b)("designer.schemaTreeEditor.fieldNamePlaceholder"),
						placeholder: R(b)("designer.schemaTreeEditor.fieldNamePlaceholder"),
						spellcheck: !1,
						onChange: (t) => h(String(e.value), "name", t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"placeholder",
						"onChange"
					]),
					I(n, {
						"model-value": l.value.get(String(e.value))?.label,
						"aria-label": R(b)("designer.schemaTreeEditor.displayNamePlaceholder"),
						placeholder: R(b)("designer.schemaTreeEditor.displayNamePlaceholder"),
						onChange: (t) => h(String(e.value), "label", t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"placeholder",
						"onChange"
					]),
					I(i, {
						"model-value": l.value.get(String(e.value))?.type,
						"aria-label": R(b)("designer.schemaTreeEditor.fieldTypeTitle"),
						"popup-props": R(s),
						options: c.value,
						onPopupVisibleChange: R(o),
						onChange: (t) => _(String(e.value), t)
					}, null, 8, [
						"model-value",
						"aria-label",
						"popup-props",
						"options",
						"onPopupVisibleChange",
						"onChange"
					])
				], 2)]),
				operations: V(({ node: e }) => [K("div", {
					class: g(["flex items-center justify-end w-16 ml-2", R(r)("schema-tree-editor__actions")]),
					onClick: t[1] ||= Y(() => {}, ["stop"])
				}, [l.value.get(String(e.value))?.type === "object" || l.value.get(String(e.value))?.type === "array" ? (N(), H(a, {
					key: 0,
					variant: "text",
					shape: "square",
					title: R(b)(l.value.get(String(e.value))?.type === "array" ? "designer.schemaTreeEditor.addItemFieldTitle" : "designer.schemaTreeEditor.addChildFieldTitle"),
					"aria-label": R(b)(l.value.get(String(e.value))?.type === "array" ? "designer.schemaTreeEditor.addItemFieldTitle" : "designer.schemaTreeEditor.addChildFieldTitle"),
					onClick: (t) => y(String(e.value))
				}, {
					default: V(() => [I(Z, {
						name: "plus",
						class: "h-3.5 w-3.5"
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])) : G("", !0), I(a, {
					variant: "text",
					theme: "danger",
					shape: "square",
					title: R(b)("designer.schemaTreeEditor.deleteFieldTitle"),
					"aria-label": R(b)("designer.schemaTreeEditor.deleteFieldTitle"),
					onClick: (t) => x(String(e.value))
				}, {
					default: V(() => [I(Z, {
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
			}, 8, ["data"])], 2), I(a, {
				variant: "outline",
				block: "",
				onClick: S
			}, {
				icon: V(() => [I(Z, {
					name: "plus",
					class: "h-3.5 w-3.5"
				})]),
				default: V(() => [q(" " + J(R(b)("designer.schemaTreeEditor.addFieldButton")), 1)]),
				_: 1
			})], 2);
		};
	}
}), [["__scopeId", "data-v-5ab69f8e"]]), Yo = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "dialog-tabs",
	setup(e) {
		let t = X();
		return (e, n) => {
			let r = Mi;
			return N(), H(r, {
				"data-component": "dialog-tabs",
				class: g(["flex flex-col", R(t)("dialog-tabs")])
			}, {
				default: V(() => [Me(e.$slots, "default", {}, void 0, !0)]),
				_: 3
			}, 8, ["class"]);
		};
	}
}), [["__scopeId", "data-v-898d5b3e"]]), Xo = {
	class: "flex flex-col items-center justify-center gap-2 px-3 py-8 text-center text-xs text-ink-dim",
	role: "status"
}, Zo = /* @__PURE__ */ W({
	__name: "empty-state",
	props: {
		icon: {},
		message: {}
	},
	setup(e) {
		return (t, n) => (N(), z("div", Xo, [I(Z, {
			name: e.icon,
			class: "h-8 w-8 opacity-50"
		}, null, 8, ["name"]), K("span", null, J(e.message), 1)]));
	}
});
function Qo(e) {
	let t = U(""), n = U(""), r = U(""), i = U(""), a = L(() => {
		let n = e.source(), r;
		if (t.value.trim()) try {
			r = JSON.parse(t.value);
		} catch {
			return b("designer.dataSourceDialog.previewInvalidHint");
		}
		else r = n ? ae(n) : {};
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
		t && (s(ae(t)), i.value = "designer.dataSourceDialog.sampleGeneratedHint");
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
}, Gs = { class: "rounded-2xl bg-accent/10 p-5 text-accent" }, Ks = { class: "text-lg font-semibold text-ink" }, qs = { class: "max-w-85 leading-relaxed" }, Js = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "data-source-dialog",
	setup(e) {
		let n = X(), i = {
			maxRows: 12,
			minRows: 6
		}, a = Q(), o = a.store(), s = L(() => o.dataSource.list), c = U("basic"), l = U(null), u = U(null), { clearSampleFeedback: m, generateSample: h, parseSample: _, previewJson: v, resetSample: y, sampleErrorDetail: x, sampleErrorKey: S, sampleFeedback: w, sampleJson: T, validateSample: E } = Qo({ source: () => u.value }), ee = U(!0), D = U(!1), O = U(!1), k = U(""), A = U(null), j = U(!1), te = U(""), ne = U(null), M = U(null), re = L(() => {
			let e = te.value.trim().toLocaleLowerCase();
			return s.value.filter((t) => `${t.label} ${t.key} ${t.description ?? ""}`.toLocaleLowerCase().includes(e));
		}), ie = L(() => o.dataSource.get(l.value ?? "")), ae = L(() => {
			let e = u.value;
			return JSON.stringify([e && {
				...e,
				description: e.description || void 0
			}, T.value]);
		}), oe = L(() => u.value !== null && ae.value !== k.value), se = L(() => u.value !== null && Se(u.value.type)), ce = L({
			get() {
				return u.value?.schema ?? [];
			},
			set(e) {
				u.value && se.value && (u.value.schema = e);
			}
		}), le = L(() => {
			if (u.value) return {
				...u.value,
				key: u.value.key.trim() || "data"
			};
		}), ue = L(() => {
			if (l.value === null) return {
				messageKey: "designer.dataSourceDialog.newDraftHint",
				theme: "info"
			};
			if (oe.value) return {
				messageKey: "designer.dataSourceDialog.unsavedHint",
				theme: "warning"
			};
			if (D.value) return {
				messageKey: "designer.dataSourceDialog.savedHint",
				theme: "success"
			};
		}), P = L(() => {
			let e = u.value?.key?.trim() ?? "";
			return e ? d(e) ? e !== l.value && o.dataSource.has(e) ? "designer.dataSourceDialog.duplicateKeyError" : "" : "designer.dataSourceDialog.invalidKeyError" : "designer.dataSourceDialog.keyRequiredError";
		}), de = L({
			get() {
				return {
					description: u.value?.description,
					key: u.value?.key,
					label: u.value?.label,
					type: u.value?.type
				};
			},
			set(e) {
				if (!u.value) return;
				u.value.key = String(e.key ?? ""), u.value.label = String(e.label ?? ""), u.value.description = String(e.description ?? "");
				let t = p.find((t) => t === e.type);
				t && (u.value.type = t);
			}
		}), fe = L(() => p.map((e) => ({
			label: b(`designer.schemaTreeEditor.${e}Type`),
			value: e
		}))), pe = L(() => [
			{
				field: "type",
				label: b("designer.dataSourceDialog.typeLabel"),
				props: { options: fe.value },
				type: "select"
			},
			{
				field: "key",
				itemProps: { tips: O.value && P.value ? b(P.value, { sourceKey: u.value?.key.trim() }) : "" },
				label: b("designer.dataSourceDialog.keyLabel"),
				props: {
					onBlur: () => {
						O.value = !0;
					},
					placeholder: b("designer.dataSourceDialog.keyPlaceholder"),
					spellcheck: !1
				},
				status: O.value && P.value ? "error" : void 0,
				type: "input"
			},
			{
				field: "label",
				label: b("designer.dataSourceDialog.nameLabel"),
				props: { placeholder: b("designer.dataSourceDialog.namePlaceholder") },
				type: "input"
			},
			{
				field: "description",
				label: b("designer.dataSourceDialog.descriptionLabel"),
				props: { placeholder: b("designer.dataSourceDialog.descriptionPlaceholder") },
				type: "input"
			}
		]), me = L(() => {
			let e = [{
				id: "close",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: b("designer.dataSourceDialog.closeButton"),
				theme: "default",
				variant: "outline"
			}];
			return u.value && e.push({
				disabled: l.value !== null && !oe.value,
				id: "save",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: l.value === null ? "plus" : "check"
				})] },
				text: b(l.value === null ? "designer.dataSourceDialog.createButton" : "designer.dataSourceDialog.saveButton"),
				theme: "primary"
			}), e;
		});
		function he(e) {
			oe.value ? ne.value = e : e();
		}
		function ge(e) {
			let t = ne.value;
			ne.value = null, (!e || Me()) && t?.();
		}
		function _e() {
			he(() => o.ui.closeDialog());
		}
		function ve() {
			return !oe.value || (_e(), !1);
		}
		function ye(e) {
			l.value !== e && he(() => we(e));
		}
		function be() {
			he(Te);
		}
		function xe() {
			he(() => {
				let e = ie.value;
				if (!e) return;
				let t = 1, n = `${e.key}_copy`;
				for (; o.dataSource.has(n);) n = `${e.key}_copy${t++}`;
				Te(), u.value = JSON.parse(JSON.stringify(e)), u.value.key = n, u.value.label = b("designer.dataSourceDialog.copyName", { sourceName: e.label || e.key }), y(e.sampleData);
			});
		}
		function Ce() {
			let e = l.value;
			e === null ? Te() : we(e), j.value = !1;
		}
		function we(e) {
			let t = o.dataSource.get(e);
			t && (ee.value = !0, D.value = !1, c.value = "basic", l.value = e, u.value = JSON.parse(JSON.stringify(t)), y(t.sampleData), O.value = !1, k.value = ae.value);
		}
		function Te() {
			ee.value = !0, D.value = !1, c.value = "basic", l.value = null, u.value = {
				description: "",
				key: "",
				label: "",
				schema: [{
					name: "field1",
					type: "string"
				}],
				type: "object"
			}, y(), O.value = !1, k.value = ae.value;
		}
		function Ee(e, t) {
			t ? M.value = e : e();
		}
		function De() {
			let e = M.value;
			M.value = null, e?.();
		}
		function Oe() {
			let e = _();
			if (!u.value || !e) return;
			let t = r(e.value);
			Ee(() => ke(t), !!u.value.schema?.length || t.type !== u.value.type);
		}
		function ke(e) {
			u.value && (Object.assign(u.value, e), c.value = se.value ? "schema" : "basic", o.ui.toast(b("designer.dataSourceDialog.schemaGeneratedMessage"), "success"));
		}
		function Ae() {
			let e = _();
			e && ke(r(e.value));
		}
		function je() {
			Ee(h, !!T.value.trim());
		}
		function Me() {
			if (!u.value) return !1;
			if (l.value !== null && !oe.value) return !0;
			if (O.value = !0, P.value) return c.value = "basic", !1;
			let e;
			if (T.value.trim()) {
				let t = _();
				if (!t) return S.value = "designer.dataSourceDialog.invalidSampleMessage", c.value = "sample", !1;
				e = t.value;
			}
			let n = {
				description: u.value.description?.trim() || void 0,
				key: u.value.key.trim(),
				label: u.value.label.trim() || u.value.key.trim(),
				sampleData: e,
				type: u.value.type
			};
			se.value && u.value.schema && (n.schema = t(u.value.schema));
			let r = l.value === null;
			return a.commands.invoke("dataSource.upsert", n, l.value ?? n.key), l.value = n.key, u.value = t(n), k.value = ae.value, D.value = !0, o.ui.toast(b(r ? "designer.dataSourceDialog.sourceCreatedMessage" : "designer.dataSourceDialog.sourceSavedMessage", { sourceName: n.label }), "success"), !0;
		}
		function Ne() {
			A.value && (a.commands.invoke("dataSource.remove", A.value.key), A.value = null, l.value = null, u.value = null, T.value = "", s.value.length > 0 && we(s.value[0].key), o.ui.toast(b("designer.dataSourceDialog.sourceDeletedMessage"), "success"));
		}
		function Pe(e) {
			e.id === "close" ? _e() : e.id === "save" && Me();
		}
		return sn("dataSource", (e) => {
			e && o.ui.activeDialog.name === "datasource" && (Te(), u.value = t(e.draft), T.value = e.sampleJson, c.value = e.tab, e.saved && (l.value = e.draft.key, k.value = ae.value, D.value = !0), M.value = e.replacement ? Ae : null);
		}), f(() => ue.value?.messageKey, () => {
			ee.value = !0;
		}), f(oe, (e) => {
			e && (D.value = !1);
		}), f(() => o.ui.activeDialog.name, (e) => {
			A.value = null, j.value = !1, ne.value = null, M.value = null, e === "datasource" && (l.value = null, te.value = "", u.value = null, T.value = "", S.value = "", s.value.length > 0 && we(s.value[0].key));
		}, { immediate: !0 }), (e, t) => {
			let r = hr, a = Fn, d = en, f = Ni, p = Lt;
			return N(), z(F, null, [
				(N(), H(R(ur), {
					key: R(o).ui.restoreRevision,
					visible: R(o).ui.activeDialog.name === "datasource",
					title: R(b)("designer.dataSourceDialog.dialogTitle"),
					width: 960,
					height: 660,
					"body-padding": !1,
					"before-close": ve,
					onClose: _e
				}, {
					header: V(() => [I(Z, {
						name: "database",
						class: "h-4 w-4 text-accent"
					}), K("span", $o, J(R(b)("designer.dataSourceDialog.dialogTitle")), 1)]),
					footer: V(() => [I(R(On), {
						actions: me.value,
						onClick: Pe
					}, null, 8, ["actions"])]),
					default: V(() => [K("div", { class: g(["flex min-h-0 flex-1", R(n)("data-source-manager")]) }, [K("div", es, [K("div", ts, [K("div", ns, [K("span", rs, J(R(b)("designer.dataSourceDialog.sourceCount", { count: s.value.length })), 1), I(r, {
						variant: u.value && l.value === null ? "base" : "outline",
						onClick: be
					}, {
						icon: V(() => [I(Z, {
							name: "plus",
							class: "h-3.5 w-3.5"
						})]),
						default: V(() => [q(" " + J(R(b)("designer.dataSourceDialog.createSourceButton")), 1)]),
						_: 1
					}, 8, ["variant"])]), I(a, {
						modelValue: te.value,
						"onUpdate:modelValue": t[0] ||= (e) => te.value = e,
						clearable: "",
						"aria-label": R(b)("designer.dataSourceDialog.searchPlaceholder"),
						placeholder: R(b)("designer.dataSourceDialog.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), K("div", is, [
						u.value && l.value === null ? (N(), z("div", {
							key: 0,
							"data-test-part": "data-source-manager__draft",
							class: g(["mb-1 flex w-full flex-col items-start gap-0.5 rounded-md border border-dashed border-accent/50 bg-accent/10 px-2 py-2 text-left text-accent", R(n)("data-source-manager__draft")])
						}, [K("span", as, [
							I(Z, {
								name: "database",
								class: "h-3.5 w-3.5 shrink-0"
							}),
							K("span", os, J(u.value.label || u.value.key || R(b)("designer.dataSourceDialog.untitledSource")), 1),
							K("span", ss, J(R(b)("designer.dataSourceDialog.draftBadge")), 1)
						]), K("span", cs, [K("span", ls, J(u.value.key || "—"), 1), K("span", us, J(R(b)(`designer.fieldTree.${u.value.type}`)), 1)])], 2)) : G("", !0),
						(N(!0), z(F, null, B(re.value, (e) => (N(), z("button", {
							key: e.key,
							"data-component": "data-source-manager__source",
							type: "button",
							class: g(["mb-1 flex w-full flex-col items-start gap-0.5 rounded-md border px-2 py-2 text-left focus-visible:[outline:2px_solid_var(--color-accent)] focus-visible:[outline-offset:-2px]", [R(n)("data-source-manager__source"), l.value === e.key ? "border-accent/40 bg-accent/10 text-accent" : "border-transparent text-ink hover:bg-panel-3"]]),
							"aria-pressed": l.value === e.key,
							onClick: (t) => ye(e.key)
						}, [K("span", fs, [
							I(Z, {
								name: "database",
								class: "h-3.5 w-3.5 shrink-0"
							}),
							K("span", ps, J(e.label || e.key), 1),
							l.value === e.key && oe.value ? (N(), z("span", {
								key: 0,
								class: "ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-accent",
								title: R(b)("designer.dataSourceDialog.unsavedHint")
							}, null, 8, ms)) : G("", !0)
						]), K("span", hs, [
							K("span", {
								class: "min-w-0 flex-1 truncate font-mono",
								title: e.key
							}, J(e.key), 9, gs),
							K("span", _s, J(R(b)(`designer.fieldTree.${e.type}`)), 1),
							e.type === "object" && R(Hr)(e) ? (N(), z("span", vs, J(R(b)("designer.dataSourceDialog.containsArrayBadge")), 1)) : G("", !0)
						])], 10, ds))), 128)),
						s.value.length === 0 && !u.value ? (N(), H(Zo, {
							key: 1,
							icon: "database",
							message: R(b)("designer.dataSourceDialog.noSourcesMessage")
						}, null, 8, ["message"])) : s.value.length > 0 && re.value.length === 0 ? (N(), H(Zo, {
							key: 2,
							icon: "database",
							message: R(b)("designer.dataSourceDialog.noSearchResults")
						}, null, 8, ["message"])) : G("", !0)
					])]), u.value ? (N(), z("div", ys, [
						K("div", bs, [
							K("div", xs, [K("div", Ss, J(R(b)(l.value === null ? "designer.dataSourceDialog.createSourceTitle" : "designer.dataSourceDialog.editSourceTitle")), 1), K("div", Cs, J(u.value.label || u.value.key || R(b)(l.value === null ? "designer.dataSourceDialog.createSourceTitle" : "designer.dataSourceDialog.untitledSource")), 1)]),
							I(r, {
								disabled: !oe.value,
								variant: "text",
								onClick: t[1] ||= (e) => j.value = !0
							}, {
								default: V(() => [q(J(R(b)("designer.dataSourceDialog.resetButton")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							ie.value ? (N(), H(r, {
								key: 0,
								variant: "outline",
								onClick: xe
							}, {
								icon: V(() => [I(Z, {
									name: "copy",
									class: "h-3.5 w-3.5"
								})]),
								default: V(() => [q(" " + J(R(b)("designer.dataSourceDialog.duplicateButton")), 1)]),
								_: 1
							})) : G("", !0),
							ie.value ? (N(), H(r, {
								key: 1,
								theme: "danger",
								variant: "text",
								shape: "square",
								"aria-label": R(b)("designer.dataSourceDialog.deleteSourceLabel", { sourceName: ie.value.label || ie.value.key }),
								title: R(b)("designer.dataSourceDialog.deleteSourceLabel", { sourceName: ie.value.label || ie.value.key }),
								onClick: t[2] ||= (e) => A.value = ie.value
							}, {
								icon: V(() => [I(Z, {
									name: "trash",
									class: "h-3.5 w-3.5"
								})]),
								_: 1
							}, 8, ["aria-label", "title"])) : G("", !0)
						]),
						ee.value && ue.value ? (N(), z("div", ws, [I(d, { theme: ue.value.theme }, {
							operation: V(() => [I(r, {
								"aria-label": R(b)("designer.dataSourceDialog.dismissStatusButton"),
								shape: "square",
								size: "small",
								variant: "text",
								onClick: t[3] ||= (e) => ee.value = !1
							}, {
								icon: V(() => [I(Z, { name: "close" })]),
								_: 1
							}, 8, ["aria-label"])]),
							default: V(() => [K("span", Ts, J(R(b)(ue.value.messageKey)), 1)]),
							_: 1
						}, 8, ["theme"])])) : G("", !0),
						I(Yo, {
							modelValue: c.value,
							"onUpdate:modelValue": t[11] ||= (e) => c.value = e,
							class: "min-h-0 flex-1"
						}, {
							default: V(() => [
								I(f, {
									value: "basic",
									label: R(b)("designer.dataSourceDialog.basicInfoTab")
								}, {
									label: V(() => [K("span", Es, J(R(b)("designer.dataSourceDialog.basicInfoTab")), 1)]),
									default: V(() => [K("div", Ds, [
										I(Bt, { class: "shrink-0" }, {
											default: V(() => [q(J(R(b)("designer.dataSourceDialog.basicInfoHint")), 1)]),
											_: 1
										}),
										K("div", Os, [I(Br, {
											modelValue: de.value,
											"onUpdate:modelValue": t[4] ||= (e) => de.value = e,
											class: "min-w-0 flex-1",
											schema: pe.value
										}, null, 8, ["modelValue", "schema"]), se.value ? (N(), H(r, {
											key: 0,
											class: "mt-1 shrink-0",
											variant: "outline",
											size: "small",
											onClick: t[5] ||= (e) => c.value = "schema"
										}, {
											default: V(() => [q(J(R(b)("designer.dataSourceDialog.editSchemaButton")), 1)]),
											_: 1
										})) : G("", !0)]),
										K("div", ks, [K("div", As, [I(Z, {
											name: "file",
											class: "mt-0.5 h-4 w-4 shrink-0 text-accent"
										}), K("div", js, [
											K("div", Ms, J(R(b)("designer.dataSourceDialog.sampleEntryTitle")), 1),
											K("p", Ns, J(R(b)("designer.dataSourceDialog.sampleDataPurpose")), 1),
											I(r, {
												class: "mt-2",
												variant: "outline",
												size: "small",
												onClick: t[6] ||= (e) => c.value = "sample"
											}, {
												default: V(() => [q(J(R(b)("designer.dataSourceDialog.pasteSampleButton")), 1)]),
												_: 1
											})
										])])])
									])]),
									_: 1
								}, 8, ["label"]),
								se.value ? (N(), H(f, {
									key: 0,
									value: "schema",
									label: R(b)("designer.dataSourceDialog.schemaTab")
								}, {
									label: V(() => [K("span", Ps, J(R(b)("designer.dataSourceDialog.schemaTab")), 1)]),
									default: V(() => [K("div", Fs, [I(Kr, { title: R(b)("designer.dataSourceDialog.schemaLabel") }, {
										default: V(() => [I(Jo, {
											fields: ce.value,
											"onUpdate:fields": t[7] ||= (e) => ce.value = e
										}, null, 8, ["fields"])]),
										_: 1
									}, 8, ["title"])])]),
									_: 1
								}, 8, ["label"])) : G("", !0),
								I(f, {
									value: "sample",
									label: R(b)("designer.dataSourceDialog.sampleTab")
								}, {
									label: V(() => [K("span", Is, J(R(b)("designer.dataSourceDialog.sampleTab")), 1)]),
									default: V(() => [K("div", Ls, [I(Kr, { title: R(b)("designer.dataSourceDialog.sampleDataLabel") }, {
										default: V(() => [
											I(Bt, { class: "mb-2" }, {
												default: V(() => [q(J(R(b)("designer.dataSourceDialog.sampleDataPurpose")), 1)]),
												_: 1
											}),
											K("div", Rs, [
												I(r, {
													variant: "outline",
													onClick: t[8] ||= (e) => R(E)(!1)
												}, {
													default: V(() => [q(J(R(b)("designer.dataSourceDialog.validateButton")), 1)]),
													_: 1
												}),
												I(r, {
													variant: "outline",
													onClick: t[9] ||= (e) => R(E)(!0)
												}, {
													default: V(() => [q(J(R(b)("designer.dataSourceDialog.formatButton")), 1)]),
													_: 1
												}),
												I(r, {
													variant: "text",
													onClick: je
												}, {
													default: V(() => [q(J(R(b)("designer.dataSourceDialog.generateSampleButton")), 1)]),
													_: 1
												}),
												I(r, {
													variant: "outline",
													onClick: Oe
												}, {
													icon: V(() => [I(Z, {
														name: "table",
														class: "h-3.5 w-3.5"
													})]),
													default: V(() => [q(" " + J(R(b)("designer.dataSourceDialog.generateSchemaButton")), 1)]),
													_: 1
												})
											]),
											I(Vn, {
												"label-width": 0,
												tips: R(S) ? R(b)(R(S), { errorMessage: R(x) || R(b)("designer.dataSourceDialog.invalidFormatMessage") }) : ""
											}, {
												default: V(() => [I(p, {
													modelValue: R(T),
													"onUpdate:modelValue": t[10] ||= (e) => C(T) ? T.value = e : null,
													status: R(S) ? "error" : void 0,
													"aria-label": R(b)("designer.dataSourceDialog.sampleDataLabel"),
													autosize: i,
													placeholder: R(b)("designer.dataSourceDialog.sampleDataPlaceholder"),
													spellcheck: !1,
													onChange: R(m)
												}, null, 8, [
													"modelValue",
													"status",
													"aria-label",
													"placeholder",
													"onChange"
												])]),
												_: 1
											}, 8, ["tips"]),
											R(w) ? (N(), z("p", zs, J(R(b)(R(w))), 1)) : G("", !0)
										]),
										_: 1
									}, 8, ["title"])])]),
									_: 1
								}, 8, ["label"]),
								I(f, {
									value: "preview",
									label: R(b)("designer.dataSourceDialog.previewTab")
								}, {
									label: V(() => [K("span", Bs, J(R(b)("designer.dataSourceDialog.previewTab")), 1)]),
									default: V(() => [K("div", Vs, [
										K("p", Hs, J(R(b)("designer.dataSourceDialog.previewHint")), 1),
										I(Kr, { title: R(b)("designer.dataSourceDialog.bindingPathsLabel") }, {
											default: V(() => [u.value.type !== "object" || ce.value.length ? (N(), H(Qn, {
												key: l.value ?? "new",
												source: le.value,
												compact: ""
											}, null, 8, ["source"])) : (N(), H(Bt, { key: 1 }, {
												default: V(() => [q(J(R(b)("designer.dataSourceDialog.noFieldsHint")), 1)]),
												_: 1
											}))]),
											_: 1
										}, 8, ["title"]),
										I(Kr, { title: R(b)("designer.dataSourceDialog.inputPreviewLabel") }, {
											default: V(() => [K("pre", Us, J(R(v)), 1)]),
											_: 1
										}, 8, ["title"])
									])]),
									_: 1
								}, 8, ["label"])
							]),
							_: 1
						}, 8, ["modelValue"])
					])) : (N(), z("div", Ws, [
						K("div", Gs, [I(Z, {
							name: "database",
							class: "h-8 w-8"
						})]),
						K("div", Ks, J(R(b)("designer.dataSourceDialog.welcomeTitle")), 1),
						K("p", qs, J(R(b)("designer.dataSourceDialog.welcomeHint")), 1),
						I(r, { onClick: be }, {
							icon: V(() => [I(Z, {
								name: "plus",
								class: "h-3.5 w-3.5"
							})]),
							default: V(() => [q(" " + J(R(b)("designer.dataSourceDialog.createSourceTitle")), 1)]),
							_: 1
						})
					]))], 2)]),
					_: 1
				}, 8, ["visible", "title"])),
				j.value ? (N(), H(R(ur), {
					key: 0,
					visible: !0,
					title: R(b)("designer.dataSourceDialog.resetButton"),
					width: 400,
					onConfirm: Ce,
					onCancel: t[12] ||= (e) => j.value = !1,
					onClose: t[13] ||= (e) => j.value = !1
				}, {
					default: V(() => [q(J(R(b)("designer.dataSourceDialog.resetMessage")), 1)]),
					_: 1
				}, 8, ["title"])) : G("", !0),
				ne.value ? (N(), H(R(ur), {
					key: 1,
					visible: !0,
					title: R(b)("designer.dataSourceDialog.unsavedTitle"),
					width: 440,
					onClose: t[17] ||= (e) => ne.value = null
				}, {
					footer: V(() => [
						I(r, {
							variant: "text",
							onClick: t[14] ||= (e) => ne.value = null
						}, {
							default: V(() => [q(J(R(b)("designer.dataSourceDialog.keepEditingButton")), 1)]),
							_: 1
						}),
						I(r, {
							variant: "outline",
							onClick: t[15] ||= (e) => ge(!1)
						}, {
							default: V(() => [q(J(R(b)("designer.dataSourceDialog.discardButton")), 1)]),
							_: 1
						}),
						I(r, { onClick: t[16] ||= (e) => ge(!0) }, {
							default: V(() => [q(J(R(b)("designer.dataSourceDialog.saveContinueButton")), 1)]),
							_: 1
						})
					]),
					default: V(() => [q(J(R(b)("designer.dataSourceDialog.unsavedMessage")) + " ", 1)]),
					_: 1
				}, 8, ["title"])) : G("", !0),
				M.value ? (N(), H(R(ur), {
					key: 2,
					visible: !0,
					title: R(b)("designer.dataSourceDialog.replaceTitle"),
					width: 400,
					onConfirm: De,
					onCancel: t[18] ||= (e) => M.value = null,
					onClose: t[19] ||= (e) => M.value = null
				}, {
					default: V(() => [q(J(R(b)("designer.dataSourceDialog.replaceMessage")), 1)]),
					_: 1
				}, 8, ["title"])) : G("", !0),
				A.value ? (N(), H(R(ur), {
					key: 3,
					visible: !0,
					title: R(b)("designer.dataSourceDialog.deleteConfirmTitle"),
					width: 380,
					"confirm-btn": {
						content: R(b)("designer.dataSourceDialog.deleteButton"),
						theme: "danger"
					},
					onConfirm: Ne,
					onClose: t[20] ||= (e) => A.value = null,
					onCancel: t[21] ||= (e) => A.value = null
				}, {
					default: V(() => [q(J(R(b)("designer.dataSourceDialog.deleteConfirmMessage", { sourceName: A.value.label || A.value.key })), 1)]),
					_: 1
				}, 8, ["title", "confirm-btn"])) : G("", !0)
			], 64);
		};
	}
}), [["__scopeId", "data-v-570a94a3"]]), Ys = /* @__PURE__ */ W({
	__name: "dialog-session-host",
	props: { name: {} },
	setup(e) {
		let t = e, n = Q().store();
		return (e, r) => (N(!0), z(F, null, B(R(n).ui.dialogSessions(t.name), (t) => Me(e.$slots, "default", { session: t }, void 0, void 0, t.id)), 128));
	}
});
function Xs(e, t) {
	let n = Q().store().ui, r = L(() => t()?.dialog ?? n.activeDialog), i = L(() => t()?.id ?? n.dialogSessionId), a = L(() => {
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
], oc = ["innerHTML"], sc = "__overview__", cc = "flex items-center justify-between rounded-[var(--td-radius-default)] p-3 text-left text-ink-dim", lc = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "element-settings-workspace",
	props: /*@__PURE__*/ D({
		basicTab: {},
		node: {},
		sections: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = X(), n = e, r = wt(e, "modelValue"), i = Q(), a = i.store(), o = Wn(() => n.node.type), c = U(""), l = U(""), u = U(100), d = [
			50,
			80,
			100,
			125
		].map((e) => ({
			label: `${e}%`,
			value: e
		})), f = L(() => $s(n.sections)), p = L(() => n.basicTab ?? b("designer.elementDialog.basicTab")), m = L(() => {
			let e = r.value === "__basic__" ? n.basicTab : r.value;
			return f.value.find((t) => t.name === e);
		}), h = L(() => {
			let e = m.value?.sections ?? [];
			return r.value === "__basic__" && (!l.value || l.value === sc) ? sc : e.some((e) => e.title === l.value) ? l.value : e[0]?.title;
		}), _ = L(() => {
			let e = c.value.trim().toLocaleLowerCase();
			return e ? n.sections.filter((t) => `${t.tab ?? ""} ${t.title} ${t.fields.map((e) => e.label).join(" ")}`.toLocaleLowerCase().includes(e)) : m.value?.sections.filter((e) => e.title === h.value) ?? [];
		}), v = L(() => {
			let e = new ue(), t = s(n.node, {
				...Ce(We(a.document.data)),
				elements: i.elements
			}, e), r = qe(a.document.data).find((e) => e.elements.some((e) => e.id === t.id)), c = "";
			return r && t.visible && o.value && (c = o.value.toHtml({
				document: a.document.data,
				node: t,
				onWarning: (t) => e.add(t),
				page: r,
				props: t.props
			})), {
				height: t.height,
				html: c,
				warnings: e.list(),
				width: t.width
			};
		});
		function y(e) {
			let t = n.node.id, r = a.template.editingTemplate?.id, o = a.scope.active?.id;
			i.commands.invoke(`edit.${e}`), r && a.template.enterEdit(r), o && a.scope.activate(o), a.element.find(t) && a.selection.set([t]);
		}
		function x(e) {
			c.value = "", r.value = e, l.value = "";
		}
		function S(e) {
			c.value = "", l.value = e;
		}
		return sn("section", (e) => {
			l.value = e ?? "";
		}), (i, o) => {
			let s = Fn, l = hr, C = lr;
			return N(), z("div", {
				"data-component": "settings-workspace",
				class: g(["grid flex-1 min-h-0 [grid-template-columns:140px_150px_minmax(320px,_1fr)_minmax(200px,_0.57fr)]", R(t)("settings-workspace")])
			}, [
				K("aside", {
					"data-component": "settings-workspace__navigation",
					class: g(["flex flex-col gap-2 border-r border-edge overflow-y-auto", R(t)("settings-workspace__navigation")]),
					"aria-label": R(b)("designer.elementDialog.defaultTitle")
				}, [K("button", {
					"data-component": "settings-workspace__navigation-button",
					"data-active": r.value === R("__basic__") && !c.value,
					"data-settings-group": p.value,
					class: g([R(t)("settings-workspace__navigation-button"), [cc, { [R(t)("settings-workspace__navigation-button--active")]: r.value === R("__basic__") && !c.value }]]),
					"aria-current": r.value === R("__basic__") && !c.value ? "page" : void 0,
					type: "button",
					onClick: o[0] ||= (e) => x(R("__basic__"))
				}, J(p.value), 11, tc), (N(!0), z(F, null, B(f.value.filter((e) => !n.basicTab || e.name !== p.value), (e) => (N(), z("button", {
					key: e.name,
					"data-component": "settings-workspace__navigation-button",
					"data-active": r.value === e.name && !c.value,
					"data-settings-group": e.name,
					class: g([R(t)("settings-workspace__navigation-button"), [cc, { [R(t)("settings-workspace__navigation-button--active")]: r.value === e.name && !c.value }]]),
					"aria-current": r.value === e.name && !c.value ? "page" : void 0,
					type: "button",
					onClick: (t) => x(e.name)
				}, J(e.name), 11, nc))), 128))], 10, ec),
				K("nav", {
					"data-component": "settings-workspace__secondary",
					class: g(["bg-(--td-bg-color-secondarycontainer) flex flex-col gap-2 border-r border-edge overflow-y-auto", R(t)("settings-workspace__secondary")]),
					"aria-label": R(b)("designer.elementWorkspace.categories")
				}, [r.value === R("__basic__") ? (N(), z("button", {
					key: 0,
					"data-component": "settings-workspace__navigation-button",
					"data-active": h.value === sc && !c.value,
					class: g([R(t)("settings-workspace__navigation-button"), [cc, { [R(t)("settings-workspace__navigation-button--active")]: h.value === sc && !c.value }]]),
					"aria-current": h.value === sc && !c.value ? "page" : void 0,
					type: "button",
					onClick: o[1] ||= (e) => S(sc)
				}, J(R(b)("designer.elementDialog.basicTab")), 11, ic)) : G("", !0), (N(!0), z(F, null, B(m.value?.sections ?? [], (e) => (N(), z("button", {
					key: e.title,
					"data-component": "settings-workspace__navigation-button",
					"data-active": h.value === e.title && !c.value,
					"data-settings-section": e.title,
					class: g([R(t)("settings-workspace__navigation-button"), [cc, { [R(t)("settings-workspace__navigation-button--active")]: h.value === e.title && !c.value }]]),
					"aria-current": h.value === e.title && !c.value ? "page" : void 0,
					type: "button",
					onClick: (t) => S(e.title)
				}, J(e.title), 11, ac))), 128))], 10, rc),
				K("main", { class: g(["flex flex-col min-w-0 min-h-0", R(t)("settings-workspace__editor")]) }, [
					K("div", {
						"data-component": "settings-workspace__toolbar",
						class: g(["flex items-center justify-between gap-2 border-b border-edge min-h-14 [padding:10px_16px]", R(t)("settings-workspace__toolbar")])
					}, [I(s, {
						modelValue: c.value,
						"onUpdate:modelValue": o[2] ||= (e) => c.value = e,
						clearable: "",
						placeholder: R(b)("designer.elementWorkspace.search"),
						"aria-label": R(b)("designer.elementWorkspace.search")
					}, null, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					])], 2),
					K("div", {
						"data-test-part": "settings-workspace__scroll",
						class: g(["flex-1 min-h-0 overflow-auto [padding:6px_12px_24px]", R(t)("settings-workspace__scroll")])
					}, [r.value === R("__basic__") && h.value === sc && !c.value ? Me(i.$slots, "default", {}, void 0, !0, 0) : (N(), z(F, { key: 1 }, [(N(!0), z(F, null, B(_.value, (n) => (N(), H(Kr, {
						key: JSON.stringify([R(Qs)(n), n.title]),
						"data-part": "settings-workspace__section",
						class: g(R(t)("settings-workspace__section")),
						title: n.title,
						hint: n.hint?.(e.node)
					}, {
						default: V(() => [(N(!0), z(F, null, B(n.fields, (t) => (N(), H(Rt, {
							key: t.key,
							field: t,
							node: e.node,
							onCommit: o[3] ||= (e) => R(a).history.commit()
						}, null, 8, ["field", "node"]))), 128))]),
						_: 2
					}, 1032, [
						"class",
						"title",
						"hint"
					]))), 128)), _.value.length ? G("", !0) : (N(), z("p", {
						key: 0,
						class: g(["p-6 text-ink-dim", R(t)("settings-workspace__empty")])
					}, J(R(b)("designer.elementWorkspace.empty")), 3))], 64))], 2),
					K("div", {
						"data-component": "settings-workspace__feedback",
						class: g(["flex items-center gap-2 border-t border-edge text-ink-dim text-compact [padding:10px_16px]", R(t)("settings-workspace__feedback")]),
						role: "status"
					}, [
						K("span", null, J(R(b)("designer.elementWorkspace.applied")), 1),
						I(l, {
							size: "small",
							variant: "text",
							disabled: !R(a).history.canUndo,
							onClick: o[4] ||= (e) => y("undo")
						}, {
							default: V(() => [q(J(R(b)("designer.elementWorkspace.undo")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						I(l, {
							size: "small",
							variant: "text",
							disabled: !R(a).history.canRedo,
							onClick: o[5] ||= (e) => y("redo")
						}, {
							default: V(() => [q(J(R(b)("designer.elementWorkspace.redo")), 1)]),
							_: 1
						}, 8, ["disabled"])
					], 2)
				], 2),
				K("aside", {
					"data-component": "settings-workspace__preview",
					class: g(["border-l border-edge flex flex-col min-w-0 min-h-0", R(t)("settings-workspace__preview")])
				}, [
					K("div", {
						"data-component": "settings-workspace__toolbar",
						class: g(["flex items-center justify-between gap-2 border-b border-edge min-h-14 [padding:10px_16px]", R(t)("settings-workspace__toolbar")])
					}, [K("strong", null, J(R(b)("designer.elementWorkspace.preview")), 1), I(C, {
						modelValue: u.value,
						"onUpdate:modelValue": o[6] ||= (e) => u.value = e,
						options: R(d),
						"aria-label": R(b)("designer.elementWorkspace.preview")
					}, null, 8, [
						"modelValue",
						"options",
						"aria-label"
					])], 2),
					K("p", { class: g(["text-ink-dim text-compact [padding:12px_16px] [line-height:1.7]", R(t)("settings-workspace__hint")]) }, J(R(b)("designer.elementWorkspace.previewHint")), 3),
					K("div", { class: g(["flex-1 min-h-0 overflow-auto p-6 bg-(--td-bg-color-secondarycontainer)", R(t)("settings-workspace__canvas")]) }, [K("div", {
						"data-test-part": "settings-workspace__paper",
						class: g(["bg-paper text-paper-ink [box-shadow:0_2px_12px_var(--color-shadow-soft)]", R(t)("settings-workspace__paper")]),
						style: P({
							width: `${v.value.width * R(O)}px`,
							minHeight: `${v.value.height * R(O)}px`,
							zoom: u.value / 100
						}),
						innerHTML: v.value.html
					}, null, 14, oc)], 2),
					v.value.warnings.length ? (N(), z("ul", {
						key: 0,
						"data-test-part": "settings-workspace__warnings",
						class: g(["max-h-35 overflow-auto text-compact [padding:12px_20px] [color:var(--td-warning-color)]", R(t)("settings-workspace__warnings")]),
						role: "status"
					}, [(N(!0), z(F, null, B(v.value.warnings, (e) => (N(), z("li", { key: e }, J(e), 1))), 128))], 2)) : G("", !0)
				], 2)
			], 2);
		};
	}
}), [["__scopeId", "data-v-f53da7ce"]]), uc = { class: "flex w-full items-center gap-2" }, dc = ["title"], fc = { class: "text-caption text-ink-dim/70" }, pc = { class: "flex min-h-0 flex-1 flex-col" }, mc = { class: "h-full overflow-y-auto" }, hc = { "data-dialog-tab": "" }, gc = { class: "h-full overflow-y-auto" }, _c = { "data-dialog-tab": "" }, vc = { class: "h-full overflow-y-auto" }, yc = /* @__PURE__ */ W({
	__name: "element-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Q(), r = n.store(), { cancel: i, confirm: a, isActive: o } = Xs("element", () => t.session), s = L(() => {
			if (!t.session && !o.value) return [];
			let e = r.selection.ids;
			return t.session?.elementIds?.length ? e = t.session.elementIds : t.session?.elementId && (e = [t.session.elementId]), r.element.getMany(e).map((e) => Xe(r.document.data, e, n.elements));
		}), c = L(() => s.value[0] ?? null), l = L(() => s.value.length > 1), u = Wn(() => c.value?.type), d = L(() => !l.value && u.value?.settingsDialog?.layout === "workspace"), p = U({ name: "" }), m = U(Zs), h = L(() => [{
			field: "name",
			label: b("designer.elementDialog.nameLabel"),
			props: { placeholder: b("designer.elementDialog.namePlaceholder") },
			type: "input"
		}]), g = !1, _ = L(() => yn(u.value).filter((e) => !l.value || e.batchEditable)), v = L((e) => {
			if (!c.value) return [];
			let t = s.value.map((e) => {
				let t = rt(u.value?.inspectorSections ?? [], r.document.data, e, n.elements);
				return l.value ? Ke(t, e) : gt(t, e);
			}), i = t[0].map((e) => ({
				...e,
				fields: e.fields.filter((n) => t.every((t) => t.some((t) => Qs(t) === Qs(e) && t.title === e.title && t.fields.some((e) => e.key === n.key && e.type === n.type))))
			})).filter((e) => e.fields.length > 0);
			return e && Fr(e, i) ? e : i;
		}), x = L(() => $s(v.value));
		function S(e) {
			p.value = e, c.value && n.commands.invoke("element.setName", c.value.id, String(e.name ?? ""));
		}
		function C(e) {
			g && (g = !1, r.document.finishPreview(e));
		}
		function w() {
			r.document.resetPreview();
		}
		function T() {
			o.value && (C(!1), i());
		}
		function E() {
			o.value && (r.history.commit(), C(!0), a());
		}
		return Ft("wide"), sn("tab", (e) => {
			o.value && e !== void 0 && (m.value = e);
		}), f(() => t.session ? r.ui.dialogSessions("element").some((e) => e.id === t.session?.id) : o.value, (e) => {
			e && !g ? (r.document.beginPreview(), g = !0) : e || C(!1);
		}, {
			flush: "sync",
			immediate: !0
		}), f(() => c.value?.name, (e) => {
			p.value = { name: e ?? "" };
		}, { immediate: !0 }), f([
			s,
			o,
			() => r.selection.ids
		], ([e, t]) => {
			t && (!e.length || !r.selection.sameType || e.length !== r.selection.nodes.length || e.some((e) => !r.selection.has(e.id))) && i();
		}, { immediate: !0 }), y(() => {
			C(!1);
		}), (t, n) => {
			let i = hr, a = Ni;
			return N(), H(R(ur), {
				key: R(r).ui.restoreRevision,
				visible: R(o) && !!c.value,
				title: l.value ? R(b)("designer.elementDialog.defaultTitle") : c.value?.name,
				width: d.value ? "94%" : 720,
				height: d.value ? "92%" : 640,
				"body-padding": !1,
				"destroy-on-close": !e.session,
				onCancel: T,
				onClose: T,
				onConfirm: E
			}, {
				footer: V(() => [K("div", uc, [
					I(i, {
						variant: "outline",
						onClick: w
					}, {
						default: V(() => [q(J(R(b)("designer.elementDialog.resetButton")), 1)]),
						_: 1
					}),
					n[5] ||= K("div", { class: "flex-1" }, null, -1),
					I(i, {
						variant: "outline",
						onClick: T
					}, {
						default: V(() => [q(J(R(b)("components.baseDialog.cancelButton")), 1)]),
						_: 1
					}),
					I(i, {
						theme: "primary",
						onClick: E
					}, {
						default: V(() => [q(J(R(b)("designer.elementDialog.confirmButton")), 1)]),
						_: 1
					})
				])]),
				header: V(() => [
					I(Z, {
						name: R(u)?.icon ?? "dots",
						class: "h-4 w-4 text-accent"
					}, null, 8, ["name"]),
					K("span", {
						class: "max-w-55 truncate text-xs text-ink",
						title: c.value?.name
					}, J(l.value ? R(b)("designer.controlPanel.selectionSummary", { count: s.value.length }) : c.value?.name), 9, dc),
					K("span", fc, J(R(u)?.label ?? c.value?.type), 1)
				]),
				default: V(() => [M(K("div", pc, [c.value && d.value ? (N(), H(lc, {
					key: 0,
					modelValue: m.value,
					"onUpdate:modelValue": n[1] ||= (e) => m.value = e,
					node: c.value,
					"basic-tab": R(u)?.settingsDialog?.basicTab,
					sections: v.value
				}, {
					default: V(() => [K("div", mc, [l.value ? G("", !0) : (N(), H(Kr, {
						key: 0,
						title: R(b)("designer.elementDialog.nameSection")
					}, {
						default: V(() => [I(Br, {
							"model-value": p.value,
							schema: h.value,
							"onUpdate:modelValue": S
						}, null, 8, ["model-value", "schema"])]),
						_: 1
					}, 8, ["title"])), I(Kr, { title: R(b)("designer.elementDialog.transformSection") }, {
						default: V(() => [(N(!0), z(F, null, B(_.value, (e) => (N(), H(Rt, {
							key: e.key,
							field: e,
							node: c.value,
							nodes: s.value,
							onCommit: n[0] ||= (e) => R(r).history.commit()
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
				])) : G("", !0), c.value && !d.value ? (N(), H(Yo, {
					key: 1,
					modelValue: m.value,
					"onUpdate:modelValue": n[4] ||= (e) => m.value = e,
					class: "min-h-0 flex-1"
				}, {
					default: V(() => [I(a, {
						value: R(Zs),
						label: R(b)("designer.elementDialog.basicTab")
					}, {
						label: V(() => [K("span", hc, J(R(b)("designer.elementDialog.basicTab")), 1)]),
						default: V(() => [K("div", gc, [l.value ? G("", !0) : (N(), H(Kr, {
							key: 0,
							title: R(b)("designer.elementDialog.nameSection")
						}, {
							default: V(() => [I(Br, {
								"model-value": p.value,
								schema: h.value,
								"onUpdate:modelValue": S
							}, null, 8, ["model-value", "schema"])]),
							_: 1
						}, 8, ["title"])), I(Kr, { title: R(b)("designer.elementDialog.transformSection") }, {
							default: V(() => [(N(!0), z(F, null, B(_.value, (e) => (N(), H(Rt, {
								key: e.key,
								field: e,
								node: c.value,
								nodes: s.value,
								onCommit: n[2] ||= (e) => R(r).history.commit()
							}, null, 8, [
								"field",
								"node",
								"nodes"
							]))), 128))]),
							_: 1
						}, 8, ["title"])])]),
						_: 1
					}, 8, ["value", "label"]), (N(!0), z(F, null, B(x.value, (e) => (N(), H(a, {
						key: e.name,
						value: e.name,
						label: e.name
					}, {
						label: V(() => [K("span", _c, J(e.name), 1)]),
						default: V(() => [K("div", vc, [(N(!0), z(F, null, B(e.sections, (e) => (N(), H(Kr, {
							key: e.title,
							title: e.title,
							hint: e.hint?.(c.value)
						}, {
							default: V(() => [(N(!0), z(F, null, B(e.fields, (e) => (N(), H(Rt, {
								key: e.key,
								field: e,
								node: c.value,
								nodes: s.value,
								onCommit: n[3] ||= (e) => R(r).history.commit()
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
				}, 8, ["modelValue"])) : G("", !0)], 512), [[At, c.value]])]),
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
}), bc = ["aria-label"], xc = ["title"], Sc = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "export-progress-dialog",
	setup(e) {
		let t = X(), n = Q(), r = n.store(), i = L(() => b("designer.exportProgressDialog.exportTitle", { format: r.ui.exportDialog?.format.toUpperCase() ?? "" })), a = L(() => r.rendering.progress), o = L(() => r.ui.exportDialog?.completed ?? !1), s = L(() => o.value ? 100 : a.value.stage !== "render" || a.value.total <= 0 ? 0 : Math.min(100, Math.round(a.value.completed / a.value.total * 100))), c = L(() => o.value ? b("designer.exportProgressDialog.completed") : r.rendering.paused ? b("designer.exportProgressDialog.paused") : b("designer.exportProgressDialog." + a.value.stage)), l = L(() => !o.value && a.value.stage === "render" ? b("designer.exportProgressDialog.pageProgress", a.value) : "");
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
			let m = hr, h = Mn, _ = kr;
			return N(), z(F, null, [I(R(ur), {
				visible: !(!R(r).ui.exportDialog || R(r).ui.exportDialog.minimized),
				title: i.value,
				width: 460,
				footer: !1,
				closable: !1,
				"close-on-esc-keydown": !1,
				"close-on-overlay-click": !1
			}, {
				"header-actions": V(() => [I(m, {
					variant: "text",
					size: "small",
					onClick: u
				}, {
					default: V(() => [q(J(R(b)("designer.exportProgressDialog.minimize")), 1)]),
					_: 1
				})]),
				default: V(() => [K("div", { class: g(["grid gap-2", R(t)("export-progress-dialog")]) }, [
					K("div", {
						class: g(["flex items-center gap-2", R(t)("export-progress-dialog__status")]),
						role: "status",
						"aria-live": "polite"
					}, [!o.value && a.value.stage !== "render" && !R(r).rendering.paused ? (N(), H(h, {
						key: 0,
						size: "small"
					})) : G("", !0), K("span", null, J(c.value), 1)], 2),
					o.value || a.value.stage === "render" ? (N(), H(_, {
						key: 0,
						percentage: s.value,
						label: o.value
					}, null, 8, ["percentage", "label"])) : G("", !0),
					l.value ? (N(), z("div", {
						key: 1,
						"data-component": "export-progress-dialog__detail",
						class: g(["text-ink-dim", R(t)("export-progress-dialog__detail")])
					}, J(l.value), 3)) : G("", !0),
					K("p", {
						"data-component": "export-progress-dialog__hint",
						class: g(["text-ink-dim m-0", R(t)("export-progress-dialog__hint")])
					}, J(R(b)("designer.exportProgressDialog.hint")), 3),
					K("div", { class: g(["flex gap-2 justify-end", R(t)("export-progress-dialog__actions")]) }, [I(m, {
						theme: "default",
						variant: "outline",
						disabled: !R(r).rendering.active || !R(r).rendering.pausable,
						onClick: f
					}, {
						default: V(() => [q(J(R(r).rendering.paused ? R(b)("designer.exportProgressDialog.resume") : R(b)("designer.exportProgressDialog.pause")), 1)]),
						_: 1
					}, 8, ["disabled"]), I(m, {
						theme: "danger",
						variant: "outline",
						disabled: !R(r).rendering.active,
						onClick: p
					}, {
						default: V(() => [q(J(R(b)("designer.exportProgressDialog.cancel")), 1)]),
						_: 1
					}, 8, ["disabled"])], 2)
				], 2)]),
				_: 1
			}, 8, ["visible", "title"]), R(r).ui.exportDialog?.minimized ? (N(), z("aside", {
				key: 0,
				class: g(["fixed right-5 bottom-12 flex items-center gap-3 p-3.5 border border-edge bg-panel text-ink rounded-lg [z-index:var(--z-index-context-menu,_2000)] [box-shadow:0_6px_24px_var(--color-shadow)]", R(t)("export-progress-dialog__minimized")]),
				"aria-label": i.value
			}, [
				K("button", {
					"data-component": "export-progress-dialog__restore",
					type: "button",
					class: g(["grid gap-2 border-0 bg-transparent text-left cursor-pointer p-0 [color:inherit]", R(t)("export-progress-dialog__restore")]),
					title: R(b)("designer.exportProgressDialog.expand"),
					onClick: d
				}, [
					K("strong", null, J(i.value), 1),
					K("span", null, [q(J(c.value) + " " + J(l.value) + " ", 1), o.value ? (N(), z(F, { key: 0 }, [q(J(s.value) + "%", 1)], 64)) : G("", !0)]),
					K("span", null, J(R(b)("designer.exportProgressDialog.expand")), 1)
				], 10, xc),
				I(m, {
					size: "small",
					variant: "outline",
					disabled: !R(r).rendering.active || !R(r).rendering.pausable,
					onClick: f
				}, {
					default: V(() => [q(J(R(r).rendering.paused ? R(b)("designer.exportProgressDialog.resume") : R(b)("designer.exportProgressDialog.pause")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				I(m, {
					size: "small",
					theme: "danger",
					variant: "outline",
					disabled: !R(r).rendering.active,
					onClick: p
				}, {
					default: V(() => [q(J(R(b)("designer.exportProgressDialog.cancel")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 10, bc)) : G("", !0)], 64);
		};
	}
}), [["__scopeId", "data-v-a93a3c1d"]]), Cc = {
	key: 1,
	class: "break-words text-xs leading-4.5"
}, wc = /* @__PURE__ */ W({
	__name: "follow-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Q(), r = n.store(), { cancel: i, confirm: a, dialog: o, isActive: s, sessionId: c } = Xs(["follow", "follow-join"], () => t.session), l = U({
			gap: 2,
			name: "",
			target: ""
		}), u = U({
			elementIds: [],
			id: "",
			pageId: ""
		}), d = U(!1), p = L(() => x(u.value.pageId).map((e) => ({
			label: e.name,
			value: e.id
		}))), m = L(() => o.value.name === "follow-join"), h = L(() => r.followBlock.getJoinable(u.value.elementIds)), g = L(() => m.value ? b("designer.followBlock.joinTitle") : b(u.value.id ? "designer.followBlock.settingsTitle" : "designer.followBlock.createTitle")), _ = L(() => {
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
					label: `${b("designer.followBlock.repeatTarget")} · ${e.name}`,
					target: {
						id: e.id,
						kind: "repeatGroup"
					}
				})),
				...r.followBlock.getByPage(u.value.pageId).map((e) => ({
					label: `${b("designer.followBlock.defaultName")} · ${e.name}`,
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
				return !Ct(e, n);
			});
		}), v = L(() => m.value ? [{
			field: "group",
			label: b("designer.followBlock.joinGroupLabel"),
			props: { options: h.value.map((e) => ({
				label: e.name,
				value: e.id
			})) },
			type: "select"
		}] : [
			{
				field: "name",
				label: b("designer.followBlock.nameLabel"),
				type: "input"
			},
			{
				field: "target",
				label: b("designer.followBlock.targetLabel"),
				props: {
					onPopupVisibleChange: (e) => {
						d.value = e;
					},
					options: _.value.map((e) => ({
						"data-select-option": "",
						label: e.label,
						value: Ze(e.target)
					})),
					popupVisible: d.value
				},
				type: "select"
			},
			{
				field: "gap",
				label: b("designer.followBlock.gapLabel"),
				props: {
					allowEmpty: !0,
					placeholder: "",
					step: .5,
					suffix: "mm",
					theme: "normal"
				},
				type: "validatedNumber"
			}
		]), y = L(() => [
			{
				id: "remove",
				slots: { icon: () => [_t(Z, { name: "unlink" })] },
				text: b("designer.followBlock.removeGroupTitle"),
				theme: "danger",
				variant: "outline",
				visible: !!u.value.id
			},
			{
				id: "cancel",
				slots: { icon: () => [_t(Z, { name: "close" })] },
				text: b("designer.repeatDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			},
			{
				id: "confirm",
				slots: { icon: () => [_t(Z, { name: "check" })] },
				text: b("designer.repeatDialog.confirmButton"),
				theme: "primary"
			}
		]);
		function x(e) {
			let t = /* @__PURE__ */ new Set([...r.repeatGroup.list.flatMap((e) => e.elementIds), ...r.followBlock.list.flatMap((e) => e.elementIds)]);
			return (r.page.get(e)?.elements ?? []).filter((e) => !t.has(e.id) && !e.locked);
		}
		function S() {
			let e = h.value.find((e) => e.id === l.value.group);
			e ? n.commands.invoke("followBlock.addMembers", e.id, u.value.elementIds) && a({
				groupId: e.id,
				operation: "saved"
			}) : r.ui.toast(b("designer.followBlock.joinGroupRequired"), "error");
		}
		function C() {
			let e = h.value, t = r.followBlock.getByElements(u.value.elementIds), n = e.find((e) => t.some((t) => t.id === e.id));
			return n ? n.id : e.length === 1 ? e[0]?.id ?? "" : "";
		}
		async function w(e) {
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
				S();
				return;
			}
			if (!u.value.elementIds.length) {
				r.ui.toast(b("designer.followBlock.membersRequired"), "error");
				return;
			}
			let t = _.value.find((e) => Ze(e.target) === l.value.target);
			if (!t) {
				r.ui.toast(b("designer.followBlock.targetRequired"), "error");
				return;
			}
			let o = {
				gap: l.value.gap === "" || l.value.gap == null ? null : Number(l.value.gap),
				name: String(l.value.name ?? "").trim() || b("designer.followBlock.defaultName"),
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
		return sn("values", (e) => {
			e && s.value && (l.value = {
				...l.value,
				...e
			});
		}), sn("select", (e) => {
			d.value = s.value && !m.value && e === "target";
		}), f([() => o.value.name, () => o.value.groupId], () => {
			if (o.value.name !== "follow" && !m.value) return;
			let { groupId: e } = o.value, t = r.followBlock.find(e ?? "");
			if (e && !t) {
				i();
				return;
			}
			let n = new Set(x(r.scope.active.id).map((e) => e.id));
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
				name: t?.name ?? b("designer.followBlock.defaultName"),
				target: t ? Ze(t.target) : ""
			}, m.value && (l.value = { group: C() });
		}, { immediate: !0 }), f(() => u.value.elementIds.length, (e) => {
			!u.value.id && e > 1 && l.value.gap !== void 0 && (l.value = {
				...l.value,
				gap: void 0
			});
		}), (e, t) => {
			let n = lr;
			return N(), H(R(ur), {
				key: R(r).ui.restoreRevision,
				visible: R(s),
				title: g.value,
				width: 430,
				onClose: R(i)
			}, {
				footer: V(() => [I(R(On), {
					actions: y.value,
					onClick: w
				}, null, 8, ["actions"])]),
				default: V(() => [m.value ? G("", !0) : (N(), H(Vn, {
					key: 0,
					label: R(b)("designer.followBlock.membersLabel")
				}, {
					default: V(() => [u.value.id ? (N(), z("div", Cc, J(R(r).element.getMany(u.value.elementIds).map((e) => e.name).join("、")), 1)) : (N(), H(n, {
						key: 0,
						modelValue: u.value.elementIds,
						"onUpdate:modelValue": t[0] ||= (e) => u.value.elementIds = e,
						multiple: "",
						options: p.value,
						"aria-label": R(b)("designer.followBlock.membersLabel")
					}, null, 8, [
						"modelValue",
						"options",
						"aria-label"
					]))]),
					_: 1
				}, 8, ["label"])), I(Br, {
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
}), Tc = { class: "flex min-h-0 flex-1 flex-col" }, Ec = { class: "flex shrink-0 flex-wrap gap-3 border-b border-edge p-3" }, Dc = { class: "min-w-55 flex-1" }, Oc = { class: "mb-1 text-xs text-ink-dim" }, kc = { class: "w-45 max-w-full shrink-0" }, Ac = { class: "mb-1 text-xs text-ink-dim" }, jc = { class: "shrink-0 px-3 py-2 text-xs text-ink-dim" }, Mc = { class: "min-h-0 flex-1 overflow-auto" }, Nc = { class: "sticky top-0 z-10 bg-panel-2 text-ink-dim" }, Pc = { class: "px-3 py-2 font-normal" }, Fc = { class: "w-68 px-3 py-2 font-normal" }, Ic = { class: "flex items-center gap-2" }, Lc = { class: "w-28 px-3 py-2 font-normal" }, Rc = { class: "w-19 px-3 py-2 font-normal" }, zc = { class: "w-32 px-3 py-2 font-normal" }, Bc = { class: "px-3 py-2" }, Vc = ["title"], Hc = ["title"], Uc = { class: "px-3 py-2" }, Wc = { class: "flex flex-col" }, Gc = { class: "flex min-w-0 items-center gap-2 rounded border border-edge bg-panel px-2 py-1.5" }, Kc = { class: "min-w-0 flex-1" }, qc = { class: "flex items-center gap-1 text-caption text-ink-dim" }, Jc = { class: "rounded bg-panel-2 px-1" }, Yc = ["title", "onClick"], Xc = { class: "flex min-w-0 items-center gap-2 rounded border border-accent/30 bg-accent/5 px-2 py-1.5" }, Zc = { class: "min-w-0 flex-1" }, Qc = { class: "text-caption text-ink-dim" }, $c = ["title"], el = { key: 0 }, tl = ["onClick"], nl = ["title"], rl = ["title"], il = { class: "px-3 py-2" }, al = { class: "px-3 py-2" }, ol = { class: "flex gap-1" }, sl = { class: "mr-auto text-xs text-ink-dim" }, cl = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "follow-manager-dialog",
	props: { session: {} },
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { cancel: a, isActive: o, sessionId: s } = Xs("follow-manager", () => n.session), c = U(""), l = U(""), u = L(() => [{
			label: b("designer.repeatManager.allPagesLabel"),
			value: ""
		}, ...i.page.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), d = L(() => {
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
			let t = e.target, n = v(i.document.data, e.pageId, t), r = {
				element: () => ({
					icon: "select",
					kind: b("designer.followManager.elementTarget"),
					name: n?.name
				}),
				followBlock: () => ({
					icon: "link",
					kind: b("designer.followBlock.defaultName"),
					name: n?.name
				}),
				repeatGroup: () => ({
					icon: "loop",
					kind: b("designer.followBlock.repeatTarget"),
					name: n?.name
				})
			}[t.kind]();
			return {
				...r,
				name: r.name ?? b("designer.followManager.missingTarget")
			};
		}
		function m(e) {
			let t = v(i.document.data, e.pageId, e.target)?.elementIds ?? [];
			h("data.locateFollowElements", e.pageId, t);
		}
		function h(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		return (e, n) => {
			let r = Fn, p = lr, _ = hr;
			return N(), H(R(ur), {
				visible: R(o),
				title: R(b)("designer.followManager.dialogTitle"),
				width: 900,
				height: 540,
				"body-padding": !1,
				onClose: n[4] ||= (e) => R(a)()
			}, {
				footer: V(() => [
					K("span", sl, J(R(b)("designer.followManager.countLabel", { count: d.value.length })), 1),
					I(_, { onClick: n[2] ||= (e) => h("data.createFollow", R(s)) }, {
						default: V(() => [q(J(R(b)("designer.followBlock.createTitle")), 1)]),
						_: 1
					}),
					I(_, {
						variant: "outline",
						onClick: n[3] ||= (e) => R(a)()
					}, {
						default: V(() => [q(J(R(b)("designer.repeatManager.closeButton")), 1)]),
						_: 1
					})
				]),
				default: V(() => [K("div", Tc, [
					K("div", Ec, [K("div", Dc, [K("div", Oc, J(R(b)("designer.followManager.searchLabel")), 1), I(r, {
						modelValue: c.value,
						"onUpdate:modelValue": n[0] ||= (e) => c.value = e,
						clearable: "",
						"aria-label": R(b)("designer.followManager.searchPlaceholder"),
						placeholder: R(b)("designer.followManager.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), K("div", kc, [K("div", Ac, J(R(b)("designer.repeatManager.pageLabel")), 1), I(p, {
						modelValue: l.value,
						"onUpdate:modelValue": n[1] ||= (e) => l.value = e,
						"aria-label": R(b)("designer.repeatManager.pageLabel"),
						options: u.value
					}, null, 8, [
						"modelValue",
						"aria-label",
						"options"
					])])]),
					K("p", jc, J(R(b)("designer.followManager.createHint")), 1),
					K("div", Mc, [K("table", {
						"data-component": "block-manager",
						class: g(["w-full table-fixed text-left text-xs", R(t)("block-manager")])
					}, [K("thead", Nc, [K("tr", null, [
						K("th", Pc, J(R(b)("designer.followManager.nameLabel")), 1),
						K("th", Fc, [K("div", Ic, [
							K("span", null, J(R(b)("designer.followManager.targetLabel")), 1),
							I(Z, {
								name: "arrow-right",
								class: "h-4 w-4 shrink-0 text-accent"
							}),
							K("span", null, J(R(b)("designer.followManager.blockLabel")), 1)
						])]),
						K("th", Lc, J(R(b)("designer.repeatManager.pageLabel")), 1),
						K("th", Rc, J(R(b)("designer.followManager.gapLabel")), 1),
						K("th", zc, J(R(b)("designer.repeatManager.actionsLabel")), 1)
					])]), K("tbody", null, [(N(!0), z(F, null, B(d.value, (e) => (N(), z("tr", {
						key: e.id,
						class: "border-b border-edge hover:bg-panel-2"
					}, [
						K("td", Bc, [K("div", {
							class: "truncate",
							title: e.name
						}, J(e.name), 9, Vc), K("div", {
							class: "truncate text-ink-dim",
							title: f(e)
						}, J(f(e)), 9, Hc)]),
						K("td", Uc, [K("div", Wc, [
							K("div", Gc, [I(Z, {
								name: e.targetDisplay.icon,
								class: "h-4 w-4 shrink-0 text-ink-dim"
							}, null, 8, ["name"]), K("div", Kc, [K("div", qc, [K("span", null, J(R(b)("designer.followManager.targetRoleLabel")), 1), K("span", Jc, J(e.targetDisplay.kind), 1)]), K("button", {
								type: "button",
								class: "block truncate text-left text-accent hover:underline",
								title: e.targetDisplay.name,
								onClick: (t) => m(e)
							}, J(e.targetDisplay.name), 9, Yc)])]),
							I(Z, {
								name: "layer-down",
								class: "my-0.5 ml-2 h-4 w-4 shrink-0 text-accent"
							}),
							K("div", Xc, [I(Z, {
								name: "link",
								class: "h-4 w-4 shrink-0 text-accent"
							}), K("div", Zc, [
								K("div", Qc, J(R(b)("designer.followManager.followerRoleLabel")), 1),
								K("div", {
									class: "break-words font-medium text-ink",
									title: f(e)
								}, [(N(!0), z(F, null, B(R(i).element.getMany(e.elementIds), (t, n) => (N(), z(F, { key: t.id }, [n ? (N(), z("span", el, "、")) : G("", !0), K("button", {
									type: "button",
									class: "text-accent hover:underline",
									onClick: (n) => h("data.locateFollowElements", e.pageId, [t.id])
								}, J(t.name), 9, tl)], 64))), 128))], 8, $c),
								K("div", {
									class: "mt-0.5 truncate text-caption text-ink-dim",
									title: e.name
								}, J(R(b)("designer.followManager.blockNameLabel", { name: e.name })), 9, nl)
							])])
						])]),
						K("td", {
							class: "truncate px-3 py-2",
							title: R(i).page.get(e.pageId)?.name
						}, J(R(i).page.get(e.pageId)?.name), 9, rl),
						K("td", il, J(e.gap) + " mm", 1),
						K("td", al, [K("div", ol, [I(_, {
							shape: "square",
							variant: "text",
							title: R(b)("designer.repeatManager.locateLabel"),
							"aria-label": R(b)("designer.repeatManager.locateLabel"),
							onClick: (t) => h("data.locateFollow", e.id)
						}, {
							icon: V(() => [I(Z, {
								name: "locate",
								class: "h-4 w-4"
							})]),
							_: 1
						}, 8, [
							"title",
							"aria-label",
							"onClick"
						]), I(_, {
							shape: "square",
							variant: "text",
							title: R(b)("designer.followBlock.settingsTitle"),
							"aria-label": R(b)("designer.followBlock.settingsTitle"),
							onClick: (t) => h("data.editFollow", e.id, R(s))
						}, {
							icon: V(() => [I(Z, {
								name: "sliders",
								class: "h-4 w-4"
							})]),
							_: 1
						}, 8, [
							"title",
							"aria-label",
							"onClick"
						])])])
					]))), 128))])], 2), d.value.length === 0 ? (N(), H(Zo, {
						key: 0,
						icon: "link",
						message: R(b)(R(i).followBlock.list.length ? "designer.followManager.noResultsMessage" : "designer.followManager.emptyMessage")
					}, null, 8, ["message"])) : G("", !0)])
				])]),
				_: 1
			}, 8, ["visible", "title"]);
		};
	}
}), [["__scopeId", "data-v-6cf0eb70"]]), ll = /* @__PURE__ */ W({
	__name: "guide-dialog",
	setup(e) {
		let t = Q(), n = t.store(), r = U({
			orientation: "horizontal",
			position: 0
		}), i = L(() => {
			let { guideId: e, pageId: t } = n.ui.activeDialog;
			return !e || !t ? null : n.guide.get(t, e) ?? null;
		}), a = L(() => {
			let e = n.ui.activeDialog.pageId;
			return e ? n.scope.get(e) : n.scope.active;
		}), o = L(() => {
			let e = a.value;
			return e ? r.value.orientation === "horizontal" ? e.height : e.width : 0;
		}), s = L(() => [{
			field: "orientation",
			label: b("designer.guideDialog.orientationLabel"),
			props: {
				disabled: !!i.value,
				options: [{
					label: b("designer.guideDialog.horizontalOption"),
					value: "horizontal"
				}, {
					label: b("designer.guideDialog.verticalOption"),
					value: "vertical"
				}]
			},
			type: "select"
		}, {
			field: "position",
			help: b("designer.guideDialog.positionHint", {
				edge: b(r.value.orientation === "horizontal" ? "designer.guideDialog.topEdge" : "designer.guideDialog.leftEdge"),
				maxExtent: o.value
			}),
			label: b("designer.guideDialog.positionLabel"),
			props: {
				max: o.value,
				min: 0,
				step: .5,
				suffix: b("designer.guideDialog.distanceUnit"),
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
		return f(() => n.ui.activeDialog.name, (e) => {
			if (e !== "guide") return;
			let t = i.value;
			t ? (r.value.orientation = t.orientation, r.value.position = t.position) : (r.value.orientation = "horizontal", r.value.position = Math.round(o.value / 2 * 2) / 2);
		}, { immediate: !0 }), (e, t) => (N(), H(R(ur), {
			visible: R(n).ui.activeDialog.name === "guide",
			title: i.value ? R(b)("designer.guideDialog.editTitle") : R(b)("designer.guideDialog.createTitle"),
			width: 300,
			"confirm-on-enter": !0,
			"confirm-btn": i.value ? R(b)("designer.guideDialog.applyButton") : R(b)("designer.guideDialog.addButton"),
			onClose: t[1] ||= (e) => R(n).ui.closeDialog(),
			onConfirm: c
		}, {
			default: V(() => [I(Br, {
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
}), ul = /* @__PURE__ */ W({
	__name: "new-document-dialog",
	setup(e) {
		let t = Q(), n = t.store();
		function r() {
			n.ui.closeDialog();
		}
		function i() {
			t.commands.dispatch("document.create");
		}
		return (e, t) => (N(), H(R(ur), {
			visible: R(n).ui.activeDialog.name === "new-document",
			title: R(b)("designer.builtins.newDocumentTitle"),
			width: 400,
			"confirm-btn": {
				content: R(b)("designer.newDocumentDialog.confirmButton"),
				theme: "danger"
			},
			onConfirm: i,
			onClose: r
		}, {
			default: V(() => [q(J(R(b)("designer.newDocumentDialog.confirmMessage")), 1)]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"confirm-btn"
		]));
	}
}), dl = /* @__PURE__ */ W({
	__name: "page-dialog",
	props: { session: {} },
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { cancel: a, confirm: o, dialog: s, isActive: c } = Xs("page", () => n.session), l = U(!1), u = [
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
		], d = U({
			background: "#ffffff",
			height: 297,
			marginBottom: 0,
			marginLeft: 0,
			marginRight: 0,
			marginTop: 0,
			name: "",
			preset: "",
			templateMode: et,
			width: 210
		}), p = L(() => [
			{
				field: "name",
				label: b("designer.pageDialog.nameLabel"),
				type: "input"
			},
			...h.value ? [] : [y.value],
			{
				field: "preset",
				label: b("designer.pageDialog.presetLabel"),
				props: {
					disabled: S.value !== void 0,
					onChange: k,
					options: [{
						label: b("designer.pageDialog.customPresetOption"),
						value: ""
					}, ...Ie.map((e) => ({
						label: `${e.label}（${e.width} × ${e.height} mm）`,
						value: ee(e.width, e.height)
					}))]
				},
				type: "select"
			},
			{
				field: "width",
				label: b("designer.pageDialog.widthLabel"),
				props: {
					disabled: S.value !== void 0,
					max: 2e3,
					min: 10,
					onChange: function(e) {
						return O(Number(e) || 210, d.value.height);
					},
					step: 1,
					suffix: b("designer.pageDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "height",
				label: b("designer.pageDialog.heightLabel"),
				props: {
					disabled: S.value !== void 0,
					max: 2e3,
					min: 10,
					onChange: function(e) {
						return O(d.value.width, Number(e) || 297);
					},
					step: 1,
					suffix: b("designer.pageDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "background",
				label: b("designer.pageDialog.backgroundLabel"),
				props: {
					disabled: S.value !== void 0,
					resetValue: "#ffffff"
				},
				type: "colorField"
			},
			...u.map(([e, t, n]) => ({
				field: e,
				label: b(`designer.pageDialog.${e}Label`),
				props: {
					disabled: S.value !== void 0,
					exclusiveMax: w.value[t] - (w.value.margins?.[n] ?? 0),
					min: 0,
					step: .5,
					suffix: b("designer.pageDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			}))
		]), m = L(() => {
			let e = s.value.pageId;
			return e ? i.scope.get(e) ?? i.page.get(e) ?? null : null;
		}), h = L(() => !!m.value && i.template.isContainer(m.value.id)), _ = L(() => m.value && !h.value ? i.template.resolveFor(m.value) : void 0), v = L(() => {
			if (!h.value) return _.value ?? i.template.resolveFor({ id: m.value?.id }, m.value ? void 0 : i.document.data.pages.length + 1);
		}), y = L(() => ({
			field: "templateMode",
			label: b("designer.applyTemplateDialog.templateLabel"),
			props: { options: [...v.value ? [{
				label: v.value.name,
				value: v.value.id
			}] : [], {
				label: b("designer.pageDialog.noTemplateOption"),
				value: et
			}] },
			type: "select"
		})), S = L(() => d.value.templateMode === v.value?.id ? v.value : void 0), C = L({
			get() {
				let e = S.value;
				if (!e) return d.value;
				let { height: t, width: n } = e.page, r = De(e.page.margins);
				return {
					...d.value,
					background: je(e),
					height: t,
					marginBottom: r.bottom,
					marginLeft: r.left,
					marginRight: r.right,
					marginTop: r.top,
					preset: D(n, t),
					width: n
				};
			},
			set(e) {
				S.value ? d.value = {
					...d.value,
					name: e.name,
					templateMode: e.templateMode
				} : d.value = e;
			}
		}), w = L(() => {
			let e = S.value;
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
		}), T = L(() => {
			try {
				return x(w.value), "";
			} catch (e) {
				if (!(e instanceof me)) throw e;
				return e.userMessage;
			}
		}), E = L(() => [{
			id: "cancel",
			slots: { icon: () => [_t(Z, {
				class: "h-3.5 w-3.5",
				name: "close"
			})] },
			text: b("designer.pageDialog.cancelButton"),
			theme: "default",
			variant: "outline"
		}, {
			id: "apply",
			slots: { icon: () => [_t(Z, {
				class: "h-3.5 w-3.5",
				name: m.value ? "check" : "plus"
			})] },
			text: m.value ? b("designer.pageDialog.applyButton") : b("designer.pageDialog.addButton"),
			theme: "primary",
			variant: "base"
		}]);
		function ee(e, t) {
			return `${Number(e) || 0}x${Number(t) || 0}`;
		}
		function D(e, t) {
			let n = ee(e, t);
			return Ie.some((e) => ee(e.width, e.height) === n) ? n : "";
		}
		function O(e, t) {
			d.value = {
				...d.value,
				preset: D(e, t)
			};
		}
		function k(e) {
			let t = Ie.find((t) => ee(t.width, t.height) === e);
			t && (d.value = {
				...d.value,
				height: t.height,
				width: t.width
			});
		}
		function A(e) {
			e.id === "cancel" ? a() : e.id === "apply" && te();
		}
		function j() {
			let e = S.value;
			e && r.commands.dispatch("template.pageSetup", e.page.id);
		}
		function te() {
			if (!c.value) return;
			let e = m.value;
			if (s.value.pageId !== void 0 && !e) {
				a();
				return;
			}
			if (l.value = !0, T.value) return;
			let { height: t, margins: n, width: u } = w.value, f = String(d.value.name ?? "").trim() || b("designer.pageDialog.defaultPageName"), p = S.value ? {} : { background: String(d.value.background || "#ffffff") }, g = {
				...p,
				height: t,
				margins: n,
				name: f,
				width: u
			};
			e ? !h.value && S.value?.id !== _.value?.id ? r.commands.invoke("page.update", e.id, {
				...g,
				templateId: S.value ? void 0 : et
			}) : i.scope.get(e.id) ? r.commands.invoke("scope.updatePage", e.id, g) : r.commands.invoke("page.update", e.id, g) : r.commands.invoke("page.create", u, t, f, {
				...p,
				margins: n,
				templateId: S.value ? void 0 : et
			}), o();
		}
		return sn("values", (e) => {
			e && c.value && (d.value = {
				...d.value,
				...e
			}, O(d.value.width, d.value.height));
		}), f([() => s.value.name, () => s.value.pageId], ([e]) => {
			if (e !== "page") return;
			l.value = !1;
			let t = m.value, n = _.value?.page ?? t, r = n ? n.width : 210, a = n ? n.height : 297, o = De(n?.margins);
			d.value = {
				background: _.value ? je(_.value) : t?.background ?? "#ffffff",
				height: a,
				marginBottom: o.bottom,
				marginLeft: o.left,
				marginRight: o.right,
				marginTop: o.top,
				name: t ? t.name : b("designer.pageDialog.numberedPageName", { pageNumber: i.document.data.pages.length + 1 }),
				preset: D(r, a),
				templateMode: (t ? _.value?.id : v.value?.id) ?? "template-none",
				width: r
			};
		}, { immediate: !0 }), f([
			c,
			() => s.value.pageId,
			m
		], ([e, t, n]) => {
			e && t !== void 0 && !n && a();
		}, { immediate: !0 }), (e, n) => {
			let r = hr;
			return N(), H(R(ur), {
				key: R(i).ui.restoreRevision,
				visible: R(c),
				title: m.value ? R(b)("designer.pageDialog.editTitle") : R(b)("designer.pageDialog.createTitle"),
				width: 320,
				onClose: R(a)
			}, {
				footer: V(() => [I(R(On), {
					actions: E.value,
					onClick: A
				}, null, 8, ["actions"])]),
				default: V(() => [
					S.value ? (N(), H(Vn, {
						key: 0,
						"data-test-part": "page-dialog__inheritance",
						class: g(R(t)("page-dialog__inheritance")),
						help: R(b)("designer.pageDialog.inheritedLayoutMessage", { templateName: S.value.name })
					}, {
						default: V(() => [I(r, {
							variant: "outline",
							theme: "primary",
							onClick: j
						}, {
							icon: V(() => [I(Z, {
								name: "template",
								class: "h-3.5 w-3.5"
							})]),
							default: V(() => [q(" " + J(R(b)("designer.pageDialog.editTemplateButton")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["class", "help"])) : G("", !0),
					I(Br, {
						modelValue: C.value,
						"onUpdate:modelValue": n[0] ||= (e) => C.value = e,
						schema: p.value
					}, null, 8, ["modelValue", "schema"]),
					l.value && T.value ? (N(), H(Bt, {
						key: 1,
						class: g(["mt-2", R(t)("page-dialog__validation")]),
						role: "alert",
						variant: "danger",
						text: T.value
					}, null, 8, ["class", "text"])) : G("", !0)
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
	let t = e.store(), { renderPreviewHtml: n } = Fe(e);
	return {
		capture(t) {
			return e.errors.capture(t, { source: "preview.render" });
		},
		close() {
			t.ui.closeDialog();
		},
		getSampleInput() {
			return We(t.document.data);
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
var pl = /* @__PURE__ */ W({
	__name: "preview-dialog",
	props: { timeoutMs: {} },
	emits: ["error", "ready"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = fl(Q());
		return (e, t) => (N(), H(gr, {
			source: R(i),
			"timeout-ms": n.timeoutMs,
			onError: t[0] ||= (e) => r("error", e),
			onReady: t[1] ||= (e, t) => r("ready", e, t)
		}, null, 8, ["source", "timeout-ms"]));
	}
}), ml = { class: "ml-1 text-xs text-ink" }, hl = {
	key: 0,
	class: "flex flex-col gap-2.5"
}, gl = /* @__PURE__ */ W({
	__name: "repeat-dialog",
	props: { session: {} },
	setup(e) {
		let t = e, n = Q(), r = n.store(), { cancel: i, confirm: a, dialog: o, isActive: s } = Xs("repeat", () => t.session), c = U(!1), l = U(!1), u = U({
			collection: "",
			columns: 2,
			direction: "vertical",
			gapX: 2,
			gapY: 2,
			name: "",
			positionMode: "fixed"
		}), d = U({
			elementIds: [],
			id: null
		}), p = L(() => [
			{
				label: b("designer.repeatDialog.verticalLayoutOption"),
				value: "vertical"
			},
			{
				label: b("designer.repeatDialog.gridLayoutOption"),
				value: "grid"
			},
			{
				label: b("designer.repeatDialog.pageLayoutOption"),
				value: "page"
			}
		]), m = L(() => [
			{
				field: "name",
				label: b("designer.repeatDialog.nameLabel"),
				type: "input"
			},
			{
				field: "collection",
				label: b("designer.repeatDialog.collectionLabel"),
				props: { onOpen: function() {
					C(!0);
				} },
				type: "collectionPicker"
			},
			{
				field: "direction",
				label: b("designer.repeatDialog.layoutLabel"),
				props: { options: p.value },
				type: "select"
			},
			{
				field: "positionMode",
				hidden: S,
				label: b("designer.repeatDialog.positionModeLabel"),
				props: { options: [{
					label: b("designer.repeatDialog.fixedPositionOption"),
					value: "fixed"
				}, {
					label: b("designer.repeatDialog.flowPositionOption"),
					value: "flow"
				}] },
				type: "select"
			},
			{
				field: "gapX",
				hidden: x,
				label: b("designer.repeatDialog.columnGapLabel"),
				props: {
					max: 200,
					min: 0,
					step: .5,
					suffix: b("designer.repeatDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "gapY",
				hidden: S,
				label: b("designer.repeatDialog.verticalGapLabel"),
				props: {
					max: 200,
					min: 0,
					step: .5,
					suffix: b("designer.repeatDialog.distanceUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			},
			{
				field: "columns",
				help: b("designer.repeatDialog.columnsHint"),
				hidden: x,
				label: b("designer.repeatDialog.columnsLabel"),
				props: {
					integer: !0,
					max: 20,
					min: 1,
					step: 1,
					suffix: b("designer.repeatDialog.columnUnit"),
					theme: "normal"
				},
				type: "validatedNumber"
			}
		]), h = L(() => d.value.id === null), g = L(() => r.repeatGroup.getApplyTarget(r.page.activeId, d.value.elementIds)), _ = L(() => h.value ? g.value.groups.length > 0 ? b("designer.repeatDialog.batchTitle") : b("designer.repeatDialog.createTitle") : b("designer.repeatDialog.editTitle")), v = L(() => {
			let e = o.value.groupId;
			return e ? r.repeatGroup.find(e) ?? null : null;
		}), y = L(() => [
			{
				id: "ungroup",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "unlink"
				})] },
				text: b("designer.repeatDialog.ungroupButton"),
				theme: "danger",
				variant: "outline",
				visible: !h.value
			},
			{
				id: "cancel",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "close"
				})] },
				text: b("designer.repeatDialog.cancelButton"),
				theme: "default",
				variant: "outline"
			},
			{
				id: "confirm",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "check"
				})] },
				text: b("designer.repeatDialog.confirmButton"),
				theme: "primary",
				variant: "base"
			}
		]);
		function x({ values: e }) {
			return e.direction !== "grid";
		}
		function S({ values: e }) {
			return e.direction === "page";
		}
		function C(e) {
			c.value = e;
		}
		function w(e) {
			u.value = {
				...u.value,
				collection: e
			}, C(!1);
		}
		function T() {
			if (!String(u.value.collection ?? "").trim()) {
				r.ui.toast(b("designer.repeatDialog.collectionRequiredMessage"), "error");
				return;
			}
			let e = {
				collection: String(u.value.collection ?? "").trim(),
				columns: Math.max(1, Math.trunc(Number(u.value.columns) || 1)),
				direction: u.value.direction,
				gapX: Math.max(0, Number(u.value.gapX) || 0),
				gapY: Math.max(0, Number(u.value.gapY) || 0),
				name: String(u.value.name ?? "").trim() || b("designer.repeatDialog.defaultGroupName"),
				positionMode: u.value.positionMode === "flow" ? "flow" : "fixed"
			}, t = d.value.id;
			if (t) n.commands.invoke("repeatGroup.update", t, e);
			else {
				let i = n.commands.invoke("repeatGroup.applyToSelection", r.page.activeId, d.value.elementIds, e);
				if (!i) return;
				t = i.id;
			}
			r.ui.toast(b("designer.repeatDialog.groupSavedMessage", { groupName: e.name }), "success"), a({
				groupId: t,
				operation: "saved"
			});
		}
		function E(e) {
			if (s.value) {
				if (d.value.id && !v.value) i();
				else if (e.id === "ungroup") {
					let e = d.value.id;
					e && (n.commands.invoke("repeatGroup.remove", e), r.ui.toast(b("designer.repeatDialog.ungroupedMessage"), "success"), a({
						groupId: e,
						operation: "removed"
					}));
				} else e.id === "cancel" ? i() : e.id === "confirm" && T();
			}
		}
		return f([() => o.value.name, () => o.value.groupId], ([e, t]) => {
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
					name: b("designer.repeatDialog.numberedGroupName", { groupNumber: r.repeatGroup.list.length + 1 }),
					positionMode: "fixed"
				}, d.value = {
					elementIds: [...r.selection.ids],
					id: null
				};
				else {
					l.value = !1, r.ui.toast(b("designer.repeatDialog.selectMembersMessage"), "error"), i();
					return;
				}
				l.value = !0;
			}
		}, { immediate: !0 }), (e, t) => (N(), z(F, null, [I(R(ur), {
			visible: R(s),
			title: _.value,
			width: 430,
			onClose: R(i)
		}, {
			header: V(() => [I(Z, {
				name: "loop",
				class: "h-4 w-4 text-accent"
			}), K("span", ml, J(_.value), 1)]),
			footer: V(() => [I(R(On), {
				actions: y.value,
				onClick: E
			}, null, 8, ["actions"])]),
			default: V(() => [l.value ? (N(), z("div", hl, [
				I(Br, {
					modelValue: u.value,
					"onUpdate:modelValue": t[0] ||= (e) => u.value = e,
					schema: m.value
				}, null, 8, ["modelValue", "schema"]),
				I(Bt, { text: R(b)("designer.collectionPickerField.relativeBindingHint") }, null, 8, ["text"]),
				I(Bt, { text: R(b)("designer.repeatDialog.memberCount", { count: h.value ? g.value.elementIds.length : d.value.elementIds.length }) }, null, 8, ["text"]),
				h.value && g.value.groups.length > 0 ? (N(), H(Bt, {
					key: 0,
					variant: "danger"
				}, {
					default: V(() => [q(J(R(b)("designer.repeatDialog.mergeHint", { groupNames: g.value.groups.map((e) => e.name).join("、") })), 1)]),
					_: 1
				})) : G("", !0),
				h.value && g.value.elementIds.length > d.value.elementIds.length ? (N(), H(Bt, { key: 1 }, {
					default: V(() => [q(J(R(b)("designer.repeatDialog.expandedHint", {
						selectedCount: d.value.elementIds.length,
						count: g.value.elementIds.length
					})), 1)]),
					_: 1
				})) : G("", !0)
			])) : G("", !0)]),
			_: 1
		}, 8, [
			"visible",
			"title",
			"onClose"
		]), c.value ? (N(), H(dn, {
			key: 0,
			sources: R(r).dataSource.list,
			mode: "collection",
			"initial-path": String(u.value.collection ?? ""),
			title: R(b)("designer.repeatDialog.collectionPickerTitle"),
			onApply: w,
			onClose: t[1] ||= (e) => C(!1)
		}, null, 8, [
			"sources",
			"initial-path",
			"title"
		])) : G("", !0)], 64));
	}
}), _l = { class: "flex min-h-0 flex-1 flex-col" }, vl = { class: "flex gap-2 border-b border-edge p-3" }, yl = { class: "min-w-0 flex-1" }, bl = { class: "w-45 shrink-0" }, xl = { class: "min-h-0 flex-1 overflow-auto" }, Sl = { class: "sticky top-0 z-10 bg-panel-2 text-ink-dim" }, Cl = { class: "px-3 py-2 font-normal" }, wl = { class: "w-35 px-3 py-2 font-normal" }, Tl = { class: "w-18 px-3 py-2 font-normal" }, El = { class: "w-32 px-3 py-2 font-normal" }, Dl = { class: "px-3 py-2" }, Ol = ["title"], kl = ["title"], Al = ["title"], jl = { class: "px-3 py-2" }, Ml = { class: "px-3 py-2" }, Nl = { class: "flex gap-1" }, Pl = { class: "mr-auto text-xs text-ink-dim" }, Fl = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "repeat-manager-dialog",
	props: { session: {} },
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { cancel: a, isActive: o, sessionId: s } = Xs("repeat-manager", () => n.session), c = U(""), l = U(""), u = U(null), d = U(!1), f = L(() => [{
			label: b("designer.repeatManager.allPagesLabel"),
			value: ""
		}, ...i.page.list.map((e) => ({
			label: e.name,
			value: e.id
		}))]), p = L(() => {
			let e = c.value.trim().toLocaleLowerCase();
			return i.repeatGroup.list.filter((t) => (!l.value || t.pageId === l.value) && (!e || `${t.name} ${t.collection}`.toLocaleLowerCase().includes(e)));
		}), m = L(() => i.repeatGroup.find(u.value ?? ""));
		function h(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		async function _() {
			m.value && await r.commands.execute("data.removeRepeatGroup", m.value.id), u.value = null;
		}
		async function v() {
			await r.commands.execute("data.removePageGroups"), d.value = !1;
		}
		return (e, n) => {
			let r = Fn, y = lr, x = hr;
			return N(), z(F, null, [
				I(R(ur), {
					visible: R(o),
					title: R(b)("designer.repeatManager.dialogTitle"),
					width: 760,
					height: 540,
					"body-padding": !1,
					onClose: n[4] ||= (e) => R(a)()
				}, {
					footer: V(() => [
						K("span", Pl, J(R(b)("designer.repeatManager.countLabel", { count: p.value.length })), 1),
						I(x, {
							theme: "danger",
							variant: "outline",
							disabled: R(i).repeatGroup.activePageGroups.length === 0,
							onClick: n[2] ||= (e) => d.value = !0
						}, {
							default: V(() => [q(J(R(b)("designer.builtins.deletePageRepeatGroupsTitle")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						I(x, {
							variant: "outline",
							onClick: n[3] ||= (e) => R(a)()
						}, {
							icon: V(() => [I(Z, {
								name: "close",
								class: "h-3.5 w-3.5"
							})]),
							default: V(() => [q(" " + J(R(b)("designer.repeatManager.closeButton")), 1)]),
							_: 1
						})
					]),
					default: V(() => [K("div", _l, [K("div", vl, [K("div", yl, [I(r, {
						modelValue: c.value,
						"onUpdate:modelValue": n[0] ||= (e) => c.value = e,
						clearable: "",
						"aria-label": R(b)("designer.repeatManager.searchPlaceholder"),
						placeholder: R(b)("designer.repeatManager.searchPlaceholder")
					}, null, 8, [
						"modelValue",
						"aria-label",
						"placeholder"
					])]), K("div", bl, [I(y, {
						modelValue: l.value,
						"onUpdate:modelValue": n[1] ||= (e) => l.value = e,
						"aria-label": R(b)("designer.repeatManager.pageLabel"),
						options: f.value
					}, null, 8, [
						"modelValue",
						"aria-label",
						"options"
					])])]), K("div", xl, [K("table", {
						"data-component": "block-manager",
						class: g(["w-full table-fixed text-left text-xs", R(t)("block-manager")])
					}, [K("thead", Sl, [K("tr", null, [
						K("th", Cl, J(R(b)("designer.repeatManager.nameLabel")), 1),
						K("th", wl, J(R(b)("designer.repeatManager.pageLabel")), 1),
						K("th", Tl, J(R(b)("designer.repeatManager.membersLabel")), 1),
						K("th", El, J(R(b)("designer.repeatManager.actionsLabel")), 1)
					])]), K("tbody", null, [(N(!0), z(F, null, B(p.value, (e) => (N(), z("tr", {
						key: e.id,
						class: "border-b border-edge hover:bg-panel-2"
					}, [
						K("td", Dl, [K("div", {
							class: "truncate text-ink",
							title: e.name
						}, J(e.name), 9, Ol), K("div", {
							class: "truncate text-ink-dim",
							title: e.collection
						}, J(e.collection || R(b)("designer.repeatManager.unboundLabel")), 9, kl)]),
						K("td", {
							class: "truncate px-3 py-2",
							title: R(i).page.get(e.pageId)?.name
						}, J(R(i).page.get(e.pageId)?.name), 9, Al),
						K("td", jl, J(e.elementIds.length), 1),
						K("td", Ml, [K("div", Nl, [
							I(x, {
								shape: "square",
								variant: "text",
								title: R(b)("designer.repeatManager.locateLabel"),
								"aria-label": R(b)("designer.repeatManager.locateLabel"),
								onClick: (t) => h("data.locateRepeatGroup", e.id)
							}, {
								icon: V(() => [I(Z, {
									name: "locate",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							]),
							I(x, {
								shape: "square",
								variant: "text",
								title: R(b)("designer.repeatManager.editLabel"),
								"aria-label": R(b)("designer.repeatManager.editLabel"),
								onClick: (t) => h("data.editRepeatGroup", e.id, R(s))
							}, {
								icon: V(() => [I(Z, {
									name: "sliders",
									class: "h-4 w-4"
								})]),
								_: 1
							}, 8, [
								"title",
								"aria-label",
								"onClick"
							]),
							I(x, {
								shape: "square",
								theme: "danger",
								variant: "text",
								title: R(b)("designer.repeatManager.ungroupLabel"),
								"aria-label": R(b)("designer.repeatManager.ungroupLabel"),
								onClick: (t) => u.value = e.id
							}, {
								icon: V(() => [I(Z, {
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
					]))), 128))])], 2), p.value.length === 0 ? (N(), H(Zo, {
						key: 0,
						icon: "loop",
						message: R(b)(R(i).repeatGroup.list.length ? "designer.repeatManager.noResultsMessage" : "designer.repeatManager.emptyMessage")
					}, null, 8, ["message"])) : G("", !0)])])]),
					_: 1
				}, 8, ["visible", "title"]),
				m.value ? (N(), H(R(ur), {
					key: 0,
					visible: !0,
					title: R(b)("designer.repeatManager.ungroupTitle"),
					width: 380,
					"confirm-btn": {
						content: R(b)("designer.repeatManager.ungroupLabel"),
						theme: "danger"
					},
					onConfirm: _,
					onCancel: n[5] ||= (e) => u.value = null,
					onClose: n[6] ||= (e) => u.value = null
				}, {
					default: V(() => [q(J(R(b)("designer.repeatManager.ungroupMessage", { groupName: m.value.name })), 1)]),
					_: 1
				}, 8, ["title", "confirm-btn"])) : G("", !0),
				I(R(ur), {
					visible: d.value,
					title: R(b)("designer.builtins.deletePageRepeatGroupsTitle"),
					width: 420,
					"confirm-btn": {
						content: R(b)("designer.builtins.deletePageRepeatGroupsTitle"),
						theme: "danger"
					},
					onConfirm: v,
					onCancel: n[7] ||= (e) => d.value = !1,
					onClose: n[8] ||= (e) => d.value = !1
				}, {
					default: V(() => [q(J(R(b)("designer.repeatManager.removePageMessage", {
						pageName: R(i).page.get(R(i).page.activeId)?.name,
						count: R(i).repeatGroup.activePageGroups.length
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
], Bl = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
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
		return (t, i) => (N(), z("aside", {
			"data-component": "template-library__filters",
			class: g(["overflow-auto border-r border-edge bg-panel-2 [flex:0_0_190px] [padding:20px_12px]", R(r)("template-library__filters")]),
			"aria-label": R(b)("designer.templateLibrary.filtersTitle")
		}, [
			K("h3", null, J(R(b)("designer.templateLibrary.filtersTitle")), 1),
			K("div", {
				"data-component": "template-library__filter-group",
				class: g(["mb-6", R(r)("template-library__filter-group")])
			}, [K("h4", null, J(R(b)("designer.templateLibrary.sourcesTitle")), 1), (N(!0), z(F, null, B(e.providerOptions, (t) => (N(), z("button", {
				key: t.value,
				"data-component": "template-library__filter",
				"data-active": e.providerFilter === t.value,
				type: "button",
				class: g(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [R(r)("template-library__filter"), { [R(r)("template-library__filter--active")]: e.providerFilter === t.value }]]),
				"aria-pressed": e.providerFilter === t.value,
				onClick: (e) => n("update:providerFilter", t.value)
			}, [K("span", null, J(t.label), 1), K("span", null, J(t.count), 1)], 10, Ll))), 128))], 2),
			e.categoryOptions.length ? (N(), z("div", {
				key: 0,
				"data-component": "template-library__filter-group",
				class: g(["mb-6", R(r)("template-library__filter-group")])
			}, [
				K("h4", null, J(R(b)("designer.templateLibrary.categoriesTitle")), 1),
				K("button", {
					"data-component": "template-library__filter",
					"data-active": e.categoryFilter === null,
					type: "button",
					class: g(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [R(r)("template-library__filter"), { [R(r)("template-library__filter--active")]: e.categoryFilter === null }]]),
					"aria-pressed": e.categoryFilter === null,
					onClick: i[0] ||= (e) => n("update:categoryFilter", null)
				}, [K("span", null, J(R(b)("designer.templateLibrary.filterAll")), 1), K("span", null, J(e.totalCount), 1)], 10, Rl),
				(N(!0), z(F, null, B(e.categoryOptions, (t) => (N(), z("button", {
					key: t.label,
					"data-component": "template-library__filter",
					"data-active": e.categoryFilter === t.label,
					type: "button",
					class: g(["flex items-center justify-between gap-2 w-full border-0 rounded-md bg-transparent text-ink-dim text-left cursor-pointer p-2", [R(r)("template-library__filter"), { [R(r)("template-library__filter--active")]: e.categoryFilter === t.label }]]),
					"aria-pressed": e.categoryFilter === t.label,
					onClick: (e) => n("update:categoryFilter", t.label)
				}, [K("span", null, J(t.label), 1), K("span", null, J(t.count), 1)], 10, zl))), 128))
			], 2)) : G("", !0)
		], 10, Il));
	}
}), [["__scopeId", "data-v-12f90d4e"]]), Vl = { key: 0 }, Hl = { key: 1 }, Ul = { key: 2 }, Wl = ["data-view"], Gl = [
	"data-active",
	"aria-pressed",
	"onClick"
], Kl = { key: 0 }, ql = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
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
			let a = hr;
			return N(), z("div", {
				"data-component": "template-library__items",
				class: g(["flex-1 min-h-0 overflow-auto -mx-[4px] px-[4px]", R(r)("template-library__items")])
			}, [e.loading ? (N(), z("div", {
				key: 0,
				"data-component": "template-library__loading",
				class: g(["flex flex-1 flex-col items-center justify-center gap-2 text-center", R(r)("template-library__loading")]),
				role: "status"
			}, [I(Z, {
				"data-component": "template-library__spinner",
				name: "loop",
				class: g(R(r)("template-library__spinner"))
			}, null, 8, ["class"]), q(" " + J(R(b)("designer.templateLibrary.loading")), 1)], 2)) : (N(), z(F, { key: 1 }, [
				e.sections.length === 0 ? (N(), z("div", {
					key: 0,
					"data-component": "template-library__empty",
					class: g(["flex flex-1 flex-col items-center justify-center gap-2 text-center", R(r)("template-library__empty")])
				}, [
					I(Z, {
						name: "template",
						class: g(["w-9 h-9 opacity-50", R(r)("template-library__empty-icon")])
					}, null, 8, ["class"]),
					e.filtering && e.query.trim() ? (N(), z("p", Vl, J(R(b)("designer.templateLibrary.emptyFiltered", { query: e.query.trim() })), 1)) : e.filtering ? (N(), z("p", Hl, J(R(b)("designer.templateLibrary.emptyFilters")), 1)) : (N(), z("p", Ul, J(R(b)("designer.templateLibrary.empty")), 1)),
					e.filtering ? (N(), H(a, {
						key: 3,
						variant: "text",
						theme: "primary",
						size: "small",
						onClick: i[0] ||= (e) => n("clear")
					}, {
						default: V(() => [q(J(R(b)("designer.templateLibrary.clearFilter")), 1)]),
						_: 1
					})) : G("", !0)
				], 2)) : G("", !0),
				(N(!0), z(F, null, B(e.sections, (t) => (N(), z("div", {
					key: t.providerId,
					class: g(["mb-6", R(r)("template-library__section")])
				}, [K("h4", {
					"data-component": "template-library__section-title",
					class: g(["flex gap-2 items-center [margin:4px_0_10px] [font-size:13px]", R(r)("template-library__section-title")])
				}, [q(J(t.title) + " ", 1), K("span", null, J(t.entries.length), 1)], 2), K("div", {
					"data-component": "template-library__cards",
					"data-view": e.viewMode,
					class: g(["grid gap-2 [grid-template-columns:repeat(auto-fill,_minmax(170px,_1fr))]", [R(r)("template-library__cards"), { [R(r)("template-library__cards--list")]: e.viewMode === "list" }]])
				}, [(N(!0), z(F, null, B(t.entries, (i) => (N(), z("button", {
					key: `${t.providerId}:${i.id}`,
					"data-component": "template-library__card",
					"data-active": e.selectedEntry === i,
					type: "button",
					class: g(["relative flex flex-col min-w-0 overflow-hidden border border-edge rounded-lg bg-panel text-ink text-left cursor-pointer p-0 hover:[border-color:var(--td-brand-color)] hover:[transform:translateY(-2px)] hover:[box-shadow:0_5px_16px_var(--color-shadow-soft)]", [R(r)("template-library__card"), { [R(r)("template-library__card--active")]: e.selectedEntry === i }]]),
					"aria-pressed": e.selectedEntry === i,
					onClick: (e) => n("select", i)
				}, [
					K("span", {
						"data-component": "template-library__card-art",
						class: g(["grid w-full [place-items:center] h-26.5 [color:var(--td-brand-color)]", R(r)("template-library__card-art")])
					}, [I(Z, { name: "template" })], 2),
					K("span", {
						"data-component": "template-library__card-body",
						class: g(["flex flex-1 flex-col min-w-0 gap-1.75 p-3", R(r)("template-library__card-body")])
					}, [
						K("span", { class: g(["font-semibold wrap-anywhere", R(r)("template-library__card-name")]) }, J(i.name), 3),
						i.description ? (N(), z("span", {
							key: 0,
							"data-component": "template-library__card-description",
							class: g(["overflow-hidden text-ink-dim text-compact [display:-webkit-box]", R(r)("template-library__card-description")])
						}, J(i.description), 3)) : G("", !0),
						K("span", {
							"data-component": "template-library__card-meta",
							class: g(["flex flex-wrap gap-2 text-ink-dim text-caption [margin-top:auto]", R(r)("template-library__card-meta")])
						}, [i.category ? (N(), z("span", Kl, J(i.category), 1)) : G("", !0), K("span", null, J(t.title), 1)], 2)
					], 2),
					e.selectedEntry === i ? (N(), z("span", {
						key: 0,
						class: g(["absolute top-2 right-2 text-caption rounded text-on-accent [padding:3px_6px] bg-accent-solid", R(r)("template-library__selected")])
					}, J(R(b)("designer.templateLibrary.selected")), 3)) : G("", !0)
				], 10, Gl))), 128))], 10, Wl)], 2))), 128)),
				(N(!0), z(F, null, B(e.failures, (e) => (N(), z("div", {
					key: e.providerId,
					class: g(["flex items-center justify-between gap-2 text-danger rounded-md [margin:8px_0] [padding:8px_12px] [border:1px_solid_var(--color-danger)]", R(r)("template-library__failure")]),
					role: "alert"
				}, [K("span", null, J(R(b)("designer.templateLibrary.providerFailed", { title: e.title })), 1), I(a, {
					variant: "text",
					theme: "primary",
					size: "small",
					onClick: i[1] ||= (e) => n("refresh")
				}, {
					default: V(() => [q(J(R(b)("designer.templateLibrary.retryLabel")), 1)]),
					_: 1
				})], 2))), 128))
			], 64))], 2);
		};
	}
}), [["__scopeId", "data-v-2d86d290"]]);
function Jl(e) {
	let t = U({
		failures: [],
		sections: []
	}), n = U(!1), r = 0;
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
	return Ee(a), {
		catalog: t,
		invalidate: a,
		load: i,
		loading: n
	};
}
function Yl(e) {
	let t = U(null), n = U(), r = U(), i = /* @__PURE__ */ new WeakMap(), a = Er({
		capture(t) {
			return e.errors.capture(t, { source: "templateLibrary.preview" });
		},
		frame: t,
		render: c
	}), o = rr(t);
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
		} : (r.value = o, e.store().rendering.html(o, We(o), void 0, i));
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
	function p() {
		n.value = void 0, r.value = void 0, a.invalidate(), o.reset();
	}
	return f(a.loading, async (t) => {
		if (t) o.ready.value = !1;
		else if (!a.renderError.value && n.value) try {
			await Dt(), !a.loading.value && n.value && o.onFrameLoad();
		} catch (t) {
			await e.errors.capture(t, { source: "templateLibrary.preview" });
		}
	}), {
		currentPage: o.currentPage,
		fitMode: o.fitMode,
		frameRef: t,
		loadedDocument: r,
		loading: a.loading,
		pageCount: L(() => o.pages.value.length),
		ready: o.ready,
		renderError: a.renderError,
		reset: p,
		retry: d,
		select: u,
		selectedEntry: n,
		selectPage: o.selectPage,
		setFitMode: o.setFitMode,
		setZoom: o.setZoom,
		zoom: o.zoom
	};
}
var Xl = ["data-mobile-preview"], Zl = { role: "status" }, Ql = ["aria-label"], $l = ["data-active", "aria-pressed"], eu = ["data-active", "aria-pressed"], tu = ["aria-label"], nu = { key: 0 }, ru = { key: 1 }, iu = { key: 2 }, au = { key: 3 }, ou = ["title"], su = ["disabled"], cu = ["disabled"], lu = ["aria-label"], uu = ["aria-label"], du = ["aria-pressed"], fu = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "template-library-dialog",
	setup(e) {
		let t = X(), n = Q(), r = n.store(), i = qn({}, "popup"), a = qn({}, "popup"), { catalog: o, invalidate: s, load: c, loading: l } = Jl(n), { currentPage: u, fitMode: d, frameRef: p, loadedDocument: m, loading: _, pageCount: v, renderError: y, reset: x, retry: S, select: C, selectedEntry: w, selectPage: T, setFitMode: E, setZoom: ee, zoom: D } = Yl(n), O = U(""), k = U("all"), A = U(null), j = U("grid"), te = U(!1), ne = U(!1), re = U(!1), ie = n.templateLibrary.list(), ae = U(ie.find((e) => e.create)?.id), oe = n.events.on("plugin:registered", De), se = n.events.on("plugin:disposed", De), ce = n.events.on("plugin:state-changed", ({ status: e }) => {
			(e === "enabled" || e === "disabled" || e === "failed") && De();
		}), le = L(() => [{
			count: de.value,
			label: b("designer.templateLibrary.filterAll"),
			value: "all"
		}, ...o.value.sections.map((e) => ({
			count: e.entries.length,
			label: e.title,
			value: e.providerId
		}))]), ue = L(() => le.value.map((e) => ({
			label: `${e.label} (${e.count})`,
			value: e.value
		}))), P = L(() => {
			let e = O.value.trim().toLowerCase();
			return o.value.sections.filter((e) => k.value === "all" || e.providerId === k.value).map((t) => ({
				entries: t.entries.filter((t) => (!e || t.name.toLowerCase().includes(e) || (t.description ?? "").toLowerCase().includes(e) || (t.category ?? "").toLowerCase().includes(e)) && (A.value === null || t.category === A.value)),
				providerId: t.providerId,
				title: t.title
			})).filter((e) => e.entries.length > 0);
		}), de = L(() => o.value.sections.reduce((e, t) => e + t.entries.length, 0)), fe = L(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of o.value.sections) for (let n of t.entries) n.category && e.set(n.category, (e.get(n.category) ?? 0) + 1);
			return [...e].sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => ({
				count: t,
				label: e
			}));
		}), pe = L({
			get: function() {
				return A.value === null ? "all" : `category:${A.value}`;
			},
			set: function(e) {
				A.value = e === "all" ? null : e.slice(9);
			}
		}), me = L(() => [{
			label: b("designer.templateLibrary.allCategories"),
			value: "all"
		}, ...fe.value.map((e) => ({
			label: `${e.label} (${e.count})`,
			value: `category:${e.label}`
		}))]), he = L(() => P.value.reduce((e, t) => e + t.entries.length, 0)), ge = L(() => O.value.trim() !== "" || k.value !== "all" || A.value !== null), _e = L(() => {
			let e = w.value;
			if (e && !re.value) return o.value.sections.find((t) => t.entries.includes(e))?.title;
		}), ve = L(() => {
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
		}), ye = L(() => [{
			id: "cancel",
			slots: { icon: () => [_t(Z, {
				class: "h-3.5 w-3.5",
				name: "close"
			})] },
			text: b("components.baseDialog.cancelButton"),
			theme: "default",
			variant: "outline"
		}, {
			disabled: !w.value,
			id: "apply",
			loading: re.value,
			slots: { icon: () => [_t(Z, {
				class: "h-3.5 w-3.5",
				name: "check"
			})] },
			text: b("designer.templateLibrary.applyButton"),
			theme: "primary",
			variant: "base"
		}]);
		function be(e) {
			ne.value = !1, C(e), te.value = !0;
		}
		function xe() {
			w.value && !re.value && (ne.value = !0);
		}
		async function Se() {
			let e = w.value;
			if (e && !re.value) {
				ne.value = !1, re.value = !0;
				try {
					await n.commands.dispatch("templateLibrary.apply", e);
				} finally {
					re.value = !1;
				}
				r.ui.activeDialog.name !== "template-library" && r.ui.toast(b("designer.templateLibrary.appliedMessage", { name: e.name }), "success");
			}
		}
		function Ce(e) {
			e.id === "cancel" ? r.ui.closeDialog() : e.id === "apply" && xe();
		}
		function we() {
			let e = n.templateLibrary.list();
			return e.length === ie.length && e.every((e, t) => e === ie[t]) ? !1 : (ie = e, ae.value = e.find((e) => e.create)?.id, !0);
		}
		function Te() {
			we(), x(), ne.value = !1, c();
		}
		function De() {
			we() && r.ui.activeDialog.name === "template-library" && Te();
		}
		async function Oe(e) {
			if (e === "templateLibrary.delete" && !window.confirm(b("designer.templateLibrary.confirmDelete"))) return;
			let t = e === "templateLibrary.create" || e === "templateLibrary.upload" ? ae.value : w.value;
			await n.commands.dispatch(e, t), Te();
		}
		function ke() {
			O.value = "", k.value = "all", A.value = null;
		}
		return f(P, (e) => {
			let t = w.value;
			t && !e.some((e) => e.entries.includes(t)) && (x(), ne.value = !1, te.value = !1);
		}), f([() => r.ui.activeDialog.name, h.global.locale], ([e], t, n) => {
			n(s), e === "template-library" && (we(), ne.value = !1, x(), te.value = !1, c());
		}, { immediate: !0 }), f(fe, (e) => {
			A.value !== null && !e.some((e) => e.label === A.value) && (A.value = null);
		}), f(le, (e) => {
			e.some((e) => e.value === k.value) || (k.value = "all");
		}), f(() => r.ui.activeDialog.name, (e, t) => {
			t === "template-library" && e !== "template-library" && (ne.value = !1, x());
		}), Ee(() => {
			oe(), se(), ce();
		}), (e, n) => {
			let s = hr, c = Fn, f = lr;
			return N(), z(F, null, [I(R(ur), {
				visible: R(r).ui.activeDialog.name === "template-library",
				title: R(b)("designer.templateLibrary.dialogTitle"),
				width: "94%",
				height: "92%",
				"body-padding": !1,
				onClose: n[17] ||= (e) => R(r).ui.closeDialog()
			}, {
				"header-actions": V(() => [
					ae.value ? (N(), H(s, {
						key: 0,
						size: "small",
						variant: "outline",
						onClick: n[0] ||= (e) => Oe("templateLibrary.create")
					}, {
						default: V(() => [q(J(R(b)("designer.templateLibrary.createTemplate")), 1)]),
						_: 1
					})) : G("", !0),
					ae.value ? (N(), H(s, {
						key: 1,
						size: "small",
						variant: "outline",
						onClick: n[1] ||= (e) => Oe("templateLibrary.upload")
					}, {
						default: V(() => [q(J(R(b)("designer.templateLibrary.uploadTemplate")), 1)]),
						_: 1
					})) : G("", !0),
					R(w)?.update ? (N(), H(s, {
						key: 2,
						size: "small",
						variant: "outline",
						onClick: n[2] ||= (e) => Oe("templateLibrary.update")
					}, {
						default: V(() => [q(J(R(b)("designer.templateLibrary.updateTemplate")), 1)]),
						_: 1
					})) : G("", !0),
					R(w)?.remove ? (N(), H(s, {
						key: 3,
						size: "small",
						variant: "outline",
						theme: "danger",
						onClick: n[3] ||= (e) => Oe("templateLibrary.delete")
					}, {
						default: V(() => [q(J(R(b)("designer.templateLibrary.deleteTemplate")), 1)]),
						_: 1
					})) : G("", !0),
					I(s, {
						variant: "outline",
						theme: "default",
						shape: "square",
						size: "small",
						title: R(b)("designer.templateLibrary.refreshTitle"),
						"aria-label": R(b)("designer.templateLibrary.refreshTitle"),
						disabled: R(l),
						onClick: Te
					}, {
						icon: V(() => [I(Z, {
							"data-component": "template-library__spin",
							"data-spinning": R(l),
							name: "loop",
							class: g(["h-3.5 w-3.5", { [R(t)("template-library__spin")]: R(l) }])
						}, null, 8, ["data-spinning", "class"])]),
						_: 1
					}, 8, [
						"title",
						"aria-label",
						"disabled"
					])
				]),
				footer: V(() => [I(R(On), {
					actions: ye.value,
					onClick: Ce
				}, null, 8, ["actions"])]),
				default: V(() => [K("div", {
					"data-component": "template-library",
					"data-mobile-preview": te.value,
					class: g(["flex flex-1 min-h-0 overflow-hidden", [R(t)("template-library"), { [R(t)("template-library--mobile-preview")]: te.value }]])
				}, [
					I(Bl, {
						"category-filter": A.value,
						"onUpdate:categoryFilter": n[4] ||= (e) => A.value = e,
						"provider-filter": k.value,
						"onUpdate:providerFilter": n[5] ||= (e) => k.value = e,
						"category-options": fe.value,
						"provider-options": le.value,
						"total-count": de.value
					}, null, 8, [
						"category-filter",
						"provider-filter",
						"category-options",
						"provider-options",
						"total-count"
					]),
					K("section", {
						"data-component": "template-library__browse",
						class: g(["flex flex-col min-w-0 min-h-0 p-5 [flex:1_1_480px]", R(t)("template-library__browse")])
					}, [
						K("div", { class: g(["flex-none", R(t)("template-library__toolbar")]) }, [
							M((N(), H(c, {
								modelValue: O.value,
								"onUpdate:modelValue": n[6] ||= (e) => O.value = e,
								clearable: "",
								placeholder: R(b)("designer.templateLibrary.searchPlaceholder"),
								"aria-label": R(b)("designer.templateLibrary.searchPlaceholder")
							}, {
								"prefix-icon": V(() => [I(R(ir), {
									"data-component": "template-library__search-icon",
									class: g(R(t)("template-library__search-icon"))
								}, null, 8, ["class"])]),
								_: 1
							}, 8, [
								"modelValue",
								"placeholder",
								"aria-label"
							])), [[R(Sr), { "aria-label": R(b)("designer.templateLibrary.searchPlaceholder") }]]),
							K("div", {
								"data-component": "template-library__compact-filters",
								class: g(["hidden gap-2 mt-2.5", R(t)("template-library__compact-filters")])
							}, [M(I(f, {
								modelValue: k.value,
								"onUpdate:modelValue": n[7] ||= (e) => k.value = e,
								options: ue.value,
								"popup-props": R(i).popupProps.value,
								"aria-label": R(b)("designer.templateLibrary.sourcesTitle"),
								onPopupVisibleChange: R(i).onVisibleChange
							}, null, 8, [
								"modelValue",
								"options",
								"popup-props",
								"aria-label",
								"onPopupVisibleChange"
							]), [[R(Sr), { "aria-label": R(b)("designer.templateLibrary.sourcesTitle") }]]), M(I(f, {
								modelValue: pe.value,
								"onUpdate:modelValue": n[8] ||= (e) => pe.value = e,
								options: me.value,
								"popup-props": R(a).popupProps.value,
								"aria-label": R(b)("designer.templateLibrary.categoriesTitle"),
								onPopupVisibleChange: R(a).onVisibleChange
							}, null, 8, [
								"modelValue",
								"options",
								"popup-props",
								"aria-label",
								"onPopupVisibleChange"
							]), [[R(Sr), { "aria-label": R(b)("designer.templateLibrary.categoriesTitle") }]])], 2),
							K("div", { class: g(["flex items-center gap-3 min-h-12.5 text-ink-dim text-xs", R(t)("template-library__result-bar")]) }, [
								K("span", Zl, J(R(b)("designer.templateLibrary.resultsCount", { count: he.value })), 1),
								ge.value ? (N(), z("button", {
									key: 0,
									type: "button",
									class: g(["p-0 border-0 bg-transparent cursor-pointer [color:var(--td-brand-color)]", R(t)("template-library__text-button")]),
									onClick: ke
								}, J(R(b)("designer.templateLibrary.clearFilter")), 3)) : G("", !0),
								K("div", {
									"data-component": "template-library__view-switch",
									class: g(["flex border border-edge [margin-left:auto] p-0.75 [border-radius:7px]", R(t)("template-library__view-switch")]),
									"aria-label": R(b)("designer.templateLibrary.viewLabel")
								}, [K("button", {
									"data-component": "template-library__view",
									"data-active": j.value === "grid",
									type: "button",
									"aria-pressed": j.value === "grid",
									class: g([R(t)("template-library__view"), { [R(t)("template-library__view--active")]: j.value === "grid" }]),
									onClick: n[9] ||= (e) => j.value = "grid"
								}, J(R(b)("designer.templateLibrary.gridView")), 11, $l), K("button", {
									"data-component": "template-library__view",
									"data-active": j.value === "list",
									type: "button",
									"aria-pressed": j.value === "list",
									class: g([R(t)("template-library__view"), { [R(t)("template-library__view--active")]: j.value === "list" }]),
									onClick: n[10] ||= (e) => j.value = "list"
								}, J(R(b)("designer.templateLibrary.listView")), 11, eu)], 10, Ql)
							], 2)
						], 2),
						I(ql, {
							failures: R(o).failures,
							filtering: ge.value,
							loading: R(l),
							query: O.value,
							sections: P.value,
							"selected-entry": R(w),
							"view-mode": j.value,
							onClear: ke,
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
						!R(l) && de.value > 0 ? (N(), z("p", {
							key: 0,
							"data-component": "template-library__summary",
							class: g(R(t)("template-library__summary"))
						}, J(R(b)("designer.templateLibrary.summary", {
							count: de.value,
							sources: R(o).sections.length
						})), 3)) : G("", !0)
					], 2),
					K("section", {
						"data-component": "template-library__preview",
						class: g(["flex flex-col gap-2 min-h-0 border-l border-edge bg-panel-2 [flex:0_1_42%] min-w-75 p-5", R(t)("template-library__preview")]),
						"aria-label": R(b)("designer.templateLibrary.previewTitle")
					}, [K("button", {
						"data-component": "template-library__back",
						type: "button",
						class: g(["border-0 bg-transparent cursor-pointer hidden [align-self:flex-start] [padding:5px_0] [color:var(--td-brand-color)]", R(t)("template-library__back")]),
						onClick: n[11] ||= (e) => te.value = !1
					}, J(R(b)("designer.templateLibrary.backToResults")), 3), R(w) ? (N(), z(F, { key: 0 }, [
						K("header", { class: g(["flex-none overflow-auto [max-height:35%]", R(t)("template-library__preview-header")]) }, [
							K("span", { class: g(["text-ink-dim text-compact", R(t)("template-library__eyebrow")]) }, J(R(b)("designer.templateLibrary.previewTitle")), 3),
							K("h4", { class: g(["wrap-anywhere [margin:6px_0] [font-size:17px]", R(t)("template-library__preview-name")]) }, J(R(w).name), 3),
							R(w).description ? (N(), z("p", {
								key: 0,
								class: g(["text-ink-dim text-xs [margin:0_0_10px]", R(t)("template-library__preview-description")])
							}, J(R(w).description), 3)) : G("", !0),
							K("div", {
								"data-component": "template-library__preview-meta",
								class: g(["flex flex-wrap gap-2 text-ink-dim text-compact", R(t)("template-library__preview-meta")])
							}, [
								_e.value ? (N(), z("span", nu, J(_e.value), 1)) : G("", !0),
								R(w).category ? (N(), z("span", ru, J(R(w).category), 1)) : G("", !0),
								ve.value ? (N(), z("span", iu, J(R(b)("designer.templateLibrary.pageCount", { count: ve.value.pageCount })), 1)) : G("", !0),
								ve.value ? (N(), z("span", au, J(R(b)("designer.templateLibrary.pageSize", {
									height: ve.value.pageSize.height,
									width: ve.value.pageSize.width
								})), 1)) : G("", !0)
							], 2)
						], 2),
						K("div", { class: g(["relative flex flex-1 min-h-0 overflow-hidden border border-edge bg-panel rounded-lg", R(t)("template-library__viewport")]) }, [M(K("iframe", {
							ref_key: "frameRef",
							ref: p,
							title: R(w).name,
							class: g(["w-full h-full border-0 [background:var(--color-canvas)]", R(t)("template-library__frame")]),
							tabindex: "-1",
							sandbox: "allow-same-origin allow-modals"
						}, null, 10, ou), [[At, !R(_) && !R(y)]]), R(_) ? (N(), z("div", {
							key: 0,
							"data-component": "template-library__state",
							class: g(["flex flex-1 flex-col items-center justify-center gap-2 text-center", R(t)("template-library__state")]),
							role: "status"
						}, [I(Z, {
							"data-component": "template-library__spinner",
							name: "loop",
							class: g(R(t)("template-library__spinner"))
						}, null, 8, ["class"]), K("span", null, J(R(b)("designer.templateLibrary.previewLoading")), 1)], 2)) : R(y) ? (N(), z("div", {
							key: 1,
							"data-component": "template-library__state",
							class: g(["text-danger flex flex-1 flex-col items-center justify-center gap-2 text-center", [R(t)("template-library__state"), R(t)("template-library__state--error")]]),
							role: "alert"
						}, [K("span", null, J(R(b)("designer.templateLibrary.previewFailed")), 1), I(s, {
							variant: "outline",
							size: "small",
							onClick: R(S)
						}, {
							default: V(() => [q(J(R(b)("designer.templateLibrary.previewRetry")), 1)]),
							_: 1
						}, 8, ["onClick"])], 2)) : G("", !0)], 2),
						!R(_) && !R(y) && R(v) ? (N(), z("div", {
							key: 0,
							"data-component": "template-library__preview-controls",
							class: g(["flex flex-wrap items-center gap-2 text-ink-dim text-compact", R(t)("template-library__preview-controls")])
						}, [
							K("button", {
								type: "button",
								disabled: R(u) <= 1,
								onClick: n[12] ||= (e) => R(T)(R(u) - 1)
							}, J(R(b)("designer.templateLibrary.previousPage")), 9, su),
							K("span", null, J(R(u)) + " / " + J(R(v)), 1),
							K("button", {
								type: "button",
								disabled: R(u) >= R(v),
								onClick: n[13] ||= (e) => R(T)(R(u) + 1)
							}, J(R(b)("designer.templateLibrary.nextPage")), 9, cu),
							K("span", { class: g(["flex-1", R(t)("template-library__control-spacer")]) }, null, 2),
							K("button", {
								type: "button",
								"aria-label": R(b)("designer.templateLibrary.zoomOut"),
								onClick: n[14] ||= (e) => R(ee)(R(D) / 1.2)
							}, " − ", 8, lu),
							K("span", null, J(Math.round(R(D) * 100)) + "%", 1),
							K("button", {
								type: "button",
								"aria-label": R(b)("designer.templateLibrary.zoomIn"),
								onClick: n[15] ||= (e) => R(ee)(R(D) * 1.2)
							}, " + ", 8, uu),
							K("button", {
								type: "button",
								"aria-pressed": R(d) === "page",
								onClick: n[16] ||= (e) => R(E)("page")
							}, J(R(b)("designer.templateLibrary.fitPage")), 9, du)
						], 2)) : G("", !0)
					], 64)) : (N(), z("div", {
						key: 1,
						"data-component": "template-library__state",
						class: g(["flex flex-1 flex-col items-center justify-center gap-2 text-center", R(t)("template-library__state")])
					}, [I(Z, {
						name: "template",
						class: g(["w-9 h-9 opacity-50", R(t)("template-library__empty-icon")])
					}, null, 8, ["class"]), K("p", null, J(R(b)("designer.templateLibrary.previewEmptyHint")), 1)], 2))], 10, tu)
				], 10, Xl)]),
				_: 1
			}, 8, ["visible", "title"]), ne.value ? (N(), H(R(ur), {
				key: 0,
				visible: !0,
				title: R(b)("designer.templateLibrary.applyConfirmButton"),
				width: 400,
				"confirm-btn": {
					content: R(b)("designer.templateLibrary.applyConfirmButton"),
					theme: "danger"
				},
				onConfirm: Se,
				onCancel: n[18] ||= (e) => ne.value = !1,
				onClose: n[19] ||= (e) => ne.value = !1
			}, {
				default: V(() => [q(J(R(b)("designer.templateLibrary.dirtyWarning")), 1)]),
				_: 1
			}, 8, ["title", "confirm-btn"])) : G("", !0)], 64);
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
		let r = pu(e, t, n, new AbortController().signal), i = n.input && r ? Jt(r)?.element : r;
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
	return o === t && t.matches(a) && s.unshift(t), (n.input ? s.flatMap((e) => Jt(e)?.element ?? []) : s).find((e) => hu(e) && (!n.text || e.textContent?.trim() === n.text));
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
		}), r, i * 50) === void 0 && !r.aborted) throw new me(b("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
		let c = a.ensureVisible;
		if (!r.aborted && !mu(e, t, n.target) && c && await vu((e) => c({
			...o,
			signal: e
		}), r, i * 50) === void 0 && !r.aborted) throw new me(b("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
		if (!r.aborted) {
			await Dt();
			let s = a.waitForElement;
			if (!mu(e, t, n.target) && s) {
				let e = await vu((e) => s({
					...o,
					signal: e
				}), r, i * 50), t = n.target.input && e ? Jt(e)?.element : e;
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
	throw new me(b("designer.tutorialPlayback.targetUnavailable", { action: n.title }), { code: "tutorial.target-unavailable" });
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
	let n = Jt(e);
	if (!n || !n.editable()) throw new me(b("designer.tutorialPlayback.inputUnavailable"), { code: "tutorial.input-unavailable" });
	let r = n.element;
	bu(r, !0), n.write(t), r.dispatchEvent(new Event("input", { bubbles: !0 })), r.dispatchEvent(new Event("change", { bubbles: !0 })), await Dt(), bu(r, !1);
}
function bu(e, t) {
	let [n, r] = t ? ["focus", "focusin"] : ["blur", "focusout"], i = !1, a = () => {
		i = !0;
	};
	e.addEventListener(n, a, { once: !0 }), t ? e.focus() : e.blur(), e.removeEventListener(n, a), i || (e.dispatchEvent(new FocusEvent(n)), e.dispatchEvent(new FocusEvent(r, { bubbles: !0 })));
}
function xu(e) {
	if (e.matches(":disabled, [aria-disabled=\"true\"]")) throw new me(b("designer.tutorialPlayback.inputUnavailable"), { code: "tutorial.control-disabled" });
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
		a.value === void 0 ? (xu(o), await Dt()) : await yu(o, a.value);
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
		t && ft(e.store(), t.type);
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
		await Dt(), await o(300);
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
		o.closeDialog(), o.closeContextMenu(), await Dt();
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
	f(() => ({
		phase: n.phase,
		root: t()
	}), ({ phase: e, root: t }) => {
		e === "running" && t ? a(t.ownerDocument) : o();
	}, {
		flush: "sync",
		immediate: !0
	}), y(o);
}
function ju(e, t) {
	let n = e.store().tutorial, r = U(), i = U({
		height: 0,
		left: 0,
		top: 0,
		width: 0
	}), a = new AbortController(), o = 0, s, c = 0, l = !1, u = {
		attempts: 0,
		index: -1
	}, d = L(() => ({
		height: `${i.value.height}px`,
		left: `${i.value.left}px`,
		top: `${i.value.top}px`,
		width: `${i.value.width}px`
	})), p = L(() => {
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
	function m() {
		let a = t(), o = n.operation;
		if (!a || !o || n.phase !== "running") {
			r.value = void 0;
			return;
		}
		let s = mu(e, a, o.target), u = s?.getBoundingClientRect();
		if (!s || !u || u.width <= 0 || u.height <= 0) {
			r.value = void 0, h();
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
	function h() {
		if (n.executing || n.transition !== "idle" || n.phase !== "running" || n.unavailable) {
			c = 0;
			return;
		}
		let e = performance.now();
		c ? e - c > 1200 && (c = 0, g().catch(D)) : c = e;
	}
	async function g() {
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
				await D(new me(b("designer.tutorialPlayback.targetUnavailable", { action: e?.title ?? "" }), { code: "tutorial.target-unavailable" }));
			}
		} else await v(async (t) => {
			let a = n.operations[i];
			try {
				await _u(e, r, a, t, 20);
				return;
			} catch (e) {
				if (t.aborted || !(e instanceof me) || e.code !== "tutorial.target-unavailable") throw e;
			}
			a.restore ? await _(t) : await Eu(e, r, n.operations, i, t), await _u(e, r, a, t, 20);
		});
	}
	async function _(t) {
		let r = n.operation;
		if (!r?.restore || t.aborted) return;
		let i = n.playing;
		n.setExecuting(!1), n.seek(n.current, !0), n.setExecuting(!0), await Dt(), t.aborted || n.phase !== "running" || (r.restore(e), await Dt(), n.setPlaying(i));
	}
	function v(e) {
		let t = a.signal;
		n.setExecuting(!0);
		let r = e(t).catch(async (e) => {
			t.aborted || await D(e);
		}).finally(() => {
			s === r && (s = void 0, n.setExecuting(!1));
		});
		return s = r, r;
	}
	async function x() {
		let r = t(), i = n.operation;
		if (!r || !i || n.executing || n.transition !== "idle" || n.phase !== "running") return;
		let a = n.current;
		await v(async (t) => {
			try {
				await Tu(e, r, i, t);
			} catch (a) {
				if (t.aborted || !(a instanceof me) || a.code !== "tutorial.target-unavailable") throw a;
				i.restore ? await _(t) : await Eu(e, r, n.operations, n.current, t), await Tu(e, r, i, t);
			}
			!t.aborted && n.phase === "running" && n.current === a && n.next();
		});
	}
	async function S() {
		let e = ++o, t = a.signal;
		for (; n.playing && n.phase === "running" && !t.aborted && e === o && (await gu(n.interval, t), n.playing && !t.aborted && e === o);) await x();
	}
	function C(e) {
		n.transition === e && n.setTransition("idle");
	}
	async function w(r) {
		let i = t();
		if (!i || n.transition === "seeking" || n.phase !== "running" || !Number.isInteger(r) || r < 0 || r >= n.operations.length || r === n.current) return;
		n.setTransition("seeking"), n.setPlaying(!1), o += 1;
		let c = a.signal;
		a.abort();
		try {
			if (await s, a.signal !== c || n.phase !== "running" || (a = new AbortController(), n.seek(r), n.phase !== "running")) return;
			await v(async (t) => {
				if (await Dt(), t.aborted || n.phase !== "running") return;
				let a = n.operation;
				if (a?.restore) a.restore(e), await Dt();
				else for (let a of n.operations.slice(0, r)) {
					if (t.aborted) return;
					a.action !== "inspect" && (await Tu(e, i, a, t, { replay: !0 }), await gu(350, t));
				}
			});
		} catch (e) {
			await D(e);
		} finally {
			C("seeking");
		}
	}
	async function T() {
		if (n.setPlaying(!1), o += 1, s && n.transition === "idle") {
			n.setTransition("stopping");
			try {
				await s;
			} finally {
				C("stopping");
			}
		}
	}
	function E() {
		n.playing ? T().catch(D) : n.transition === "idle" && n.setPlaying(!0);
	}
	async function ee() {
		await w(n.current - 1);
	}
	async function D(t) {
		n.setPlaying(!1), t instanceof me && t.code === "tutorial.target-unavailable" && n.setUnavailable(n.operation?.title ?? ""), await e.errors.capture(t, { source: "tutorial.playback" });
	}
	return Au(e, t), Ur(m), f(() => n.current, () => {
		r.value = void 0;
	}, { flush: "sync" }), f(() => n.playing, (e) => {
		e ? S().catch(D) : o += 1;
	}, { immediate: !0 }), f(() => n.phase, (e) => {
		a.abort(), a = new AbortController(), o += 1, e !== "running" && (n.setPlaying(!1), n.setTransition("idle"));
	}, { flush: "sync" }), y(() => {
		a.abort(), n.setPlaying(!1);
	}), {
		demonstrate: x,
		drawingStyle: p,
		pause: T,
		previous: ee,
		ringStyle: d,
		seek: w,
		target: r,
		togglePlaying: E
	};
}
var Mu = ["data-right"], Nu = ["data-active"], Pu = ["aria-busy", "aria-label"], Fu = {
	key: 0,
	role: "alert"
}, Iu = /* @__PURE__ */ W({
	__name: "tutorial-dialog",
	setup(e) {
		let t = X(), n = k(jt, void 0), r = Q(), i = r.store().tutorial, a = U(), o = U(), s = U(), c = Dn(s), l = vn(), u = ju(r, () => a.value?.closest("[data-designer-shell]") ?? void 0), d = L(() => {
			let e = {
				bottom: s.value ? l.height.value - c.top.value + 12 : 12,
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
		}), p = L(() => i.operations.map((e, t) => ({
			label: b("designer.tutorialPlayback.stepOption", {
				description: e.body,
				number: t + 1,
				title: e.title
			}),
			value: t
		}))), m = L(() => [
			{
				label: b("designer.tutorialPlayback.slow"),
				value: 2400
			},
			{
				label: b("designer.tutorialPlayback.normal"),
				value: 1200
			},
			{
				label: b("designer.tutorialPlayback.fast"),
				value: 200
			}
		]), h = {
			attach: () => s.value ?? document.body,
			zIndex: 20004
		}, _ = {
			...h,
			attach: () => s.value?.querySelector("[data-tutorial-step-options]") ?? document.body,
			overlayInnerStyle: {
				maxWidth: "calc(100vw - 48px)",
				width: "360px"
			}
		};
		function v(e, ...t) {
			r.commands.dispatch(e, ...t);
		}
		function y() {
			v("tutorial.exit");
		}
		function x(e) {
			typeof e == "number" && i.setInterval(e);
		}
		function C(e) {
			typeof e == "number" && u.seek(e);
		}
		return f([
			u.ringStyle,
			d,
			() => u.target.value
		], async () => {
			await Dt(), o.value?.getPopper?.()?.setOptions({ modifiers: d.value.modifiers }), o.value?.update?.();
		}, { flush: "post" }), (e, r) => {
			let c = hr, l = Xt, f = lr, w = Mn;
			return N(), z("div", {
				ref_key: "host",
				ref: a,
				class: g(R(t)("tutorial-guide"))
			}, [
				I(R(ur), {
					visible: R(i).phase === "list",
					title: R(b)("designer.tutorial.menuItem"),
					width: 520,
					"confirm-btn": R(b)("designer.tutorial.start"),
					onConfirm: r[0] ||= (e) => v("tutorial.start", "delivery"),
					onCancel: r[1] ||= (e) => R(i).close(),
					onClose: r[2] ||= (e) => R(i).close()
				}, {
					default: V(() => [K("p", {
						"data-component": "tutorial-guide__intro",
						class: g(R(t)("tutorial-guide__intro"))
					}, J(R(b)("designer.tutorial.intro")), 3)]),
					_: 1
				}, 8, [
					"visible",
					"title",
					"confirm-btn"
				]),
				R(i).phase === "running" && R(i).transition !== "seeking" && R(u).target.value ? (N(), H(l, {
					key: R(i).current,
					ref_key: "popup",
					ref: o,
					visible: !0,
					"trigger-element": "[data-tutorial-focus]",
					placement: "bottom-left",
					attach: R(n) ?? "body",
					"overlay-class-name": R(t)("tutorial-guide__popup"),
					"popper-options": d.value,
					"z-index": 20003
				}, {
					content: V(() => [K("div", {
						"data-component": "tutorial-guide__popup",
						"data-part": "tutorial-guide__content",
						class: g(R(t)("tutorial-guide__content")),
						"data-tutorial-popup": "",
						"data-menu-keep-open": "",
						onKeydown: r[6] ||= Y(() => {}, ["stop"]),
						onKeypress: r[7] ||= Y(() => {}, ["stop"]),
						onKeyup: r[8] ||= Y(() => {}, ["stop"])
					}, [
						K("strong", null, J(R(i).operation?.title), 1),
						K("p", null, J(R(i).operation?.body), 1),
						K("div", {
							"data-component": "tutorial-guide__actions",
							class: g(R(t)("tutorial-guide__actions"))
						}, [
							I(c, {
								variant: "text",
								onClick: y
							}, {
								default: V(() => [q(J(R(b)("designer.tutorial.exit")), 1)]),
								_: 1
							}),
							I(c, {
								variant: "outline",
								"aria-pressed": R(i).playing,
								loading: R(i).transition === "stopping",
								disabled: R(i).transition !== "idle",
								onClick: r[3] ||= (e) => R(u).togglePlaying()
							}, {
								default: V(() => [q(J(R(b)(R(i).playing ? "designer.tutorialPlayback.pause" : "designer.tutorialPlayback.play")), 1)]),
								_: 1
							}, 8, [
								"aria-pressed",
								"loading",
								"disabled"
							]),
							I(c, {
								variant: "outline",
								disabled: R(i).current === 0 || R(i).transition !== "idle",
								onClick: r[4] ||= (e) => R(u).previous()
							}, {
								default: V(() => [q(J(R(b)("designer.tutorialPlayback.previous")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							I(c, {
								loading: R(i).executing || R(i).transition !== "idle",
								onClick: r[5] ||= (e) => R(u).demonstrate()
							}, {
								default: V(() => [q(J(R(b)("designer.tutorialPlayback.demonstrate")), 1)]),
								_: 1
							}, 8, ["loading"])
						], 2)
					], 34)]),
					_: 1
				}, 8, [
					"attach",
					"overlay-class-name",
					"popper-options"
				])) : G("", !0),
				(N(), H(S, { to: R(n)?.() ?? "body" }, [R(i).phase === "running" ? (N(), z(F, { key: 0 }, [
					K("div", {
						"data-component": "tutorial-guide__shield",
						class: g(R(t)("tutorial-guide__shield")),
						"data-menu-keep-open": "",
						"aria-hidden": "true"
					}, null, 2),
					R(u).target.value ? (N(), z("div", {
						key: R(i).current,
						"data-component": "tutorial-guide__focus",
						class: g(R(t)("tutorial-guide__focus")),
						"data-tutorial-focus": "",
						style: P(R(u).ringStyle.value),
						"aria-hidden": "true"
					}, [K("span", {
						"data-component": "tutorial-guide__pulse",
						"data-right": R(i).operation?.action === "contextmenu",
						class: g([R(t)("tutorial-guide__pulse"), { [R(t)("tutorial-guide__pulse--right")]: R(i).operation?.action === "contextmenu" }])
					}, null, 10, Mu), K("span", {
						"data-component": "tutorial-guide__gesture",
						class: g(R(t)("tutorial-guide__gesture"))
					}, J(R(b)(`designer.tutorialPlayback.${R(i).operation?.action}Gesture`)), 3)], 6)) : G("", !0),
					R(i).operation?.drawing && R(u).target.value ? (N(), z("div", {
						key: 1,
						"data-component": "tutorial-guide__drawing",
						"data-active": R(i).executing,
						class: g([R(t)("tutorial-guide__drawing"), { [R(t)("tutorial-guide__drawing--active")]: R(i).executing }]),
						style: P(R(u).drawingStyle.value),
						"aria-hidden": "true"
					}, [(N(), z("svg", {
						"data-component": "tutorial-guide__cursor",
						class: g(R(t)("tutorial-guide__cursor")),
						width: "24",
						height: "28",
						viewBox: "0 0 24 28"
					}, [...r[18] ||= [K("path", {
						d: "M2 2 21 17 12 18 8 26Z",
						fill: "currentColor",
						stroke: "var(--color-handle)",
						"stroke-width": "2"
					}, null, -1)]], 2))], 14, Nu)) : G("", !0),
					K("div", {
						ref_key: "transport",
						ref: s,
						"data-component": "tutorial-guide__transport",
						class: g(R(t)("tutorial-guide__transport")),
						"data-tutorial-transport": "",
						"data-menu-keep-open": "",
						role: "region",
						"aria-busy": R(i).executing || R(i).transition !== "idle",
						"aria-label": R(b)("designer.tutorialPlayback.transportLabel"),
						onKeydown: r[13] ||= Y(() => {}, ["stop"]),
						onKeypress: r[14] ||= Y(() => {}, ["stop"]),
						onKeyup: r[15] ||= Y(() => {}, ["stop"])
					}, [
						R(i).unavailable ? (N(), z("span", Fu, J(R(b)("designer.tutorialPlayback.targetUnavailable", { action: R(i).unavailable })), 1)) : G("", !0),
						K("strong", null, J(R(i).course ? R(St)(R(i).course.id, "title") : ""), 1),
						K("span", null, J(R(b)("designer.tutorialPlayback.progress", {
							current: R(i).current + 1,
							total: R(i).operations.length
						})), 1),
						r[19] ||= K("div", { "data-tutorial-step-options": "" }, null, -1),
						I(w, {
							loading: R(i).transition === "seeking",
							size: "small"
						}, {
							default: V(() => [I(f, {
								"data-component": "tutorial-guide__step-select",
								class: g(R(t)("tutorial-guide__step-select")),
								value: R(i).current,
								options: p.value,
								"popup-props": _,
								"data-tutorial-step-select": "",
								disabled: R(i).transition === "seeking",
								"aria-label": R(b)("designer.tutorialPlayback.jumpToStep"),
								onFocus: r[9] ||= (e) => R(u).pause(),
								onChange: C
							}, null, 8, [
								"class",
								"value",
								"options",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["loading"]),
						I(c, {
							variant: "outline",
							"aria-pressed": R(i).playing,
							loading: R(i).transition === "stopping",
							disabled: R(i).transition === "seeking",
							onClick: r[10] ||= (e) => R(u).togglePlaying()
						}, {
							default: V(() => [q(J(R(b)(R(i).playing ? "designer.tutorialPlayback.pause" : "designer.tutorialPlayback.play")), 1)]),
							_: 1
						}, 8, [
							"aria-pressed",
							"loading",
							"disabled"
						]),
						I(c, {
							variant: "outline",
							disabled: R(i).current === 0 || R(i).transition !== "idle",
							onClick: r[11] ||= (e) => R(u).previous()
						}, {
							default: V(() => [q(J(R(b)("designer.tutorialPlayback.previous")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						I(c, {
							variant: "outline",
							loading: R(i).executing || R(i).transition !== "idle",
							onClick: r[12] ||= (e) => R(u).demonstrate()
						}, {
							default: V(() => [q(J(R(b)(R(i).unavailable ? "designer.tutorialPlayback.retry" : "designer.tutorialPlayback.demonstrate")), 1)]),
							_: 1
						}, 8, ["loading"]),
						I(f, {
							"data-component": "tutorial-guide__speed-select",
							class: g(R(t)("tutorial-guide__speed-select")),
							value: R(i).interval,
							options: m.value,
							"popup-props": h,
							"aria-label": R(b)("designer.tutorialPlayback.speed"),
							onChange: x
						}, null, 8, [
							"class",
							"value",
							"options",
							"aria-label"
						]),
						K("button", { onClick: y }, J(R(b)("designer.tutorial.exit")), 1)
					], 42, Pu)
				], 64)) : G("", !0)], 8, ["to"])),
				I(R(ur), {
					visible: R(i).phase === "finish",
					title: R(b)("designer.tutorial.resultTitle"),
					"close-on-esc-keydown": !1,
					"before-close": () => !1,
					"confirm-btn": R(b)("designer.tutorial.keep"),
					"cancel-btn": R(b)("designer.tutorial.restore"),
					onConfirm: r[16] ||= (e) => v("tutorial.finish", !0),
					onCancel: r[17] ||= (e) => v("tutorial.finish", !1)
				}, {
					default: V(() => [K("p", null, J(R(b)("designer.tutorial.resultBody")), 1)]),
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
}), Lu = { class: "flex h-7 shrink-0 flex-nowrap items-center border-t border-edge bg-panel pl-3 pr-2 text-compact text-ink-dim" }, Ru = { class: "flex min-w-0 flex-1 flex-nowrap items-center gap-4 overflow-hidden whitespace-nowrap" }, zu = { class: "flex shrink-0 items-center gap-2" }, Bu = { class: "text-ink-dim/70" }, Vu = { class: "w-14 tabular-nums" }, Hu = { class: "text-ink-dim/70" }, Uu = { class: "w-14 tabular-nums" }, Wu = { class: "text-ink-dim/60" }, Gu = ["title"], Ku = { class: "w-16 tabular-nums" }, qu = { class: "flex shrink-0 items-center gap-1" }, Ju = { class: "text-accent" }, Yu = { key: 1 }, Xu = ["title"], Zu = { class: "text-ink-dim/70" }, Qu = /* @__PURE__ */ W({
	__name: "info-bar",
	emits: ["fit"],
	setup(e, { emit: t }) {
		let n = t, { onVisibleChange: r, popupProps: i } = qn({}, "popup"), a = Q().store(), { commands: o } = Q(), s = L({
			get: function() {
				return a.view.settings.pageLayoutMode;
			},
			set: function(e) {
				o.dispatch(`view.pageLayout.${e}`);
			}
		}), c = L(() => a.page.activeIndex), l = L(() => {
			let e = a.view.cursorContent, t = e && a.view.toLocal(a.page.activeId, e);
			return t ? {
				x: t.x,
				y: t.y
			} : {
				x: null,
				y: null
			};
		}), u = L(() => {
			let e = a.selection.bounds;
			if (!e || a.selection.nodes.length === 0) return {
				key: "designer.infoBar.unavailableValue",
				parameters: {}
			};
			if (a.selection.nodes.length === 1) {
				let e = a.selection.nodes[0];
				return he(e) && e.points && e.points.length >= 2 ? {
					key: "designer.infoBar.lineLength",
					parameters: { length: $e(e.points).toFixed(1) }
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
		}), d = L(() => [
			{
				label: b("designer.infoBar.verticalLayoutOption"),
				value: "vertical"
			},
			{
				label: b("designer.infoBar.horizontalLayoutOption"),
				value: "horizontal"
			},
			{
				label: b("designer.infoBar.gridLayoutOption"),
				value: "grid"
			}
		]), f = L(() => [
			{
				id: "zoom-out",
				onClick: m,
				shape: "square",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "minus"
				})] },
				title: b("designer.infoBar.zoomOutTitle"),
				variant: "outline"
			},
			{
				class: "min-w-20 tabular-nums text-center hover:text-ink",
				id: "zoom-reset",
				onClick: h,
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "zoom"
				})] },
				text: b("designer.infoBar.zoomPercentage", { percent: Math.round(a.view.zoom * 100) }),
				title: b("designer.infoBar.resetZoomTitle"),
				variant: "outline"
			},
			{
				id: "zoom-in",
				onClick: p,
				shape: "square",
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "plus"
				})] },
				title: b("designer.infoBar.zoomInTitle"),
				variant: "outline"
			},
			{
				id: "zoom-fit",
				onClick: function() {
					n("fit");
				},
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "fit"
				})] },
				text: b("designer.infoBar.fitToWindowButton"),
				title: b("designer.infoBar.fitToWindowTitle"),
				variant: "outline"
			},
			{
				id: "zoom-actual",
				onClick: h,
				slots: { icon: () => [_t(Z, {
					class: "h-3.5 w-3.5",
					name: "zoom"
				})] },
				text: b("designer.infoBar.actualSizeButton"),
				title: b("designer.infoBar.actualSizeTitle"),
				variant: "outline"
			}
		]);
		function p() {
			o.dispatch("view.zoomIn");
		}
		function m() {
			o.dispatch("view.zoomOut");
		}
		function h() {
			o.dispatch("view.zoomActual");
		}
		return (e, t) => {
			let n = lr;
			return N(), z("footer", Lu, [
				K("div", Ru, [
					K("div", zu, [
						K("span", Bu, J(R(b)("designer.infoBar.xLabel")), 1),
						K("span", Vu, J(l.value.x === null ? R(b)("designer.infoBar.unavailableValue") : l.value.x.toFixed(1)), 1),
						K("span", Hu, J(R(b)("designer.infoBar.yLabel")), 1),
						K("span", Uu, J(l.value.y === null ? R(b)("designer.infoBar.unavailableValue") : l.value.y.toFixed(1)), 1),
						K("span", Wu, J(R(b)("designer.infoBar.distanceUnit")), 1)
					]),
					t[1] ||= K("div", { class: "h-3.5 w-px shrink-0 bg-edge" }, null, -1),
					K("div", {
						class: "flex shrink-0 items-center gap-2",
						title: R(b)("designer.infoBar.selectionDimensionsTitle")
					}, [K("span", Ku, J(R(b)(u.value.key, u.value.parameters)), 1)], 8, Gu),
					t[2] ||= K("div", { class: "h-3.5 w-px shrink-0 bg-edge" }, null, -1),
					K("div", qu, [R(a).template.editingTemplate ? (N(), z(F, { key: 0 }, [I(Z, {
						name: "template",
						class: "h-3.5 w-3.5 text-accent"
					}), K("span", Ju, J(R(b)("designer.infoBar.templateEditing", { templateName: R(a).template.editingTemplate.name })), 1)], 64)) : (N(), z("span", Yu, J(R(b)("designer.infoBar.pageProgress", {
						pageNumber: c.value + 1,
						pageCount: R(a).document.data.pages.length
					})), 1))])
				]),
				K("label", {
					class: "ml-2 flex shrink-0 items-center gap-1.5",
					title: R(b)("designer.infoBar.pageLayoutTitle")
				}, [K("span", Zu, J(R(b)("designer.infoBar.pageLayoutLabel")), 1), I(n, {
					modelValue: s.value,
					"onUpdate:modelValue": t[0] ||= (e) => s.value = e,
					"popup-props": R(i),
					class: "!w-20",
					options: d.value,
					onPopupVisibleChange: R(r)
				}, null, 8, [
					"modelValue",
					"popup-props",
					"options",
					"onPopupVisibleChange"
				])], 8, Xu),
				t[3] ||= K("div", { class: "mx-2 h-3.5 w-px shrink-0 bg-edge" }, null, -1),
				I(R(On), {
					class: "shrink-0",
					actions: f.value,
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
], od = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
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
		let t = X(), n = e, r = Q(), i = r.store().panel, a = U(null), { height: o, width: s } = vn(), c = L(() => n.group.panelIds.flatMap((e) => {
			let t = i.definitions[e];
			return t ? [t] : [];
		})), l = L(() => c.value.some((e) => e.id === n.group.activeId) ? n.group.activeId : c.value[0]?.id), u = L(() => !n.collapsed && n.group.collapsed === !0), d = L(() => c.value.find((e) => e.id === l.value)?.sectionTitle?.()), f = L(() => n.collapsed && i.openGroupId === n.group.id), p = L(() => {
			if (!f.value || !a.value) return {};
			let e = a.value.getBoundingClientRect(), t = Math.min(n.column.width, s.value - 16), r = Math.min(540, o.value - 48), i = e.left - t;
			return i < 8 && (i = Math.min(e.right, s.value - t - 8)), {
				height: `${r}px`,
				left: `${Math.max(8, i)}px`,
				top: `${Math.max(8, Math.min(e.top, o.value - r - 8))}px`,
				width: `${t}px`
			};
		});
		Tr([{
			run: m,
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
		function m(e) {
			let t = c.value.findIndex((e) => e.id === l.value), r = t;
			r = e.key === "Home" ? 0 : e.key === "End" ? c.value.length - 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (t + c.value.length - 1) % c.value.length : (t + 1) % c.value.length;
			let o = c.value[r];
			if (!o) return;
			i.activate(n.group.id, o.id, n.collapsed && !f.value);
			let s = a.value?.querySelectorAll("[role=\"tab\"][data-dock-tab]");
			Array.from(s ?? []).find((e) => e.dataset.dockTab === o.id && e.offsetParent !== null)?.focus();
		}
		function h(e) {
			i.activate(n.group.id, e, n.collapsed);
		}
		function _(e, t) {
			n.interactions.startDrag(e, {
				columnId: n.column.id,
				groupId: n.group.id,
				panelId: t
			});
		}
		function v(e) {
			n.interactions.startDrag(e, {
				columnId: n.column.id,
				groupId: n.group.id
			});
		}
		function y(e) {
			!n.collapsed && c.value.length === 1 ? i.toggleGroup(n.column.id, n.group.id) : i.activate(n.group.id, e);
		}
		function x() {
			i.movePanels({
				columnId: n.column.id,
				groupId: n.group.id
			}, { placement: "after" });
		}
		return (n, o) => c.value.length ? (N(), z("section", le({ key: 0 }, n.$attrs, {
			ref_key: "root",
			ref: a,
			"data-component": "panel-group",
			"data-collapsed": e.collapsed,
			class: ["flex flex-col min-w-0 overflow-hidden", [R(t)("panel-group"), e.collapsed ? [R(t)("panel-group--collapsed")] : "min-h-9 rounded-md border border-edge"]],
			"data-dock-group": e.group.id
		}), [e.collapsed ? (N(), z("div", {
			key: 0,
			class: g(["flex flex-col", R(t)("panel-group__rail")]),
			role: "tablist",
			"aria-orientation": "vertical"
		}, [(N(!0), z(F, null, B(c.value, (n) => (N(), z("button", {
			key: n.id,
			"data-component": "panel-group__rail-tab",
			"data-active": f.value && l.value === n.id,
			class: g(["flex items-center gap-2 shrink-0 cursor-pointer text-left text-ink-dim h-8.5 [padding:0_8px] border border-transparent hover:bg-panel-3 hover:text-navigation-hover-ink", [R(t)("panel-group__rail-tab"), { [R(t)("panel-group__rail-tab--active")]: f.value && l.value === n.id }]]),
			type: "button",
			role: "tab",
			"data-dock-tab": n.id,
			title: n.title(),
			"aria-label": n.title(),
			"aria-selected": f.value && l.value === n.id,
			"aria-expanded": f.value && l.value === n.id,
			tabindex: l.value === n.id ? 0 : -1,
			onPointerdown: Y((e) => _(e, n.id), ["stop"]),
			onClick: (e) => h(n.id)
		}, [I(Z, {
			name: n.icon,
			class: "h-4 w-4 shrink-0"
		}, null, 8, ["name"]), e.iconsOnly ? G("", !0) : (N(), z("span", {
			key: 0,
			"data-test-part": "panel-group__label",
			class: g(["overflow-hidden whitespace-nowrap text-ellipsis", R(t)("panel-group__label")])
		}, J(n.title()), 3))], 42, ed))), 128))], 2)) : G("", !0), !e.collapsed || f.value ? (N(), z("div", {
			key: 1,
			"data-component": "panel-group__surface",
			class: g(["flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden bg-panel", [R(t)("panel-group__surface"), { [R(t)("panel-group__surface--popout")]: e.collapsed }]]),
			style: P(e.collapsed ? p.value : void 0),
			"data-panel-surface": "",
			"data-panel-popout": e.collapsed
		}, [K("header", {
			"data-test-part": "panel-group__header",
			class: g(["flex items-center h-8.5 shrink-0 bg-panel-2 border-b border-edge cursor-move", R(t)("panel-group__header")]),
			"data-panel-header": "",
			onPointerdown: Y(v, ["self"])
		}, [
			K("div", {
				"data-component": "panel-group__tabs",
				class: g(["flex min-w-0 overflow-x-auto [align-self:stretch]", [R(t)("panel-group__tabs"), !e.collapsed && c.value.length === 1 ? "flex-1" : "gap-0.5 p-0.5"]]),
				role: e.collapsed || c.value.length > 1 ? "tablist" : void 0
			}, [(N(!0), z(F, null, B(c.value, (n) => (N(), z("button", {
				id: `panel-tab-${e.group.id}-${n.id}`,
				key: n.id,
				"data-component": "panel-group__tab",
				"data-active": l.value === n.id,
				type: "button",
				role: e.collapsed || c.value.length > 1 ? "tab" : void 0,
				class: g(["flex items-center gap-1.5 shrink-0 cursor-pointer px-2 text-xs text-ink-dim hover:bg-panel-3 hover:text-navigation-hover-ink", [R(t)("panel-group__tab"), {
					[R(t)("panel-group__tab--active")]: l.value === n.id,
					"flex-1": !e.collapsed && c.value.length === 1,
					"rounded border border-transparent": e.collapsed || c.value.length > 1
				}]]),
				"aria-expanded": e.collapsed || c.value.length > 1 ? void 0 : !u.value,
				"data-dock-tab": n.id,
				title: !e.collapsed && c.value.length === 1 ? d.value ?? n.title() : n.title(),
				"aria-selected": e.collapsed || c.value.length > 1 ? l.value === n.id : void 0,
				"aria-controls": `panel-content-${e.group.id}-${n.id}`,
				tabindex: l.value === n.id ? 0 : -1,
				onPointerdown: Y((e) => _(e, n.id), ["stop"]),
				onClick: (e) => y(n.id)
			}, [
				!e.collapsed && c.value.length === 1 ? (N(), H(Z, {
					key: 0,
					name: "chevron-down",
					class: g(["size-3 shrink-0 text-ink-dim", { "-rotate-90": u.value }])
				}, null, 8, ["class"])) : G("", !0),
				I(Z, {
					name: n.icon,
					class: "size-4 shrink-0 text-ink-dim"
				}, null, 8, ["name"]),
				q(" " + J(!e.collapsed && c.value.length === 1 ? d.value ?? n.title() : n.title()), 1)
			], 42, rd))), 128))], 10, nd),
			K("div", {
				"data-test-part": "panel-group__grip",
				class: g(["flex items-center justify-end min-w-6 pr-1.5 h-full text-ink-dim", [R(t)("panel-group__grip"), { "flex-1": e.collapsed || c.value.length > 1 }]]),
				title: R(b)("designer.panelDock.moveGroupTitle"),
				onPointerdown: v
			}, [I(Z, {
				name: "drag",
				class: "h-3 w-3"
			})], 42, id),
			!e.collapsed && c.value.length > 1 ? (N(), H(pn, {
				key: 0,
				icon: u.value ? "chevron-right" : "chevron-down",
				label: R(b)(u.value ? "designer.panelFrame.expandTitle" : "designer.panelFrame.collapseTitle"),
				"aria-expanded": !u.value,
				onClick: o[0] ||= (t) => R(i).toggleGroup(e.column.id, e.group.id)
			}, null, 8, [
				"icon",
				"label",
				"aria-expanded"
			])) : G("", !0),
			e.column.floating ? (N(), H(pn, {
				key: 1,
				icon: "panel-dock",
				label: R(b)("designer.panelFrame.dockTitle"),
				onClick: x
			}, null, 8, ["label"])) : G("", !0),
			e.collapsed ? (N(), H(pn, {
				key: 2,
				icon: "close",
				label: R(b)("designer.panelDock.closeTitle"),
				onClick: R(i).closePopout
			}, null, 8, ["label", "onClick"])) : G("", !0)
		], 34), (N(!0), z(F, null, B(c.value, (n) => M((N(), z("div", {
			key: n.id,
			id: `panel-content-${e.group.id}-${n.id}`,
			class: g(["flex flex-1 min-h-0 min-w-0 overflow-hidden", R(t)("panel-group__content")]),
			role: e.collapsed || c.value.length > 1 ? "tabpanel" : "region",
			"aria-labelledby": `panel-tab-${e.group.id}-${n.id}`
		}, [I(R(yr), { runtime: R(r).errors }, {
			fallback: V(({ error: e, reset: t }) => [I(Mr, {
				detail: R(de)(e),
				title: R(b)("designer.designerShell.panelRenderFailed"),
				onRetry: t
			}, null, 8, [
				"detail",
				"title",
				"onRetry"
			])]),
			default: V(() => [(N(), H(Le(n.component)))]),
			_: 2
		}, 1032, ["runtime"])], 10, ad)), [[At, !u.value && l.value === n.id]])), 128))], 14, td)) : G("", !0)], 16, $u)) : G("", !0);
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
], fd = ["aria-label", "title"], pd = ["title"], md = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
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
		let t = X(), n = e, { commands: r, store: i } = Q(), { panel: a } = i(), o = L(() => n.column.groups.filter((e) => e.panelIds.some((e) => !!a.definitions[e]))), s = L(() => o.value.filter((e) => !e.collapsed)), c = L(() => s.value.some((e) => e.height === void 0 && !u(e))), l = L(() => s.value.every(u));
		function u(e) {
			return !n.sectionPreview && e.height === void 0 && o.value.length > 1 && e.panelIds.every((e) => {
				let t = a.definitions[e];
				return !t || t.sizing === "content";
			});
		}
		function d(e) {
			if (!n.collapsed) return e.collapsed ? "0 0 auto" : n.sectionPreview || s.value.length === 1 ? "1 0 0px" : e.height === void 0 ? u(e) ? l.value ? "1 1 auto" : "0 1 auto" : `${e.weight} 1 0px` : `${+!c.value} 1 ${e.height}px`;
		}
		function f(e) {
			n.interactions.startDrag(e, { columnId: n.column.id });
		}
		function p(e) {
			let t = e.clientX, r = n.width;
			n.interactions.startResize(e, (e) => {
				a.resizeColumn(n.column.id, r + t - e.clientX, n.collapsed);
			});
		}
		function m() {
			a.resizeColumn(n.column.id, n.collapsed ? 112 : 320, n.collapsed), a.persist();
		}
		function h(e, t) {
			let r = e.currentTarget, i = r.previousElementSibling?.getBoundingClientRect(), o = _(t);
			if (!i || !o) return;
			let s = Array.from(r.parentElement?.children ?? []).find((e) => e.getAttribute("data-dock-group") === o.id)?.getBoundingClientRect();
			if (!s) return;
			let c = e.clientY, l = Math.round(i.height + s.height), u = Math.min(120, Math.floor(i.height)), d = Math.min(120, Math.floor(s.height));
			n.interactions.startResize(e, (e) => {
				let r = i.height + e.clientY - c, s = Je(Math.round(r), u, l - d);
				a.resizeGroups(n.column.id, {
					[t.id]: s,
					[o.id]: l - s
				});
			});
		}
		function _(e) {
			let t = s.value.indexOf(e);
			return s.value[t + 1] ?? s.value[t - 1];
		}
		function v(e) {
			let t = _(e), r = { [e.id]: null };
			t && (r[t.id] = null), a.resizeGroups(n.column.id, r), a.persist();
		}
		function y(e) {
			let t = e.clientX, r = e.clientY, i = n.column.width, o = n.column.height;
			n.interactions.startResize(e, (e) => {
				a.resizeFloating(n.column.id, i + e.clientX - t, o + e.clientY - r);
			});
		}
		function x() {
			a.toggleColumn(n.column.id);
		}
		function S() {
			n.column.floating && a.bringToFront(n.column.id);
		}
		return (n, i) => o.value.length ? (N(), z("aside", le({
			key: 0,
			"data-test-part": "panel-column"
		}, n.$attrs, {
			"data-component": "panel-column",
			"data-floating": e.column.floating,
			class: ["relative flex flex-col shrink-0 min-h-0 h-full border-l border-edge bg-panel", [R(t)("panel-column"), {
				[R(t)("panel-column--collapsed")]: e.collapsed,
				[R(t)("panel-column--floating")]: e.column.floating
			}]],
			style: { width: `${e.width}px` },
			"data-dock-column": e.column.id,
			"data-dock-collapsed": e.collapsed,
			onPointerdownCapture: S
		}), [
			e.sectionPreview ? G("", !0) : (N(), z("div", {
				key: 0,
				"data-test-part": "panel-column__bar",
				class: g(["flex items-center shrink-0 bg-panel border-b border-edge cursor-move", [R(t)("panel-column__bar"), e.collapsed ? "h-4.5" : "h-10 px-2 gap-1"]]),
				onPointerdown: Y(f, ["self"])
			}, [
				K("div", {
					"data-test-part": "panel-column__grip",
					class: g(["flex items-center flex-1 h-full min-w-0 text-ink-dim pl-1.5", R(t)("panel-column__grip")]),
					title: R(b)("designer.panelDock.moveColumnTitle"),
					onPointerdown: f
				}, [e.collapsed ? (N(), H(Z, {
					key: 1,
					name: "drag",
					class: "h-3 w-3"
				})) : (N(), z(F, { key: 0 }, [I(Z, {
					name: "grid",
					class: "h-4 w-4 shrink-0 text-accent"
				}), K("span", ld, J(R(b)("designer.controlPanel.panelTitle")), 1)], 64))], 42, cd),
				e.collapsed ? G("", !0) : M((N(), H(pn, {
					key: 0,
					icon: "template",
					label: R(b)("designer.templateLibrary.menuItem"),
					onClick: i[0] ||= (e) => R(r).dispatch("file.templateLibrary")
				}, null, 8, ["label"])), [[At, R(r).has("file.templateLibrary")]]),
				K("button", {
					"data-component": "panel-column__toggle",
					class: g(["flex items-center justify-center shrink-0 cursor-pointer rounded-sm hover:bg-panel-3", [R(t)("panel-column__toggle"), e.collapsed ? "h-4.25 w-6.25" : "size-7 text-ink-dim"]]),
					type: "button",
					title: e.collapsed ? R(b)("designer.panelDock.expandColumnTitle") : R(b)("designer.panelDock.collapseColumnTitle"),
					"aria-label": e.collapsed ? R(b)("designer.panelDock.expandColumnTitle") : R(b)("designer.panelDock.collapseColumnTitle"),
					"aria-expanded": !e.collapsed,
					onClick: x
				}, [I(Z, {
					name: "chevron-right",
					class: g(["h-3 w-3", { "rotate-180": e.collapsed }])
				}, null, 8, ["class"]), I(Z, {
					name: "chevron-right",
					class: g(["-ml-2 h-3 w-3", { "rotate-180": e.collapsed }])
				}, null, 8, ["class"])], 10, ud)
			], 34)),
			K("div", {
				"data-component": "panel-column__groups",
				class: g(["flex flex-col flex-1 min-h-0 overflow-y-auto", [R(t)("panel-column__groups"), { "gap-0.5 bg-app p-1.5": !e.collapsed && !e.sectionPreview }]])
			}, [(N(!0), z(F, null, B(o.value, (n) => (N(), z(F, { key: n.id }, [I(od, {
				"data-content-sized": !e.collapsed && !n.collapsed && s.value.length > 1 && u(n) && !l.value,
				column: e.column,
				group: n,
				collapsed: e.collapsed,
				"icons-only": e.width < 76,
				interactions: e.interactions,
				class: g({ [R(t)("panel-column__content-sized")]: !e.collapsed && !n.collapsed && s.value.length > 1 && u(n) && !l.value }),
				style: P({ flex: d(n) })
			}, null, 8, [
				"data-content-sized",
				"column",
				"group",
				"collapsed",
				"icons-only",
				"interactions",
				"class",
				"style"
			]), !e.collapsed && !e.sectionPreview && !n.collapsed && s.value.length > 1 ? (N(), z("div", {
				key: 0,
				"data-test-part": "panel-column__row-resize",
				class: g(["flex h-1.5 shrink-0 cursor-row-resize touch-none items-center justify-center before:h-px before:w-6 before:rounded-full before:bg-edge-2 hover:bg-accent-soft hover:before:bg-accent", R(t)("panel-column__row-resize")]),
				role: "separator",
				"aria-orientation": "horizontal",
				"aria-label": R(b)("designer.panelDock.resizeGroupTitle"),
				title: R(b)("designer.panelDock.resizeGroupTitle"),
				onPointerdown: (e) => h(e, n),
				onDblclick: (e) => v(n)
			}, null, 42, dd)) : G("", !0)], 64))), 128))], 2),
			e.column.floating ? G("", !0) : (N(), z("div", {
				key: 1,
				class: g(["absolute [z-index:var(--z-index-panel-handle)] top-0 bottom-0 -left-0.75 w-1.5 cursor-col-resize hover:bg-accent", R(t)("panel-column__resize")]),
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": R(b)("designer.designerShell.resizePanelTitle"),
				title: R(b)("designer.designerShell.resizePanelTitle"),
				onPointerdown: p,
				onDblclick: m
			}, null, 42, fd)),
			e.column.floating && !e.collapsed && !e.sectionPreview ? (N(), z("div", {
				key: 2,
				"data-test-part": "panel-column__corner",
				class: g(["absolute right-0 bottom-0 w-3.5 h-3.5 [cursor:nwse-resize] [background:linear-gradient(135deg,_transparent_60%,_var(--color-edge-2)_60%)]", R(t)("panel-column__corner")]),
				title: R(b)("designer.panelDock.resizeFloatingTitle"),
				onPointerdown: y
			}, null, 42, pd)) : G("", !0)
		], 16, sd)) : G("", !0);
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
	let t = U(null);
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
		a(), r = Ht({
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
	return In(window, "pointerdown", u, { capture: !0 }), y(a), {
		cancel: a,
		captureClick: l,
		preview: t,
		startDrag: s,
		startResize: c
	};
}
var vd = ["data-insertion"], yd = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "panel-dock",
	setup(e) {
		let t = X(), n = Q().store().panel, r = k(jt, void 0), i = _d(Q().store()), { height: a, width: o } = vn(), s = L(() => {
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
		function c(e) {
			let t = e.collapsed ? e.railWidth : e.width, r = n.drag?.columnId === e.id ? n.drag.sectionHeight : void 0;
			return {
				height: e.collapsed ? "auto" : `${Math.min(r ?? e.height, a.value - 32)}px`,
				left: `${Math.max(0, Math.min(e.x, o.value - t))}px`,
				top: `${Math.max(0, Math.min(e.y, a.value - 180))}px`
			};
		}
		function l(e) {
			e.target instanceof Element && !e.target.closest("[data-panel-surface], [data-dock-tab]") && n.closePopout();
		}
		function u() {
			i.cancel(), n.closePopout();
		}
		return bn(L(() => n.drag ? "body, body * { cursor: grabbing !important; }" : "")), Tr([{
			run: u,
			shortcut: "Escape"
		}], { enabled: () => !!(n.drag || n.openGroupId) }), In(window, "pointerdown", l, { capture: !0 }), In(window, "blur", u), In(window, "resize", n.closePopout), In(window, "click", i.captureClick, { capture: !0 }), (e, a) => (N(), z("div", {
			class: g(["relative flex shrink-0 min-h-0 h-full [z-index:var(--z-index-panel-dock)] min-w-1.5", R(t)("panel-dock")]),
			"data-panel-workspace": ""
		}, [(N(!0), z(F, null, B(s.value, (e) => (N(), H(md, {
			key: e.column.id,
			column: e.column,
			collapsed: e.collapsed,
			width: e.width,
			interactions: R(i)
		}, null, 8, [
			"column",
			"collapsed",
			"width",
			"interactions"
		]))), 128)), (N(), H(S, { to: R(r)?.() ?? "body" }, [K("div", { class: g(["fixed pointer-events-none [inset:0] [z-index:var(--z-index-panel-float)]", R(t)("panel-dock__floating-layer")]) }, [(N(!0), z(F, null, B(R(n).floatingColumns, (e) => (N(), H(md, {
			key: e.id,
			"data-part": "panel-dock__floating",
			"data-dragging": R(n).drag?.columnId === e.id,
			class: g([R(t)("panel-dock__floating"), { [R(t)("panel-dock__floating--dragging")]: R(n).drag?.columnId === e.id }]),
			style: P(c(e)),
			column: e,
			collapsed: e.collapsed,
			width: e.collapsed ? e.railWidth : e.width,
			"section-preview": R(n).drag?.columnId === e.id && R(n).drag.sectionHeight !== void 0,
			interactions: R(i)
		}, null, 8, [
			"data-dragging",
			"class",
			"style",
			"column",
			"collapsed",
			"width",
			"section-preview",
			"interactions"
		]))), 128)), R(i).preview.value ? (N(), z("div", {
			key: 0,
			"data-component": "panel-dock__preview",
			"data-insertion": R(i).preview.value.insertion,
			class: g(["fixed pointer-events-none", [R(t)("panel-dock__preview"), { [R(t)("panel-dock__preview--insertion")]: R(i).preview.value.insertion }]]),
			style: P({
				left: `${R(i).preview.value.left}px`,
				top: `${R(i).preview.value.top}px`,
				width: `${R(i).preview.value.width}px`,
				height: `${R(i).preview.value.height}px`
			})
		}, null, 14, vd)) : G("", !0)], 2)], 8, ["to"]))], 2));
	}
}), [["__scopeId", "data-v-d301deed"]]), bd = ["title"], xd = /* @__PURE__ */ W({
	__name: "status-hints",
	setup(e) {
		let t = Q(), n = t.store(), r = L(() => Qe(n.view.activeTool, t.elements)), i = L(() => {
			for (let e of t.extensions.list("designer.tool.hint")) {
				let t = e.value();
				if (t !== void 0) return t;
			}
			if (r.value?.kind === "hand" || n.view.spacePanning) return b("designer.optionsBar.panHint");
			if (r.value?.kind === "element") {
				let e = r.value;
				return e.hints?.create ?? b(n.view.settings.clickToCreate ? "designer.optionsBar.continuousPlacementHint" : "designer.optionsBar.drawingHint", { toolName: t.elements.get(e.elementType ?? "")?.label ?? e.label });
			}
			return r.value?.kind === "select" ? a() : "";
		});
		function a() {
			let e = n.selection.nodes;
			if (e.length === 0) return "";
			if (e.every((e) => e.locked)) return b("designer.statusHints.lockedSelection");
			if (e.length > 1) return b("designer.statusHints.multipleSelection");
			let r = e[0], i = t.elements.get(r.type), a = Qe(`element:${r.type}`, t.elements)?.hints?.edit;
			if (a !== void 0 && r.visible && !n.view.settings.previewWithData) return a;
			let o = b(he(r) ? "designer.statusHints.pointSelection" : "designer.statusHints.selection");
			return i?.inlineEditable && i.inlineEditable.enabled?.(r) !== !1 && !n.view.settings.previewWithData ? `${o} ${b("designer.statusHints.inlineEdit")}` : o;
		}
		return (e, t) => i.value ? (N(), z("span", {
			key: 0,
			class: "min-w-0 truncate",
			title: i.value
		}, J(i.value), 9, bd)) : G("", !0);
	}
});
function Sd(e, t) {
	let n, r, i = 0, a = !1, o = !1, s = t.trackShift ? In(window, ["keydown", "keyup"], (e) => {
		e.key !== "Shift" || e.shiftKey === o || a || (o = e.shiftKey, n && (r = n, l()));
	}) : void 0, c = f(() => [
		e.view.zoom,
		e.view.scrollPos.left,
		e.view.scrollPos.top
	], async () => {
		await Dt(), !a && n && (r = n, l("drag.viewport"));
	}, { flush: "post" });
	function l(n = "drag.move") {
		i &&= (cancelAnimationFrame(i), 0);
		let s = r;
		if (r = void 0, s && !a) try {
			t.onMove?.(s, o);
		} catch (r) {
			Et(e).capture(r, {
				metadata: { tag: t.tag },
				source: n
			});
		}
	}
	function u() {
		l(), a = !0, c(), s?.();
	}
	return Ht({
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
function Cd(e, t) {
	return [...e.view.pageLayouts].reverse().find((e) => u({
		height: e.page.height,
		width: e.page.width,
		x: e.x,
		y: e.y
	}, t))?.page;
}
function wd(e, t, n) {
	let r = t.shiftKey;
	r || e.selection.clear();
	let i = r ? [...e.selection.ids] : [], a = t.currentTarget, o = e.view.zoom, s = Ge(e).contentMmFromClient(t.clientX, t.clientY, o), c = n, l, u = /* @__PURE__ */ new Set();
	Sd(e, {
		onEnd(t, n) {
			e.view.setMarquee(null), !n && !r && e.selection.clear(), c && e.scope.activate(c.id);
		},
		onMove(t) {
			let n = Ge(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom);
			if (c ||= Cd(e, n), !c) return;
			let a = e.view.originOf(c.id);
			if (!a) return;
			if (!l) {
				let t = ce(a, s);
				l = {
					x: Je(t.x, 0, c.width),
					y: Je(t.y, 0, c.height)
				};
				for (let t of e.element.getByPage(c.id, {
					locked: !1,
					visible: !0
				})) u.add(t.id);
			}
			let o = ce(a, n), d = Je(o.x, 0, c.width), f = Je(o.y, 0, c.height), p = {
				height: Math.abs(f - l.y),
				width: Math.abs(d - l.x),
				x: Math.min(l.x, d),
				y: Math.min(l.y, f)
			};
			e.view.setMarquee({
				pageId: c.id,
				rect: p
			});
			let m = (e.canvas.getPage(c.id) ?? c).elements.filter((e) => {
				if (!u.has(e.id)) return !1;
				if (he(e)) return Oe(e.points, p);
				let t = xt({
					height: e.height,
					width: e.width,
					x: e.x,
					y: e.y
				}, e.rotation);
				return A(p, t);
			}).map((e) => e.id);
			e.selection.set(r ? [.../* @__PURE__ */ new Set([...i, ...m])] : m);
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
}, Ed = /* @__PURE__ */ W({
	__name: "guides-drag-layer",
	setup(e) {
		let t = Q().store(), n = L(() => {
			let e = t.view.draggingGuide;
			if (!e || !t.view.settings.showGuides) return null;
			let n = t.view.getLayout(e.pageId), r = t.guide.get(e.pageId, e.guideId);
			return !r || !n ? null : {
				guide: r,
				layout: n
			};
		}), r = L(() => {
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
		return (e, t) => n.value ? (N(), z("div", Td, [K("div", {
			class: "absolute bg-guide/80",
			style: P(r.value)
		}, null, 4)])) : G("", !0);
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
		let t = x(e);
		r.push(t.x, t.x + t.width), i.push(t.y, t.y + t.height);
	}
	if (n.snapElements) for (let a of e.elements) {
		if (t.has(a.id) || !a.visible) continue;
		let e = j(a, n.elements);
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
function Nd({ hLines: e, vLines: t }, n) {
	return {
		h: e.filter((e) => fe(e) === n.y),
		v: t.filter((e) => fe(e) === n.x)
	};
}
function Pd(e, t, n, r) {
	let { h: i, v: a } = Od(t, n, r), o = kd([e.x], a, r.threshold), s = kd([e.y], i, r.threshold);
	return {
		hLines: s ? [s.line] : [],
		vLines: o ? [o.line] : [],
		x: fe(e.x + (o?.delta ?? Ad(e.x, r))),
		y: fe(e.y + (s?.delta ?? Ad(e.y, r)))
	};
}
function Fd(e, t) {
	let n = /* @__PURE__ */ new Set();
	function r(r) {
		return Pd(r, e.canvas.getPage(t.id) ?? t, n, {
			elements: te(e),
			gridSize: e.view.settings.gridSize,
			snapElements: e.view.settings.snapToElements,
			snapGrid: e.view.settings.snapToGrid,
			snapGuides: e.view.settings.snapToGuides,
			snapMargins: e.view.settings.snapToMargins,
			threshold: Dd(e.view.zoom)
		});
	}
	function i(n, i) {
		let o = r(a(n)), s = a(o), c = i ? i(s) : s;
		return e.view.setSnapLines({
			...Nd(o, c),
			pageId: t.id
		}), c;
	}
	function a(e) {
		return {
			x: Je(e.x, 0, t.width),
			y: Je(e.y, 0, t.height)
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
function Id(e, t, n, r, i) {
	let a = i.elements, o = a.getCreatable(n);
	if (!o) return;
	let s = t.currentTarget, c = e.view.originOf(r.id);
	if (!c) return;
	let l = (e) => ce(c, e), u = e.view.zoom, d = Ge(e).contentMmFromClient(t.clientX, t.clientY, u), { clearSnapLines: f, snapEnd: p, snapPoint: m } = Fd(e, r), h = m({
		x: Je(l(d).x, 0, r.width),
		y: Je(l(d).y, 0, r.height)
	}), g = Je(h.x, 0, r.width), _ = Je(h.y, 0, r.height), v = {
		x: g,
		y: _
	}, y = !1, b = () => {};
	function x() {
		y = !0, b(), f(), e.element.cancelDraft();
	}
	function S(t) {
		let r = Sd(e, t);
		function o() {
			a.getCreatable(n) || (y = !0, r.cancel());
		}
		b = i.events.on("elements:changed", o), o();
	}
	let C = o.pointBased;
	if (C) {
		let i = (t) => {
			e.element.draftElement || e.element.setDraft(e.element.createToolElement(n), r.id);
			let i = e.element.draftElement;
			i && e.element.updateDraft(it(i, t));
		};
		S({
			onCancel: x,
			onEnd(t, r) {
				if (b(), !y) {
					if (f(), !r) {
						if (!e.view.settings.clickToCreate) return;
						let t = {
							x: g + o.defaultSize.width,
							y: _
						};
						i(C.createPoints(v, t));
					}
					e.element.commitDraft() && ft(e, n);
				}
			},
			onMove(t, n) {
				if (y) return;
				let r = Ge(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), a = p(l(r), (t) => n ? Ot(v, t) : Re(v, t, Dd(e.view.zoom)));
				i(C.createPoints(v, a));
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
	let w = (t, i, a, o) => {
		if (e.element.draftElement) e.element.updateDraft({
			height: fe(Math.max(o, 1)),
			width: fe(Math.max(a, 1)),
			x: fe(t),
			y: fe(i)
		});
		else {
			let s = e.element.createToolElement(n);
			Object.assign(s, {
				height: fe(Math.max(o, 1)),
				width: fe(Math.max(a, 1)),
				x: fe(t),
				y: fe(i)
			}), e.element.setDraft(s, r.id);
		}
	};
	S({
		onCancel: x,
		onEnd(t, i) {
			if (b(), !y) {
				if (f(), !i) {
					if (!e.view.settings.clickToCreate) return;
					let t = e.element.createToolElement(n);
					t.x = fe(Je(g - t.width / 2, 0, Math.max(0, r.width - t.width))), t.y = fe(Je(_ - t.height / 2, 0, Math.max(0, r.height - t.height))), e.element.setDraft(t, r.id);
				}
				e.element.commitDraft(i ? v : void 0) && ft(e, n);
			}
		},
		onMove(t) {
			if (y) return;
			let n = Ge(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), r = p(l(n));
			w(Math.min(g, r.x), Math.min(_, r.y), Math.abs(r.x - g), Math.abs(r.y - _));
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
function Ld(e, t) {
	let n = new Map(t.elements.map((e) => [e.id, Tt(e)])), r = /* @__PURE__ */ new Set();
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
function Rd(e, t, n, r, i = {}) {
	let a = t.shiftKey, o = e.selection.has(n), s = i.selectKeyObject !== !1 && o && !a && !t.altKey && e.selection.ids.length > 1;
	o || e.selection.set([n], a && e.selection.ids.length > 0);
	let c = t.currentTarget, l = Ge(e).contentMmFromClient(t.clientX, t.clientY, e.view.zoom), u = e.selection.unlockedNodes, d = u.map((e) => ({
		geometry: Tt(e),
		id: e.id
	}));
	if (d.length === 0) return;
	let f = d, p = te(e), m = f.map((e) => e.id), h = new Map((e.canvas.getPage(r.id) ?? r).elements.map((e) => [e.id, e])), g = [], _ = re(u.map((e) => h.get(e.id) ?? e), p);
	if (!_) return;
	let v = new Set(d.map((e) => e.id)), y = Ld(e, r);
	function b(t, n) {
		if (g.length > 0 && !t.event.altKey) {
			let t = g.flatMap((t, n) => {
				let r = e.element.get(t), i = f[n];
				return !r || !i ? [] : [{
					id: i.id,
					patch: Tt(r)
				}];
			});
			e.element.removeIds(g, { transient: !0 }), y(t), e.selection.set(m);
		}
		n && (e.view.setSnapLines({
			h: [],
			pageId: "",
			v: []
		}), e.history.commit());
	}
	Sd(e, {
		onCancel: b,
		onEnd(t, r) {
			b(t, r), !r && s && (e.selection.setKeyId(n), e.view.updateAlignPanel({ target: "key" })), r || i.onClick?.();
		},
		onMove(t) {
			if (t.event.altKey && g.length === 0) {
				y(f.map(({ geometry: e, id: t }) => ({
					id: t,
					patch: e
				}))), e.element.duplicate(m, 0, { transient: !0 }), g = [...e.selection.ids], d = g.flatMap((e, t) => {
					let n = f[t];
					return n ? [{
						geometry: n.geometry,
						id: e
					}] : [];
				});
				for (let e of g) v.add(e);
				y = Ld(e, r);
			}
			let n = Ge(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), i = n.x - t.startPoint.x, a = n.y - t.startPoint.y, o = {
				height: _.height,
				width: _.width,
				x: _.x + i,
				y: _.y + a
			}, s = jd(o, e.canvas.getPage(r.id) ?? r, v, {
				elements: p,
				gridSize: e.view.settings.gridSize,
				snapElements: e.view.settings.snapToElements,
				snapGrid: e.view.settings.snapToGrid,
				snapGuides: e.view.settings.snapToGuides,
				snapMargins: e.view.settings.snapToMargins,
				threshold: Dd(e.view.zoom)
			}), c = i + s.dx, l = a + s.dy;
			y(d.map((e) => ({
				id: e.id,
				patch: we(e.geometry, c, l)
			})));
			let u = e.canvas.getPage(r.id), h = re(e.selection.unlockedNodes.map((e) => u?.elements.find((t) => t.id === e.id) ?? e), p);
			e.view.setSnapLines({
				h: h && Math.abs(h.y - (o.y + s.dy)) < .02 ? s.hLines : [],
				pageId: r.id,
				v: h && Math.abs(h.x - (o.x + s.dx)) < .02 ? s.vLines : []
			});
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: l,
		tag: "move",
		target: c,
		threshold: 2
	});
}
async function zd(e, t, n, r) {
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
function Bd(e, t, n = 0) {
	return {
		transform: `scale(${e / O}) translateY(calc(-100% - ${n}px))`,
		transformOrigin: `top ${t}`
	};
}
var Vd = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "variable-text-canvas-editor",
	props: /*@__PURE__*/ D({
		elementId: {},
		pxPerMm: {}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["leave"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		kt((e) => ({ v2d9a6893: c.value }));
		let r = X(), i = n, a = e, o = wt(e, "modelValue"), s = U(), c = L(() => O / a.pxPerMm);
		function l(e) {
			s.value?.focusEnd(e);
		}
		return t({ focusEnd: l }), (t, n) => (N(), H(er, {
			ref_key: "fieldRef",
			ref: s,
			modelValue: o.value,
			"onUpdate:modelValue": n[0] ||= (e) => o.value = e,
			"data-part": "variable-text-canvas-editor",
			"actions-style": R(Bd)(e.pxPerMm, "right"),
			class: g(R(r)("variable-text-canvas-editor")),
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
}), [["__scopeId", "data-v-d0491834"]]), Hd = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "inline-text-editor",
	props: /*@__PURE__*/ D({
		editPoint: {},
		elementId: {},
		pxPerMm: {},
		variableText: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["leave"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, r = t, i = wt(e, "modelValue"), a = U(), o = U();
		function s() {
			let e = a.value?.$el.querySelector("textarea");
			if (e) {
				e.focus({ preventScroll: !0 });
				let t = e.value.length;
				e.setSelectionRange(t, t), e.scrollTop = e.scrollHeight;
			} else o.value?.focusEnd(n.editPoint);
		}
		return E(s), (t, n) => {
			let s = Lt;
			return e.variableText ? (N(), H(Vd, {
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
			])) : M((N(), H(s, {
				key: 1,
				ref_key: "textareaRef",
				ref: a,
				modelValue: i.value,
				"onUpdate:modelValue": n[2] ||= (e) => i.value = e,
				class: "absolute inset-0 h-full w-full",
				spellcheck: "false",
				onBlur: n[3] ||= (e) => r("leave")
			}, null, 8, ["modelValue"])), [[R(Sr), { spellcheck: "false" }]]);
		};
	}
}), [["__scopeId", "data-v-0b762b76"]]);
function Ud(e, t) {
	let n = {
		height: `${e.height * t}px`,
		left: "0px",
		top: "0px",
		transform: `translate3d(${e.x * t}px, ${e.y * t}px, 0)`,
		width: `${e.width * t}px`
	};
	return e.rotation && (n.transform += ` rotate(${e.rotation}deg)`), n;
}
var Wd = [
	"data-element-id",
	"data-draft-frame",
	"data-interaction-disabled"
], Gd = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "element-renderer",
	props: {
		index: {},
		isDraft: { type: Boolean },
		node: {},
		page: {},
		pxPerMm: {},
		readOnly: { type: Boolean }
	},
	setup(t) {
		let n = X(), r = t, i = Q(), a = i.store(), o = Wn(() => r.node.type), s = L(() => o.value?.previewComponent), c = L(() => a.selection.editingId === r.node.id), l = L(() => Array.isArray(r.node.points) && r.node.points.length > 0), u = L(() => !r.node.locked && !r.isDraft && !r.readOnly && (a.view.activeTool === "select" || a.selection.has(r.node.id) || e(a.view.activeTool, r.node.type, a.view.settings.previewWithData, i.elements))), d = L(() => u.value && a.selection.hoverId === r.node.id && a.view.activeTool === "select"), p = L(() => a.selection.has(r.node.id)), m = xn((e) => {
			let t = ee(r.node, e);
			return {
				height: `${t.height * r.pxPerMm}px`,
				left: `${(t.x - r.node.x) * r.pxPerMm}px`,
				top: `${(t.y - r.node.y) * r.pxPerMm}px`,
				width: `${t.width * r.pxPerMm}px`
			};
		}), h = L(() => {
			let e = {
				...Ud(r.node, r.pxPerMm),
				zIndex: r.isDraft ? "var(--z-index-canvas-draft)" : String(r.index + 1)
			};
			return r.node.opacity < 1 && (e.opacity = String(r.node.opacity)), e;
		}), _ = L(() => {
			let e = [];
			return r.isDraft && !l.value && e.push(n("element-draft-frame")), u.value ? l.value ? e.push("pointer-events-none") : e.push(a.view.activeTool === "hand" ? "cursor-grab" : "cursor-move") : e.push(n("element-interaction-disabled"), "pointer-events-none"), e;
		}), v = U(), y = U(""), x = U(), S = "", C, w = L(() => ({
			...o.value?.inlineEditable?.style?.(r.node, r.pxPerMm),
			background: "transparent"
		}));
		function T(e) {
			u.value && e.button === 0 && !c.value && a.view.activeTool !== "hand" && (e.stopPropagation(), a.scope.activate(r.page.id), Rd(a, e, r.node.id, r.page));
		}
		function E(t) {
			u.value && (a.view.activeTool === "select" || e(a.view.activeTool, r.node.type, a.view.settings.previewWithData, i.elements)) && o.value?.inlineEditable && !a.view.settings.previewWithData && A({
				clientX: t.clientX,
				clientY: t.clientY
			});
		}
		function D(e) {
			u.value && (a.selection.has(r.node.id) || a.selection.set([r.node.id]), a.scope.activate(r.page.id), a.ui.openContextMenu(e.clientX, e.clientY, M()));
		}
		function O() {
			u.value && a.view.activeTool === "select" && a.selection.setHoverId(r.node.id);
		}
		function k() {
			a.selection.hoverId === r.node.id && a.selection.setHoverId(null);
		}
		function A(e) {
			let t = o.value?.inlineEditable, n = a.element.get(r.node.id);
			t && n && t.enabled?.(n) !== !1 && (C = n, x.value = e, S = t.read(n), y.value = S, a.selection.setEditingId(r.node.id));
		}
		function j() {
			C = void 0, y.value = S, a.selection.setEditingId(null);
		}
		function te() {
			let e = C;
			if (C = void 0, !e || a.element.get(e.id) !== e) return;
			let t = y.value;
			if (t === S) return;
			let n = o.value?.inlineEditable;
			n && a.element.update(e.id, n.write(e, t));
		}
		function ne() {
			te(), c.value && a.selection.setEditingId(null);
		}
		function M() {
			function e(e, ...t) {
				i.commands.dispatch(e, ...t);
			}
			let t = a.selection.ids.length > 1 ? [Yn(), ...Kt(i.commands, [{
				args: [r.node.id],
				id: "element.setKeyObject"
			}, "element.clearKeyObject"], e)] : [];
			return [
				...Kt(i.commands, [
					"element.openSettings",
					"edit.copy",
					"edit.cut",
					"edit.delete"
				], e),
				...t,
				Yn(),
				...re(),
				Yn(),
				...Kt(i.commands, [
					"element.bringFront",
					"element.bringForward",
					"element.sendBackward",
					"element.sendBack"
				], e),
				Yn(),
				...Kt(i.commands, [
					"element.toggleLock",
					"element.toggleVisibility",
					"edit.duplicate"
				], e)
			];
		}
		function re() {
			function e(e, ...t) {
				i.commands.dispatch(e, ...t);
			}
			let t = a.followBlock.selected;
			if (t) return Kt(i.commands, [{
				args: [t.id],
				id: "data.editFollow"
			}, { id: "data.removeFollowMembers" }], e);
			if (a.followBlock.getByElements(a.selection.ids).length > 0) return Kt(i.commands, ["data.removeFollowMembers", "data.joinFollow"], e);
			let n = a.repeatGroup.selected;
			if (n) return Kt(i.commands, [{
				args: [n.id],
				id: "data.editRepeatGroup",
				label: b("designer.elementRenderer.repeatGroupSettingsLabel", { groupName: n.name })
			}, {
				args: [n.id],
				id: "data.removeRepeatGroup"
			}], e);
			let r = a.repeatGroup.getByElements(a.selection.ids)[0];
			return r && a.selection.ids.length === 1 ? Kt(i.commands, [{
				args: [r.id],
				id: "data.editRepeatGroup",
				label: b("designer.elementRenderer.memberGroupSettingsLabel", { groupName: r.name })
			}, {
				args: [r.id],
				id: "data.removeRepeatGroup"
			}], e) : Kt(i.commands, [
				"data.createRepeat",
				"data.createFollow",
				"data.joinFollow"
			], e);
		}
		return Tr([{
			run: j,
			shortcut: "Escape"
		}, {
			run: ne,
			shortcut: "Ctrl+Enter"
		}], {
			enabled: c,
			isolate: !0,
			target: v
		}), f(c, (e) => {
			e ? A() : te();
		}), (e, r) => t.node.visible ? (N(), z("div", {
			key: 0,
			"data-element-id": t.node.id,
			"data-component": "element-renderer",
			"data-draft-frame": t.isDraft && !l.value,
			"data-interaction-disabled": !u.value,
			class: g(["absolute", _.value]),
			style: P(h.value),
			onPointerdown: T,
			onDblclick: Y(E, ["stop"]),
			onContextmenu: Y(D, ["stop", "prevent"]),
			onPointerenter: O,
			onPointerleave: k
		}, [
			s.value && !c.value ? (N(), H(Le(s.value), {
				key: 0,
				node: t.node,
				page: t.page,
				"px-per-mm": t.pxPerMm,
				hovered: d.value,
				selected: p.value
			}, null, 8, [
				"node",
				"page",
				"px-per-mm",
				"hovered",
				"selected"
			])) : G("", !0),
			c.value ? (N(), z("div", {
				key: 1,
				ref_key: "editHostRef",
				ref: v,
				class: "absolute inset-0",
				onPointerdown: r[1] ||= Y(() => {}, ["stop"]),
				onDblclick: r[2] ||= Y(() => {}, ["stop"])
			}, [I(Hd, {
				modelValue: y.value,
				"onUpdate:modelValue": r[0] ||= (e) => y.value = e,
				"edit-point": x.value,
				"element-id": t.node.id,
				"variable-text": R(o)?.inlineEditable?.variableText,
				"px-per-mm": t.pxPerMm,
				style: P(w.value),
				onLeave: ne
			}, null, 8, [
				"modelValue",
				"edit-point",
				"element-id",
				"variable-text",
				"px-per-mm",
				"style"
			])], 544)) : G("", !0),
			d.value && !l.value && !p.value ? (N(), z("div", {
				key: 2,
				"data-test-part": "element-renderer__hover",
				class: g(["pointer-events-none absolute outline outline-1 outline-accent/60 -outline-offset-1", R(n)("element-renderer__hover")]),
				style: P(R(m))
			}, null, 6)) : G("", !0)
		], 46, Wd)) : G("", !0);
	}
}), [["__scopeId", "data-v-8727bf5f"]]);
function Kd(e, t) {
	return {
		left: `${e.x * t}px`,
		top: `${e.y * t}px`,
		...Bd(t, "left", 2)
	};
}
var qd = [
	"title",
	"onPointerdown",
	"onContextmenu"
], Jd = { class: "min-w-0 truncate whitespace-nowrap" }, Yd = /* @__PURE__ */ W({
	__name: "follow-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = xn((e) => r.store().followBlock.getByPage(n.page.id).map((t) => ({
			block: t,
			bounds: re(n.page.elements.filter((e) => t.elementIds.includes(e.id)), e)
		})));
		function a(e) {
			let t = v(r.store().document.data, e.pageId, e.target), i = new Set(t?.elementIds ?? []);
			return n.page.elements.filter((e) => i.has(e.id));
		}
		function o(e) {
			return v(r.store().document.data, e.pageId, e.target)?.name ?? b("designer.followBlock.missingTarget");
		}
		function s(e) {
			return e.elementIds.some((e) => r.store().selection.has(e));
		}
		function c(e) {
			function t(e, ...t) {
				r.commands.dispatch(e, ...t);
			}
			return Kt(r.commands, [{
				args: [e.id],
				id: "data.editFollow",
				label: b("designer.followBlock.groupSettingsTitle")
			}, {
				args: [e.id],
				id: "data.removeFollow",
				label: b("designer.followBlock.cancelGroupTitle")
			}], t);
		}
		function l(e, t) {
			e.preventDefault(), e.stopPropagation(), r.store().ui.openContextMenu(e.clientX, e.clientY, c(t));
		}
		function u(e, t) {
			if (e.button !== 0 || r.store().view.activeTool !== "select") return;
			let i = r.store();
			if (i.element.getMany(t.elementIds).some((e) => e.locked)) return;
			i.scope.activate(n.page.id), i.selection.set([...t.elementIds]);
			let a = t.elementIds[0];
			a && Rd(i, e, a, n.page, { selectKeyObject: !1 });
		}
		return (n, r) => (N(!0), z(F, null, B(R(i), ({ block: n, bounds: i }) => (N(), z(F, { key: n.id }, [
			i ? (N(), z("div", {
				key: 0,
				class: g(["pointer-events-none absolute border-dashed", [R(t)("follow-overlay__bounds"), s(n) ? "z-canvas-selection-member border-2 border-accent" : "z-canvas-repeat border border-follow/60"]]),
				style: P({
					left: `${i.x * e.pxPerMm}px`,
					top: `${i.y * e.pxPerMm}px`,
					width: `${i.width * e.pxPerMm}px`,
					height: `${i.height * e.pxPerMm}px`
				})
			}, null, 6)) : G("", !0),
			(N(!0), z(F, null, B(s(n) ? a(n) : [], (t) => (N(), z("div", {
				key: t.id,
				class: "pointer-events-none absolute z-canvas-repeat outline outline-2 outline-warning",
				style: P({
					left: `${t.x * e.pxPerMm}px`,
					top: `${t.y * e.pxPerMm}px`,
					width: `${t.width * e.pxPerMm}px`,
					height: `${t.height * e.pxPerMm}px`,
					transform: `rotate(${t.rotation}deg)`
				})
			}, null, 4))), 128)),
			i ? (N(), z("div", {
				key: 1,
				class: g(["cursor-move absolute z-canvas-repeat-label flex h-4.5 max-w-90 items-center gap-1 rounded-sm bg-follow px-1.5 text-caption text-on-follow", R(t)("follow-overlay__badge")]),
				style: P(R(Kd)(i, e.pxPerMm)),
				title: `${n.name} · ${R(b)("designer.followBlock.targetBadge", { name: o(n) })} — ${R(b)("designer.followBlock.selectGroupTitle")}`,
				onPointerdown: Y((e) => u(e, n), ["stop"]),
				onClick: r[0] ||= Y(() => {}, ["stop"]),
				onContextmenu: Y((e) => l(e, n), ["stop", "prevent"])
			}, [I(Z, {
				name: "link",
				class: "h-3 w-3 shrink-0"
			}), K("span", Jd, J(R(b)("designer.followBlock.groupBadge", {
				group: n.name,
				target: o(n)
			})), 1)], 46, qd)) : G("", !0)
		], 64))), 128));
	}
});
function Xd(e, t, n, r, i = {}) {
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
			o && (o.position < 0 || o.position > l) ? e.guide.remove(n.id, r.id, { transient: !0 }) : o && e.guide.move(n.id, r.id, Je(o.position, 0, l), { transient: !0 }), e.history.commit();
		},
		onMove(t) {
			let i = Ge(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), a = ce(o, i), s = c ? a.y : a.x;
			t.event.shiftKey && e.view.settings.gridSize > 0 && (s = Math.round(s / e.view.settings.gridSize) * e.view.settings.gridSize), e.guide.move(n.id, r.id, s, { transient: !0 });
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: Ge(e).contentMmFromClient(t.clientX, t.clientY, s),
		tag: "guide",
		target: a,
		threshold: 1
	});
}
var Zd = {
	key: 0,
	class: "pointer-events-none absolute inset-0 z-canvas-guide overflow-hidden"
}, Qd = [
	"data-guide-id",
	"title",
	"onPointerdown",
	"onDblclick",
	"onContextmenu"
], $d = /* @__PURE__ */ W({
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
		function a(e, r) {
			n.view.activeTool === "hand" || n.view.settings.guidesLocked || e.button === 0 && (e.preventDefault(), e.stopPropagation(), n.scope.activate(t.page.id), n.selection.selectGuide(r.id), Xd(n, e, t.page, r));
		}
		function o(e) {
			c("guide.edit", t.page.id, e.id);
		}
		function s(e, i) {
			n.view.settings.guidesLocked || (e.preventDefault(), e.stopPropagation(), n.scope.activate(t.page.id), n.selection.selectGuide(i.id), n.ui.openContextMenu(e.clientX, e.clientY, Kt(r, [{
				args: [t.page.id, i.id],
				id: "guide.edit"
			}, {
				args: [t.page.id, i.id],
				id: "guide.delete"
			}], c)));
		}
		function c(e, ...t) {
			r.dispatch(e, ...t);
		}
		function l(e) {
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
		function u(e) {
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
		return (t, r) => R(n).view.settings.showGuides ? (N(), z("div", Zd, [(N(!0), z(F, null, B(e.page.guides, (e) => (N(), z("div", {
			key: e.id,
			"data-guide-id": e.id,
			class: g(["pointer-events-auto absolute", i(e)]),
			style: P(l(e)),
			title: R(n).view.settings.guidesLocked ? R(b)("designer.guidesLayer.lockedHint") : R(b)("designer.guidesLayer.interactionHint"),
			onPointerdown: (t) => a(t, e),
			onDblclick: (t) => o(e),
			onContextmenu: (t) => s(t, e)
		}, [K("div", {
			class: g(["absolute", R(n).selection.selectedGuideId === e.id ? "bg-accent" : "bg-guide/80"]),
			style: P(u(e))
		}, null, 6)], 46, Qd))), 128))])) : G("", !0);
	}
}), ef = /* @__PURE__ */ W({
	__name: "marquee-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = Q().store(), r = L(() => {
			let e = n.view.marquee;
			return e && e.pageId === t.page.id ? e.rect : null;
		});
		return (t, n) => r.value ? (N(), z("div", {
			key: 0,
			class: "pointer-events-none absolute z-canvas-marquee border border-accent bg-accent/10",
			style: P({
				left: `${r.value.x * e.pxPerMm}px`,
				top: `${r.value.y * e.pxPerMm}px`,
				width: `${r.value.width * e.pxPerMm}px`,
				height: `${r.value.height * e.pxPerMm}px`
			})
		}, null, 4)) : G("", !0);
	}
}), tf = [
	"data-selected",
	"title",
	"onPointerdown",
	"onClick"
], nf = { class: "max-w-40 truncate" }, rf = /* @__PURE__ */ W({
	__name: "repeat-overlay",
	props: {
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q().store(), i = xn((e) => r.repeatGroup.getByPage(n.page.id).map((t) => ({
			bounds: re(r.repeatGroup.getMembers(t.id), e),
			group: t
		})));
		function a(e) {
			return e ? {
				height: `${e.height * n.pxPerMm}px`,
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				width: `${e.width * n.pxPerMm}px`
			} : { display: "none" };
		}
		function o(e) {
			return e ? Kd(e, n.pxPerMm) : { display: "none" };
		}
		function s(e) {
			return r.repeatGroup.selected?.id === e.id;
		}
		function c(e) {
			r.selection.set([...e.elementIds]);
		}
		function l(e, t) {
			if (e.button !== 0 || r.view.activeTool !== "select" || r.repeatGroup.getMembers(t.id).some((e) => e.locked)) return;
			r.scope.activate(n.page.id), r.selection.set([...t.elementIds]);
			let i = t.elementIds[0];
			i && Rd(r, e, i, n.page, { selectKeyObject: !1 });
		}
		return (e, n) => (N(!0), z(F, null, B(R(i), ({ bounds: e, group: n }) => (N(), z(F, { key: n.id }, [K("div", {
			class: g(["pointer-events-none absolute z-canvas-repeat rounded-sm border border-dashed", s(n) ? "border-accent bg-accent/5" : "border-accent/40"]),
			style: P(a(e))
		}, null, 6), K("button", {
			"data-component": "repeat-overlay__label",
			"data-selected": s(n),
			type: "button",
			class: g(["absolute z-canvas-repeat-label flex h-4.5 cursor-move items-center gap-1 rounded-sm px-1.5 text-caption shadow-sm", [R(t)("repeat-overlay__label"), s(n) ? "repeat-overlay__label--selected bg-accent text-on-accent" : "bg-accent/85 text-on-accent hover:bg-accent"]]),
			style: P(o(e)),
			title: R(b)("designer.repeatOverlay.moveMembersTitle"),
			onPointerdown: Y((e) => l(e, n), ["stop"]),
			onClick: Y((e) => c(n), ["stop"])
		}, [
			I(Z, {
				name: "loop",
				class: "h-3 w-3"
			}),
			K("span", nf, J(n.name), 1),
			K("span", {
				"data-component": "repeat-overlay__collection",
				class: g(["max-w-30 truncate opacity-80", R(t)("repeat-overlay__collection")])
			}, J(n.collection || R(b)("designer.repeatOverlay.unboundCollection")), 3)
		], 46, tf)], 64))), 128));
	}
});
function af(e, t, n, r, i) {
	let a = e.element.find(n), o = a?.node.points;
	if (!a || a.node.locked || !o) return;
	let s = a.node, c = t.currentTarget, l = e.view.originOf(i.id);
	if (!l) return;
	let u = e.view.zoom, d = Ge(e).contentMmFromClient(t.clientX, t.clientY, u), f = o.map((e) => ({
		x: e.x,
		y: e.y
	})), p = Ld(e, i), m = f[+(r === 0)] ?? f[r], h = /* @__PURE__ */ new Set([n]), g = {
		elements: te(e),
		gridSize: e.view.settings.gridSize,
		snapElements: e.view.settings.snapToElements,
		snapGrid: e.view.settings.snapToGrid,
		snapGuides: e.view.settings.snapToGuides,
		snapMargins: e.view.settings.snapToMargins,
		get threshold() {
			return Dd(e.view.zoom);
		}
	}, _ = (e) => f.map((t, n) => n === r ? e : t);
	Sd(e, {
		onEnd(t, n) {
			e.view.setSnapLines({
				h: [],
				pageId: "",
				v: []
			}), n && e.history.commit();
		},
		onMove(t, r) {
			let a = Ge(e).contentMmFromClient(t.event.clientX, t.event.clientY, e.view.zoom), o = Pd(ce(l, a), e.canvas.getPage(i.id) ?? i, h, g), c = r && m ? Ot(m, o) : o, u = p([{
				id: n,
				patch: it(s, _(c))
			}]).some((e) => e.id === n);
			e.view.setSnapLines({
				...u ? {
					h: [],
					v: []
				} : Nd(o, c),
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
function of(e, t, n) {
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
			height: fe(s.height),
			width: fe(s.width),
			x: fe(s.x),
			y: fe(s.y)
		},
		vLines: o.vLines
	};
}
function sf(e, t) {
	let n = ve(e), r = ve(t), i = dt({
		x: n.x - r.x,
		y: n.y - r.y
	}, -e.rotation), a = t.width / e.width, o = t.height / e.height;
	function s(n) {
		let r = ve(n), s = n.width / a, c = n.height / o, l = dt({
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
function cf(e, t) {
	let n = a(e, t.elements), r = (t.elements ?? ge).get(e.type), i = o(e, t.elements), s = i === e ? void 0 : sf(e, i), c = s?.widthFactor ?? 1, l = s?.heightFactor ?? 1, u = r?.aspectRatio && r.aspectRatio * c / l, d = {
		height: n.height * l,
		width: n.width * c
	};
	return function(n, a, o = t.keepRatio) {
		let f = Ve(i, e.rotation, t.handle, n, a, {
			aspectRatio: u,
			keepRatio: o,
			minHeight: d.height,
			minWidth: d.width
		}), p = e.rotation === 0 ? of(f, t, d) : {
			hasVerticalSnap: !1,
			hLines: [],
			rect: f,
			vLines: []
		};
		if (e.rotation === 0 && lt[t.handle].v === 1 && !u && !o && !p.hasVerticalSnap && r?.snapResizeHeight) {
			let n = t.snap.threshold, i = r.snapResizeHeight({
				height: f.height / l,
				node: e,
				page: t.page,
				threshold: n,
				width: p.rect.width / c
			});
			if (i !== void 0) {
				let e = fe(i) * l;
				Number.isFinite(e) && e >= d.height && Math.abs(e - f.height) <= n && (p.rect.height = e);
			}
		}
		if ((u || o) && e.rotation === 0) {
			let e = lt[t.handle];
			p.rect = Ve(i, 0, t.handle, {
				x: a.x + e.u * (p.rect.width - i.width),
				y: a.y + e.v * (p.rect.height - i.height)
			}, a, {
				aspectRatio: u,
				keepRatio: o,
				minHeight: d.height,
				minWidth: d.width
			});
		}
		let m = s?.toNodeRect(p.rect) ?? p.rect, h = pt(e, { ...m }, t.elements), g = lt[t.handle];
		if (s) {
			let t = (h.width ?? m.width) - m.width, n = (h.height ?? m.height) - m.height, r = dt({
				x: g.u * t * c / 2,
				y: g.v * n * l / 2
			}, e.rotation), i = s.toNodeRect({
				height: p.rect.height + n * l,
				width: p.rect.width + t * c,
				x: p.rect.x + r.x - t * c / 2,
				y: p.rect.y + r.y - n * l / 2
			});
			h.x = i.x, h.y = i.y;
		} else if (g.v === -1 && typeof h.height == "number") {
			let t = h.height - m.height, n = dt({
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
function lf(e, t) {
	let n = re(e, t.elements);
	if (!n) return;
	let r = lt[t.handle], i = {
		x: n.x + (1 - r.u) / 2 * n.width,
		y: n.y + (1 - r.v) / 2 * n.height
	}, a = df(e, t.elements);
	return function(r, o, s = t.keepRatio) {
		let c = of(Ve(n, 0, t.handle, r, o, { minSize: 2 }), t, {
			height: 2,
			width: 2
		}), l = uf(c.rect.width, n.width, a.x), u = uf(c.rect.height, n.height, a.y);
		if (s) {
			let e = Math.max(l, u);
			l = Math.max(e, a.x), u = Math.max(e, a.y);
		}
		return {
			hLines: c.hLines,
			patches: e.map((e) => ({
				id: e.id,
				patch: pt(e, oe(e, i, l, u), t.elements)
			})),
			vLines: c.vLines
		};
	};
}
function uf(e, t, n) {
	return Math.max(t > 0 ? e / t : 1, n);
}
function df(e, t = ge) {
	let n = 0, r = 0;
	for (let i of e) {
		let e = a(i, t);
		n = Math.max(n, i.width > 0 ? e.width / i.width : 0), r = Math.max(r, i.height > 0 ? e.height / i.height : 0);
	}
	return {
		x: n,
		y: r
	};
}
function ff(e, t) {
	let n = e.map((e) => ({
		...e,
		...Tt(e)
	}));
	return n.length === 1 ? cf(n[0], t) : lf(n, t);
}
function pf(e, t, n, r) {
	return mf(t, e.event.clientX, e.event.clientY, n, r);
}
function mf(e, t, n, r, i) {
	let a = Ge(e).contentMmFromClient(t, n, i);
	return ce(r, a);
}
function hf(e, t, n, r) {
	let i = e.canvas.getPage(r.id) ?? r, a = new Map(i.elements.map((e) => [e.id, e])), o = e.selection.unlockedNodes.map((e) => a.get(e.id) ?? e), s = e.view.originOf(r.id);
	if (o.length === 0 || !s) return;
	let c = e.view.zoom, l = ff(o, {
		elements: te(e),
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
	let u = Ld(e, r);
	Sd(e, {
		onEnd(t, n) {
			e.view.setSnapLines({
				h: [],
				pageId: "",
				v: []
			}), n && e.history.commit();
		},
		onMove(t, n) {
			let i = pf(t, e, s, e.view.zoom), a = l(i, t.startPoint, n), o = u(a.patches).some((e) => a.patches.some((t) => t.id === e.id));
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
		startPoint: mf(e, t.clientX, t.clientY, s, c),
		tag: "resize",
		target: t.currentTarget,
		threshold: 1
	});
}
function gf(e, t, n, r) {
	let i = e.element.find(n);
	if (!i || i.node.locked) return;
	let a = e.canvas.getPage(r.id)?.elements.find((e) => e.id === n) ?? i.node, s = t.currentTarget, c = e.view.originOf(r.id);
	if (!c) return;
	let l = e.view.zoom, u = mf(e, t.clientX, t.clientY, c, l), d = o(a, te(e)), f = ve(d), p = Math.atan2(u.y - f.y, u.x - f.x), m = a.rotation, h = ve(a), g = a.width, _ = a.height, v = {
		x: h.x - f.x,
		y: h.y - f.y
	}, y = Ld(e, r);
	Sd(e, {
		onEnd(t, n) {
			n && e.history.commit();
		},
		onMove(t, r) {
			let i = pf(t, e, c, e.view.zoom), a = Math.atan2(i.y - f.y, i.x - f.x), o = m + (a - p) * 180 / Math.PI;
			r && (o = Math.round(o / 15) * 15);
			let s = fe(ot(o), 1), l = { rotation: s };
			if (v.x !== 0 || v.y !== 0) {
				let e = dt(v, s - m);
				l.x = fe(f.x + e.x - g / 2), l.y = fe(f.y + e.y - _ / 2);
			}
			y([{
				id: n,
				patch: l
			}]);
		},
		pointerId: t.pointerId,
		startClient: {
			x: t.clientX,
			y: t.clientY
		},
		startPoint: u,
		tag: "rotate",
		target: s,
		threshold: 1,
		trackShift: !0
	});
}
var _f = [
	"x1",
	"y1",
	"x2",
	"y2"
], vf = /* @__PURE__ */ W({
	__name: "selection-member",
	props: {
		isKey: { type: Boolean },
		node: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = e, n = xn((e) => o(t.node, e)), r = L(() => ({
			height: `${t.page.height * t.pxPerMm}px`,
			left: "0px",
			top: "0px",
			width: `${t.page.width * t.pxPerMm}px`
		}));
		function i(e) {
			return Ud({
				...n.value,
				rotation: e.rotation
			}, t.pxPerMm);
		}
		return (t, n) => R(he)(e.node) && e.node.points ? (N(), z("svg", {
			key: 0,
			class: "pointer-events-none absolute z-canvas-selection-member overflow-visible",
			style: P(r.value)
		}, [K("line", {
			x1: e.node.points[0].x * e.pxPerMm,
			y1: e.node.points[0].y * e.pxPerMm,
			x2: e.node.points[1].x * e.pxPerMm,
			y2: e.node.points[1].y * e.pxPerMm,
			stroke: "var(--color-accent)",
			"stroke-opacity": "0.5",
			"stroke-width": "1.5"
		}, null, 8, _f)], 4)) : (N(), z("div", {
			key: 1,
			class: g(["pointer-events-none absolute z-canvas-selection-member", e.isKey ? "border-2 border-accent" : "border border-accent/50"]),
			style: P(i(e.node))
		}, null, 6));
	}
}), yf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"pointer-events"
], bf = ["title", "onPointerdown"], xf = { class: "absolute inset-0 h-full w-full overflow-visible" }, Sf = ["pointer-events"], Cf = ["onPointerdown"], wf = {
	class: "pointer-events-none absolute left-1/2 h-px w-px",
	style: {
		top: 0,
		marginLeft: "-0.5px"
	}
}, Tf = ["title"], Ef = { class: "absolute inset-0 h-full w-full overflow-visible" }, Df = ["pointer-events"], Of = ["onPointerdown"], kf = /* @__PURE__ */ W({
	__name: "selection-overlay",
	props: {
		displayNodes: {},
		layer: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q().store(), i = Ae, a = [
			"nw",
			"ne",
			"se",
			"sw"
		], s = L(() => r.view.activeTool === "hand"), c = L(() => {
			let e = r.selection.getNodesOnPage(n.page.id, { visible: !0 });
			if (!n.displayNodes) return e;
			let t = new Map(n.displayNodes.map((e) => [e.id, e]));
			return e.map((e) => t.get(e.id) ?? e).filter((e) => e.visible);
		}), l = xn((e) => {
			let [t] = c.value;
			return c.value.length !== 1 || !t ? {} : Ud({
				...o(t, e),
				rotation: t.rotation
			}, n.pxPerMm);
		}), u = L(() => r.selection.keyId), d = L(() => c.value.find((e) => !e.locked)), f = L(() => {
			let e = c.value[0];
			return e && he(e) ? e : null;
		}), p = L(() => f.value?.points ?? null), m = L(() => ({
			height: `${n.page.height * n.pxPerMm}px`,
			left: "0px",
			top: "0px",
			width: `${n.page.width * n.pxPerMm}px`
		})), h = xn((e) => {
			if (c.value.length < 2) return {};
			let t = re(c.value, e);
			return t ? Ud(t, n.pxPerMm) : {};
		}), _ = {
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
		function v(e) {
			return {
				cursor: "move",
				left: `${e.x * n.pxPerMm}px`,
				top: `${e.y * n.pxPerMm}px`,
				transform: "translate(-50%, -50%)"
			};
		}
		function y(e, t) {
			let i = f.value;
			i && af(r, e, i.id, t, n.page);
		}
		function x(e) {
			if (e.button !== 0 || s.value || r.view.spacePanning) return;
			let t = d.value;
			t && (e.stopPropagation(), e.preventDefault(), r.scope.activate(n.page.id), Rd(r, e, t.id, n.page, { selectKeyObject: !1 }));
		}
		function S(e) {
			let t = _[e];
			return {
				cursor: t.cursor,
				left: t.left,
				top: t.top,
				transform: "translate(-50%, -50%)"
			};
		}
		function C(e, t) {
			hf(r, e, t, n.page);
		}
		function w(e) {
			let t = c.value[0];
			t && gf(r, e, t.id, n.page);
		}
		return (n, o) => e.layer === "move" ? (N(), z(F, { key: 0 }, [d.value && !s.value && !R(r).view.spacePanning && (c.value.length > 1 || !f.value) ? (N(), z("div", {
			key: 0,
			"data-test-part": "selection-overlay__move",
			class: g(["absolute -z-1 cursor-move", R(t)("selection-overlay__move")]),
			style: P(c.value.length > 1 ? R(h) : R(l)),
			onPointerdown: x
		}, null, 38)) : G("", !0)], 64)) : c.value.length === 1 && c.value[0] ? (N(), z(F, { key: 1 }, [f.value && p.value ? (N(), z(F, { key: 0 }, [(N(), z("svg", {
			class: "pointer-events-none absolute z-canvas-selection overflow-visible",
			style: P(m.value)
		}, [K("line", {
			x1: p.value[0].x * e.pxPerMm,
			y1: p.value[0].y * e.pxPerMm,
			x2: p.value[1].x * e.pxPerMm,
			y2: p.value[1].y * e.pxPerMm,
			stroke: "var(--color-accent)",
			"stroke-width": "1.5",
			class: "cursor-move",
			"pointer-events": f.value.locked || s.value ? "none" : "stroke",
			onPointerdown: x
		}, null, 40, yf)], 4)), !f.value.locked && R(r).view.activeTool !== "hand" ? (N(!0), z(F, { key: 0 }, B(p.value, (e, t) => (N(), z("div", {
			key: t,
			class: "pointer-events-auto absolute z-canvas-selection-handle h-2.5 w-2.5 border border-accent bg-handle hover:bg-accent/20",
			style: P(v(e)),
			title: R(b)("designer.selectionOverlay.dragEndpointTitle"),
			onPointerdown: Y((e) => y(e, t), ["stop", "prevent"])
		}, null, 44, bf))), 128)) : G("", !0)], 64)) : (N(), z("div", {
			key: 1,
			class: "pointer-events-none absolute z-canvas-selection",
			style: P(R(l))
		}, [(N(), z("svg", xf, [K("rect", {
			width: "100%",
			height: "100%",
			fill: "none",
			stroke: "var(--color-accent)",
			class: "cursor-move",
			"pointer-events": c.value[0].locked || s.value ? "none" : "stroke",
			onPointerdown: x
		}, null, 40, Sf)])), !c.value[0].locked && R(r).view.activeTool !== "hand" ? (N(), z(F, { key: 0 }, [(N(!0), z(F, null, B(R(i), (e) => (N(), z("div", {
			key: e,
			class: "pointer-events-auto absolute h-2 w-2 border border-accent bg-handle",
			style: P(S(e)),
			onPointerdown: Y((t) => C(t, e), ["stop", "prevent"])
		}, null, 44, Cf))), 128)), K("div", wf, [K("div", {
			class: "pointer-events-auto absolute h-4 w-4 -translate-x-1/2 -translate-y-6 cursor-grab rounded-full border border-accent bg-handle hover:bg-accent/20",
			style: {
				left: 0,
				top: 0
			},
			title: R(b)("designer.selectionOverlay.rotateTitle"),
			onPointerdown: Y(w, ["stop", "prevent"])
		}, null, 40, Tf)])], 64)) : G("", !0)], 4))], 64)) : c.value.length > 1 ? (N(), z(F, { key: 2 }, [(N(!0), z(F, null, B(c.value, (t) => (N(), H(vf, {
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
		]))), 128)), K("div", {
			class: "pointer-events-none absolute z-canvas-selection",
			style: P(R(h))
		}, [(N(), z("svg", Ef, [K("rect", {
			width: "100%",
			height: "100%",
			fill: "none",
			stroke: "var(--color-accent)",
			"stroke-dasharray": "4 3",
			class: "cursor-move",
			"pointer-events": s.value ? "none" : "stroke",
			onPointerdown: x
		}, null, 40, Df)])), (N(!0), z(F, null, B(s.value ? [] : a, (e) => (N(), z("div", {
			key: e,
			class: "pointer-events-auto absolute h-2 w-2 border border-accent bg-handle",
			style: P(S(e)),
			onPointerdown: Y((t) => C(t, e), ["stop", "prevent"])
		}, null, 44, Of))), 128))], 4)], 64)) : G("", !0);
	}
});
function Af(e, t, n) {
	return {
		x: e.x + (t.x - e.x) * n,
		y: e.y + (t.y - e.y) * n
	};
}
function jf(e, t, n) {
	let r = Af(e.point, e.outgoing, n), i = Af(e.outgoing, t.incoming, n), a = Af(t.incoming, t.point, n);
	return Af(Af(r, i, n), Af(i, a, n), n);
}
function Mf(e, t, n) {
	let r, i = 1e400, a = t ? e.length : e.length - 1;
	for (let t = 0; t < a; t++) {
		let a = e[t], o = e[(t + 1) % e.length];
		if ([
			a.outgoing,
			o.incoming,
			o.point
		].every((e) => e.x === a.point.x && e.y === a.point.y)) continue;
		function s(e) {
			let t = jf(a, o, e);
			return (t.x - n.x) ** 2 + (t.y - n.y) ** 2;
		}
		function c(e, n) {
			n < i && (i = n, r = {
				index: t,
				point: jf(a, o, e),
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
function Nf(e, t, n) {
	let r = (t + 1) % e.length, i = e[t], a = e[r], o = Af(i.point, i.outgoing, n), s = Af(i.outgoing, a.incoming, n), c = Af(a.incoming, a.point, n), l = Af(o, s, n), u = Af(s, c, n), d = Af(l, u, n), f = [...e];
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
function Pf(e, t) {
	let n = Pe(e.props), r = e.rotation * Math.PI / 180, i = t.x - e.x - e.width / 2, a = t.y - e.y - e.height / 2;
	return {
		x: ((i * Math.cos(r) + a * Math.sin(r)) / e.width + .5) * n.viewWidth,
		y: ((-i * Math.sin(r) + a * Math.cos(r)) / e.height + .5) * n.viewHeight
	};
}
function Ff(e, t, n, r) {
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
function If(e) {
	let { incoming: t, outgoing: n, point: r } = e;
	return t.x === r.x && t.y === r.y && n.x === r.x && n.y === r.y ? e : xe(r);
}
function Lf(e, t) {
	let n = Pe(e.props), r = c(t, n.closed), { toPage: i } = vt(e, n), a = i({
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
function Rf(e) {
	return b(`elements.penElement.${e}`);
}
var zf = ["data-dragging", "aria-label"], Bf = ["transform"], Vf = ["d", "stroke-width"], Hf = ["d", "stroke-width"], Uf = [
	"cx",
	"cy",
	"r",
	"stroke-width"
], Wf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], Gf = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], Kf = [
	"data-pen-control",
	"data-anchor-index",
	"cx",
	"cy",
	"r",
	"stroke-width",
	"onPointerdown"
], qf = [
	"x",
	"y",
	"width",
	"height",
	"stroke-width"
], Jf = [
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
], Yf = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "pen-edit-surface",
	props: {
		node: {},
		surface: {}
	},
	setup(e) {
		let n = X(), r = e, i = Q(), a = i.store(), { alt: o } = Vr(), s = U(), c = U(), l = Ne(), u = Ne(), d = L(() => a.view.pxPerMm), f = L(() => {
			if (u.value) return u.value.pullHandles ? "cell" : u.value.control === "point" ? "move" : o.value ? "crosshair" : "grabbing";
		}), p = L(() => Pe(r.node.props)), m = L(() => {
			let e = p.value, { toPage: t } = vt(r.node, e);
			return e.anchors.map((e) => ({
				incoming: t(e.incoming),
				outgoing: t(e.outgoing),
				point: t(e.point)
			}));
		}), h = L(() => mt(m.value, p.value.closed)), _ = `pen.edit.${r.node.id}`, v;
		Tr([
			{
				run: () => b("cancel"),
				shortcut: "Escape"
			},
			{
				run: () => b("finish"),
				shortcut: "Enter"
			},
			{
				run: () => b("deleteAnchor"),
				shortcut: ["Delete", "Backspace"]
			}
		], {
			enabled: () => !!u.value || c.value !== void 0,
			target: s
		});
		function b(e) {
			i.commands.dispatch(`${_}.${e}`);
		}
		function x(e) {
			return f.value ? f.value : e === "point" ? o.value ? "cell" : "move" : o.value ? "crosshair" : "grab";
		}
		function S(e) {
			return pe(r.surface.getBoundingClientRect(), {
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
		function w(e, n, i) {
			let o = e.currentTarget;
			if (e.button !== 0 || !(o instanceof SVGElement) || a.view.spacePanning || u.value) return;
			e.preventDefault(), e.stopPropagation(), i === "point" && (c.value = n), l.value = void 0;
			let d = Ye(a, r.node.id);
			if (!d) return;
			let f = i === "point" && e.altKey;
			u.value = {
				anchors: Pe(r.node.props).anchors,
				captureTarget: o,
				control: f ? "outgoing" : i,
				edit: d,
				index: n,
				node: t(r.node),
				origin: Pf(r.node, S(e)),
				pointerId: e.pointerId,
				pullHandles: f
			}, s.value?.focus({ preventScroll: !0 }), o.setPointerCapture(e.pointerId);
		}
		function T(e) {
			let t = Mf(m.value, p.value.closed, S(e));
			if (t && t.t > 0 && t.t < 1) return t;
		}
		function ee(e) {
			!u.value && !a.view.spacePanning && (l.value = T(e));
		}
		function D(e) {
			if (e.button !== 0 || a.view.spacePanning || u.value) return;
			let t = a.element.find(r.node.id)?.page;
			if (!t) return;
			let n = p.value, i = m.value, o = e.altKey || e.shiftKey || e.ctrlKey || e.metaKey ? void 0 : T(e);
			e.stopPropagation(), l.value = void 0, Rd(a, e, r.node.id, t, { onClick: () => {
				o && m.value === i && M(() => O(n.anchors, o));
			} });
		}
		function O(e, { index: t, t: n }) {
			let i = Ye(a, r.node.id);
			if (i) try {
				i.update(Lf(r.node, Nf(e, t, n))) && (i.finish(), c.value = t + 1, s.value?.focus({ preventScroll: !0 }));
			} finally {
				i.cancel();
			}
		}
		function k() {
			let e = c.value, t = Pe(r.node.props);
			if (e === void 0 || !t.anchors[e] || u.value) return;
			if (t.anchors.length <= (t.closed ? 3 : 2)) {
				a.ui.toast(Rf(t.closed ? "closedAnchorMinimum" : "openAnchorMinimum"));
				return;
			}
			let n = Ye(a, r.node.id);
			if (n) try {
				let i = t.anchors.filter((t, n) => n !== e);
				n.update(Lf(r.node, i)) && (n.finish(), c.value = void 0);
			} finally {
				n.cancel();
			}
		}
		function A(e) {
			if (u.value || a.view.spacePanning) return;
			let { anchors: t } = Pe(r.node.props), n = t[e];
			if (!n) return;
			let i = If(n);
			if (i === n) return;
			let o = Ye(a, r.node.id);
			if (o) try {
				if (t[e] = i, !o.update(Lf(r.node, t))) return;
				o.finish();
			} finally {
				o.cancel();
			}
		}
		function j(e) {
			let t = u.value;
			if (!t || e.pointerId !== t.pointerId || a.view.spacePanning) return;
			let n = Pf(t.node, S(e)), r = t.anchors[t.index], i = {
				x: r[t.control].x + n.x - t.origin.x,
				y: r[t.control].y + n.y - t.origin.y
			}, o = t.anchors.map((n, r) => r === t.index ? Ff(n, t.control, i, e.altKey && !t.pullHandles) : n);
			t.edit.update(Lf(t.node, o)) || C(!1);
		}
		function te(e) {
			e.pointerId === u.value?.pointerId && M(() => C(!0));
		}
		function ne(e) {
			e.pointerId === u.value?.pointerId && M(() => C(!1));
		}
		function M(e) {
			try {
				e();
			} catch (e) {
				try {
					C(!1);
				} finally {
					i.errors.capture(e, { source: "canvas.pen.edit" });
				}
			}
		}
		return E(() => {
			v = i.commands.registerScoped([
				{
					id: `${_}.cancel`,
					run: () => {
						u.value ? C(!1) : c.value = void 0;
					},
					get title() {
						return Rf("cancelEdit");
					}
				},
				{
					id: `${_}.deleteAnchor`,
					run: k,
					get title() {
						return Rf("deleteAnchor");
					}
				},
				{
					id: `${_}.finish`,
					run: () => C(!0),
					get title() {
						return Rf("finishEdit");
					}
				}
			]);
		}), y(() => {
			try {
				C(!1);
			} finally {
				v?.();
			}
		}), (e, t) => (N(), z("svg", {
			ref_key: "svg",
			ref: s,
			"data-component": "pen-edit-surface",
			"data-dragging": !!u.value,
			"data-pen-edit-overlay": "",
			class: g([R(n)("pen-edit-surface"), { [R(n)("pen-edit-surface--dragging")]: u.value }]),
			style: P({ cursor: f.value }),
			width: "100%",
			height: "100%",
			tabindex: "-1",
			"aria-label": R(Rf)("editHelp"),
			onBlur: t[1] ||= (e) => c.value = void 0,
			onPointermove: t[2] ||= (e) => M(() => j(e)),
			onPointerup: te,
			onPointercancel: ne,
			onLostpointercapture: ne
		}, [K("title", null, J(R(Rf)("editHelp")), 1), K("g", { transform: `scale(${d.value})` }, [
			K("path", {
				d: h.value,
				fill: "none",
				stroke: "var(--color-pen-control)",
				"stroke-width": 1 / d.value
			}, null, 8, Vf),
			K("path", {
				"data-test-part": "pen-path-hit",
				class: "touch-none cursor-crosshair [pointer-events:stroke]",
				d: h.value,
				fill: "none",
				stroke: "transparent",
				"stroke-width": 14 / d.value,
				onPointermove: ee,
				onPointerleave: t[0] ||= (e) => l.value = void 0,
				onPointerdown: D
			}, null, 40, Hf),
			l.value ? (N(), z("circle", {
				key: 0,
				cx: l.value.point.x,
				cy: l.value.point.y,
				r: 4 / d.value,
				fill: "var(--color-handle)",
				stroke: "var(--color-pen-control)",
				"stroke-width": 1 / d.value,
				class: "pointer-events-none"
			}, null, 8, Uf)) : G("", !0),
			(N(!0), z(F, null, B(m.value, (e, t) => (N(), z("g", { key: t }, [
				K("line", {
					x1: e.incoming.x,
					y1: e.incoming.y,
					x2: e.point.x,
					y2: e.point.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / d.value
				}, null, 8, Wf),
				K("line", {
					x1: e.point.x,
					y1: e.point.y,
					x2: e.outgoing.x,
					y2: e.outgoing.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / d.value
				}, null, 8, Gf),
				(N(), z(F, null, B(["incoming", "outgoing"], (r) => K("circle", {
					key: r,
					"data-component": "pen-edit-surface__control",
					"data-pen-control": r,
					"data-anchor-index": t,
					class: g(R(n)("pen-edit-surface__control")),
					style: P({ cursor: x(r) }),
					cx: e[r].x,
					cy: e[r].y,
					r: 4 / d.value,
					fill: "var(--color-handle)",
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / d.value,
					onPointerdown: (e) => M(() => w(e, t, r))
				}, null, 46, Kf)), 64)),
				c.value === t ? (N(), z("rect", {
					key: 0,
					class: "pointer-events-none",
					x: e.point.x - 7 / d.value,
					y: e.point.y - 7 / d.value,
					width: 14 / d.value,
					height: 14 / d.value,
					fill: "none",
					stroke: "var(--color-pen-anchor-selected)",
					"stroke-width": 2 / d.value
				}, null, 8, qf)) : G("", !0),
				K("rect", {
					"data-component": "pen-edit-surface__control",
					"data-pen-control": "point",
					"data-anchor-index": t,
					"data-selected": c.value === t,
					class: g(R(n)("pen-edit-surface__control")),
					style: P({ cursor: x("point") }),
					x: e.point.x - 4 / d.value,
					y: e.point.y - 4 / d.value,
					width: 8 / d.value,
					height: 8 / d.value,
					fill: c.value === t ? "var(--color-pen-anchor-selected)" : "var(--color-pen-control)",
					stroke: c.value === t ? "var(--color-pen-anchor-selected-border)" : "var(--color-handle)",
					"stroke-width": (c.value === t ? 2 : 1) / d.value,
					onDblclick: Y((e) => M(() => A(t)), ["stop", "prevent"]),
					onPointerdown: (e) => M(() => w(e, t, "point"))
				}, null, 46, Jf)
			]))), 128))
		], 8, Bf)], 46, zf));
	}
}), [["__scopeId", "data-v-0339dd39"]]), Xf = [
	"data-panning",
	"data-closing",
	"aria-label"
], Zf = ["transform"], Qf = [
	"d",
	"stroke",
	"stroke-width"
], $f = [
	"x1",
	"y1",
	"x2",
	"y2",
	"stroke-width"
], ep = [
	"cx",
	"cy",
	"r"
], tp = [
	"cx",
	"cy",
	"r"
], np = [
	"x",
	"y",
	"width",
	"height",
	"stroke-width"
], rp = /* @__PURE__ */ new Map([[n, {
	create: /* @__PURE__ */ Wr(/* @__PURE__ */ W({
		__name: "pen-surface",
		props: {
			pageId: {},
			surface: {}
		},
		setup(e) {
			let t = X(), r = e, a = Q(), o = a.store(), s = U(), l = U([]), u = U(), d = U(), f = U(), p = U(!1), m = L(() => o.view.pxPerMm), h = L(() => o.view.spacePanning), _ = L(() => o.element.getToolProps(n)), v = L(() => {
				let e = [...l.value];
				return u.value && d.value === void 0 && !p.value && e.push(xe(u.value)), mt(e, p.value);
			}), b = `pen.${r.pageId}`, x;
			Tr([
				{
					run: () => S("finish"),
					shortcut: "Enter"
				},
				{
					run: () => S("cancel"),
					shortcut: "Escape"
				},
				{
					run: () => S("removeAnchor"),
					shortcut: [
						"Backspace",
						"Delete",
						"Ctrl+z"
					]
				}
			], {
				enabled: () => l.value.length > 0,
				target: s
			});
			function S(e) {
				a.commands.dispatch(`${b}.${e}`);
			}
			function C(e) {
				return pe(r.surface.getBoundingClientRect(), {
					x: e.clientX,
					y: e.clientY
				}, m.value);
			}
			function w(e) {
				let t = l.value[0]?.point;
				return l.value.length >= 3 && !!t && Math.hypot(e.x - t.x, e.y - t.y) * m.value <= 8;
			}
			function ee() {
				let e = f.value;
				f.value = void 0, d.value = void 0, e !== void 0 && s.value?.hasPointerCapture(e) && s.value.releasePointerCapture(e);
			}
			function D() {
				ee(), l.value = [], u.value = void 0, p.value = !1;
			}
			function O(e = !1) {
				if (l.value.length < 2) D();
				else try {
					T(o, n, c(l.value, e, _.value), r.pageId);
				} finally {
					D();
				}
			}
			function k() {
				ee(), l.value.pop(), p.value = !1, l.value.length === 0 && D();
			}
			function A(e) {
				if (e.button !== 0 || h.value || f.value !== void 0) return;
				e.preventDefault(), e.stopPropagation(), s.value?.focus({ preventScroll: !0 }), o.scope.activate(r.pageId), o.ui.closeContextMenu();
				let t = C(e);
				if (w(t)) {
					O(!0);
					return;
				}
				let n = l.value.at(-1)?.point;
				n && Math.hypot(t.x - n.x, t.y - n.y) * m.value < 2 || (l.value.push(xe(t)), d.value = l.value.length - 1, f.value = e.pointerId, s.value?.setPointerCapture(e.pointerId), u.value = void 0);
			}
			function j(e) {
				if (h.value) return;
				let t = C(e);
				if (d.value !== void 0) {
					if (e.pointerId !== f.value) return;
					let n = l.value[d.value];
					Math.hypot(t.x - n.point.x, t.y - n.point.y) * m.value >= 3 && (n.outgoing = t, n.incoming = {
						x: 2 * n.point.x - t.x,
						y: 2 * n.point.y - t.y
					});
				} else u.value = t, p.value = w(t);
			}
			function te(e) {
				e.pointerId === f.value && ee();
			}
			function ne(e) {
				e.pointerId === f.value && D();
			}
			function M() {
				d.value === void 0 && (u.value = void 0, p.value = !1);
			}
			function re(e) {
				a.errors.capture(e, { source: "canvas.pen" });
			}
			function ie(e) {
				try {
					e();
				} catch (e) {
					D(), re(e);
				}
			}
			return E(() => {
				x = a.commands.registerScoped([
					{
						id: `${b}.finish`,
						run: () => O(),
						get title() {
							return Rf("finish");
						}
					},
					{
						id: `${b}.cancel`,
						run: () => D(),
						get title() {
							return Rf("cancel");
						}
					},
					{
						id: `${b}.removeAnchor`,
						run: () => k(),
						get title() {
							return Rf("removeAnchor");
						}
					}
				]);
			}), y(() => {
				D(), x?.();
			}), (e, n) => (N(), z("svg", {
				ref_key: "svg",
				ref: s,
				"data-component": "pen-surface",
				"data-panning": h.value,
				"data-closing": p.value,
				"data-pen-overlay": "",
				class: g([R(t)("pen-surface"), {
					[R(t)("pen-surface--panning")]: h.value,
					[R(t)("pen-surface--closing")]: p.value
				}]),
				width: "100%",
				height: "100%",
				tabindex: "-1",
				"aria-label": R(Rf)("help"),
				onPointerdown: n[0] ||= (e) => ie(() => A(e)),
				onPointermove: j,
				onPointerup: te,
				onPointercancel: ne,
				onLostpointercapture: ne,
				onPointerleave: M,
				onDblclick: n[1] ||= Y((e) => S("finish"), ["stop", "prevent"]),
				onContextmenu: n[2] ||= Y((e) => S("cancel"), ["stop", "prevent"])
			}, [K("title", null, J(R(Rf)("help")), 1), K("g", {
				transform: `scale(${m.value})`,
				"pointer-events": "none"
			}, [K("path", {
				d: v.value,
				fill: "none",
				stroke: String(_.value.stroke ?? "#333333"),
				"stroke-width": R(i)(_.value)
			}, null, 8, Qf), (N(!0), z(F, null, B(l.value, (e, t) => (N(), z("g", { key: t }, [
				K("line", {
					x1: e.incoming.x,
					y1: e.incoming.y,
					x2: e.outgoing.x,
					y2: e.outgoing.y,
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / m.value
				}, null, 8, $f),
				K("circle", {
					cx: e.incoming.x,
					cy: e.incoming.y,
					r: 2 / m.value,
					fill: "var(--color-pen-control)"
				}, null, 8, ep),
				K("circle", {
					cx: e.outgoing.x,
					cy: e.outgoing.y,
					r: 2 / m.value,
					fill: "var(--color-pen-control)"
				}, null, 8, tp),
				K("rect", {
					x: e.point.x - 3 / m.value,
					y: e.point.y - 3 / m.value,
					width: 6 / m.value,
					height: 6 / m.value,
					fill: "var(--color-handle)",
					stroke: "var(--color-pen-control)",
					"stroke-width": 1 / m.value
				}, null, 8, np)
			]))), 128))], 8, Zf)], 42, Xf));
		}
	}), [["__scopeId", "data-v-17856cde"]]),
	edit: Yf
}]]);
function ip(e) {
	let t = Q(), n = t.store();
	return {
		creationSurface: xn((e) => {
			let t = n.view.activeTool;
			if (!t.startsWith("element:")) return;
			let r = t.slice(8), i = rp.get(r)?.create;
			if (i && e.getCreatable(r)) return {
				component: i,
				type: r
			};
		}),
		editSurface: L(() => {
			if (n.view.activeTool !== "select" || n.view.settings.previewWithData || n.view.spacePanning) return;
			let { nodes: r } = t.getSelection(), i = r.length === 1 ? r[0] : void 0;
			if (!i?.visible || i.locked) return;
			let a = rp.get(i.type)?.edit;
			if (a && n.element.find(i.id)?.page.id === e().id) return {
				component: a,
				node: i
			};
		})
	};
}
var ap = ["title"], op = {
	key: 0,
	class: "shrink-0 whitespace-nowrap text-accent"
}, sp = ["data-page-surface"], cp = {
	key: 1,
	class: "pointer-events-none absolute inset-0 isolate"
}, lp = { class: "absolute inset-0 isolate z-canvas-content" }, up = 17, dp = 2, fp = /* @__PURE__ */ W({
	__name: "page-view",
	props: {
		offsetX: {},
		offsetY: {},
		page: {},
		pxPerMm: {}
	},
	setup(e) {
		let t = X(), n = e, r = Q(), i = r.store(), { commands: a } = r, o = U(), { creationSurface: s, editSurface: c } = ip(() => n.page), l = {
			bottom: `calc(100% + ${dp}px)`,
			height: `${up}px`,
			lineHeight: `${up}px`
		}, u = L(() => {
			let { offsetX: e, offsetY: t, page: r } = n, a = t;
			for (let n of i.view.pageLayouts) n.y >= t || n.x >= e + r.width || n.x + n.page.width <= e || (a = Math.min(a, t - n.y - n.page.height));
			return a;
		}), d = L(() => u.value * n.pxPerMm >= 21), f = L(() => i.canvas.getPage(n.page.id)?.elements ?? i.canvas.resolve(n.page, n.page.elements)), p = L(() => i.template.editingId !== null), m = L(() => n.page.id === i.template.editingTemplate?.evenPage?.id ? 2 : 1), h = L(() => {
			if (i.template.editingTemplate?.facingPages) {
				let e = m.value === 2 ? "evenPages" : "oddPages";
				return `${n.page.name} · ${b(`designer.templateBanner.${e}`)}`;
			}
			return n.page.name;
		}), v = L(() => {
			let e = i.template.resolveFor(n.page);
			if (p.value) {
				let t = i.template.editingTemplate;
				e = t ? _(i.document.data, t, m.value) : void 0;
			}
			return !e || e.page.elements.length === 0 ? [] : i.canvas.resolve(n.page, e.page.elements);
		}), y = L(() => {
			let e = i.template.resolveEditingPage(n.page.id);
			return e ? je(e) : i.template.effectiveBackground(n.page) || "#ffffff";
		}), S = L(() => i.scope.active?.id === n.page.id), C = L(() => i.element.draftPageId === n.page.id ? i.element.draftElement : null), w = L(() => i.view.snapLines.pageId === n.page.id ? i.view.snapLines : null), T = L(() => {
			let e = i.view.settings.gridSize * n.pxPerMm;
			return {
				backgroundImage: "linear-gradient(to right, var(--color-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--color-grid) 1px, transparent 1px)",
				backgroundSize: `${e}px ${e}px`
			};
		}), E = L(() => {
			let e = x(n.page);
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
		function D(e) {
			if (e.button === 1 || i.view.spacePanning || (i.scope.activate(n.page.id), i.ui.closeContextMenu(), e.button !== 0)) return;
			if (i.view.activeTool === "select") {
				wd(i, e, n.page);
				return;
			}
			let t = Qe(i.view.activeTool, r.elements);
			if (t?.kind === "element" && t.elementType) {
				if (s.value) return;
				let a = O().find((t) => ne(t, k(e), r.elements));
				if (a) {
					Rd(i, e, a.id, n.page);
					return;
				}
				Id(i, e, t.elementType, n.page, r);
			}
		}
		function O() {
			return f.value.filter((e) => e.visible && i.selection.has(e.id));
		}
		function k(e) {
			let t = e.currentTarget.getBoundingClientRect();
			return pe(t, {
				x: e.clientX,
				y: e.clientY
			}, n.pxPerMm);
		}
		function A(e) {
			i.scope.activate(n.page.id);
			let t = Ge(i).contentMmFromClient(e.clientX, e.clientY, i.view.zoom), r = Kt(a, [...ze(t), "edit.selectAll"], j);
			i.template.isContainer(n.page.id) ? i.ui.openContextMenu(e.clientX, e.clientY, [
				...r,
				{ type: "divider" },
				...Kt(a, [{
					args: [n.page.id],
					id: "template.pageSetup"
				}], j)
			]) : i.ui.openContextMenu(e.clientX, e.clientY, [
				...r,
				{ type: "divider" },
				...Kt(a, [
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
			a.dispatch(e, ...t);
		}
		function te(e) {
			e.button === 0 && !i.view.spacePanning && i.view.activeTool !== "hand" && e.stopPropagation();
		}
		async function M(e) {
			let t = e.dataTransfer?.files?.[0];
			t && (e.preventDefault(), await zd(r, t, n.page, k(e)));
		}
		return (n, r) => (N(), z("div", {
			class: "absolute",
			style: P({
				left: `${e.offsetX * e.pxPerMm}px`,
				top: `${e.offsetY * e.pxPerMm}px`,
				width: `${e.page.width * e.pxPerMm}px`,
				height: `${e.page.height * e.pxPerMm}px`
			})
		}, [d.value ? (N(), z("div", {
			key: 0,
			class: "absolute inset-x-0 flex cursor-pointer items-center justify-between gap-2 overflow-hidden px-0.5 text-[14px] text-ink-dim select-none",
			style: l,
			title: h.value,
			onPointerdown: te,
			onDblclick: r[0] ||= Y((t) => j(p.value ? "template.pageSetup" : "file.pageSetup", e.page.id), ["stop"])
		}, [K("span", { class: g(["min-w-0 truncate", { "text-accent": S.value }]) }, J(R(b)("designer.pageView.pageSummary", {
			pageName: h.value,
			width: ee(e.page.width),
			height: ee(e.page.height)
		})), 3), p.value ? (N(), z("span", op, J(R(b)("designer.pageView.templateEditingBadge")), 1)) : G("", !0)], 40, ap)) : G("", !0), K("div", {
			ref_key: "surface",
			ref: o,
			"data-test-part": "page-surface",
			class: g(["absolute inset-0 isolate [box-shadow:0_2px_18px_var(--color-shadow)]", [R(t)("page-surface"), { "outline outline-1 outline-selection-border": S.value }]]),
			"data-page-surface": e.page.id,
			style: P({ background: R(Be)(y.value) }),
			onPointerdown: D,
			onContextmenu: Y(A, ["prevent"]),
			onDragover: r[1] ||= Y(() => {}, ["prevent"]),
			onDrop: M
		}, [
			I(kf, {
				layer: "move",
				"display-nodes": f.value,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"display-nodes",
				"page",
				"px-per-mm"
			]),
			K("div", {
				"data-test-part": "page-view__content",
				class: g(["absolute inset-0 overflow-hidden", R(t)("page-view__content")])
			}, [
				R(i).view.settings.showGrid ? (N(), z("div", {
					key: 0,
					class: "pointer-events-none absolute inset-0",
					style: P(T.value)
				}, null, 4)) : G("", !0),
				v.value.length > 0 ? (N(), z("div", cp, [(N(!0), z(F, null, B(v.value, (t, n) => (N(), H(Gd, {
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
				]))), 128))])) : G("", !0),
				K("div", lp, [(N(!0), z(F, null, B(f.value, (t, n) => (N(), H(Gd, {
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
				C.value ? (N(), H(Gd, {
					key: 2,
					node: C.value,
					index: -1,
					page: e.page,
					"px-per-mm": e.pxPerMm,
					"is-draft": ""
				}, null, 8, [
					"node",
					"page",
					"px-per-mm"
				])) : G("", !0),
				I($d, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				R(i).view.settings.showMargins && e.page.margins ? (N(), z("div", {
					key: 3,
					"data-test-part": "page-view__margins",
					class: g(["pointer-events-none absolute z-canvas-guide border border-dashed border-accent/60", R(t)("page-view__margins")]),
					style: P(E.value)
				}, null, 6)) : G("", !0),
				I(rf, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				I(Yd, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"]),
				w.value ? (N(), z(F, { key: 4 }, [(N(!0), z(F, null, B(w.value.v, (t, n) => (N(), z("div", {
					key: `v-${n}`,
					class: "pointer-events-none absolute z-canvas-snap",
					style: P({
						left: `${t * e.pxPerMm}px`,
						top: 0,
						bottom: 0,
						width: "1px",
						background: "var(--color-snap)"
					})
				}, null, 4))), 128)), (N(!0), z(F, null, B(w.value.h, (t, n) => (N(), z("div", {
					key: `h-${n}`,
					class: "pointer-events-none absolute z-canvas-snap",
					style: P({
						top: `${t * e.pxPerMm}px`,
						left: 0,
						right: 0,
						height: "1px",
						background: "var(--color-snap)"
					})
				}, null, 4))), 128))], 64)) : G("", !0),
				I(ef, {
					page: e.page,
					"px-per-mm": e.pxPerMm
				}, null, 8, ["page", "px-per-mm"])
			], 2),
			I(kf, {
				"display-nodes": f.value,
				page: e.page,
				"px-per-mm": e.pxPerMm
			}, null, 8, [
				"display-nodes",
				"page",
				"px-per-mm"
			]),
			o.value ? (N(), z(F, { key: 0 }, [R(s) ? (N(), H(Le(R(s).component), {
				key: R(s).type,
				"page-id": e.page.id,
				surface: o.value
			}, null, 8, ["page-id", "surface"])) : R(c) ? (N(), H(Le(R(c).component), {
				key: R(c).node.id,
				node: R(c).node,
				surface: o.value
			}, null, 8, ["node", "surface"])) : G("", !0)], 64)) : G("", !0)
		], 46, sp)], 4));
	}
}), pp = ["data-orientation"], mp = /* @__PURE__ */ W({
	__name: "ruler",
	props: { orientation: {} },
	setup(e) {
		let t = e, n = Q().store(), r = U(null), i = null, a = null;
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
			let r = Ge(n).contentMmFromClient(e.clientX, e.clientY, n.view.zoom), i = t.orientation === "horizontal", a = n.view.pageLayouts.find((e) => i ? r.x >= e.x && r.x <= e.x + e.page.width : r.y >= e.y && r.y <= e.y + e.page.height) ?? n.view.getLayout(n.scope.active?.id ?? "");
			if (!a) return;
			let o = n.view.toLocal(a.page.id, r);
			if (!o) return;
			let s = i ? o.y : o.x, c = n.guide.add(a.page.id, i ? "horizontal" : "vertical", s, { transient: !0 });
			c && (n.scope.activate(a.page.id), Xd(n, e, a.page, c, { discardIfUnmoved: !0 }));
		}
		return l(() => {
			n.view.scrollPos.left, n.view.scrollPos.top, n.view.zoom, n.view.cursorContent?.x, n.view.cursorContent?.y, o();
		}), E(() => {
			a = new MutationObserver(o), a.observe(document.documentElement, {
				attributeFilter: ["theme-mode"],
				attributes: !0
			});
			let e = r.value;
			e && (i = new ResizeObserver(() => {
				o();
			}), i.observe(e));
		}), y(() => {
			a?.disconnect(), a = null, i?.disconnect(), i = null;
		}), (t, n) => (N(), z("canvas", {
			ref_key: "canvasRef",
			ref: r,
			class: g(["block bg-panel", e.orientation === "horizontal" ? "h-(--ruler-thickness) w-full" : "h-full w-(--ruler-thickness)"]),
			"data-component": "ruler",
			"data-orientation": e.orientation,
			onPointerdown: s
		}, null, 42, pp));
	}
}), hp = { class: "flex w-full items-center gap-3" }, gp = { class: "shrink-0 text-compact text-ink-dim" }, _p = { class: "min-w-0 flex-1" }, vp = { class: "flex w-full flex-wrap items-center gap-x-3 gap-y-2" }, yp = ["title"], bp = { class: "flex shrink-0 items-center gap-1 text-compact text-ink-dim" }, xp = { class: "w-32 shrink-0" }, Sp = /* @__PURE__ */ W({
	__name: "template-editing-banner",
	setup(e) {
		let t = Q(), n = t.store(), r = U(""), i = L({
			get() {
				let e = n.template.editingPage?.id, t = e ? n.template.resolveEditingPage(e) : void 0;
				return t ? je(t) : "#ffffff";
			},
			set(e) {
				let r = n.template.editingId;
				r && t.commands.invoke("template.update", r, { background: e }, { transient: !0 });
			}
		}), a = L(() => [{
			label: b("designer.templateBanner.noTemplateLabel"),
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
		return f(() => n.template.editingTemplate?.name ?? "", (e) => {
			r.value = e;
		}, { immediate: !0 }), (e, d) => {
			let f = Fn, p = hr, m = jr, h = lr;
			return N(), z(F, null, [K("div", hp, [
				I(Z, {
					name: "template",
					class: "h-4 w-4 shrink-0 text-accent"
				}),
				K("span", gp, J(R(b)("designer.templateBanner.editingLabel")), 1),
				K("div", _p, [I(f, {
					modelValue: r.value,
					"onUpdate:modelValue": d[0] ||= (e) => r.value = e,
					"data-tutorial-control": "template-name",
					size: "small",
					"aria-label": R(b)("designer.templateBanner.nameLabel"),
					onBlur: s,
					onEnter: s
				}, null, 8, ["modelValue", "aria-label"])]),
				I(p, {
					"data-tutorial-control": "template-settings",
					size: "small",
					variant: "outline",
					onClick: o
				}, {
					icon: V(() => [I(Z, {
						name: "sliders",
						class: "h-3.5 w-3.5"
					})]),
					default: V(() => [q(" " + J(R(b)("designer.pageView.pageSettingsLabel")), 1)]),
					_: 1
				}),
				I(p, {
					"data-tutorial-control": "template-done",
					size: "small",
					theme: "primary",
					variant: "base",
					onClick: d[1] ||= (e) => R(t).commands.dispatch("template.exitEdit")
				}, {
					icon: V(() => [I(Z, {
						name: "check",
						class: "h-3.5 w-3.5"
					})]),
					default: V(() => [q(" " + J(R(b)("designer.templateBanner.doneButton")), 1)]),
					_: 1
				})
			]), K("div", vp, [
				K("div", {
					class: "flex shrink-0 items-center gap-1 text-compact text-ink-dim",
					title: R(b)("designer.templateBanner.backgroundHint")
				}, [q(J(R(b)("designer.templateBanner.backgroundLabel")) + " ", 1), I(pr, {
					modelValue: i.value,
					"onUpdate:modelValue": d[2] ||= (e) => i.value = e,
					"reset-value": "",
					onCommit: c
				}, null, 8, ["modelValue"])], 8, yp),
				R(n).template.editingTemplate?.owner ? G("", !0) : (N(), H(m, {
					key: 0,
					"data-tutorial-control": "facing-pages",
					checked: R(n).template.editingTemplate?.facingPages === !0,
					onChange: d[3] ||= (e) => l(!!e)
				}, {
					default: V(() => [q(J(R(b)("designer.templateBanner.facingPages")), 1)]),
					_: 1
				}, 8, ["checked"])),
				K("label", bp, [q(J(R(b)("designer.templateBanner.baseTemplateLabel")) + " ", 1), K("div", xp, [I(h, {
					size: "small",
					value: R(n).template.editingTemplate?.baseTemplateId ?? "",
					options: a.value,
					"aria-label": R(b)("designer.templateBanner.baseTemplateLabel"),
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
function Cp(e, t) {
	let n = U(!1), r, i = L(() => n.value ? "cursor-grabbing select-none" : e.spacePanning || e.activeTool === "hand" ? "cursor-grab" : "");
	function a(i) {
		if (!e.spacePanning && e.activeTool !== "hand" && i.button !== 1) return;
		i.preventDefault(), i.stopPropagation();
		let a = t.value;
		if (!a) return;
		r?.(), n.value = !0;
		let o = i.clientX, s = i.clientY, c = a.scrollLeft, l = a.scrollTop;
		r = Ht({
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
	return y(() => r?.()), {
		onStagePointerDown: a,
		panningClass: i
	};
}
function wp(e) {
	let { bannerEl: t, contentEl: n, scrollEl: r, store: i } = e, a = null;
	jn(r, () => {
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
		}), g());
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
		let c = o(), l = c + s(), u = a.getBoundingClientRect(), d = Ge(i), f = (e) => d.contentMmFromClient(u.left + e.x, u.top + e.y, i.view.zoom), p = t ?? {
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
		i.view.setZoom(e), h !== i.view.zoom && Dt(() => d.scrollToContentPoint(m, p.x, p.y, i.view.zoom));
	}
	function d() {
		let e = r.value, t = i.view.pagesBoundsMm;
		if (!e || !t) return;
		let n = (t.width + 80) * O, a = (t.height + 80) * O, c = e.clientWidth - o(), l = e.clientHeight - o() - s();
		i.view.setZoom(Je(Math.min(c / n, l / a), .05, 4)), Dt(() => {
			let n = i.view.pxPerMm;
			e.scrollLeft = (t.x + t.width / 2) * n + o() - e.clientWidth / 2, e.scrollTop = (t.y + t.height / 2) * n + o() - (e.clientHeight + s()) / 2;
		});
	}
	function p() {
		i.view.setZoom(1), Dt(() => m(i.page.active, "instant"));
	}
	function m(e, t = "smooth") {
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
	function h(e) {
		let t = i.view.getLayout(e.id);
		t && r.value && r.value.scrollTo({
			behavior: "smooth",
			left: (t.x - 10) * i.view.pxPerMm,
			top: (t.y - 10) * i.view.pxPerMm
		});
	}
	function g() {
		a && i.view.setCursorContent(Ge(i).contentMmFromClient(a.x, a.y, i.view.zoom));
	}
	function _(e) {
		a = {
			x: e.clientX,
			y: e.clientY
		}, g();
	}
	function v() {
		a = null, i.view.setCursorContent(null);
	}
	return f(() => [i.view.zoom, i.view.settings.showRulers], g, { flush: "post" }), f([
		() => i.history.restoredRevision,
		() => i.scope.id,
		() => i.template.editingTemplate?.facingPages
	], ([e], [t]) => {
		e === t && d();
	}, { flush: "post" }), E(() => {
		Ge(i).registerStageElements(r.value, n.value), Ge(i).registerStageController({
			centerPages: m,
			fitToViewport: d,
			scrollToPage: h,
			zoomReset: p,
			zoomTo: u
		});
		let e = r.value;
		e && i.view.setViewportSize({
			height: e.clientHeight,
			width: e.clientWidth
		});
	}), y(() => {
		i.view.setViewportSize({
			height: 0,
			width: 0
		}), v(), Ge(i).registerStageElements(null, null), Ge(i).registerStageController(null);
	}), {
		onScroll: c,
		onStagePointerLeave: v,
		onStagePointerMove: _,
		onWheel: l
	};
}
var Tp = ["title"], Ep = ["title"], Dp = ["onClick"], Op = { class: "flex-1 truncate text-left" }, kp = {
	key: 0,
	class: "text-caption text-accent"
}, Ap = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "canvas-stage",
	setup(e) {
		let t = X(), n = Q().store(), { commands: r } = Q(), i = U(null), a = U(null), o = U(null), s = U(!1), c = U(null);
		Tr([{
			run: C,
			shortcut: "Escape"
		}], {
			enabled: () => s.value,
			target: () => document
		});
		let l = L(() => ({
			height: `${n.view.contentSizeMm.height * n.view.pxPerMm}px`,
			width: `${n.view.contentSizeMm.width * n.view.pxPerMm}px`
		})), u = L(() => n.template.editingTemplate !== void 0), { onStagePointerDown: d, panningClass: f } = Cp(n.view, i), { onScroll: p, onStagePointerLeave: m, onStagePointerMove: h, onWheel: _ } = wp({
			bannerEl: c,
			contentEl: a,
			scrollEl: i,
			store: n
		}), v = L(() => n.view.settings.showRulers ? "pt-(--ruler-thickness) pl-(--ruler-thickness)" : "");
		Jn(o, C);
		function y(e, ...t) {
			r.dispatch(e, ...t);
		}
		function x(e) {
			S(!1), y("view.centerPages", e.id);
		}
		function S(e) {
			s.value = e;
		}
		function C() {
			S(!1);
		}
		function w(e) {
			e.button !== 0 || n.view.spacePanning || n.view.activeTool === "hand" || e.target instanceof Element && e.target.closest("[data-page-surface]") || (n.view.activeTool === "select" ? (n.ui.closeContextMenu(), wd(n, e)) : n.selection.clear()), d(e);
		}
		function T(e) {
			e.target instanceof Element && e.target.closest("[data-page-surface]") || (e.preventDefault(), n.ui.openContextMenu(e.clientX, e.clientY, E()));
		}
		function E() {
			return [
				...Kt(r, se.map((e) => `canvas.background.${e.id}`), y),
				Yn(),
				...Kt(r, ["canvas.background.custom"], y)
			];
		}
		return (e, r) => (N(), z("div", {
			class: "relative flex-1 overflow-hidden",
			style: P({
				"--ruler-thickness": `${R(20)}px`,
				background: R(n).view.canvasBackground
			})
		}, [
			R(n).view.settings.showRulers ? (N(), z(F, { key: 0 }, [
				I(mp, {
					orientation: "horizontal",
					class: "absolute inset-x-0 top-0 z-canvas-tools"
				}),
				I(mp, {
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
			], 64)) : G("", !0),
			u.value ? (N(), z("div", {
				key: 1,
				ref_key: "bannerRef",
				ref: c,
				class: "absolute left-8 top-7 z-canvas-tools flex w-120 max-w-[calc(100%-44px)] flex-wrap items-center gap-x-3 gap-y-2 rounded border border-edge bg-panel-2 px-3 py-2 [box-shadow:0_6px_20px_var(--color-shadow)]"
			}, [I(Sp)], 512)) : G("", !0),
			u.value ? G("", !0) : (N(), z("div", {
				key: 2,
				ref_key: "locateGroupRef",
				ref: o,
				"data-component": "canvas-locator",
				class: g(["absolute bottom-3 right-3 z-canvas-tools flex items-stretch [border-radius:3px] border border-edge bg-floating-panel", R(t)("canvas-locator")])
			}, [
				K("button", {
					"data-test-part": "canvas-locator__button",
					type: "button",
					class: g(["flex h-7 w-7 items-center justify-center text-ink-dim hover:bg-panel-3 hover:text-ink", R(t)("canvas-locator__button")]),
					title: R(b)("designer.canvasStage.locateCurrentPageTitle"),
					onClick: r[0] ||= (e) => y("view.centerPages")
				}, [I(Z, {
					name: "locate",
					class: "h-4 w-4"
				})], 10, Tp),
				K("div", { class: g(["w-px [margin:5px_0] [background:var(--color-edge)]", R(t)("canvas-locator__divider")]) }, null, 2),
				K("button", {
					"data-test-part": "canvas-locator__button",
					type: "button",
					class: g(["flex h-7 w-7 items-center justify-center text-ink-dim hover:bg-panel-3 hover:text-ink", R(t)("canvas-locator__button")]),
					title: R(b)("designer.canvasStage.selectPageTitle"),
					onClick: r[1] ||= (e) => S(!s.value)
				}, [I(Z, {
					name: "chevron-down",
					class: "h-3.5 w-3.5"
				})], 10, Ep),
				s.value ? (N(), z("div", {
					key: 0,
					class: g(["absolute right-0 min-w-52.5 max-h-60 overflow-y-auto border border-edge bg-panel-2 [bottom:calc(100%_+_6px)] [padding:4px_0] [border-radius:3px] [box-shadow:0_8px_24px_var(--color-shadow)]", R(t)("canvas-locator__menu")])
				}, [(N(!0), z(F, null, B(R(n).view.pageLayouts, (e, r) => (N(), z("button", {
					key: e.page.id,
					"data-component": "canvas-locator__item",
					type: "button",
					class: g(["flex w-full items-center gap-1.5 [padding:5px_10px] text-xs text-left text-ink whitespace-nowrap hover:bg-menu-hover hover:text-menu-foreground", R(t)("canvas-locator__item")]),
					onClick: (t) => x(e.page)
				}, [
					I(Z, {
						name: "locate",
						class: "h-3.5 w-3.5 shrink-0"
					}),
					K("span", Op, J(R(b)("designer.canvasStage.pageSummary", {
						pageName: e.page.name || R(b)("designer.canvasStage.numberedPageName", { pageNumber: r + 1 }),
						width: e.page.width,
						height: e.page.height
					})), 1),
					e.page.id === R(n).page.activeId ? (N(), z("span", kp, J(R(b)("designer.canvasStage.currentPageIndicator")), 1)) : G("", !0)
				], 10, Dp))), 128))], 2)) : G("", !0)
			], 2)),
			K("div", {
				ref_key: "scrollEl",
				ref: i,
				"data-tutorial-control": "canvas-background",
				class: g(["absolute inset-0 overflow-auto", [R(f), v.value]]),
				onScroll: r[2] ||= (...e) => R(p) && R(p)(...e),
				onWheel: r[3] ||= (...e) => R(_) && R(_)(...e),
				onPointerdown: w,
				onPointermove: r[4] ||= (...e) => R(h) && R(h)(...e),
				onPointerleave: r[5] ||= (...e) => R(m) && R(m)(...e),
				onContextmenu: T
			}, [K("div", {
				ref_key: "contentEl",
				ref: a,
				class: "relative",
				style: P(l.value)
			}, [(N(!0), z(F, null, B(R(n).view.pageLayouts, (e) => (N(), H(fp, {
				key: e.page.id,
				page: e.page,
				"offset-x": e.x,
				"offset-y": e.y,
				"px-per-mm": R(n).view.pxPerMm
			}, null, 8, [
				"page",
				"offset-x",
				"offset-y",
				"px-per-mm"
			]))), 128)), I(Ed)], 4)], 34)
		], 4));
	}
}), [["__scopeId", "data-v-80ec6276"]]), jp = 8, Mp = /* @__PURE__ */ W({
	__name: "context-menu",
	setup(e) {
		let t = Q().store(), n = k(jt, void 0), { isTop: r, zIndex: i } = Mt(() => t.ui.contextMenu.open), a = U(null);
		Tr([{
			run: t.ui.closeContextMenu,
			shortcut: "Escape"
		}], {
			enabled: () => t.ui.contextMenu.open && r.value,
			target: () => document
		});
		let o = L(() => {
			let e = t.ui.contextMenu.items.length * 30 + 10, n = t.ui.contextMenu.x, r = t.ui.contextMenu.y;
			return n + 200 > window.innerWidth && (n = window.innerWidth - 200 - jp), r + e > window.innerHeight && (r = window.innerHeight - e - jp), {
				x: Math.max(jp, n),
				y: Math.max(jp, r)
			};
		});
		function s(e) {
			e.disabled || (e.keepOpen || t.ui.closeContextMenu(), e.action());
		}
		function c(e) {
			if (io(e)) return;
			let n = a.value;
			n && e.target instanceof Node && n.contains(e.target) || t.ui.contextMenu.open && t.ui.closeContextMenu();
		}
		return E(() => {
			window.addEventListener("pointerdown", c, !0);
		}), y(() => {
			window.removeEventListener("pointerdown", c, !0);
		}), (e, r) => (N(), H(S, { to: R(n)?.() ?? "body" }, [R(t).ui.contextMenu.open ? (N(), z("div", {
			key: 0,
			ref_key: "menuRef",
			ref: a,
			"data-context-menu": "",
			class: "fixed min-w-45 rounded-(--studio-menu-radius) border border-edge bg-menu-surface py-1 [box-shadow:var(--td-shadow-2)]",
			style: P({
				left: `${o.value.x}px`,
				top: `${o.value.y}px`,
				zIndex: R(i)
			}),
			onPointerdown: r[0] ||= Y(() => {}, ["stop"]),
			onContextmenu: r[1] ||= Y(() => {}, ["prevent"])
		}, [I(ho, {
			items: R(t).ui.contextMenu.items,
			onSelect: s
		}, null, 8, ["items"])], 36)) : G("", !0)], 8, ["to"]));
	}
}), Np = /* @__PURE__ */ W({
	__name: "extension-slot",
	props: { name: {} },
	setup(e) {
		let t = e, n = Q(), r = L(() => n.extensions.list(t.name));
		return (e, t) => (N(!0), z(F, null, B(r.value, (e) => (N(), H(R(yr), {
			key: `${e.pluginId}:${e.id}`,
			runtime: R(n).errors
		}, {
			default: V(() => [(N(), H(Le(e.value.component), le({ ref_for: !0 }, e.value.props), null, 16))]),
			_: 2
		}, 1032, ["runtime"]))), 128));
	}
}), Pp = [
	"data-kind",
	"onMouseenter",
	"onMouseleave",
	"onFocusin",
	"onFocusout"
], Fp = ["aria-label"], Ip = ["aria-label"], Lp = /*#__PURE__*/ Wr(/* @__PURE__ */ W({
	__name: "toast-host",
	setup(e) {
		let t = X(), n = k(jt, void 0), r = Q(), i = r.store(), a = L(() => r.zIndex.currentZIndex + 1);
		function o(e, t) {
			let n = t.currentTarget;
			n instanceof HTMLElement && n.matches(":hover, :focus-within") || i.ui.resumeToast(e);
		}
		return (e, r) => {
			let s = eo, c = Ha;
			return N(), H(S, { to: R(n)?.() ?? "body" }, [M(K("div", {
				"data-component": "designer-feedback",
				class: g(["fixed inset-0 flex items-start justify-center box-border overflow-hidden pointer-events-none px-4 py-6", R(t)("designer-feedback")]),
				style: P({ zIndex: a.value })
			}, [I(Nt, {
				name: "designer-feedback",
				tag: "div",
				class: g(["flex flex-col items-center gap-2 box-border w-full max-w-110 max-h-full overflow-y-auto p-2 pointer-events-auto", R(t)("designer-feedback__list")])
			}, {
				default: V(() => [(N(!0), z(F, null, B(R(i).ui.toasts, (e) => (N(), z("div", {
					key: e.id,
					"data-component": "designer-feedback__item",
					"data-kind": e.kind,
					class: g(["shrink-0 max-w-full", [R(t)("designer-feedback__item"), R(t)(`designer-feedback__item--${e.kind}`)]]),
					onMouseenter: (t) => R(i).ui.pauseToast(e.id),
					onMouseleave: (t) => o(e.id, t),
					onFocusin: (t) => R(i).ui.pauseToast(e.id),
					onFocusout: (t) => o(e.id, t)
				}, [e.kind === "error" ? (N(), H(s, {
					key: 0,
					"data-component": "designer-feedback__notification",
					class: g(R(t)("designer-feedback__notification")),
					theme: "error",
					title: R(b)("designer.toastHost.errorTitle"),
					content: e.text,
					duration: 0,
					role: "alert",
					onCloseBtnClick: (t) => R(i).ui.dismissToast(e.id)
				}, {
					"close-btn": V(() => [K("button", {
						type: "button",
						class: g(["inline-flex items-center justify-center border-0 rounded-[var(--td-radius-default)] bg-transparent text-ink-dim cursor-pointer w-5.5 h-5.5 p-0 focus-visible:[outline:1px_solid_var(--color-accent)] hover:bg-panel-3 hover:text-ink", R(t)("designer-feedback__close")]),
						"aria-label": R(b)("components.baseDialog.closeLabel")
					}, [I(R(Hn))], 10, Fp)]),
					_: 1
				}, 8, [
					"class",
					"title",
					"content",
					"onCloseBtnClick"
				])) : (N(), H(c, {
					key: 1,
					"data-component": "designer-feedback__message",
					class: g(R(t)("designer-feedback__message")),
					theme: e.kind,
					content: e.text,
					duration: 0,
					"close-btn": "",
					role: "status",
					onCloseBtnClick: (t) => R(i).ui.dismissToast(e.id)
				}, {
					"close-btn": V(() => [K("button", {
						type: "button",
						class: g(["inline-flex items-center justify-center border-0 rounded-[var(--td-radius-default)] bg-transparent text-ink-dim cursor-pointer w-5.5 h-5.5 p-0 focus-visible:[outline:1px_solid_var(--color-accent)] hover:bg-panel-3 hover:text-ink", R(t)("designer-feedback__close")]),
						"aria-label": R(b)("components.baseDialog.closeLabel")
					}, [I(R(Hn))], 10, Ip)]),
					_: 1
				}, 8, [
					"class",
					"theme",
					"content",
					"onCloseBtnClick"
				]))], 42, Pp))), 128))]),
				_: 1
			}, 8, ["class"])], 6), [[At, R(i).ui.toasts.length > 0]])], 8, ["to"]);
		};
	}
}), [["__scopeId", "data-v-7e35576e"]]), Rp = {
	"data-designer-shell": "",
	class: "flex h-full flex-col overflow-hidden bg-app text-ink",
	style: { minHeight: "var(--designer-min-height)" }
}, zp = { class: "flex min-h-0 flex-1 flex-nowrap" }, Bp = { class: "flex min-w-0 flex-1 flex-col" }, Vp = { class: "flex h-7 shrink-0 items-center overflow-hidden border-t border-edge bg-panel px-3 text-compact text-ink-dim" }, Hp = /* @__PURE__ */ W({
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
		let t = Q(), n = e, { commands: r, errors: i } = t, a = [
			"file",
			"edit",
			"page",
			"layout",
			"data",
			"view",
			"export",
			"help"
		], o = {
			data: "database",
			edit: "rename",
			export: "download",
			file: "file",
			help: "help",
			layout: "align-left",
			page: "layers",
			view: "eye"
		}, s = L(() => a.map((e) => ({
			icon: o[e],
			items: Rr(r.byGroup(e), l),
			label: to[e]
		})));
		function c(e) {
			(e.ctrlKey || e.metaKey) && e.preventDefault();
		}
		function l(e, ...t) {
			r.dispatch(e, ...t);
		}
		function u() {
			l("view.zoomFit");
		}
		return Ln(() => t.store().ui.themeMode, (e) => t.errors.capture(e, { source: "theme.transition" })), no(t), In(window, "wheel", c, {
			capture: !0,
			passive: !1
		}), E(() => {
			if (window === window.top) {
				let e = Jr(window, () => t.store().document.dirty);
				Ee(e);
			}
			requestAnimationFrame(() => {
				u();
			});
		}), (e, t) => (N(), z("div", Rp, [
			n.menuBar ? (N(), H(Oo, {
				key: 0,
				"data-tutorial": "menu",
				menus: s.value
			}, null, 8, ["menus"])) : G("", !0),
			I(Np, { name: "designer.shell.before" }),
			K("div", zp, [
				n.toolBar ? (N(), H(Go, { key: 0 })) : G("", !0),
				K("div", Bp, [n.optionsBar ? (N(), H(zo, { key: 0 })) : G("", !0), I(R(yr), { runtime: R(i) }, {
					fallback: V(({ error: e, reset: t }) => [I(Mr, {
						detail: R(de)(e),
						class: "min-h-0 flex-1",
						title: R(b)("designer.designerShell.canvasRenderFailed"),
						onRetry: t
					}, null, 8, [
						"detail",
						"title",
						"onRetry"
					])]),
					default: V(() => [I(Ap, { "data-tutorial": "canvas" })]),
					_: 1
				}, 8, ["runtime"])]),
				n.panels ? (N(), H(yd, { key: 1 })) : G("", !0)
			]),
			K("div", Vp, [I(xd)]),
			n.infoBar ? (N(), H(Qu, {
				key: 1,
				onFit: u
			})) : G("", !0),
			I(Np, { name: "designer.shell.after" }),
			I(Mp),
			I(Lp),
			I(pl),
			I(Ys, { name: "page" }, {
				default: V(({ session: e }) => [I(dl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(Ko),
			I(ul),
			I(Js),
			I(Sc),
			I(Ys, { name: "repeat" }, {
				default: V(({ session: e }) => [I(gl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(Ys, { name: "follow" }, {
				default: V(({ session: e }) => [I(wc, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(Ys, { name: "follow-join" }, {
				default: V(({ session: e }) => [I(wc, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(Ys, { name: "follow-manager" }, {
				default: V(({ session: e }) => [I(cl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(Ys, { name: "repeat-manager" }, {
				default: V(({ session: e }) => [I(Fl, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(Ys, { name: "element" }, {
				default: V(({ session: e }) => [I(yc, { session: e }, null, 8, ["session"])]),
				_: 1
			}),
			I(ll),
			I(qo),
			I(fu),
			I(Iu)
		]));
	}
});
export { Hp as default };
