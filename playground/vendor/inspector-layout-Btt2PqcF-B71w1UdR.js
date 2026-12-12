import { r as e } from "./rolldown-runtime-DKYsOz5J-BDdmfl6Z.js";
import { Dt as t, En as n, Eo as r, Er as i, H as a, Hi as o, Hn as s, Ii as c, Io as l, Is as u, Jo as d, K as f, Lr as p, Mi as m, Mn as h, Na as g, Ni as ee, Ns as _, Ot as v, Po as y, Pt as b, Qa as te, Qi as ne, Rn as re, Tt as ie, V as x, Wa as ae, Wi as S, Xa as oe, Xo as se, Yn as C, Za as ce, Zn as le, _t as ue, aa as de, ba as fe, da as pe, dr as w, en as me, es as he, ir as ge, mn as _e, mo as ve, po as T, qi as ye, qr as E, sa as be, si as xe, ti as Se, to as Ce, vt as we, wn as D, xn as Te, zn as O } from "./editor-view-B25fZVOj-CugWohfN.js";
// ../packages/print-studio/dist/es/inspector-layout-Btt2PqcF.js
var k = void 0, Ee = typeof window < "u" && window.trustedTypes;
if (Ee) try {
	k = /* @__PURE__ */ Ee.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var De = k ? (e) => k.createHTML(e) : (e) => e, Oe = "http://www.w3.org/2000/svg", ke = "http://www.w3.org/1998/Math/MathML", A = typeof document < "u" ? document : null, Ae = A && /* @__PURE__ */ A.createElement("template"), je = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? A.createElementNS(Oe, e) : t === "mathml" ? A.createElementNS(ke, e) : n ? A.createElement(e, { is: n }) : A.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => A.createTextNode(e),
	createComment: (e) => A.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => A.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ae.innerHTML = De(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ae.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, j = "transition", M = "animation", N = /* @__PURE__ */ Symbol("_vtc"), Me = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, Ne = /* @__PURE__ */ u({}, ae, Me), Pe = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = Ne, e))((e, { slots: t }) => re(pe, Ie(e), t)), P = (e, t = []) => {
	v(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, Fe = (e) => e ? v(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function Ie(e) {
	let t = {};
	for (let n in e) n in Me || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: l = o, appearToClass: d = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = Le(i), g = h && h[0], ee = h && h[1], { onBeforeEnter: _, onEnter: v, onEnterCancelled: y, onLeave: b, onLeaveCancelled: te, onBeforeAppear: ne = _, onAppear: re = v, onAppearCancelled: ie = y } = t, x = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, L(e, t ? d : s), L(e, t ? l : o), n && n();
	}, ae = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, L(e, f), L(e, m), L(e, p), t && t();
	}, S = (e) => (t, n) => {
		let i = e ? re : v, o = () => {
			t._enterResolve === o && x(t, e, n);
		};
		t._enterResolve = o, P(i, [t, o]), Re(() => {
			L(t, e ? c : a), t._enterResolve === o && (I(t, e ? d : s), Fe(i) || Be(t, r, g, o));
		});
	};
	return u(t, {
		onBeforeEnter(e) {
			P(_, [e]), I(e, a), I(e, o);
		},
		onBeforeAppear(e) {
			P(ne, [e]), I(e, c), I(e, l);
		},
		onEnter: S(!1),
		onAppear: S(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && ae(e, t);
			};
			e._leaveResolve = n, I(e, f), e._enterCancelled ? (I(e, p), We(e)) : (We(e), I(e, p)), Re(() => {
				e._leaveResolve === n && (L(e, f), I(e, m), Fe(b) || Be(e, r, ee, n));
			}), P(b, [e, n]);
		},
		onEnterCancelled(e) {
			x(e, !1, void 0, !0), P(y, [e]);
		},
		onAppearCancelled(e) {
			x(e, !0, void 0, !0), P(ie, [e]);
		},
		onLeaveCancelled(e) {
			ae(e), P(te, [e]);
		}
	});
}
function Le(e) {
	if (e == null) return null;
	if (_e(e)) return [F(e.enter), F(e.leave)];
	{
		let t = F(e);
		return [t, t];
	}
}
function F(e) {
	return ce(e);
}
function I(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[N] || (e[N] = /* @__PURE__ */ new Set())).add(t);
}
function L(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[N];
	n && (n.delete(t), n.size || (e[N] = void 0));
}
function Re(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var ze = 0;
function Be(e, t, n, r) {
	let i = e._endId = ++ze, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = Ve(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function Ve(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${j}Delay`), a = r(`${j}Duration`), o = He(i, a), s = r(`${M}Delay`), c = r(`${M}Duration`), l = He(s, c), u = null, d = 0, f = 0;
	t === j ? o > 0 && (u = j, d = o, f = a.length) : t === M ? l > 0 && (u = M, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? j : M : null, f = u ? u === j ? a.length : c.length : 0);
	let p = u === j && /\b(?:transform|all)(?:,|$)/.test(r(`${j}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function He(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Ue(t) + Ue(e[n])));
}
function Ue(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function We(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ge(e, t, n) {
	let r = e[N];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var R = /* @__PURE__ */ Symbol("_vod"), Ke = /* @__PURE__ */ Symbol("_vsh"), qe = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[R] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : z(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), z(e, !0), r.enter(e)) : r.leave(e, () => {
			z(e, !1);
		}) : z(e, t));
	},
	beforeUnmount(e, { value: t }) {
		z(e, t);
	}
};
function z(e, t) {
	e.style.display = t ? e[R] : "none", e[Ke] = !t;
}
function Je() {
	qe.getSSRProps = ({ value: e }) => {
		if (!e) return { style: { display: "none" } };
	};
}
var Ye = /* @__PURE__ */ Symbol("");
function Xe(e) {
	let t = d();
	if (!t) return;
	let n = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => V(e, n));
	}, r = {
		uid: String(t.uid),
		update: n
	};
	xe(() => r.update = void 0), t.ut = (e, t) => {
		e && (e[B] = [t, r], Qe(e), Ze(e)), n();
	};
	let i = () => {
		let r = e(t.proxy);
		t.ce ? V(t.ce, r) : et(t.subTree, r), n(r);
	};
	te(() => {
		Ce(i);
	}), ve(() => {
		Se(i, b, { flush: "post" });
		let e = new MutationObserver(i);
		e.observe(t.subTree.el.parentNode, { childList: !0 }), ee(() => e.disconnect());
	});
}
var B = /* @__PURE__ */ Symbol("");
function Ze(e, t) {
	let [n, r] = e[B], i;
	if (r.update) for (let a = e; a && a !== n; a = a.nextSibling) a.nodeType === 1 && (!t || (t === !0 || t.has(a)) && (a.getAttribute("data-v-owner") || r.uid) === r.uid) && (a.setAttribute("data-v-owner", r.uid), i = r.update);
	return i;
}
function Qe(e) {
	let t = e.parentNode;
	if (t) {
		let n = t[B];
		n || (n = t[B] = /* @__PURE__ */ new Set(), new MutationObserver($e).observe(t, { childList: !0 })), n.add(e);
	}
}
function $e(e, t) {
	let n = e[0].target, r = n[B], i = /* @__PURE__ */ new Set();
	for (let { addedNodes: t } of e) t.forEach((e) => i.add(e));
	let a = /* @__PURE__ */ new Set();
	r.forEach((e) => {
		e.parentNode === n ? i.size && a.add(Ze(e, i)) : (r.delete(e), Qe(e), a.add(Ze(e, !0)));
	}), a.forEach((e) => e && e()), r.size || (t.disconnect(), n[B] = void 0);
}
function et(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
			et(n.activeBranch, t);
		});
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) V(e.el, t);
	else if (e.type === ue) e.children.forEach((e) => et(e, t));
	else if (e.type === f) {
		let { el: n, anchor: r } = e;
		for (; n && (V(n, t), n !== r);) n = n.nextSibling;
	}
}
function V(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = _(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[Ye] = r;
	}
}
var tt = /(?:^|;)\s*display\s*:/;
function nt(e, t, n) {
	let r = e.style, i = D(n), a = !1;
	if (n && !i) {
		if (t) {
			if (D(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? U(r, t, "");
			}
			else for (let e in t) n[e] ?? U(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? U(r, i, "") : ot(e, i, !D(t) && t ? t[i] : void 0, o) || U(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ye];
			e && (n += ";" + e), r.cssText = n, a = tt.test(n);
		}
	} else t && e.removeAttribute("style");
	R in e && (i && t === n || (e[R] = a ? r.display : ""), e[Ke] && (r.display = "none"));
}
var H = /\s*!important$/;
function U(e, t, n) {
	if (v(n)) n.forEach((n) => U(e, t, n));
	else if (n ??= "", t.startsWith("--")) H.test(n) ? e.setProperty(t, n.replace(H, ""), "important") : e.setProperty(t, n);
	else {
		let r = at(e, t);
		H.test(n) ? e.setProperty(l(r), n.replace(H, ""), "important") : e[r] = n;
	}
}
var rt = [
	"Webkit",
	"Moz",
	"ms"
], it = {};
function at(e, t) {
	let n = it[t];
	if (n) return n;
	let r = c(t);
	if (r !== "filter" && r in e) return it[t] = r;
	r = ye(r);
	for (let n = 0; n < rt.length; n++) {
		let i = rt[n] + r;
		if (i in e) return it[t] = i;
	}
	return t;
}
function ot(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && D(r) && n === r;
}
var st = "http://www.w3.org/1999/xlink";
function ct(e, t, n, i, a, o = ie(t)) {
	i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(st, t.slice(6, t.length)) : e.setAttributeNS(st, t, n) : n == null || o && !we(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : r(n) ? String(n) : n);
}
function lt(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? De(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = we(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function W(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ut(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var dt = /* @__PURE__ */ Symbol("_vei");
function ft(e, t, n, r, i = null) {
	let a = e[dt] || (e[dt] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = ht(t);
		r ? W(e, n, a[t] = yt(r, i), s) : o && (ut(e, n, o, s), a[t] = void 0);
	}
}
var pt = /(Once|Passive|Capture)$/, mt = /^on:?(?:Once|Passive|Capture)$/;
function ht(e) {
	let t, n;
	for (; (n = e.match(pt)) && !mt.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : l(e.slice(2)), t];
}
var gt = 0, _t = /* @__PURE__ */ Promise.resolve(), vt = () => gt ||= (_t.then(() => gt = 0), Date.now());
function yt(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (v(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && be(e, t, 5, a);
			}
		} else be(r, t, 5, [e]);
	};
	return n.value = e, n.attached = vt(), n;
}
var bt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, xt = (e, t, n, r, a, o) => {
	let s = a === "svg";
	t === "class" ? Ge(e, r, s) : t === "style" ? nt(e, n, r) : h(t) ? i(t) || ft(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : St(e, t, r, s)) ? (lt(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ct(e, t, r, s, o, t !== "value")) : e._isVueCE && (Ct(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !D(r))) ? lt(e, c(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ct(e, t, r, s));
};
function St(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && bt(t) && me(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return bt(t) && D(n) ? !1 : t in e;
}
function Ct(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = c(t);
	return Array.isArray(n) ? n.some((e) => c(e) === r) : Object.keys(n).some((e) => c(e) === r);
}
var wt = {};
// @__NO_SIDE_EFFECTS__
function Tt(e, t, n) {
	let r = o(e, t);
	x(r) && (r = u({}, r, t));
	class i extends Ot {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Et = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ Tt(e, t, _n)), Dt = typeof HTMLElement < "u" ? HTMLElement : class {}, Ot = class e extends Dt {
	constructor(e, t = {}, n = gn) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== gn ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(u({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, se(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !v(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = ce(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[c(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._connected && this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) ge(this, e) || Object.defineProperty(this, e, { get: () => p(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = v(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(c)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : wt, r = c(e);
		t && this._numberProps && this._numberProps[r] && (n = ce(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === wt ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(l(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(l(e), t + "") : t || this.removeAttribute(l(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), mn(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = Te(this._def, u(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, x(t[0]) ? u({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), l(e) !== e && t(l(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
};
function kt(e) {
	let t = d();
	return t && t.ce || null;
}
function At() {
	let e = kt();
	return e && e.shadowRoot;
}
function jt(e = "$style") {
	{
		let t = d();
		if (!t) return s;
		let n = t.type.__cssModules;
		return n && n[e] || s;
	}
}
var Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ Symbol("_moveCb"), Pt = /* @__PURE__ */ Symbol("_enterCb"), Ft = /* @__PURE__ */ new WeakMap(), It = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ u({}, Ne, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let r = d(), i = y(), a, o, s, c, l = () => (c === void 0 && (c = a.length > 0 && Wt(a[0].el, r.vnode.el, Rt(e))), c);
		return fe(() => {
			if (Ft.delete(r), !l()) {
				a = [], s = void 0;
				return;
			}
			let t = Rt(e);
			a.forEach(Lt);
			let n = s && Ut(s, r.vnode.el);
			s = void 0, a.forEach((e) => zt(e, n));
			let i = a.filter(Bt);
			We(r.vnode.el), i.forEach((e) => {
				let n = e.el, r = n.style;
				I(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[G] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[G] = null, L(n, t));
				};
				n.addEventListener("transitionend", i);
			}), a = [];
		}), () => {
			let u = n(e), d = Ie(u), f = u.tag || ue;
			if (a = [], c = void 0, o) for (let e = 0; e < o.length; e++) {
				let t = o[e];
				t.el && t.el instanceof Element && !t.el[Ke] && (a.push(t), m(t, oe(t, d, i, r)), Mt.set(t, K(t.el)));
			}
			o = t.default ? he(t.default()) : [];
			for (let e = 0; e < o.length; e++) {
				let t = o[e];
				t.key != null && m(t, oe(t, d, i, r));
			}
			return a.length && (s = Vt(r), Ft.set(r, l)), Te(f, null, o);
		};
	}
});
function Lt(e) {
	let t = e.el;
	t[G] && t[G](), t[Pt] && t[Pt]();
}
function Rt(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function zt(e, t) {
	Nt.set(e, K(e.el, t));
}
function Bt(e) {
	let t = Mt.get(e), n = Nt.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function K(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function Vt(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = Ft.get(n);
		if (r) {
			let i = Ht(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(u(K(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function Ht(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function Ut(e, t) {
	let n = e.find((e) => e.willMove() && e.item.contains(t));
	return n && K(n.item, n);
}
function Wt(e, t, n) {
	let r = e.cloneNode(), i = e[N];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = Ve(r);
	return a.removeChild(r), o;
}
var q = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return v(t) ? (e) => ne(t, e) : t;
};
function Gt(e) {
	e.target.composing = !0;
}
function Kt(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var J = /* @__PURE__ */ Symbol("_assign"), Y = /* @__PURE__ */ Symbol("_initialValue");
function qt(e, t, n) {
	return t && (e = e.trim()), n && (e = T(e)), e;
}
var X = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Y] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Y] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[J] = q(i);
		let a = r || i.props && i.props.type === "number";
		W(e, t ? "change" : "input", (t) => {
			t.target.composing || e[J](qt(e.value, n, a));
		}), (n || a) && W(e, "change", () => {
			e.value = qt(e.value, n, a);
		}), t || (W(e, "compositionstart", Gt), W(e, "compositionend", Kt), W(e, "change", Kt));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Y];
		delete e[Y], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[J](qt(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[J] = q(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? T(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Jt = {
	deep: !0,
	created(e, t, n) {
		e[J] = q(n), W(e, "change", () => {
			let t = e._modelValue, n = Z(e), r = e.checked, i = e[J];
			if (v(t)) {
				let e = C(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (E(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(en(e, r));
		});
	},
	mounted: Yt,
	beforeUpdate(e, t, n) {
		e[J] = q(n), Yt(e, t, n);
	}
};
function Yt(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (v(t)) i = C(t, r.props.value) > -1;
	else if (E(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = O(t, en(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Xt = {
	created(e, { value: t }, n) {
		e.checked = O(t, n.props.value), e[J] = q(n), W(e, "change", () => {
			e[J](Z(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[J] = q(r), t !== n && (e.checked = O(t, r.props.value));
	}
}, Zt = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, W(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? T(Z(e)) : Z(e)), r = e.multiple, i = r ? E(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? v(i) ? t.slice() : t : i];
			try {
				e[J](i);
			} finally {
				se(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[J] = q(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		$t(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[J] = q(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && Qt(t, r[1], r[0]) || $t(e, t, n);
	}
};
function Qt(e, t, n) {
	if (!n || v(e)) return O(e, t);
	if (E(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function $t(e, t, n = !1) {
	let r = e.multiple, i = v(t);
	if (!r || i || E(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = Z(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : C(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(T(s));
			} else if (O(Z(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Z(e) {
	return "_value" in e ? e._value : e.value;
}
function en(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var tn = {
	created(e, t, n) {
		Q(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		Q(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		Q(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		Q(e, t, n, r, "updated");
	}
};
function nn(e, t) {
	switch (e) {
		case "SELECT": return Zt;
		case "TEXTAREA": return X;
		default: switch (t) {
			case "checkbox": return Jt;
			case "radio": return Xt;
			default: return X;
		}
	}
}
function Q(e, t, n, r, i) {
	let a = nn(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
function rn() {
	X.getSSRProps = ({ value: e }) => ({ value: e }), Xt.getSSRProps = ({ value: e }, t) => {
		if (t.props && O(t.props.value, e)) return { checked: !0 };
	}, Jt.getSSRProps = ({ value: e }, t) => {
		if (v(e)) {
			if (t.props && C(e, t.props.value) > -1) return { checked: !0 };
		} else if (E(e)) {
			if (t.props && e.has(t.props.value)) return { checked: !0 };
		} else if (e) return { checked: !0 };
	}, tn.getSSRProps = (e, t) => {
		if (typeof t.type != "string") return;
		let n = nn(t.type.toUpperCase(), t.props && t.props.type);
		if (n.getSSRProps) return n.getSSRProps(e, t);
	};
}
var an = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], on = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => an.some((n) => e[`${n}Key`] && !t.includes(n))
}, sn = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = on[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, cn = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, ln = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = l(n.key);
		if (t.some((e) => e === r || cn[e] === r)) return e(n);
	}));
}, un = /* @__PURE__ */ u({ patchProp: xt }, je), $, dn = !1;
function fn() {
	return $ ||= a(un);
}
function pn() {
	return $ = dn ? $ : de(un), dn = !0, $;
}
var mn = ((...e) => {
	fn().render(...e);
}), hn = ((...e) => {
	pn().hydrate(...e);
}), gn = ((...e) => {
	let t = fn().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = yn(e);
		if (!r) return;
		let i = t._component;
		me(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, vn(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
}), _n = ((...e) => {
	let t = pn().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let t = yn(e);
		if (t) return n(t, !0, vn(t));
	}, t;
});
function vn(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function yn(e) {
	return D(e) ? document.querySelector(e) : e;
}
var bn = !1, xn = () => {
	bn || (bn = !0, rn(), Je());
}, Sn = /* @__PURE__ */ e({
	ZIndexKey: () => Cn,
	useZIndex: () => wn
}), Cn = Symbol("z-index-manager");
function wn(e, n = {}, r) {
	let i = r ?? w(Cn);
	if (!i) throw Error("ZIndexService must be provided before using useZIndex");
	let a = i, o = S(), s = S(), c = g(() => o.value === void 0 ? s.value : a.get(o.value)?.zIndex), l = g(() => o.value !== void 0 && a.isTop(o.value));
	function u() {
		o.value !== void 0 && (s.value = a.get(o.value)?.zIndex, a.close(o.value), o.value = void 0);
	}
	function d() {
		o.value !== void 0 && a.bringToFront(o.value);
	}
	return Se([
		() => t(e),
		() => t(n).zIndex,
		() => t(n).interactive
	], ([e, t, n]) => {
		u(), e && (o.value = a.open({
			interactive: n,
			zIndex: t
		}));
	}, {
		flush: "sync",
		immediate: !0
	}), xe(u), {
		bringToFront: d,
		close: u,
		isTop: l,
		zIndex: c
	};
}
var Tn = /* @__PURE__ */ e({ PopupContainerKey: () => En }), En = Symbol("popup-container"), Dn = /* @__PURE__ */ e({ SFormContextKey: () => On }), On = Symbol("s-form-context"), kn = /* @__PURE__ */ e({
	SFormFieldContextKey: () => An,
	useSFormFieldStatus: () => Mn
}), An = Symbol("s-form-field-status"), jn = {
	errors: g(() => []),
	status: g(() => void 0),
	touched: g(() => !1),
	warnings: g(() => [])
};
function Mn() {
	return w(An, jn);
}
var Nn = /* @__PURE__ */ e({
	provideInspectorLayout: () => Fn,
	useInspectorLayout: () => In
}), Pn = Symbol("inspector-layout");
function Fn(e) {
	le(Pn, e);
}
function In(e = "panel") {
	return w(Pn, e);
}
export { At as A, Jt as C, sn as D, gn as E, _n as F, Cn as I, Ot as M, tn as N, hn as O, ln as P, X as S, Xt as T, Dn as _, En as a, xt as b, Tt as c, In as d, qe as f, Nn as g, jt as h, Sn as i, On as j, mn as k, Pe as l, je as m, kn as n, Et as o, It as p, kt as r, Tn as s, An as t, Fn as u, Zt as v, Xe as w, wn as x, xn as y };
