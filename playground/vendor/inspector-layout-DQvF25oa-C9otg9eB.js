import { r as e } from "./rolldown-runtime-DKYsOz5J-BDdmfl6Z.js";
import { As as t, Bi as n, Co as r, Cs as i, Ds as a, Eo as o, Es as s, Is as c, Ka as l, Ki as u, Ma as d, Ms as f, Ns as p, Os as m, Ps as h, Sa as ee, Ss as g, Ts as _, Ua as v, Vs as y, Wi as te, Xa as ne, Za as re, Zi as b, Zo as x, _s as S, aa as ie, bs as C, da as ae, ea as w, eo as oe, fo as se, fs as ce, gs as le, hs as T, js as ue, ks as de, lo as fe, ms as pe, no as me, ns as he, pa as ge, ps as _e, sa as ve, ss as ye, us as E, vs as be, wa as xe, ws as Se, xa as D, xs as Ce, ys as O, za as we, zi as Te } from "./types-B8tu2Vnx-DanZ2vha.js";
// ../node_modules/.pnpm/@vue+runtime-dom@3.5.46/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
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
}, Ne = /* @__PURE__ */ S({}, n, Me), Pe = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = Ne, e))((e, { slots: t }) => xe(Te, Ie(e), t)), P = (e, t = []) => {
	g(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, Fe = (e) => e ? g(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function Ie(e) {
	let t = {};
	for (let n in e) n in Me || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: l = o, appearToClass: u = s, leaveFromClass: d = `${n}-leave-from`, leaveActiveClass: f = `${n}-leave-active`, leaveToClass: p = `${n}-leave-to` } = e, m = Le(i), h = m && m[0], ee = m && m[1], { onBeforeEnter: g, onEnter: _, onEnterCancelled: v, onLeave: y, onLeaveCancelled: te, onBeforeAppear: ne = g, onAppear: re = _, onAppearCancelled: b = v } = t, x = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, I(e, t ? u : s), I(e, t ? l : o), n && n();
	}, ie = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, I(e, d), I(e, p), I(e, f), t && t();
	}, C = (e) => (t, n) => {
		let i = e ? re : _, o = () => {
			t._enterResolve === o && x(t, e, n);
		};
		t._enterResolve = o, P(i, [t, o]), ze(() => {
			I(t, e ? c : a), t._enterResolve === o && (F(t, e ? u : s), Fe(i) || Ve(t, r, h, o));
		});
	};
	return S(t, {
		onBeforeEnter(e) {
			P(g, [e]), F(e, a), F(e, o);
		},
		onBeforeAppear(e) {
			P(ne, [e]), F(e, c), F(e, l);
		},
		onEnter: C(!1),
		onAppear: C(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && ie(e, t);
			};
			e._leaveResolve = n, F(e, d), e._enterCancelled ? (F(e, f), Ge(e)) : (Ge(e), F(e, f)), ze(() => {
				e._leaveResolve === n && (I(e, d), F(e, p), Fe(y) || Ve(e, r, ee, n));
			}), P(y, [e, n]);
		},
		onEnterCancelled(e) {
			x(e, !1, void 0, !0), P(v, [e]);
		},
		onAppearCancelled(e) {
			x(e, !0, void 0, !0), P(b, [e]);
		},
		onLeaveCancelled(e) {
			ie(e), P(te, [e]);
		}
	});
}
function Le(e) {
	if (e == null) return null;
	if (_(e)) return [Re(e.enter), Re(e.leave)];
	{
		let t = Re(e);
		return [t, t];
	}
}
function Re(e) {
	return y(e);
}
function F(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[N] || (e[N] = /* @__PURE__ */ new Set())).add(t);
}
function I(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[N];
	n && (n.delete(t), n.size || (e[N] = void 0));
}
function ze(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Be = 0;
function Ve(e, t, n, r) {
	let i = e._endId = ++Be, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = He(e, t);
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
function He(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${j}Delay`), a = r(`${j}Duration`), o = Ue(i, a), s = r(`${M}Delay`), c = r(`${M}Duration`), l = Ue(s, c), u = null, d = 0, f = 0;
	t === j ? o > 0 && (u = j, d = o, f = a.length) : t === M ? l > 0 && (u = M, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? j : M : null, f = u ? u === j ? a.length : c.length : 0);
	let p = u === j && /\b(?:transform|all)(?:,|$)/.test(r(`${j}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Ue(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => We(t) + We(e[n])));
}
function We(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Ge(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ke(e, t, n) {
	let r = e[N];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var L = /* @__PURE__ */ Symbol("_vod"), qe = /* @__PURE__ */ Symbol("_vsh"), Je = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[L] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : R(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), R(e, !0), r.enter(e)) : r.leave(e, () => {
			R(e, !1);
		}) : R(e, t));
	},
	beforeUnmount(e, { value: t }) {
		R(e, t);
	}
};
function R(e, t) {
	e.style.display = t ? e[L] : "none", e[qe] = !t;
}
function Ye() {
	Je.getSSRProps = ({ value: e }) => {
		if (!e) return { style: { display: "none" } };
	};
}
var Xe = /* @__PURE__ */ Symbol("");
function Ze(e) {
	let t = D();
	if (!t) return;
	let n = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => B(e, n));
	}, r = {
		uid: String(t.uid),
		update: n
	};
	x(() => r.update = void 0), t.ut = (e, t) => {
		e && (e[z] = [t, r], $e(e), Qe(e)), n();
	};
	let i = () => {
		let r = e(t.proxy);
		t.ce ? B(t.ce, r) : tt(t.subTree, r), n(r);
	};
	v(() => {
		me(i);
	}), l(() => {
		o(i, pe, { flush: "post" });
		let e = new MutationObserver(i);
		e.observe(t.subTree.el.parentNode, { childList: !0 }), ne(() => e.disconnect());
	});
}
var z = /* @__PURE__ */ Symbol("");
function Qe(e, t) {
	let [n, r] = e[z], i;
	if (r.update) for (let a = e; a && a !== n; a = a.nextSibling) a.nodeType === 1 && (!t || (t === !0 || t.has(a)) && (a.getAttribute("data-v-owner") || r.uid) === r.uid) && (a.setAttribute("data-v-owner", r.uid), i = r.update);
	return i;
}
function $e(e) {
	let t = e.parentNode;
	if (t) {
		let n = t[z];
		n || (n = t[z] = /* @__PURE__ */ new Set(), new MutationObserver(et).observe(t, { childList: !0 })), n.add(e);
	}
}
function et(e, t) {
	let n = e[0].target, r = n[z], i = /* @__PURE__ */ new Set();
	for (let { addedNodes: t } of e) t.forEach((e) => i.add(e));
	let a = /* @__PURE__ */ new Set();
	r.forEach((e) => {
		e.parentNode === n ? i.size && a.add(Qe(e, i)) : (r.delete(e), $e(e), a.add(Qe(e, !0)));
	}), a.forEach((e) => e && e()), r.size || (t.disconnect(), n[z] = void 0);
}
function tt(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
			tt(n.activeBranch, t);
		});
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) B(e.el, t);
	else if (e.type === te) e.children.forEach((e) => tt(e, t));
	else if (e.type === u) {
		let { el: n, anchor: r } = e;
		for (; n && (B(n, t), n !== r);) n = n.nextSibling;
	}
}
function B(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = c(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[Xe] = r;
	}
}
var nt = /(?:^|;)\s*display\s*:/;
function rt(e, n, r) {
	let i = e.style, a = t(r), o = !1;
	if (r && !a) {
		if (n) {
			if (t(n)) for (let e of n.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				r[t] ?? H(i, t, "");
			}
			else for (let e in n) r[e] ?? H(i, e, "");
		}
		for (let a in r) {
			a === "display" && (o = !0);
			let s = r[a];
			s == null ? H(i, a, "") : st(e, a, !t(n) && n ? n[a] : void 0, s) || H(i, a, s);
		}
	} else if (a) {
		if (n !== r) {
			let e = i[Xe];
			e && (r += ";" + e), i.cssText = r, o = nt.test(r);
		}
	} else n && e.removeAttribute("style");
	L in e && (a && n === r || (e[L] = o ? i.display : ""), e[qe] && (i.display = "none"));
}
var V = /\s*!important$/;
function H(e, t, n) {
	if (g(n)) n.forEach((n) => H(e, t, n));
	else if (n ??= "", t.startsWith("--")) V.test(n) ? e.setProperty(t, n.replace(V, ""), "important") : e.setProperty(t, n);
	else {
		let r = ot(e, t);
		V.test(n) ? e.setProperty(O(r), n.replace(V, ""), "important") : e[r] = n;
	}
}
var it = [
	"Webkit",
	"Moz",
	"ms"
], at = {};
function ot(e, t) {
	let n = at[t];
	if (n) return n;
	let r = T(t);
	if (r !== "filter" && r in e) return at[t] = r;
	r = le(r);
	for (let n = 0; n < it.length; n++) {
		let i = it[n] + r;
		if (i in e) return at[t] = i;
	}
	return t;
}
function st(e, n, r, i) {
	return e.tagName === "TEXTAREA" && (n === "width" || n === "height") && t(i) && r === i;
}
var ct = "http://www.w3.org/1999/xlink";
function lt(e, t, n, r, i, a = de(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ct, t.slice(6, t.length)) : e.setAttributeNS(ct, t, n) : n == null || a && !C(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : ue(n) ? String(n) : n);
}
function ut(e, t, n, r, i) {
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
		r === "boolean" ? n = C(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function U(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function dt(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ft = /* @__PURE__ */ Symbol("_vei");
function pt(e, t, n, r, i = null) {
	let a = e[ft] || (e[ft] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = gt(t);
		r ? U(e, n, a[t] = bt(r, i), s) : o && (dt(e, n, o, s), a[t] = void 0);
	}
}
var mt = /(Once|Passive|Capture)$/, ht = /^on:?(?:Once|Passive|Capture)$/;
function gt(e) {
	let t, n;
	for (; (n = e.match(mt)) && !ht.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
}
var _t = 0, vt = /* @__PURE__ */ Promise.resolve(), yt = () => _t ||= (vt.then(() => _t = 0), Date.now());
function bt(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (g(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && b(e, t, 5, a);
			}
		} else b(r, t, 5, [e]);
	};
	return n.value = e, n.attached = yt(), n;
}
var xt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, St = (e, n, r, i, a, o) => {
	let c = a === "svg";
	n === "class" ? Ke(e, i, c) : n === "style" ? rt(e, r, i) : s(n) ? Se(n) || pt(e, n, r, i, o) : (n[0] === "." ? (n = n.slice(1), 1) : n[0] === "^" ? (n = n.slice(1), 0) : Ct(e, n, i, c)) ? (ut(e, n, i), e.tagName.includes("-") || n !== "value" && n !== "checked" && n !== "selected" || lt(e, n, i, c, o, n !== "value")) : e._isVueCE && (wt(e, n) || e._def.__asyncLoader && (/[A-Z]/.test(n) || !t(i))) ? ut(e, T(n), i, o, n) : (n === "true-value" ? e._trueValue = i : n === "false-value" && (e._falseValue = i), lt(e, n, i, c));
};
function Ct(e, n, r, a) {
	if (a) return !!(n === "innerHTML" || n === "textContent" || n in e && xt(n) && i(r));
	if (n === "spellcheck" || n === "draggable" || n === "translate" || n === "autocorrect" || n === "sandbox" && e.tagName === "IFRAME" || n === "form" || n === "list" && e.tagName === "INPUT" || n === "type" && e.tagName === "TEXTAREA") return !1;
	if (n === "width" || n === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return xt(n) && t(r) ? !1 : n in e;
}
function wt(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = T(t);
	return Array.isArray(n) ? n.some((e) => T(e) === r) : Object.keys(n).some((e) => T(e) === r);
}
var Tt = {};
// @__NO_SIDE_EFFECTS__
function Et(e, t, n) {
	let r = ge(e, t);
	a(r) && (r = S({}, r, t));
	class i extends kt {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Dt = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ Et(e, t, vn)), Ot = typeof HTMLElement < "u" ? HTMLElement : class {}, kt = class e extends Ot {
	constructor(e, t = {}, n = _n) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== _n ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(S({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, we(() => {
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
			if (n && !g(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = y(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[T(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._connected && this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		__VUE_PROD_DEVTOOLS__ && !e.name && (e.name = "VueElement"), this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) be(this, e) || Object.defineProperty(this, e, { get: () => ce(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = g(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(T)) Object.defineProperty(this, e, {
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Tt, r = T(e);
		t && this._numberProps && this._numberProps[r] && (n = y(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Tt ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(O(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(O(e), t + "") : t || this.removeAttribute(O(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), hn(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = ae(this._def, S(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, a(t[0]) ? S({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), O(e) !== e && t(O(e), n);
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
function At(e) {
	let t = D();
	return t && t.ce || null;
}
function jt() {
	let e = At();
	return e && e.shadowRoot;
}
function Mt(e = "$style") {
	{
		let t = D();
		if (!t) return _e;
		let n = t.type.__cssModules;
		return n && n[e] || _e;
	}
}
var Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ Symbol("_moveCb"), Ft = /* @__PURE__ */ Symbol("_enterCb"), It = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ S({}, Ne, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = D(), i = r(), a, o, s, c, l = () => (c === void 0 && (c = a.length > 0 && Gt(a[0].el, n.vnode.el, zt(e))), c);
		return re(() => {
			if (It.delete(n), !l()) {
				a = [], s = void 0;
				return;
			}
			let t = zt(e);
			a.forEach(Rt);
			let r = s && Wt(s, n.vnode.el);
			s = void 0, a.forEach((e) => Bt(e, r));
			let i = a.filter(Vt);
			Ge(n.vnode.el), i.forEach((e) => {
				let n = e.el, r = n.style;
				F(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[W] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[W] = null, I(n, t));
				};
				n.addEventListener("transitionend", i);
			}), a = [];
		}), () => {
			let r = ye(e), u = Ie(r), d = r.tag || te;
			if (a = [], c = void 0, o) for (let e = 0; e < o.length; e++) {
				let t = o[e];
				t.el && t.el instanceof Element && !t.el[qe] && (a.push(t), se(t, fe(t, u, i, n)), Nt.set(t, G(t.el)));
			}
			o = t.default ? ee(t.default()) : [];
			for (let e = 0; e < o.length; e++) {
				let t = o[e];
				t.key != null && se(t, fe(t, u, i, n));
			}
			return a.length && (s = Ht(n), It.set(n, l)), ae(d, null, o);
		};
	}
});
function Rt(e) {
	let t = e.el;
	t[W] && t[W](), t[Ft] && t[Ft]();
}
function zt(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function Bt(e, t) {
	Pt.set(e, G(e.el, t));
}
function Vt(e) {
	let t = Nt.get(e), n = Pt.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function G(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function Ht(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = It.get(n);
		if (r) {
			let i = Ut(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(S(G(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function Ut(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function Wt(e, t) {
	let n = e.find((e) => e.willMove() && e.item.contains(t));
	return n && G(n.item, n);
}
function Gt(e, t, n) {
	let r = e.cloneNode(), i = e[N];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = He(r);
	return a.removeChild(r), o;
}
var K = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return g(t) ? (e) => Ce(t, e) : t;
};
function Kt(e) {
	e.target.composing = !0;
}
function qt(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var q = /* @__PURE__ */ Symbol("_assign"), J = /* @__PURE__ */ Symbol("_initialValue");
function Jt(e, t, n) {
	return t && (e = e.trim()), n && (e = h(e)), e;
}
var Y = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[J] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[J] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[q] = K(i);
		let a = r || i.props && i.props.type === "number";
		U(e, t ? "change" : "input", (t) => {
			t.target.composing || e[q](Jt(e.value, n, a));
		}), (n || a) && U(e, "change", () => {
			e.value = Jt(e.value, n, a);
		}), t || (U(e, "compositionstart", Kt), U(e, "compositionend", qt), U(e, "change", qt));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[J];
		delete e[J], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[q](Jt(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[q] = K(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? h(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Yt = {
	deep: !0,
	created(e, t, n) {
		e[q] = K(n), U(e, "change", () => {
			let t = e._modelValue, n = X(e), r = e.checked, i = e[q];
			if (g(t)) {
				let e = p(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (m(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(tn(e, r));
		});
	},
	mounted: Xt,
	beforeUpdate(e, t, n) {
		e[q] = K(n), Xt(e, t, n);
	}
};
function Xt(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (g(t)) i = p(t, r.props.value) > -1;
	else if (m(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = f(t, tn(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Zt = {
	created(e, { value: t }, n) {
		e.checked = f(t, n.props.value), e[q] = K(n), U(e, "change", () => {
			e[q](X(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[q] = K(r), t !== n && (e.checked = f(t, r.props.value));
	}
}, Qt = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, U(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? h(X(e)) : X(e)), r = e.multiple, i = r ? m(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? g(i) ? t.slice() : t : i];
			try {
				e[q](i);
			} finally {
				we(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[q] = K(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		en(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[q] = K(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && $t(t, r[1], r[0]) || en(e, t, n);
	}
};
function $t(e, t, n) {
	if (!n || g(e)) return f(e, t);
	if (m(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function en(e, t, n = !1) {
	let r = e.multiple, i = g(t);
	if (!r || i || m(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = X(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : p(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(h(s));
			} else if (f(X(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function X(e) {
	return "_value" in e ? e._value : e.value;
}
function tn(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var nn = {
	created(e, t, n) {
		Z(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		Z(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		Z(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		Z(e, t, n, r, "updated");
	}
};
function rn(e, t) {
	switch (e) {
		case "SELECT": return Qt;
		case "TEXTAREA": return Y;
		default: switch (t) {
			case "checkbox": return Yt;
			case "radio": return Zt;
			default: return Y;
		}
	}
}
function Z(e, t, n, r, i) {
	let a = rn(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
function an() {
	Y.getSSRProps = ({ value: e }) => ({ value: e }), Zt.getSSRProps = ({ value: e }, t) => {
		if (t.props && f(t.props.value, e)) return { checked: !0 };
	}, Yt.getSSRProps = ({ value: e }, t) => {
		if (g(e)) {
			if (t.props && p(e, t.props.value) > -1) return { checked: !0 };
		} else if (m(e)) {
			if (t.props && e.has(t.props.value)) return { checked: !0 };
		} else if (e) return { checked: !0 };
	}, nn.getSSRProps = (e, t) => {
		if (typeof t.type != "string") return;
		let n = rn(t.type.toUpperCase(), t.props && t.props.type);
		if (n.getSSRProps) return n.getSSRProps(e, t);
	};
}
var on = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], sn = {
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
	exact: (e, t) => on.some((n) => e[`${n}Key`] && !t.includes(n))
}, cn = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = sn[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, ln = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, un = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = O(n.key);
		if (t.some((e) => e === r || ln[e] === r)) return e(n);
	}));
}, dn = /* @__PURE__ */ S({ patchProp: St }, je), Q, fn = !1;
function pn() {
	return Q ||= ve(dn);
}
function mn() {
	return Q = fn ? Q : ie(dn), fn = !0, Q;
}
var hn = ((...e) => {
	pn().render(...e);
}), gn = ((...e) => {
	mn().hydrate(...e);
}), _n = ((...e) => {
	let t = pn().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = bn(e);
		if (!r) return;
		let a = t._component;
		i(a) || a.render || a.template || (a.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let o = n(r, !1, yn(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), o;
	}, t;
}), vn = ((...e) => {
	let t = mn().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let t = bn(e);
		if (t) return n(t, !0, yn(t));
	}, t;
});
function yn(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function bn(e) {
	return t(e) ? document.querySelector(e) : e;
}
var xn = !1, Sn = () => {
	xn || (xn = !0, an(), Ye());
}, Cn = /* @__PURE__ */ e({
	ZIndexKey: () => wn,
	useZIndex: () => Tn
}), wn = Symbol("z-index-manager");
function Tn(e, t = {}, n) {
	let r = n ?? d(wn);
	if (!r) throw Error("ZIndexService must be provided before using useZIndex");
	let i = r, a = he(), s = he(), c = w(() => a.value === void 0 ? s.value : i.get(a.value)?.zIndex), l = w(() => a.value !== void 0 && i.isTop(a.value));
	function u() {
		a.value !== void 0 && (s.value = i.get(a.value)?.zIndex, i.close(a.value), a.value = void 0);
	}
	function f() {
		a.value !== void 0 && i.bringToFront(a.value);
	}
	return o([
		() => E(e),
		() => E(t).zIndex,
		() => E(t).interactive
	], ([e, t, n]) => {
		u(), e && (a.value = i.open({
			interactive: n,
			zIndex: t
		}));
	}, {
		flush: "sync",
		immediate: !0
	}), x(u), {
		bringToFront: f,
		close: u,
		isTop: l,
		zIndex: c
	};
}
var En = /* @__PURE__ */ e({ PopupContainerKey: () => Dn }), Dn = Symbol("popup-container"), On = /* @__PURE__ */ e({ SFormContextKey: () => kn }), kn = Symbol("s-form-context"), An = /* @__PURE__ */ e({
	SFormFieldContextKey: () => $,
	useSFormFieldStatus: () => Mn
}), $ = Symbol("s-form-field-status"), jn = {
	errors: w(() => []),
	status: w(() => void 0),
	touched: w(() => !1),
	warnings: w(() => [])
};
function Mn() {
	return d($, jn);
}
// ../packages/print-studio/dist/es/inspector-layout-DQvF25oa.js
var Nn = /* @__PURE__ */ e({
	provideInspectorLayout: () => Fn,
	useInspectorLayout: () => In
}), Pn = Symbol("inspector-layout");
function Fn(e) {
	oe(Pn, e);
}
function In(e = "panel") {
	return d(Pn, e);
}
export { nn as A, St as C, At as D, Ze as E, un as F, cn as I, Qt as M, Y as N, jt as O, Je as P, je as S, Mt as T, vn as _, Dn as a, gn as b, Tn as c, Cn as d, En as f, _n as g, kt as h, wn as i, Zt as j, Yt as k, An as l, Lt as m, In as n, On as o, Pe as p, Nn as r, $ as s, Fn as t, kn as u, Et as v, hn as w, Sn as x, Dt as y };
