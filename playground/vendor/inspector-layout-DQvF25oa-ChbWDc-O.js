import { r as e } from "./rolldown-runtime-DKYsOz5J-BDdmfl6Z.js";
import { $a as t, $i as n, $o as r, As as i, Ca as a, Cs as o, Ds as s, Ea as c, Es as l, Fs as u, Ga as d, Hi as f, Is as p, Ja as m, Ji as ee, Ki as h, Ms as g, Ns as te, Oo as _, Os as v, Pa as y, Ps as b, Qa as ne, Rs as re, Ss as x, To as S, Ts as C, Us as ie, Va as ae, Vi as oe, _s as w, bs as se, do as ce, fs as le, gs as ue, ha as de, hs as fe, io as pe, is as me, js as he, ks as ge, la as _e, ls as ve, mo as ye, ms as be, na as T, no as xe, pa as Se, sa as Ce, vs as we, wa as Te, ws as E, xs as D, ys as O } from "./types-BllerVV0-BepxsXZK.js";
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
}, Ne = /* @__PURE__ */ O({}, f, Me), Pe = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = Ne, e))((e, { slots: t }) => c(oe, Ie(e), t)), P = (e, t = []) => {
	E(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, Fe = (e) => e ? E(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function Ie(e) {
	let t = {};
	for (let n in e) n in Me || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: l = o, appearToClass: u = s, leaveFromClass: d = `${n}-leave-from`, leaveActiveClass: f = `${n}-leave-active`, leaveToClass: p = `${n}-leave-to` } = e, m = Le(i), ee = m && m[0], h = m && m[1], { onBeforeEnter: g, onEnter: te, onEnterCancelled: _, onLeave: v, onLeaveCancelled: y, onBeforeAppear: b = g, onAppear: ne = te, onAppearCancelled: re = _ } = t, x = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, I(e, t ? u : s), I(e, t ? l : o), n && n();
	}, S = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, I(e, d), I(e, p), I(e, f), t && t();
	}, C = (e) => (t, n) => {
		let i = e ? ne : te, o = () => {
			t._enterResolve === o && x(t, e, n);
		};
		t._enterResolve = o, P(i, [t, o]), ze(() => {
			I(t, e ? c : a), t._enterResolve === o && (F(t, e ? u : s), Fe(i) || Ve(t, r, ee, o));
		});
	};
	return O(t, {
		onBeforeEnter(e) {
			P(g, [e]), F(e, a), F(e, o);
		},
		onBeforeAppear(e) {
			P(b, [e]), F(e, c), F(e, l);
		},
		onEnter: C(!1),
		onAppear: C(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && S(e, t);
			};
			e._leaveResolve = n, F(e, d), e._enterCancelled ? (F(e, f), Ge(e)) : (Ge(e), F(e, f)), ze(() => {
				e._leaveResolve === n && (I(e, d), F(e, p), Fe(v) || Ve(e, r, h, n));
			}), P(v, [e, n]);
		},
		onEnterCancelled(e) {
			x(e, !1, void 0, !0), P(_, [e]);
		},
		onAppearCancelled(e) {
			x(e, !0, void 0, !0), P(re, [e]);
		},
		onLeaveCancelled(e) {
			S(e), P(y, [e]);
		}
	});
}
function Le(e) {
	if (e == null) return null;
	if (s(e)) return [Re(e.enter), Re(e.leave)];
	{
		let t = Re(e);
		return [t, t];
	}
}
function Re(e) {
	return ie(e);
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
	let t = a();
	if (!t) return;
	let n = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => B(e, n));
	}, i = {
		uid: String(t.uid),
		update: n
	};
	r(() => i.update = void 0), t.ut = (e, t) => {
		e && (e[z] = [t, i], $e(e), Qe(e)), n();
	};
	let o = () => {
		let r = e(t.proxy);
		t.ce ? B(t.ce, r) : tt(t.subTree, r), n(r);
	};
	d(() => {
		pe(o);
	}), m(() => {
		_(o, ue, { flush: "post" });
		let e = new MutationObserver(o);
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
	else if (e.type === h) e.children.forEach((e) => tt(e, t));
	else if (e.type === ee) {
		let { el: n, anchor: r } = e;
		for (; n && (B(n, t), n !== r);) n = n.nextSibling;
	}
}
function B(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = re(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[Xe] = r;
	}
}
var nt = /(?:^|;)\s*display\s*:/;
function rt(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? H(r, t, "");
			}
			else for (let e in t) n[e] ?? H(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? H(r, i, "") : st(e, i, !g(t) && t ? t[i] : void 0, o) || H(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Xe];
			e && (n += ";" + e), r.cssText = n, a = nt.test(n);
		}
	} else t && e.removeAttribute("style");
	L in e && (i && t === n || (e[L] = a ? r.display : ""), e[qe] && (r.display = "none"));
}
var V = /\s*!important$/;
function H(e, t, n) {
	if (E(n)) n.forEach((n) => H(e, t, n));
	else if (n ??= "", t.startsWith("--")) V.test(n) ? e.setProperty(t, n.replace(V, ""), "important") : e.setProperty(t, n);
	else {
		let r = ot(e, t);
		V.test(n) ? e.setProperty(D(r), n.replace(V, ""), "important") : e[r] = n;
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
	let r = w(t);
	if (r !== "filter" && r in e) return at[t] = r;
	r = we(r);
	for (let n = 0; n < it.length; n++) {
		let i = it[n] + r;
		if (i in e) return at[t] = i;
	}
	return t;
}
function st(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var ct = "http://www.w3.org/1999/xlink";
function lt(e, t, n, r, i, a = he(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ct, t.slice(6, t.length)) : e.setAttributeNS(ct, t, n) : n == null || a && !x(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : te(n) ? String(n) : n);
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
		r === "boolean" ? n = x(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
	return [e[2] === ":" ? e.slice(3) : D(e.slice(2)), t];
}
var _t = 0, vt = /* @__PURE__ */ Promise.resolve(), yt = () => _t ||= (vt.then(() => _t = 0), Date.now());
function bt(e, t) {
	let r = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= r.attached) return;
		let i = r.value;
		if (E(i)) {
			let r = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				r.call(e), e._stopped = !0;
			};
			let a = i.slice(), o = [e];
			for (let r = 0; r < a.length && !e._stopped; r++) {
				let e = a[r];
				e && n(e, t, 5, o);
			}
		} else n(i, t, 5, [e]);
	};
	return r.value = e, r.attached = yt(), r;
}
var xt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, St = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Ke(e, r, o) : t === "style" ? rt(e, n, r) : v(t) ? l(t) || pt(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ct(e, t, r, o)) ? (ut(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || lt(e, t, r, o, a, t !== "value")) : e._isVueCE && (wt(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? ut(e, w(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), lt(e, t, r, o));
};
function Ct(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && xt(t) && C(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return xt(t) && g(n) ? !1 : t in e;
}
function wt(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var Tt = {};
// @__NO_SIDE_EFFECTS__
function Et(e, t, n) {
	let r = de(e, t);
	ge(r) && (r = O({}, r, t));
	class i extends kt {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Dt = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ Et(e, t, vn)), Ot = typeof HTMLElement < "u" ? HTMLElement : class {}, kt = class e extends Ot {
	constructor(e, t = {}, n = _n) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== _n ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(O({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, ae(() => {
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
			if (n && !E(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = ie(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[w(e)] = !0);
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
		if (t) for (let e in t) se(this, e) || Object.defineProperty(this, e, { get: () => be(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = E(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(w)) Object.defineProperty(this, e, {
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Tt, r = w(e);
		t && this._numberProps && this._numberProps[r] && (n = ie(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Tt ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(D(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(D(e), t + "") : t || this.removeAttribute(D(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), hn(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = Se(this._def, O(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, ge(t[0]) ? O({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), D(e) !== e && t(D(e), n);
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
	let t = a();
	return t && t.ce || null;
}
function jt() {
	let e = At();
	return e && e.shadowRoot;
}
function Mt(e = "$style") {
	{
		let t = a();
		if (!t) return fe;
		let n = t.type.__cssModules;
		return n && n[e] || fe;
	}
}
var Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ Symbol("_moveCb"), Ft = /* @__PURE__ */ Symbol("_enterCb"), It = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ O({}, Ne, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: n }) {
		let r = a(), i = S(), o, s, c, l, u = () => (l === void 0 && (l = o.length > 0 && Gt(o[0].el, r.vnode.el, zt(e))), l);
		return t(() => {
			if (It.delete(r), !u()) {
				o = [], c = void 0;
				return;
			}
			let t = zt(e);
			o.forEach(Rt);
			let n = c && Wt(c, r.vnode.el);
			c = void 0, o.forEach((e) => Bt(e, n));
			let i = o.filter(Vt);
			Ge(r.vnode.el), i.forEach((e) => {
				let n = e.el, r = n.style;
				F(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[W] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[W] = null, I(n, t));
				};
				n.addEventListener("transitionend", i);
			}), o = [];
		}), () => {
			let t = ve(e), a = Ie(t), d = t.tag || h;
			if (o = [], l = void 0, s) for (let e = 0; e < s.length; e++) {
				let t = s[e];
				t.el && t.el instanceof Element && !t.el[qe] && (o.push(t), ye(t, ce(t, a, i, r)), Nt.set(t, G(t.el)));
			}
			s = n.default ? Te(n.default()) : [];
			for (let e = 0; e < s.length; e++) {
				let t = s[e];
				t.key != null && ye(t, ce(t, a, i, r));
			}
			return o.length && (c = Ht(r), It.set(r, u)), Se(d, null, s);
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
			i && (t ||= []).push(O(G(i), {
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
	return E(t) ? (e) => o(t, e) : t;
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
	return t && (e = e.trim()), n && (e = p(e)), e;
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? p(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Yt = {
	deep: !0,
	created(e, t, n) {
		e[q] = K(n), U(e, "change", () => {
			let t = e._modelValue, n = X(e), r = e.checked, a = e[q];
			if (E(t)) {
				let e = u(t, n), i = e !== -1;
				if (r && !i) a(t.concat(n));
				else if (!r && i) {
					let n = [...t];
					n.splice(e, 1), a(n);
				}
			} else if (i(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), a(e);
			} else a(tn(e, r));
		});
	},
	mounted: Xt,
	beforeUpdate(e, t, n) {
		e[q] = K(n), Xt(e, t, n);
	}
};
function Xt(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let a;
	if (E(t)) a = u(t, r.props.value) > -1;
	else if (i(t)) a = t.has(r.props.value);
	else {
		if (t === n) return;
		a = b(t, tn(e, !0));
	}
	e.checked !== a && (e.checked = a);
}
var Zt = {
	created(e, { value: t }, n) {
		e.checked = b(t, n.props.value), e[q] = K(n), U(e, "change", () => {
			e[q](X(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[q] = K(r), t !== n && (e.checked = b(t, r.props.value));
	}
}, Qt = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, U(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? p(X(e)) : X(e)), r = e.multiple, a = r ? i(e._modelValue) ? new Set(t) : t : t[0], o = e._pendingValue = [r, r ? E(a) ? t.slice() : t : a];
			try {
				e[q](a);
			} finally {
				ae(() => {
					e._pendingValue === o && (e._pendingValue = void 0);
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
	if (!n || E(e)) return b(e, t);
	if (i(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function en(e, t, n = !1) {
	let r = e.multiple, a = E(t);
	if (!r || a || i(t)) {
		for (let i = 0, o = e.options.length; i < o; i++) {
			let o = e.options[i], s = X(o);
			if (r) {
				if (a) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : u(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(p(s));
			} else if (b(X(o), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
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
		if (t.props && b(t.props.value, e)) return { checked: !0 };
	}, Yt.getSSRProps = ({ value: e }, t) => {
		if (E(e)) {
			if (t.props && u(e, t.props.value) > -1) return { checked: !0 };
		} else if (i(e)) {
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
		let r = D(n.key);
		if (t.some((e) => e === r || ln[e] === r)) return e(n);
	}));
}, dn = /* @__PURE__ */ O({ patchProp: St }, je), Q, fn = !1;
function pn() {
	return Q ||= _e(dn);
}
function mn() {
	return Q = fn ? Q : Ce(dn), fn = !0, Q;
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
		let i = t._component;
		C(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, yn(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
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
	return g(e) ? document.querySelector(e) : e;
}
var xn = !1, Sn = () => {
	xn || (xn = !0, an(), Ye());
}, Cn = /* @__PURE__ */ e({
	ZIndexKey: () => wn,
	useZIndex: () => Tn
}), wn = Symbol("z-index-manager");
function Tn(e, t = {}, n) {
	let i = n ?? y(wn);
	if (!i) throw Error("ZIndexService must be provided before using useZIndex");
	let a = i, o = me(), s = me(), c = T(() => o.value === void 0 ? s.value : a.get(o.value)?.zIndex), l = T(() => o.value !== void 0 && a.isTop(o.value));
	function u() {
		o.value !== void 0 && (s.value = a.get(o.value)?.zIndex, a.close(o.value), o.value = void 0);
	}
	function d() {
		o.value !== void 0 && a.bringToFront(o.value);
	}
	return _([
		() => le(e),
		() => le(t).zIndex,
		() => le(t).interactive
	], ([e, t, n]) => {
		u(), e && (o.value = a.open({
			interactive: n,
			zIndex: t
		}));
	}, {
		flush: "sync",
		immediate: !0
	}), r(u), {
		bringToFront: d,
		close: u,
		isTop: l,
		zIndex: c
	};
}
var En = /* @__PURE__ */ e({ PopupContainerKey: () => Dn }), Dn = Symbol("popup-container"), On = /* @__PURE__ */ e({ SFormContextKey: () => kn }), kn = Symbol("s-form-context"), An = /* @__PURE__ */ e({
	SFormFieldContextKey: () => $,
	useSFormFieldStatus: () => Mn
}), $ = Symbol("s-form-field-status"), jn = {
	errors: T(() => []),
	status: T(() => void 0),
	touched: T(() => !1),
	warnings: T(() => [])
};
function Mn() {
	return y($, jn);
}
// ../packages/print-studio/dist/es/inspector-layout-DQvF25oa.js
var Nn = /* @__PURE__ */ e({
	provideInspectorLayout: () => Fn,
	useInspectorLayout: () => In
}), Pn = Symbol("inspector-layout");
function Fn(e) {
	xe(Pn, e);
}
function In(e = "panel") {
	return y(Pn, e);
}
export { nn as A, St as C, At as D, Ze as E, un as F, cn as I, Qt as M, Y as N, jt as O, Je as P, je as S, Mt as T, vn as _, Dn as a, gn as b, Tn as c, Cn as d, En as f, _n as g, kt as h, wn as i, Zt as j, Yt as k, An as l, Lt as m, In as n, On as o, Pe as p, Nn as r, $ as s, Fn as t, kn as u, Et as v, hn as w, Sn as x, Dt as y };
