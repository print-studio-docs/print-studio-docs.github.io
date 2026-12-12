import { r as e } from "./rolldown-runtime-DKYsOz5J-BDdmfl6Z.js";
import { $a as t, $n as n, $o as r, Aa as i, Bi as a, Br as o, C as s, Cn as c, D as l, En as u, Es as d, Fa as f, Fi as p, Fn as m, Ft as h, Ha as g, Ho as _, Ht as v, Ir as y, It as b, Ji as x, Ko as S, M as C, Na as w, No as T, O as E, Oi as D, On as O, Oo as k, Os as A, Q as j, Qt as M, Ra as N, Ro as P, Si as F, T as I, Ta as L, Ts as R, U as ee, Ur as z, Vo as te, Wi as B, Wo as V, Wt as ne, X as re, Xi as ie, Xo as ae, Xt as oe, Yr as se, Zi as ce, bo as le, br as H, bs as ue, c as de, co as U, cs as fe, ct as pe, do as me, dr as he, eo as ge, er as _e, f as ve, fs as ye, gt as be, hn as xe, hr as Se, ia as Ce, it as we, j as Te, k as Ee, ko as De, l as Oe, la as ke, lo as Ae, m as je, ma as Me, mi as Ne, ni as Pe, nn as W, oa as Fe, os as Ie, p as Le, pr as Re, pt as ze, qo as Be, qt as Ve, ra as He, ro as Ue, rs as We, si as Ge, ss as Ke, st as qe, t as Je, ta as Ye, ti as G, u as Xe, ua as Ze, v as Qe, va as $e, vn as et, vo as tt, vs as nt, wi as rt, ws as it, wt as at, x as ot, xa as st, xo as ct, xs as lt, y as ut, ya as dt, yr as K, za as ft } from "./editor-view-B25fZVOj-CugWohfN.js";
// ../packages/print-studio/dist/es/bindings-CxBBP0F1.js
function pt(e, t = {}) {
	return mt((t, n) => {
		e.capture(t, { source: n });
	}, t);
}
function mt(e, t = {}) {
	let n = t.target ?? globalThis.window;
	if (!n) return function() {};
	function r(n, r, i) {
		(t.suppressDefault || Le(r)) && n.preventDefault(), e(r, i);
	}
	function i(e) {
		"error" in e && "message" in e && typeof e.message == "string" ? r(e, e.error ?? Error(e.message), "browser.error") : t.captureResources && r(e, e, "browser.resource");
	}
	function a(e) {
		r(e, e.reason, "browser.rejection");
	}
	return n.addEventListener("error", i, !0), n.addEventListener("unhandledrejection", a), function() {
		n.removeEventListener("error", i, !0), n.removeEventListener("unhandledrejection", a);
	};
}
var ht = /* @__PURE__ */ e({
	bindDesignerContext: () => yt,
	getDesignerContext: () => bt,
	onDesignerDispose: () => vt,
	unbindDesignerContext: () => xt
}), gt = /* @__PURE__ */ new WeakMap(), _t = /* @__PURE__ */ new WeakMap();
function vt(e, t) {
	bt(e);
	let n = _t.get(e);
	return n || (n = /* @__PURE__ */ new Set(), _t.set(e, n)), n.add(t), () => {
		n.delete(t);
	};
}
function yt(e, t) {
	gt.set(e, t);
}
function bt(e) {
	let t = gt.get(e);
	if (!t) throw Error("Unknown designer instance");
	return t.store(), t;
}
function xt(e) {
	let t = _t.get(e);
	_t.delete(e);
	for (let e of t ?? []) e();
	gt.delete(e);
}
// ../packages/print-studio/dist/es/editor-runtime-DDZ3MGhN.js
var St = typeof window < "u", Ct, wt = (e) => Ct = e, Tt = () => h() && he(Et) || Ct, Et = Symbol();
function Dt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Ot = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function kt(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function At(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		Ft(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function jt(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function Mt(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var Nt = typeof navigator == "object" ? navigator : { userAgent: "" }, Pt = /Macintosh/.test(Nt.userAgent) && /AppleWebKit/.test(Nt.userAgent) && !/Safari/.test(Nt.userAgent), Ft = St ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Pt ? It : "msSaveOrOpenBlob" in Nt ? Lt : Rt : () => {};
function It(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? Mt(r) : jt(r.href) ? At(e, t, n) : (r.target = "_blank", Mt(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		Mt(r);
	}, 0));
}
function Lt(e, t = "download", n) {
	if (typeof e == "string") {
		if (jt(e)) At(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				Mt(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(kt(e, n), t);
}
function Rt(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return At(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Ot.HTMLElement)) || "safari" in Ot, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Pt) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
}
var { assign: zt } = Object;
function Bt() {
	let e = oe(!0), t = e.run(() => B({})), n = [], r = [], i = $e({
		install(e) {
			wt(i), i._a = e, e.provide(Et, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
		},
		use(e) {
			return this._a ? n.push(e) : r.push(e), this;
		},
		_p: n,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: t
	});
	return i;
}
function Vt(e) {
	e._e.stop(), e._s.clear(), e._p.splice(0), e.state.value = {}, e._a = null;
}
var Ht = () => {};
function Ut(e, t, n, r = Ht) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && z() && Ge(i), i;
}
function Wt(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var Gt = (e) => e(), Kt = Symbol(), qt = Symbol();
function Jt(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Dt(i) && Dt(r) && Object.hasOwn(e, n) && !it(r) && !Me(r)) {
			e[n] = Jt(i, r);
			let t = u(e)[n];
			it(t) && ge(t) && ye(t);
		} else e[n] = r;
	}
	return e;
}
var Yt = Symbol();
function Xt(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, Yt);
}
var { assign: Zt } = Object;
function Qt(e) {
	return !!(it(e) && e.effect);
}
function $t(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || (n.state.value[e] = i ? i() : {}), Zt(f(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = $e(w(() => {
			wt(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = en(e, l, t, n, r, !0), c;
}
function en(e, t, n = {}, r, i, a) {
	let o, s = Zt({ actions: {} }, n), c = { deep: !0 }, l, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
	!a && !h && (r.state.value[e] = {});
	let g;
	function _(t) {
		let n;
		l = d = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: "patch function",
			storeId: e,
			events: m
		}) : (Jt(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		ae().then(() => {
			g === i && (l = !0);
		}), d = !0, Wt(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			Zt(e, t);
		});
	} : Ht;
	function y() {
		o.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let b = (t, n = "") => {
		if (Kt in t) return t[qt] = n, t;
		let i = function() {
			wt(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			Wt(p, {
				args: n,
				name: i[qt],
				store: S,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : S, n);
			} catch (e) {
				throw Wt(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (Wt(a, e), e)).catch((e) => (Wt(o, e), Promise.reject(e))) : (Wt(a, l), l);
		};
		return i[Kt] = !0, i[qt] = n, i;
	}, x = {
		_p: r,
		$id: e,
		$onAction: Ut.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return Ht;
			let i = Ut(f, t, n.detached, () => a()), a = o.run(() => G(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : l) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, Zt({}, c, n)));
			return i;
		},
		$dispose: y
	}, S = Ae(x);
	r._s.set(e, S);
	let C = (r._a && r._a.runWithContext || Gt)(() => r._e.run(() => (o = oe()).run(() => t({ action: b }))));
	for (let t in C) {
		let n = C[t];
		it(n) && !Qt(n) || Me(n) ? a || (h && Xt(n) && (it(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), Jt(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (C[t] = b(n, t), s.actions[t] = n);
	}
	return Zt(S, C), Zt(u(S), C), Object.defineProperty(S, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				Zt(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: S,
			app: r._a,
			pinia: r,
			options: s
		}));
		Zt(S, t);
	}), h && a && n.hydrate && n.hydrate(S.$state, h), l = !0, d = !0, S;
}
function q(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = h();
		return n ||= o ? he(Et, null) : null, n && wt(n), n = Ct, n._s.has(e) || (i ? en(e, t, r, n) : $t(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
function tn(e) {
	return {
		all: e ||= /* @__PURE__ */ new Map(),
		on: function(t, n) {
			var r = e.get(t);
			r ? r.push(n) : e.set(t, [n]);
		},
		off: function(t, n) {
			var r = e.get(t);
			r && (n ? r.splice(r.indexOf(n) >>> 0, 1) : e.set(t, []));
		},
		emit: function(t, n) {
			var r = e.get(t);
			r && r.slice().map(function(e) {
				e(n);
			}), (r = e.get("*")) && r.slice().map(function(e) {
				e(t, n);
			});
		}
	};
}
var nn = class {
	emitter = tn();
	wildcard = /* @__PURE__ */ new Set();
	emit(e, t) {
		this.emitter.emit(e, t);
		for (let n of this.wildcard) n(e, t);
	}
	off(e, t) {
		this.emitter.off(e, t);
	}
	offAll() {
		this.emitter.all.clear(), this.wildcard.clear();
	}
	on(e, t) {
		if (e === "*") {
			let e = t;
			return this.wildcard.add(e), () => this.wildcard.delete(e);
		}
		return this.emitter.on(e, t), () => this.emitter.off(e, t);
	}
	once(e, t) {
		let n = this.on(e, (e) => {
			n(), t(e);
		});
		return n;
	}
}, rn = null;
function an() {
	return rn ||= new nn(), rn;
}
var on = class {
	bus;
	commands = /* @__PURE__ */ new Map();
	getContext;
	version = nt(0);
	constructor(e, t = an()) {
		this.getContext = e, this.bus = t;
	}
	byGroup(e) {
		return this.trackVersion(), [...this.commands.values()].map((e) => e.definition).filter((t) => t.group === e).sort((e, t) => (e.order ?? 100) - (t.order ?? 100) || e.id.localeCompare(t.id));
	}
	async dispatch(e, ...t) {
		try {
			await this.execute(e, ...t);
		} catch (t) {
			await this.getContext().errors.capture(t, {
				metadata: { commandId: e },
				source: "command"
			});
		}
	}
	async execute(e, ...t) {
		return await this.invoke(e, ...t), !0;
	}
	get(e) {
		return this.trackVersion(), this.commands.get(e)?.definition;
	}
	has(e) {
		return this.trackVersion(), this.commands.has(e);
	}
	ids() {
		return this.trackVersion(), [...this.commands.keys()];
	}
	invoke(e, ...t) {
		let n = this.commands.get(e)?.definition;
		try {
			if (!n) throw this.bus.emit("command:unknown", { id: e }), Error(K("designer.commandRegistry.unregisteredCommand", { commandId: e }));
			this.bus.emit("command:before", {
				args: t,
				id: e
			});
			let r = n.run(this.getContext(), ...t);
			return r instanceof Promise ? r.then((n) => (this.bus.emit("command:after", {
				args: t,
				id: e
			}), n), (t) => {
				throw this.bus.emit("command:error", {
					error: t,
					id: e
				}), t;
			}) : (this.bus.emit("command:after", {
				args: t,
				id: e
			}), r);
		} catch (t) {
			throw this.bus.emit("command:error", {
				error: t,
				id: e
			}), t;
		}
	}
	list() {
		return this.trackVersion(), [...this.commands.values()].map((e) => e.definition);
	}
	register(e) {
		this.commands.set(e.id, { definition: e }), this.touch();
	}
	registerAll(e) {
		for (let t of e) this.commands.set(t.id, { definition: t });
		this.touch();
	}
	registerFallbackScoped(e) {
		let t = e.map((e) => {
			let t = { definition: e }, n = this.commands.get(e.id);
			if (!n) this.commands.set(e.id, t);
			else {
				for (; n.previous;) n = n.previous;
				n.previous = t;
			}
			return t;
		});
		return this.touch(), () => {
			for (let e of [...t].reverse()) this.removeRegistration(e);
		};
	}
	registerScoped(e) {
		let t = e.map((e) => {
			let t = {
				definition: e,
				previous: this.commands.get(e.id)
			};
			return this.commands.set(e.id, t), t;
		});
		return this.touch(), () => {
			for (let e of [...t].reverse()) this.removeRegistration(e);
		};
	}
	unregister(e) {
		let t = this.commands.delete(e);
		return t && this.touch(), t;
	}
	removeRegistration(e) {
		let t = e.definition.id, n = this.commands.get(t);
		if (n === e) e.previous ? this.commands.set(t, e.previous) : this.commands.delete(t), this.touch();
		else {
			for (; n?.previous && n.previous !== e;) n = n.previous;
			n?.previous === e && (n.previous = e.previous);
		}
	}
	touch() {
		this.version.value += 1, this.bus.emit("commands:changed", {});
	}
	trackVersion() {
		return this.version.value;
	}
};
function sn(e, t) {
	return {
		x: t.x - e.x,
		y: t.y - e.y
	};
}
function cn(e, t) {
	return {
		x: t.x + e.x,
		y: t.y + e.y
	};
}
function ln(e, t, n) {
	return {
		x: (t.x - e.left) / n,
		y: (t.y - e.top) / n
	};
}
var un = /* @__PURE__ */ e({
	bindStageService: () => hn,
	contentMmFromClient: () => gn,
	createStageService: () => dn,
	getScrollElement: () => _n,
	getStageController: () => vn,
	getStageService: () => mn,
	registerStageController: () => yn,
	registerStageElements: () => bn,
	scrollToContentPoint: () => xn
});
function dn() {
	let e = nt(null), t = nt(null), n = nt(null);
	function r(n, r) {
		e.value = n, t.value = r;
	}
	function i() {
		return e.value;
	}
	function a(e) {
		n.value = e;
	}
	function o() {
		return n.value;
	}
	function s(e, n, r) {
		let i = t.value;
		if (!i) return {
			x: 0,
			y: 0
		};
		let a = i.getBoundingClientRect(), o = V * r;
		return ln(a, {
			x: e,
			y: n
		}, o);
	}
	function c(n, r, i, a) {
		let o = e.value, s = t.value;
		if (!o || !s) return;
		let c = o.getBoundingClientRect(), l = s.getBoundingClientRect(), u = V * a;
		o.scrollLeft += l.left - c.left + n.x * u - r, o.scrollTop += l.top - c.top + n.y * u - i;
	}
	return {
		contentMmFromClient: s,
		getScrollElement: i,
		getStageController: o,
		registerStageController: a,
		registerStageElements: r,
		scrollToContentPoint: c
	};
}
var fn = /* @__PURE__ */ new WeakMap(), pn = dn();
function mn(e) {
	return e ? fn.get(e) ?? pn : pn;
}
function hn(e) {
	fn.set(e, dn());
}
var { contentMmFromClient: gn, getScrollElement: _n, getStageController: vn, registerStageController: yn, registerStageElements: bn, scrollToContentPoint: xn } = pn, Sn = [
	{
		id: "edit.pasteInPlace",
		position: "in-place",
		shortcut: "Ctrl+Shift+V",
		title: "pasteInPlaceTitle"
	},
	{
		id: "edit.pasteAtCursor",
		position: "cursor",
		shortcut: "Ctrl+Alt+V",
		title: "pasteAtCursorTitle"
	},
	{
		id: "edit.pasteSamePagePosition",
		position: "same-page-position",
		title: "pasteSamePagePositionTitle"
	}
];
function Cn(e) {
	return ["edit.paste", ...Sn.map(({ id: t, position: n }) => n === "cursor" ? {
		args: [e],
		id: t
	} : t)];
}
function wn(e) {
	return typeof e == "object" && !!e && "x" in e && typeof e.x == "number" && Number.isFinite(e.x) && "y" in e && typeof e.y == "number" && Number.isFinite(e.y);
}
function Tn(e, t, n) {
	t === "in-place" || t === "cursor" || t === "same-page-position" || t === "viewport" ? e.store().clipboard.paste(t, wn(n) ? n : void 0) : e.store().clipboard.paste();
}
function En(e) {
	return Sn.map(({ id: t, position: n, title: r, ...i }, a) => ({
		...i,
		enabled: () => !e.store().clipboard.isEmpty,
		group: "edit",
		icon: "paste",
		id: t,
		order: 12.1 + a / 10,
		run: (e, t) => Tn(e, n, t),
		get title() {
			return K(`designer.builtins.${r}`);
		}
	}));
}
var Dn = /* @__PURE__ */ e({ installDomainCommands: () => On });
function J(e, t, n, r = {}) {
	return {
		...r,
		id: e,
		run: (e, ...t) => n(e.store())(...t),
		get title() {
			return t();
		}
	};
}
function On(e, t = !1) {
	let n = () => K("designer.builtins.pageSettingsTitle"), r = () => K("designer.builtins.renameTitle"), i = () => K("designer.builtins.groupTitle"), a = () => K("designer.pagesPanel.templatesSection"), o = () => K("designer.types.data"), s = () => K("designer.types.edit"), c = [
		J("preview.print", () => K("designer.builtins.printTitle"), () => (e) => {
			e.focus(), e.print();
		}),
		J("document.create", () => K("designer.builtins.newDocumentTitle"), (e) => e.document.create),
		{
			id: "file.new",
			run: (e) => e.commands.invoke("document.create"),
			get title() {
				return K("designer.builtins.newDocumentTitle");
			}
		},
		J("document.load", s, (e) => e.document.load),
		J("document.loadJson", s, (e) => e.document.loadJson),
		J("document.rename", s, (e) => e.document.rename),
		J("document.save", s, (e) => e.document.save),
		J("history.commit", s, (e) => e.history.commit),
		J("output.json", s, (e) => () => ce(e.document.getDocument())),
		J("page.create", n, (e) => e.page.add),
		J("page.move", n, (e) => e.page.move),
		J("page.update", n, (e) => e.page.update),
		J("page.activate", n, (e) => (t) => {
			e.navigation.reset(), e.template.exitEdit(), e.page.setActive(t);
		}),
		J("page.copy", n, (e) => e.page.copy),
		J("page.remove", n, (e) => e.page.remove),
		J("scope.updatePage", n, (e) => e.scope.updatePage),
		J("continuation.editLayout", a, (e) => (t) => {
			e.navigation.enterTemplate(t);
		}),
		J("template.create", a, (e) => e.template.create),
		J("template.createFromPage", a, (e) => e.template.createFromPage),
		J("template.import", a, (e) => e.template.import),
		J("template.update", a, (e) => e.template.update),
		J("template.updatePage", n, (e) => e.template.updatePage),
		J("template.rename", a, (e) => e.template.rename),
		J("template.remove", () => K("designer.pagesPanel.removeTemplateTitle"), (e) => e.template.remove, {
			danger: !0,
			icon: "trash"
		}),
		J("template.enterEdit", () => K("designer.pagesPanel.editTemplateTitle"), (e) => (t) => {
			e.navigation.enterTemplate(t);
		}, { icon: "rename" }),
		J("template.activatePage", a, (e) => e.template.activatePage),
		J("template.exitEdit", a, (e) => e.navigation.returnFromTemplate),
		J("template.detach", a, (e) => e.template.detach),
		J("template.apply", a, (e) => e.template.applyToPages),
		J("template.applyRange", () => K("designer.pagesPanel.applyRangeTitle"), (e) => (t) => {
			e.ui.openDialog("apply-template", void 0, void 0, void 0, { applyTemplateTemplateId: t });
		}, { icon: "apply-template" }),
		J("dataSource.upsert", o, (e) => e.dataSource.upsert),
		J("dataSource.remove", o, (e) => e.dataSource.remove),
		J("followBlock.create", o, (e) => e.followBlock.create),
		J("followBlock.update", o, (e) => e.followBlock.update),
		J("followBlock.addMembers", o, (e) => e.followBlock.addMembers),
		J("followBlock.removeMembers", o, (e) => e.followBlock.removeMembers),
		J("followBlock.remove", o, (e) => e.followBlock.remove),
		J("repeatGroup.create", o, (e) => e.repeatGroup.create),
		J("repeatGroup.applyToSelection", o, (e) => e.repeatGroup.applyToSelection),
		J("repeatGroup.update", o, (e) => e.repeatGroup.update),
		J("repeatGroup.remove", o, (e) => e.repeatGroup.remove),
		J("guide.create", n, (e) => e.guide.add),
		J("guide.move", n, (e) => e.guide.move),
		J("guide.remove", n, (e) => e.guide.remove),
		J("guide.clear", n, (e) => e.guide.clear),
		J("selection.setKey", s, (e) => e.selection.setKeyId),
		J("selection.selectGuide", s, (e) => (t) => {
			(t === null || e.guide.find(t)) && e.selection.selectGuide(t);
		}),
		J("element.add", r, (e) => e.element.add),
		J("element.update", r, (e) => e.element.update),
		J("element.updateProps", r, (e) => e.element.updateProps),
		J("element.setName", r, (e) => e.element.rename),
		J("element.moveByDisplayIndex", r, (e) => e.element.moveByDisplayIndex),
		J("element.moveLayerNodes", r, (e) => e.element.moveLayerNodes),
		J("elementGroup.create", i, (e) => e.elementGroup.create),
		J("elementGroup.ungroup", i, (e) => e.elementGroup.ungroup),
		J("elementGroup.remove", i, (e) => e.elementGroup.remove, { danger: !0 }),
		J("elementGroup.rename", i, (e) => e.elementGroup.rename),
		J("elementGroup.toggleCollapsed", i, (e) => e.elementGroup.toggleCollapsed),
		J("elementGroup.toggleFlag", i, (e) => e.elementGroup.toggleFlag),
		J("elementGroup.setColor", i, (e) => e.elementGroup.setColor),
		J("elementGroup.toggleIsolation", () => K("designer.layersPanel.isolateTarget"), (e) => e.elementGroup.toggleIsolation, {
			icon: "locate",
			label: (t) => K(typeof t == "string" && e.store().elementGroup.isolated?.id === t ? "designer.canvasStage.exitIsolation" : "designer.layersPanel.isolateTarget")
		}),
		J("elementGroup.clearIsolation", () => K("designer.canvasStage.exitIsolation"), (e) => e.elementGroup.clearIsolation),
		J("elementGroup.toggleSelectionLock", i, (e) => e.elementGroup.toggleSelectionLock),
		J("elementGroup.dissolve", i, (e) => e.elementGroup.dissolve),
		J("elementGroup.deleteGroup", i, (e) => e.elementGroup.deleteGroup),
		J("elementGroup.duplicate", i, (e) => e.elementGroup.duplicate),
		J("elementGroup.selectMembers", i, (e) => e.elementGroup.selectMembers),
		J("element.removeIds", r, (e) => e.element.removeIds),
		J("element.duplicate", r, (e) => e.element.duplicate),
		J("element.reorder", r, (e) => e.element.reorder),
		J("element.sendTo", r, (e) => e.element.sendTo),
		J("element.align", r, (e) => e.element.align),
		J("element.distribute", r, (e) => e.element.distribute),
		J("element.distributeSpacing", r, (e) => e.element.distributeSpacing),
		J("element.nudge", r, (e) => e.element.nudge),
		J("element.toggleLock", r, (e) => (t = e.selection.primary?.id) => {
			t && e.element.toggleFlag(t, "locked");
		}),
		J("element.toggleVisibility", r, (e) => (t = e.selection.primary?.id) => {
			t && e.element.toggleFlag(t, "visible");
		}),
		J("edit.copy", s, (e) => e.clipboard.copy),
		J("edit.cut", s, (e) => e.clipboard.cut),
		{
			id: "edit.paste",
			run: Tn,
			get title() {
				return K("designer.builtins.pasteTitle");
			}
		},
		J("edit.delete", s, (e) => e.element.removeSelected),
		J("edit.duplicate", s, (e) => () => e.element.duplicate([...e.selection.ids])),
		J("edit.selectAll", s, (e) => e.selection.all),
		J("edit.undo", s, (e) => e.history.undo),
		J("edit.redo", s, (e) => e.history.redo),
		J("selection.setTargets", s, (e) => e.selection.setTargets),
		J("selection.set", s, (e) => e.selection.set),
		J("selection.clear", s, (e) => e.selection.clear),
		J("view.setZoom", n, (e) => (t) => {
			if (!Number.isFinite(t)) throw Error("Zoom must be finite");
			let n = mn(e).getStageController();
			n?.zoomTo ? n.zoomTo(t) : e.view.setZoom(t);
		}),
		J("view.setTool", n, (e) => e.view.setTool),
		J("view.updateSettings", n, (e) => e.view.updateSettings),
		{
			group: "view",
			icon: "fit",
			id: "view.zoomFit",
			order: 3,
			run: (e) => mn(e.store()).getStageController()?.fitToViewport(),
			shortcut: "Ctrl+0",
			get title() {
				return K("designer.builtins.fitToWindowTitle");
			}
		},
		{
			group: "view",
			icon: "zoom",
			id: "view.zoomActual",
			order: 4,
			run: (e) => {
				let t = e.store(), n = mn(t).getStageController();
				n ? n.zoomReset() : t.view.setZoom(1);
			},
			shortcut: "Ctrl+1",
			get title() {
				return K("designer.builtins.actualSizeTitle");
			}
		},
		{
			group: "view",
			get help() {
				return K("designer.builtins.locatePageHelp");
			},
			icon: "locate",
			id: "view.centerPages",
			order: 5,
			run: (e, ...t) => {
				let n = e.store(), r = t[0], i = r === void 0 ? n.scope.active : n.scope.get(r);
				i && mn(n).getStageController()?.centerPages(i);
			},
			get title() {
				return K("designer.builtins.locatePageTitle");
			}
		},
		J("export.pause", s, (e) => e.rendering.pause),
		J("export.resume", s, (e) => e.rendering.resume),
		J("export.cancel", s, (e) => e.rendering.cancel),
		J("canvas.setBackground", n, (e) => e.view.setCanvasBackground),
		J("output.html", o, (e) => (t, n, r) => e.rendering.html(e.document.data, t ?? ze(e.document.data), n, r)),
		J("output.pdf", o, (e) => (t, n, r) => e.rendering.pdf(e.document.data, t ?? ze(e.document.data), n, r)),
		J("output.preview", o, (t) => async (n, r) => {
			if (r?.mode === "designer") {
				let i = {
					document: t.document.getDocument(),
					input: g(n ?? ze(t.document.data))
				}, { mountPrintPreview: a } = await import("./mount-print-preview-BiX7BoxD-CQ9C7zBf.js");
				return a(e, i, r);
			}
			return ut(t.rendering, e.output, () => {
				e.store();
			}).preview(t.document.data, n ?? ze(t.document.data), r);
		}),
		J("output.print", o, (t) => (n, r) => {
			let i = t.document.data, a = n ?? ze(i), o = e.extensions.list(Ee).map((e) => e.value), s = ut(t.rendering, e.output, () => {
				e.store();
			});
			return Te(o, i, a, r, (e) => s.print(i, a, e));
		})
	];
	return e.commands.registerScoped(t ? c.filter((t) => !e.commands.has(t.id)) : c);
}
function kn(e, t) {
	return e.subscribe(() => {
		t.emit("elements:changed", {});
	});
}
function An(e, t = an()) {
	let n = Nn(e, t), r = jn(e, t), i = {
		canvas: e.canvas,
		clipboard: e.clipboard,
		config: e.config,
		dataSource: e.dataSource,
		document: e.document,
		element: e.element,
		elementGroup: e.elementGroup,
		followBlock: e.followBlock,
		guide: e.guide,
		history: e.history,
		layout: e.layout,
		navigation: e.navigation,
		page: e.page,
		panel: e.panel,
		plugin: e.plugin,
		rendering: e.rendering,
		repeatGroup: e.repeatGroup,
		scope: e.scope,
		selection: e.selection,
		template: e.template,
		tutorial: e.tutorial,
		ui: e.ui,
		view: e.view,
		zIndex: e.zIndex
	}, a = {
		canvas: {},
		clipboard: Pn(e, t),
		config: {},
		dataSource: zn(t),
		document: Bn(t),
		element: Fn(e, t, r),
		elementGroup: Hn(t),
		followBlock: Wn(e, t, r),
		guide: In(t),
		history: Ln(e, t),
		layout: { apply: () => (n) => {
			for (let { id: r, patch: i } of n) t.emit("element:updated", {
				node: e.element.get(r) ?? null,
				patch: i,
				transient: !0
			});
		} },
		navigation: {},
		page: Rn(e, t, r),
		panel: {},
		plugin: Vn(t),
		rendering: {},
		repeatGroup: Un(t, r),
		scope: {},
		selection: {},
		template: Gn(t),
		tutorial: {},
		ui: Kn(t),
		view: {},
		zIndex: {}
	}, o = Object.entries(i).map(([e, n]) => Mn(e, n, a[e], t));
	return () => {
		for (let e of [...n, ...o]) e();
	};
}
function jn(e, t) {
	let n = /* @__PURE__ */ new WeakSet(), r = /* @__PURE__ */ new WeakSet();
	return (i = !1) => {
		let a = [...e.repeatGroup.list], o = [...e.followBlock.list];
		return () => {
			for (let r of a) !e.repeatGroup.find(r.id) && !n.has(r) && (n.add(r), t.emit("repeat-group:removed", {
				deleteElements: i,
				id: r.id
			}));
			for (let n of o) !e.followBlock.find(n.id) && !r.has(n) && (r.add(n), t.emit("follow-block:removed", { id: n.id }));
		};
	};
}
function Mn(e, t, n, r) {
	return t.$onAction(({ after: t, args: i, name: a, onError: o }) => {
		let s = (Object.hasOwn(n, a) ? n[a] : void 0)?.(...i), c = `${e}.${a}`;
		o((e) => {
			r.emit("action:failed", {
				args: i,
				error: e,
				name: c,
				result: void 0
			});
		}), t((e) => {
			s?.(e), r.emit(`action:${c}`, {
				args: i,
				name: c,
				result: e
			});
		});
	}, !0);
}
function Nn(e, t) {
	return [
		G(() => e.ui.activeDialog, (e, n) => {
			n.name && t.emit("dialog:closed", {}), e.name && t.emit("dialog:opened", { dialog: { ...e } });
		}, { flush: "sync" }),
		G(() => [
			e.page.active?.id,
			e.history.canRedo,
			e.history.canUndo,
			e.selection.targetIds,
			e.selection.ids
		], () => t.emit("state:changed", {}), { flush: "sync" }),
		G(() => e.document.dirty, () => t.emit("state:changed", {})),
		G([() => e.selection.targetIds, () => e.selection.ids], ([n, r]) => {
			t.emit("selection:changed", {
				ids: [...r],
				nodes: e.selection.nodes,
				targetIds: [...n]
			});
		}),
		G(() => e.selection.hoverId, (e) => {
			t.emit("hover:changed", { id: e });
		}),
		G(() => e.selection.editingId, (e) => {
			t.emit("editing:changed", { id: e });
		}),
		G(() => e.template.editingId, (e) => {
			t.emit("template:edit-changed", { templateId: e });
		}),
		G(() => e.view.activeTool, (e) => {
			t.emit("tool:changed", { tool: e });
		}),
		G(() => e.view.zoom, (e) => {
			t.emit("zoom:changed", { zoom: e });
		}),
		G(() => ({ ...e.view.settings }), (e) => {
			t.emit("settings:changed", { settings: e });
		}),
		G(() => e.view.canvasBackground, (n) => {
			t.emit("canvas:background-changed", {
				color: n,
				preset: e.view.canvasBackgroundPreset
			});
		}),
		G(() => e.document.data, () => {
			t.emit("document:changed", {});
		}, { deep: !0 })
	];
}
function Pn(e, t) {
	return {
		copy() {
			let n = [...e.selection.nodes];
			return () => t.emit("clipboard:copied", { nodes: n });
		},
		cut() {
			let n = [...e.selection.nodes];
			return () => t.emit("clipboard:cut", { nodes: n });
		},
		paste: () => () => t.emit("clipboard:pasted", { nodes: e.selection.nodes })
	};
}
function Fn(e, t, n) {
	function r(n, r, i) {
		return () => t.emit("element:updated", {
			node: e.element.get(n) ?? null,
			patch: r ?? {},
			transient: !!i?.transient
		});
	}
	function i() {
		return () => t.emit("element:reordered", {});
	}
	function a(n) {
		let r = e.element.get(n);
		r && t.emit("element:flags-changed", {
			id: r.id,
			locked: r.locked,
			visible: r.visible
		});
	}
	return {
		add: (n, r, i) => (n) => {
			n && t.emit("element:added", {
				node: n,
				pageId: i ?? e.page.activeId
			});
		},
		align: (e) => () => t.emit("element:aligned", { mode: e }),
		commitDraft: () => {
			let n = e.element.draftPageId || e.page.activeId;
			return (e) => {
				e && t.emit("element:added", {
					node: e,
					pageId: n
				});
			};
		},
		distribute: (e) => () => t.emit("element:distributed", { mode: e }),
		distributeSpacing: (e) => () => t.emit("element:spacingDistributed", { direction: e }),
		duplicate(n) {
			let r = e.element.getMany(n);
			return () => t.emit("element:duplicated", {
				sourceIds: n,
				sourceNodes: r
			});
		},
		moveByDisplayIndex: (e, n) => () => t.emit("element:reordered", {
			nodeId: n,
			pageId: e
		}),
		nudge: (e, n) => () => t.emit("element:nudged", {
			deltaX: e,
			deltaY: n
		}),
		removeIds(r) {
			let i = e.element.getMany(r), a = n();
			return () => {
				t.emit("element:removed", {
					ids: r,
					nodes: i
				}), a();
			};
		},
		rename: (e, n) => () => t.emit("element:renamed", {
			id: e,
			name: n
		}),
		reorder: i,
		sendTo: i,
		setFlag: (t, n, r) => {
			let i = e.element.getMany([...new Set(t)]).filter((e) => e[n] !== r);
			return () => {
				for (let { id: e } of i) a(e);
			};
		},
		toggleFlag: (e) => () => a(e),
		update: r,
		updateMany: (e, t) => () => {
			for (let { id: n, patch: i } of e) r(n, i, t)();
		},
		updateProps: r
	};
}
function In(e) {
	return {
		add: (t) => (n) => {
			n && e.emit("guide:added", {
				guide: n,
				pageId: t
			});
		},
		clear: (t) => () => e.emit("guide:cleared", { pageId: t }),
		move: (t, n, r) => () => e.emit("guide:moved", {
			guideId: n,
			pageId: t,
			position: r
		}),
		remove: (t, n) => () => e.emit("guide:removed", {
			guideId: n,
			pageId: t
		})
	};
}
function Ln(e, t) {
	function n() {
		return () => t.emit("history:changed", {
			canRedo: e.history.canRedo,
			canUndo: e.history.canUndo
		});
	}
	return {
		commit: () => () => t.emit("history:pushed", {
			canRedo: e.history.canRedo,
			canUndo: e.history.canUndo
		}),
		redo: n,
		undo: n
	};
}
function Rn(e, t, n) {
	return {
		add: () => () => t.emit("page:added", { pageId: e.page.activeId }),
		copy: (n) => () => t.emit("page:copied", {
			newPageId: e.page.activeId,
			sourcePageId: n
		}),
		remove(r) {
			let i = e.page.get(r), a = [...i?.elements ?? []], o = n(!0);
			return () => {
				i && !e.page.get(r) && (a.length > 0 && t.emit("element:removed", {
					ids: a.map((e) => e.id),
					nodes: a
				}), o(), t.emit("page:removed", { pageId: r }));
			};
		},
		setActive: (n) => () => {
			e.page.has(n) && t.emit("page:activated", { pageId: n });
		},
		update: (e, n) => () => t.emit("page:updated", {
			pageId: e,
			patch: n ?? {}
		})
	};
}
function zn(e) {
	return {
		remove: (t) => () => e.emit("datasource:removed", { key: t }),
		upsert: (t) => () => e.emit("datasource:upserted", { source: t })
	};
}
function Bn(e) {
	return {
		create: () => () => e.emit("document:new", {}),
		loadJson: () => () => e.emit("document:loaded", {}),
		rename: (t) => () => e.emit("document:renamed", { name: t })
	};
}
function Vn(e) {
	return {
		add: (t) => () => e.emit("plugin:registered", { name: t }),
		remove: (t) => () => e.emit("plugin:disposed", { name: t }),
		transition: (t, n) => () => e.emit("plugin:state-changed", {
			name: t,
			status: n
		})
	};
}
function Hn(e) {
	return {
		create: () => (t) => {
			t && e.emit("element-group:created", { group: t });
		},
		remove: (t, n) => () => e.emit("element-group:removed", {
			deleteElements: !!n,
			id: t
		}),
		rename: (t, n) => () => e.emit("element-group:updated", {
			id: t,
			patch: { name: n }
		}),
		ungroup: (t) => () => e.emit("element-group:removed", {
			deleteElements: !1,
			id: t
		})
	};
}
function Un(e, t) {
	return {
		applyToSelection: () => {
			let n = t(!1);
			return (t) => {
				n(), t && e.emit("repeat-group:created", { group: t });
			};
		},
		create: () => (t) => {
			t && e.emit("repeat-group:created", { group: t });
		},
		remove: (e, n) => t(!!n),
		update: (t, n) => () => e.emit("repeat-group:updated", {
			id: t,
			patch: n ?? {}
		})
	};
}
function Wn(e, t, n) {
	return {
		addMembers: (n) => (r) => {
			let i = e.followBlock.find(n);
			r && i && t.emit("follow-block:updated", {
				id: n,
				patch: { elementIds: [...i.elementIds] }
			});
		},
		create: () => (e) => {
			e && t.emit("follow-block:created", { block: e });
		},
		remove: () => n(),
		removeMembers: () => {
			let n = new Map(e.followBlock.list.map((e) => [e.id, [...e.elementIds]]));
			return () => {
				for (let [r, i] of n) {
					let n = e.followBlock.find(r);
					n ? n.elementIds.length !== i.length && t.emit("follow-block:updated", {
						id: r,
						patch: { elementIds: [...n.elementIds] }
					}) : t.emit("follow-block:removed", { id: r });
				}
			};
		},
		syncGaps() {
			let n = new Map(e.followBlock.list.map((e) => [e.id, e.gap]));
			return () => {
				for (let r of e.followBlock.list) n.has(r.id) && n.get(r.id) !== r.gap && t.emit("follow-block:updated", {
					id: r.id,
					patch: { gap: r.gap }
				});
			};
		},
		update: (e, n) => (r) => {
			r && t.emit("follow-block:updated", {
				id: e,
				patch: n
			});
		}
	};
}
function Gn(e) {
	return {
		applyToPages: (t, n) => () => e.emit("template:applied", {
			pageIds: [...t],
			templateId: n
		}),
		create: () => (t) => {
			t && e.emit("template:added", { template: t });
		},
		createFromPage: () => (t) => {
			t && e.emit("template:added", { template: t });
		},
		remove: (t) => () => e.emit("template:removed", { id: t }),
		rename: (t, n) => () => e.emit("template:updated", {
			id: t,
			patch: { name: n }
		}),
		update: (t, n) => () => e.emit("template:updated", {
			id: t,
			patch: n ?? {}
		})
	};
}
function Kn(e) {
	return {
		closeContextMenu: () => () => e.emit("context-menu:closed", {}),
		openContextMenu: (t, n) => () => e.emit("context-menu:opened", {
			x: t,
			y: n
		}),
		toast: (t, n) => () => e.emit("toast:shown", {
			kind: n ?? "info",
			text: t
		})
	};
}
function qn(e, t = U) {
	return Yn(e, t).patches;
}
function Jn(e, t, n = [], r = U) {
	return Yn(e, r, new Set(t), new Set(n)).gaps;
}
function Yn(e, t, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set()) {
	let i = [], a = [];
	if (!e.followBlocks?.length) return {
		gaps: i,
		patches: a
	};
	ee(e);
	for (let o of e.pages) {
		let s = (e.followBlocks ?? []).filter((e) => e.pageId === o.id);
		if (s.length === 0) continue;
		let c = new Map(o.elements.map((e) => [e.id, { ...e }])), l = /* @__PURE__ */ new Set();
		function u(e) {
			return Oe(e.flatMap((e) => {
				let t = c.get(e);
				return t ? [t] : [];
			}), t);
		}
		function d(t) {
			if (l.has(t.id)) return;
			let o = [];
			if (t.target.kind === "element") o = [t.target.id];
			else if (t.target.kind === "repeatGroup") o = e.repeatGroups?.find((e) => e.id === t.target.id)?.elementIds ?? [];
			else {
				let e = s.find((e) => e.id === t.target.id);
				e && (d(e), o = e.elementIds);
			}
			l.add(t.id);
			let f = u(o), p = u(t.elementIds);
			if (!f || !p) return;
			let m = t.elementIds.some((e) => r.has(e) || n.has(e)) ? p.y - f.y - f.height : t.gap;
			m !== t.gap && i.push({
				gap: m,
				id: t.id
			});
			let h = f.y + f.height + m - p.y;
			for (let e of t.elementIds) {
				let t = c.get(e);
				if (!t) continue;
				let n = M(t, 0, h);
				n.y !== t.y && (Object.assign(t, n), a.push({
					id: e,
					patch: n
				}));
			}
		}
		for (let e of s) d(e);
	}
	return {
		gaps: i,
		patches: a
	};
}
var Xn = {
	name: "builtin:follow-layout",
	setup(e) {
		let t = e.store(), n = t.layout.register("follow", (n, r, i) => ((r.length > 0 || i.length > 0) && t.followBlock.syncGaps(r, i), qn(n, e.elements)));
		return t.layout.apply(), !t.history.canUndo && !t.history.canRedo ? t.history.reset() : t.history.commit(), n;
	}
};
function Zn(e, t) {
	return new Promise((n, r) => {
		let i = new FileReader();
		i.onload = () => {
			n(String(i.result));
		}, i.onerror = () => {
			r(i.error);
		}, i.onabort = () => {
			r(new DOMException("File read aborted", "AbortError"));
		}, t === "dataUrl" ? i.readAsDataURL(e) : i.readAsText(e);
	});
}
function Qn(e) {
	return new Promise((t) => {
		let n = document.createElement("input");
		n.type = "file", n.accept = e, n.onchange = () => {
			t(n.files?.[0]);
		}, n.oncancel = () => {
			t(void 0);
		}, n.click();
	});
}
var $n = {
	costSheet: () => import("./cost-sheet-JXq3Qtzw-GxMJPqge.js"),
	invoice: () => import("./invoice-BP6XvzPz-DOHd2HHH.js"),
	purchaseOrder: () => import("./purchase-order-nJ4tAO-W-ivwQoMTA.js"),
	welcome: () => import("./welcome-CyoV67dv-DU43xfkm.js")
};
async function er(e) {
	try {
		let t = await $n[e]();
		return structuredClone(t.default);
	} catch (t) {
		throw new v(K("designer.templateLibrary.builtinFailed", { id: `builtin.${e}` }), {
			cause: t,
			code: "template-library.builtin-failed"
		});
	}
}
function tr() {
	return {
		id: "builtin",
		list() {
			return [
				{
					category: K("designer.templateLibrary.categoryBasic"),
					description: K("designer.templateLibrary.welcomeDescription"),
					id: "builtin.welcome",
					load: () => er("welcome"),
					name: K("designer.templateLibrary.welcomeName")
				},
				{
					category: K("designer.templateLibrary.categoryBusiness"),
					description: K("designer.templateLibrary.purchaseOrderDescription"),
					id: "builtin.purchaseOrder",
					load: () => er("purchaseOrder"),
					name: K("designer.templateLibrary.purchaseOrderName")
				},
				{
					category: K("designer.templateLibrary.categoryBusiness"),
					description: K("designer.templateLibrary.costSheetDescription"),
					id: "builtin.costSheet",
					load: () => er("costSheet"),
					name: K("designer.templateLibrary.costSheetName")
				},
				{
					category: K("designer.templateLibrary.categoryBusiness"),
					description: K("designer.templateLibrary.invoiceDescription"),
					id: "builtin.invoice",
					load: () => er("invoice"),
					name: K("designer.templateLibrary.invoiceName")
				}
			];
		},
		title: () => K("designer.templateLibrary.builtinTitle")
	};
}
var nr = {
	name: "builtin:template-library",
	setup(e) {
		let t = e.templateLibrary.register(tr()), n = e.commands.registerScoped([
			{
				id: "templateLibrary.apply",
				async run(e, ...t) {
					let n = t[0];
					if (!n) return;
					let r = await n.load();
					e.store().document.load(r), e.store().ui.activeDialog.name === "template-library" && e.store().ui.closeDialog();
				},
				get title() {
					return K("designer.templateLibrary.applyCommand");
				}
			},
			{
				id: "templateLibrary.create",
				async run(e, ...t) {
					let n = t[0], r = e.templateLibrary.get(n);
					if (!r?.create) throw Error("Template provider is read-only");
					let i = t[1];
					await r.create(i ? g(i) : e.store().document.getDocument());
				},
				get title() {
					return K("designer.templateLibrary.createTemplate");
				}
			},
			{
				id: "templateLibrary.update",
				async run(e, ...t) {
					let n = t[0];
					if (!n?.update) throw Error("Template is read-only");
					let r = t[1];
					await n.update(r ? g(r) : e.store().document.getDocument());
				},
				get title() {
					return K("designer.templateLibrary.updateTemplate");
				}
			},
			{
				id: "templateLibrary.delete",
				async run(e, ...t) {
					let n = t[0];
					if (!n?.remove) throw Error("Template is read-only");
					await n.remove();
				},
				get title() {
					return K("designer.templateLibrary.deleteTemplate");
				}
			}
		]);
		return () => {
			n(), t();
		};
	}
}, rr = {
	name: "builtin:template-library-view",
	setup(e) {
		return e.commands.registerScoped([{
			dividerBefore: !0,
			group: "file",
			icon: "layers",
			id: "file.templateLibrary",
			order: 4,
			run: (e) => e.store().ui.openDialog("template-library"),
			get title() {
				return K("designer.templateLibrary.menuItem");
			}
		}, {
			id: "templateLibrary.upload",
			async run(e, ...t) {
				let n = t[0];
				if (!e.templateLibrary.get(n)?.create) throw Error("Template provider is read-only");
				let r = await Qn(".json,application/json");
				if (!r) return;
				let i = await Zn(r, "text"), a;
				try {
					a = JSON.parse(i);
				} catch (e) {
					throw new v(K("designer.documentStore.invalidDocumentMessage"), {
						cause: e,
						code: "document.invalid"
					});
				}
				let { document: o, skippedTypes: s } = Ze(a, e.elements);
				if (s.length) throw new v(K("designer.documentStore.skippedElementTypesMessage", { elementTypes: s.join(", ") }), { code: "document.unsupported-elements" });
				await e.commands.invoke("templateLibrary.create", n, o);
			},
			get title() {
				return K("designer.templateLibrary.uploadTemplate");
			}
		}]);
	}
}, ir = {
	name: "builtin:events",
	setup(e) {
		let t = [An(e.store(), e.events), kn(e.elements, e.events)];
		return () => {
			for (let e of t.reverse()) e();
		};
	}
};
function ar(e) {
	for (let t of [
		ir,
		or,
		Xn,
		nr
	]) e.plugins.has(t.name) || (e.plugins.trustHostPlugin(t), e.plugins.use(t));
}
var or = {
	name: "builtin:domain-commands",
	setup: On
}, sr = class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = nt(0);
	contribute(e, t) {
		e.signal.throwIfAborted();
		let n = this.#t.get(t.point);
		if (!n || n.definition.apiVersion !== t.apiVersion) throw Error(`Unsupported extension point API: ${t.point}@${t.apiVersion}`);
		let r = JSON.stringify([e.pluginId, t.id]);
		if (!t.id || this.#e.has(r)) throw Error(`Duplicate or invalid extension ID: ${e.pluginId}/${t.id}`);
		let i = n.mount(t.value, e), a = Object.freeze({
			...t,
			pluginId: e.pluginId
		});
		return this.#e.set(r, a), this.#n.value += 1, () => {
			this.#e.get(r) === a && (this.#e.delete(r), this.#n.value += 1, i());
		};
	}
	define(e) {
		if (!e.id || this.#t.has(e.id)) throw Error(`Duplicate or invalid extension point: ${e.id}`);
		let t = {
			definition: Object.freeze({
				...e,
				mount: void 0
			}),
			mount: (t, n) => {
				if (!e.validate(t)) throw Error(`Invalid contribution for extension point: ${e.id}`);
				return e.mount?.(t, n) ?? (() => {});
			}
		};
		return this.#t.set(e.id, t), () => {
			if (this.list(e.id).length) throw Error(`Extension point is still in use: ${e.id}`);
			this.#t.delete(e.id);
		};
	}
	describe(e) {
		let t = this.#t.get(e);
		if (!t) throw Error(`Unknown extension point: ${e}`);
		let { apiVersion: n, id: r, kind: i, permission: a } = t.definition;
		return Object.freeze({
			apiVersion: n,
			id: r,
			kind: i,
			permission: a
		});
	}
	list(e) {
		return this.#n.value, [...this.#e.values()].filter((t) => t.point === e).sort((e, t) => (e.order ?? 0) - (t.order ?? 0));
	}
};
function cr(e) {
	return typeof e == "string" && /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]+)*$/.test(e);
}
function lr(e) {
	return typeof e != "object" || !e || Array.isArray(e) ? !1 : Object.entries(e).every(([e, t]) => ![
		"__proto__",
		"constructor",
		"prototype"
	].includes(e) && (typeof t == "string" || lr(t)));
}
function ur(e) {
	let t = {};
	for (let n of e) for (let [e, r] of Object.entries(n)) if (![
		"__proto__",
		"constructor",
		"prototype"
	].includes(e)) {
		if (typeof r == "string") t[e] = r;
		else {
			let n = t[e];
			t[e] = ur([typeof n == "object" ? n : {}, r]);
		}
	}
	return t;
}
function dr(e) {
	return Object.values(e).some((e) => typeof e == "string" || dr(e));
}
var fr = /* @__PURE__ */ new Map();
function pr(e) {
	return `pluginLocale_${Array.from(e, (e) => e.codePointAt(0)?.toString(16)).join("_")}`;
}
function mr(e, t) {
	if (!e.trim()) throw Error("Plugin locale ID must not be empty");
	let n = pr(e);
	return {
		id: e,
		messages: t,
		trans(e, t, r) {
			return K(`${n}.${e}`, t, r);
		}
	};
}
function hr(e, t) {
	for (let n of [...e.registrations].reverse()) if (n.messages[t]) return n.messages[t];
	return e.previous.get(t);
}
function gr(e, t) {
	let n = { ...Fe.global.getLocaleMessage(t) }, r = hr(e, t);
	r === void 0 ? delete n[e.namespace] : n[e.namespace] = r, Fe.global.setLocaleMessage(t, n);
}
function _r(e) {
	let t = e.id;
	if (!t.trim()) throw Error("Plugin locale ID must not be empty");
	let n = {};
	for (let [t, r] of Object.entries(e.messages)) {
		if (!cr(t) || !lr(r)) throw Error(`Invalid plugin locale: ${e.id}/${t}`);
		n[t] = ur([r]);
	}
	let r = fr.get(t);
	r || (r = {
		namespace: pr(t),
		previous: /* @__PURE__ */ new Map(),
		registrations: []
	}, fr.set(t, r));
	let i = { messages: n };
	r.registrations.push(i);
	for (let e of Object.keys(n)) {
		if (!r.previous.has(e)) {
			let t = Fe.global.getLocaleMessage(e);
			r.previous.set(e, t[r.namespace]);
		}
		gr(r, e);
	}
	let a = r, o = !0;
	return () => {
		if (!o) return;
		o = !1;
		let e = a.registrations.indexOf(i);
		a.registrations.splice(e, 1);
		for (let e of Object.keys(n)) gr(a, e);
		a.registrations.length === 0 && fr.delete(t);
	};
}
function vr(e, t) {
	let n = { ...t };
	for (let r of fr.values()) {
		if (!r.previous.has(e)) continue;
		r.previous.set(e, t[r.namespace]);
		let i = hr(r, e);
		i !== void 0 && (n[r.namespace] = i);
	}
	return n;
}
function yr(e, t) {
	let n = URL.createObjectURL(t), r = document.createElement("a");
	r.href = n, r.download = e, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => {
		URL.revokeObjectURL(n);
	}, 4e3);
}
function br(e, t, n = "application/json") {
	yr(e, new Blob([t], { type: `${n};charset=utf-8` }));
}
async function xr(e, t) {
	document.getElementById("print-studio-print-frame")?.remove();
	let n = document.createElement("iframe");
	n.id = "print-studio-print-frame", n.style.position = "fixed", n.style.right = "0", n.style.bottom = "0", n.style.width = "0", n.style.height = "0", n.style.border = "0", n.style.visibility = "hidden", document.body.appendChild(n);
	try {
		await Qe(n, e, { imageLoadTimeoutMs: t });
		let r = n.contentWindow;
		r && (r.focus(), r.print());
	} catch (e) {
		throw n.remove(), e;
	} finally {
		setTimeout(() => {
			n.remove();
		}, 6e4);
	}
}
function Sr(e = U) {
	return [
		{
			icon: "select",
			id: "select",
			kind: "select",
			get label() {
				return K("designer.tools.selectToolLabel");
			},
			shortcut: "v"
		},
		{
			icon: "hand",
			id: "hand",
			kind: "hand",
			get label() {
				return K("designer.tools.handToolLabel");
			},
			shortcut: "h"
		},
		...e.listCreatable().map((e) => ({
			elementType: e.type,
			hints: e.toolHints,
			icon: e.icon,
			id: `element:${e.type}`,
			kind: "element",
			get label() {
				return e.shortcut ? K("designer.tools.toolShortcutLabel", {
					shortcut: e.shortcut.toUpperCase(),
					toolName: e.label
				}) : e.label;
			},
			shortcut: e.shortcut
		}))
	];
}
function Cr(e, t = U) {
	return Sr(t).find((t) => t.id === e);
}
function wr(e, t) {
	!e.view.settings.clickToCreate && e.view.activeTool === `element:${t}` && e.view.setTool("select");
}
function Tr(e, t, n, r = U) {
	return n || e !== `element:${t}` ? !1 : !!r.get(t)?.inlineEditable;
}
function Er(e, t, n, r) {
	let i = e.element.add(t, g(n), r);
	i && (e.selection.set([i.id]), wr(e, t));
}
function Dr(e, t) {
	let n = e.element.get(t);
	if (!n || e.selection.isLocked(n) || !e.selection.isVisible(n) || e.view.settings.previewWithData) return;
	let r = g(n), i = /* @__PURE__ */ new Set(), a = !0;
	function o() {
		return a && e.element.get(t) === n;
	}
	function s() {
		if (o() && i.size > 0) {
			let n = Object.fromEntries([...i].map((e) => [e, g(r[e])]));
			e.element.update(t, n, { transient: !0 });
		}
		a = !1;
	}
	return {
		cancel: s,
		finish() {
			o() && i.size > 0 && e.history.commit(), a = !1;
		},
		update(r) {
			if (!o() || e.selection.isLocked(n) || !e.selection.isVisible(n) || e.view.settings.previewWithData) return !1;
			for (let e of Object.keys(r)) i.add(e);
			return e.element.update(t, g(r), { transient: !0 }), !0;
		}
	};
}
function Or(e, t, n) {
	function r(r, i = {}) {
		return n("canvas"), n("document:write"), t.track(e.elements.registerScoped(r, i.replace));
	}
	return {
		activate(t) {
			n("canvas"), e.store().scope.activate(t);
		},
		get activeTool() {
			return n("canvas"), e.store().view.activeTool;
		},
		add(t, r, i) {
			n("canvas"), n("document:write"), Er(e.store(), t, r, i);
		},
		beginEdit(r) {
			n("canvas"), n("document:write");
			let i = Dr(e.store(), r);
			if (!i) return;
			let a = t.track(i.cancel);
			return {
				cancel: a,
				finish() {
					n("canvas"), n("document:write"), i.finish(), a();
				},
				update(e) {
					return n("canvas"), n("document:write"), i.update(e);
				}
			};
		},
		getToolProps(t) {
			return n("canvas"), e.store().element.getToolProps(t);
		},
		get pages() {
			return n("canvas"), g(e.store().scope.pages);
		},
		get panning() {
			return n("canvas"), e.store().view.spacePanning;
		},
		get previewing() {
			return n("canvas"), e.store().view.settings.previewWithData;
		},
		get pxPerMm() {
			return n("canvas"), e.store().view.pxPerMm;
		},
		registerElement: r,
		registerElementTool(r) {
			return n("canvas"), n("document:write"), t.track(e.elements.enableTool(r));
		},
		get selection() {
			return n("canvas"), g(e.getSelection().nodes);
		},
		setTool(t) {
			n("canvas"), e.store().view.setTool(t);
		},
		surface(t, r) {
			return n("canvas"), Array.from((e.root?.() ?? r)?.querySelectorAll("[data-page-surface]") ?? []).find((e) => e.dataset.pageSurface === t);
		}
	};
}
var kr = {
	command: "designer.commands",
	menu: "designer.menu",
	override: "designer.commands.override",
	tool: "designer.tools"
};
function Ar(e) {
	let t = (e) => typeof e == "object" && !!e && "id" in e && typeof e.id == "string" && !!e.id && "title" in e && typeof e.title == "string" && "run" in e && typeof e.run == "function";
	for (let [n, r] of Object.entries(kr)) e.extensions.define({
		apiVersion: "1.0",
		id: r,
		kind: jr(n),
		mount: (t, n) => e.commands.registerScoped([{
			...t,
			run: (e, ...r) => (n.signal.throwIfAborted(), t.run(n.context, ...g(r))),
			get title() {
				return t.title;
			}
		}]),
		permission: "commands",
		validate: t
	});
	e.extensions.define({
		apiVersion: "1.0",
		id: Ee,
		kind: "data",
		mount(t) {
			return ot([...e.extensions.list(Ee).map((e) => e.value), t]), () => {};
		},
		permission: "printing",
		validate: C
	}), e.extensions.define({
		apiVersion: "1.0",
		id: "designer.tool.hint",
		kind: "override",
		permission: "panels",
		validate: (e) => typeof e == "function"
	}), e.extensions.define({
		apiVersion: "1.0",
		id: "designer.guide.target",
		kind: "hook",
		mount: (t) => {
			let n = t.ensureMounted, r = t.ensureVisible, i = t.getElement, a = t.waitForElement;
			return e.guides.register({
				...t,
				ensureMounted: n ? ({ params: e, root: t, signal: r }) => n({
					params: e,
					root: t,
					signal: r
				}) : void 0,
				ensureVisible: r ? ({ params: e, root: t, signal: n }) => r({
					params: e,
					root: t,
					signal: n
				}) : void 0,
				getElement: i ? ({ params: e, root: t, signal: n }) => i({
					params: e,
					root: t,
					signal: n
				}) ?? null : void 0,
				waitForElement: a ? ({ params: e, root: t, signal: n }) => a({
					params: e,
					root: t,
					signal: n
				}) : void 0
			});
		},
		permission: "panels",
		validate: (e) => typeof e == "object" && !!e && "id" in e && typeof e.id == "string" && !!e.id && ("getElement" in e && typeof e.getElement == "function" || "selector" in e && typeof e.selector == "string")
	});
}
function jr(e) {
	return e === "menu" ? "menu" : e === "override" ? "override" : "button";
}
function Mr(e, t, n) {
	let r = new Set(t.permissions ?? []), i = (e) => {
		if (n.assertActive(), e && !r.has(e)) throw Error(`Plugin ${t.id} is not allowed to access ${e}`);
	}, a = (r) => {
		let a = e.extensions.describe(r.point);
		return i(a.permission), n.track(e.extensions.contribute({
			context: c,
			pluginId: t.id,
			signal: n.controller.signal
		}, r));
	}, o = (e, t) => {
		i("commands");
		let r = t.run, o = {
			...t,
			run: (e, ...t) => (n.assertActive(), r(c, ...g(t))),
			get title() {
				return t.title;
			}
		};
		return a({
			apiVersion: "1.0",
			id: `${e}:${t.id}`,
			point: e,
			value: o
		});
	}, s = ((r, a) => (i("events"), n.track(e.events.on(r, (...n) => {
		try {
			let r = Reflect.apply(a, void 0, g(n));
			r && typeof r == "object" && "then" in r && Promise.resolve(r).catch((n) => {
				e.errors.capture(n, {
					metadata: { pluginId: t.id },
					source: "plugin.event"
				});
			});
		} catch (n) {
			e.errors.capture(n, {
				metadata: { pluginId: t.id },
				source: "plugin.event"
			});
		}
	})))), c = {
		apiVersion: "1.0",
		canvas: Or(e, n, i),
		commands: {
			execute: async (n, ...r) => {
				if (i("commands"), !Object.values(kr).some((r) => e.extensions.list(r).some((e) => e.pluginId === t.id && typeof e.value == "object" && e.value !== null && "id" in e.value && e.value.id === n)) && !t.commands?.includes(n)) throw Error(`Plugin ${t.id} cannot execute host command ${n}`);
				return e.commands.execute(n, ...g(r));
			},
			get(t) {
				i("commands");
				let n = e.commands.get(t);
				if (n) return {
					...n,
					run: () => {
						throw Error("Command metadata cannot execute host behavior; use commands.execute");
					},
					get title() {
						return n.title;
					}
				};
			},
			register: (e) => o(kr.command, e),
			registerScoped(e) {
				let t = e.map((e) => o(kr.command, e));
				return () => {
					for (let e of t.reverse()) e();
				};
			}
		},
		data: { provide: (e, t, n) => a({
			apiVersion: "1.0",
			id: t,
			point: e,
			value: g(n)
		}) },
		document: {
			getDocument() {
				return i("document:read"), e.store().document.getDocument();
			},
			getPersistentDocument() {
				return i("document:read"), e.store().document.getPersistentDocument();
			},
			load(t) {
				i("document:write"), e.store().document.load(g(t));
			},
			normalize(t) {
				return i("document:read"), Ze(g(t), e.elements);
			},
			suspendPersistence() {
				return i("document:write"), n.track(e.store().document.suspendPersistence());
			}
		},
		errors: { capture: (...t) => (n.assertActive(), e.errors.capture(...t)) },
		events: { on: s },
		extensions: { contribute: a },
		hooks: { on: s },
		locales: { register(e) {
			if (i("locales"), e.id !== t.id) throw Error("Plugin locale ID must match the plugin manifest");
			return n.track(_r(e));
		} },
		menu: { add: (e) => o(kr.menu, e) },
		onDispose: (e) => n.track(e),
		output: { download(e, t) {
			i("ui"), yr(e, t);
		} },
		overrides: { command: (e) => o(kr.override, e) },
		pluginId: t.id,
		preferences: { register(t) {
			i("preferences");
			let r = n.track(e.preferences.register(t));
			return e.store().view.restorePreferences(), e.store().panel.restorePreferences(), e.store().ui.restorePreferences(), r;
		} },
		rendering: {
			get active() {
				return i("rendering"), e.store().rendering.active;
			},
			runExternal: (...t) => (i("rendering"), e.store().rendering.runExternal(...t))
		},
		signal: n.controller.signal,
		templateLibrary: { register(t) {
			return i("templates"), n.track(e.templateLibrary.register(t));
		} },
		tools: { register: (e) => o(kr.tool, e) },
		ui: {
			completeExportDialog: () => {
				i("ui"), e.store().ui.completeExportDialog();
			},
			get exportDialog() {
				return i("ui"), !!e.store().ui.exportDialog;
			},
			finishExportDialog: () => {
				n.controller.signal.aborted || (i("ui"), e.store().ui.finishExportDialog());
			},
			openExportDialog: (...t) => {
				i("ui"), e.store().ui.openExportDialog(...t);
			},
			toast: (...t) => {
				i("ui"), e.store().ui.toast(...t);
			}
		}
	};
	for (let e of Object.values(c)) typeof e == "object" && e && e !== c.signal && Object.freeze(e);
	return Object.freeze(c);
}
var Nr = class {
	report;
	controller = new AbortController();
	#e = /* @__PURE__ */ new Set();
	constructor(e) {
		this.report = e;
	}
	assertActive() {
		this.controller.signal.throwIfAborted();
	}
	dispose() {
		this.controller.abort(new DOMException("Plugin scope has ended", "AbortError"));
		for (let e of [...this.#e].reverse()) try {
			e();
		} catch (e) {
			this.report(e);
		}
	}
	track(e) {
		if (this.controller.signal.aborted) return e(), () => {};
		let t = () => {
			this.#e.delete(t) && e();
		};
		return this.#e.add(t), t;
	}
};
function Pr(e) {
	return !!e && typeof e == "object" && "then" in e;
}
var Fr = class {
	getContext;
	policy;
	#e = !1;
	#t = /* @__PURE__ */ new WeakSet();
	#n = /* @__PURE__ */ new Map();
	#r = !1;
	constructor(e, t = {}) {
		this.getContext = e, this.policy = t;
	}
	close() {
		this.#e = !0, this.disposeAll();
	}
	disable(e) {
		let t = this.#n.get(e);
		return !t || t.status === "disabled" ? !1 : (this.assertNoDependents(e), this.deactivate(t), !0);
	}
	dispose(e) {
		let t = this.#n.get(e);
		return t ? (this.assertNoDependents(e), this.deactivate(t), this.#n.delete(e), this.getContext().store().plugin.remove(e), !0) : !1;
	}
	disposeAll() {
		for (let [e, t] of [...this.#n].reverse()) this.deactivate(t), this.#n.delete(e), this.getContext().store().plugin.remove(e);
	}
	enable(e) {
		let t = this.require(e);
		if (t.status === "enabled") return;
		if (t.pending) return t.pending;
		if (t.status === "enabling" || t.status === "disabling") throw Error(`Plugin lifecycle is busy: ${e}`);
		try {
			this.checkDependencies(t, []);
		} catch (e) {
			throw this.fail(t, e), e;
		}
		if (!t.definition) {
			this.setStatus(t, "loading");
			let n = new Nr((e) => this.report(t, e));
			t.scope = n;
			let r = this.loadDefinition(t).then(() => {
				if (!(this.#n.get(e) !== t || this.#e || n.controller.signal.aborted)) return this.activate(t);
			}).catch((e) => {
				throw this.fail(t, e), e;
			}).finally(() => {
				t.pending = void 0;
			});
			return t.pending = r, r;
		}
		let n = this.activate(t);
		if (Pr(n)) return t.pending = n.finally(() => {
			t.pending = void 0;
		}), t.pending;
	}
	has(e) {
		return this.#n.has(e);
	}
	install(e) {
		if (this.#e) throw Error("Plugin manager has been disposed");
		let t = this.manifestOf(e);
		if (this.validate(t), this.#n.has(t.id)) return t.id;
		let n = {
			manifest: Object.freeze({
				...t,
				commands: t.commands ? [...t.commands] : [],
				dependencies: t.dependencies?.map((e) => Object.freeze({ ...e })),
				permissions: t.permissions ? [...t.permissions] : []
			}),
			status: "installed"
		};
		return "load" in e ? n.loader = e.load : n.definition = typeof e == "function" ? e : "manifest" in e ? {
			manifest: n.manifest,
			setup: e.setup
		} : {
			name: e.name,
			setup: e.setup
		}, this.#n.set(t.id, n), this.getContext().store().plugin.add(t.id), this.setStatus(n, "installed"), t.id;
	}
	list() {
		return [...this.#n.keys()];
	}
	async load(e) {
		let t = this.install(e);
		await this.enable(t);
	}
	status(e) {
		return this.#n.get(e)?.status ?? "missing";
	}
	trustHostPlugin(e) {
		this.#t.add(e);
	}
	uninstall(e) {
		return this.dispose(e);
	}
	use(e, t) {
		let n = "createPlugin" in e ? e.createPlugin(t) : e, r = this.manifestOf(n).id;
		if (this.has(r)) return this.enable(r);
		this.install(n);
		let i = this.#n.get(r);
		try {
			let e = this.enable(r);
			if (Pr(e)) return e.catch((e) => {
				throw this.removeFailedInstallation(r, i), e;
			});
		} catch (e) {
			throw this.removeFailedInstallation(r, i), e;
		}
	}
	useScoped(e, t) {
		let n = this.manifestOf(e).id;
		if (this.has(n)) return () => {};
		let r = this.use(e), i = this.#n.get(n), a = () => {
			this.#n.get(n) === i && this.dispose(n);
		};
		return t?.(a), Pr(r) ? r.then(() => a) : a;
	}
	activate(e) {
		this.checkDependencies(e, []), this.#r ||= (Ar(this.getContext()), !0), this.setStatus(e, "enabling");
		let t = new Nr((t) => this.report(e, t));
		e.scope = t;
		let n = (n) => {
			n && t.track(n), t.controller.signal.aborted || this.#n.get(e.manifest.id) !== e || this.setStatus(e, "enabled");
		};
		try {
			let r = e.definition;
			if (!r) throw Error(`Plugin was not loaded: ${e.manifest.id}`);
			let i;
			if (i = typeof r == "function" ? r(Mr(this.getContext(), e.manifest, t)) : "manifest" in r ? r.setup(Mr(this.getContext(), e.manifest, t)) : r.setup(this.createHostContext(t)), Pr(i)) return i.then(n).catch((t) => {
				throw this.fail(e, t), t;
			});
			n(i);
		} catch (t) {
			throw this.fail(e, t), t;
		}
	}
	assertNoDependents(e) {
		for (let t of this.#n.values()) if ((t.status === "enabled" || t.status === "enabling" || t.status === "loading") && t.manifest.dependencies?.some((t) => t.id === e && !t.optional)) throw Error(`Plugin ${e} is required by ${t.manifest.id}`);
	}
	checkDependencies(e, t) {
		if (t.includes(e.manifest.id)) throw Error(`Plugin dependency cycle: ${[...t, e.manifest.id].join(" -> ")}`);
		for (let n of e.manifest.dependencies ?? []) {
			let r = this.#n.get(n.id);
			if (r || !n.optional) {
				if (!r) throw Error(`Plugin ${e.manifest.id} requires ${n.id}`);
				if (this.checkDependencies(r, [...t, e.manifest.id]), n.version && r.manifest.version !== n.version) throw Error(`Plugin ${n.id} requires version ${n.version}`);
				if (r.status !== "enabled") throw Error(`Plugin dependency is disabled: ${n.id}`);
			}
		}
	}
	createHostContext(e) {
		let t = this.getContext(), n = new Proxy(t.commands, { get(t, n) {
			if (n === "register") return (n) => {
				e.track(t.registerScoped([n]));
			};
			if (n === "registerAll" || n === "registerScoped") return (n) => e.track(t.registerScoped(n));
			let r = Reflect.get(t, n);
			return typeof r == "function" ? r.bind(t) : r;
		} }), r = new Proxy(t.events, { get(t, n) {
			if (n === "on") return (...n) => e.track(t.on(...n));
			let r = Reflect.get(t, n);
			return typeof r == "function" ? r.bind(t) : r;
		} }), i = new Proxy(t.templateLibrary, { get(t, n) {
			if (n === "register") return (n) => e.track(t.register(n));
			let r = Reflect.get(t, n);
			return typeof r == "function" ? r.bind(t) : r;
		} });
		return new Proxy(t, { get(e, t) {
			return t === "commands" ? n : t === "events" ? r : t === "templateLibrary" ? i : Reflect.get(e, t);
		} });
	}
	deactivate(e) {
		this.setStatus(e, "disabling"), e.scope?.dispose(), e.scope = void 0, this.setStatus(e, "disabled");
	}
	fail(e, t) {
		e.scope?.dispose(), e.scope = void 0, this.#n.get(e.manifest.id) === e && e.status !== "disabled" && this.setStatus(e, "failed"), this.report(e, t);
	}
	async loadDefinition(e) {
		if (!e.loader) throw Error(`No loader for plugin: ${e.manifest.id}`);
		let t = await e.loader(), n = "default" in t ? t.default : t;
		this.validate(n.manifest);
		let r = n.manifest;
		if (r.id !== e.manifest.id || r.version !== e.manifest.version || r.apiVersion !== e.manifest.apiVersion || JSON.stringify([...r.permissions ?? []].sort()) !== JSON.stringify([...e.manifest.permissions ?? []].sort()) || JSON.stringify(r.dependencies ?? []) !== JSON.stringify(e.manifest.dependencies ?? []) || JSON.stringify([...r.commands ?? []].sort()) !== JSON.stringify([...e.manifest.commands ?? []].sort())) throw Error(`Loaded plugin manifest differs from declaration: ${e.manifest.id}`);
		e.definition = {
			manifest: e.manifest,
			setup: n.setup
		};
	}
	manifestOf(e) {
		if ("manifest" in e) {
			if (!e.manifest) throw Error("Plugins require a manifest");
			return e.manifest;
		}
		if (!this.#t.has(e)) throw Error("Plugins require a manifest");
		return {
			apiVersion: "1.0",
			id: e.name,
			permissions: [],
			version: "1.0.0"
		};
	}
	removeFailedInstallation(e, t) {
		this.#n.get(e) === t && (this.#n.delete(e), this.getContext().store().plugin.remove(e));
	}
	report(e, t) {
		this.getContext().errors.capture(t, {
			metadata: { pluginId: e.manifest.id },
			source: "plugin"
		});
	}
	require(e) {
		let t = this.#n.get(e);
		if (!t || this.#e) throw Error(`Plugin is not installed: ${e}`);
		return t;
	}
	setStatus(e, t) {
		e.status = t;
		try {
			this.getContext().store().plugin.transition(e.manifest.id, t);
		} catch (t) {
			this.report(e, t);
		}
	}
	validate(e) {
		if (!e.id || !/^[a-zA-Z0-9][\w.:-]*$/.test(e.id)) throw Error("Plugin requires a unique stable ID");
		if (e.apiVersion !== "1.0" || !/^\d+\.\d+\.\d+$/.test(e.version)) throw Error(`Unsupported plugin API or version: ${e.id}`);
		if (this.policy.permissions) {
			for (let t of e.permissions ?? []) if (!this.policy.permissions.includes(t)) throw Error(`Host denied permission ${t} for ${e.id}`);
		}
	}
}, Ir = 2e3, Lr = "designer.errorHandling.unexpectedErrorMessage", Rr = null;
function zr() {
	return Rr ||= je({ report: Br }), Rr;
}
function Br(e, t) {}
function Vr(e) {
	let t = /* @__PURE__ */ new Map();
	function n(e, n) {
		let r = t.get(e);
		return r !== void 0 && n - r < Ir ? !1 : (t.set(e, n), !0);
	}
	return {
		handle: async function(t) {
			let r = t.error;
			return c(r) ? (n(r.userMessage, Date.now()) && e.store().ui.toast(r.userMessage, "error"), {
				code: "designer-toast",
				handled: !0,
				report: !1
			}) : {
				code: "designer-toast-skipped",
				handled: !0,
				report: !1
			};
		},
		match: function(e) {
			return c(e.error);
		}
	};
}
function Hr(e) {
	let t = 0;
	return {
		handle: async function() {
			let n = Date.now();
			return n - t >= Ir && (t = n, e.store().ui.toast(K(Lr), "error")), {
				code: "unexpected-toast",
				handled: !0
			};
		},
		match: function() {
			return !0;
		}
	};
}
var Ur = {
	get description() {
		return K("designer.errorHandling.pluginDescription");
	},
	name: "builtin:error-handling",
	setup: function(e) {
		let t = e.errors, n = t.addRule(Vr(e), { prepend: !0 }), r = t.addRule(Hr(e)), i = e.events.on("command:error", (t) => {
			e.errors.capture(t.error, {
				metadata: { commandId: t.id },
				source: "command"
			});
		});
		return function() {
			n(), r(), i();
		};
	}
}, Wr = /* @__PURE__ */ e({
	bindEditorElements: () => Yr,
	bindEditorErrors: () => qr,
	getEditorElements: () => Xr,
	getEditorErrors: () => Jr
}), Gr = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap();
function qr(e, t) {
	Kr.set(e, t);
}
function Jr(e) {
	return Kr.get(e) ?? zr();
}
function Yr(e, t) {
	Gr.set(e, t);
}
function Xr(e) {
	return Gr.get(e) ?? U;
}
function Zr(e) {
	return {
		get(t) {
			return (e ?? globalThis.localStorage)?.getItem(t) ?? null;
		},
		set(t, n) {
			(e ?? globalThis.localStorage)?.setItem(t, n);
		}
	};
}
var Qr = class {
	fallback;
	#e = [];
	constructor(e) {
		this.fallback = e;
	}
	get(e) {
		return (this.#e.at(-1) ?? this.fallback)?.get(e) ?? null;
	}
	register(e) {
		return this.#e.push(e), () => {
			let t = this.#e.indexOf(e);
			t >= 0 && this.#e.splice(t, 1);
		};
	}
	set(e, t) {
		(this.#e.at(-1) ?? this.fallback)?.set(e, t);
	}
}, $r = [{
	height: 297,
	id: "delivery",
	itemCount: 40,
	width: 210
}];
function ei() {
	let e = A();
	return e.templateId = se, {
		dataSources: [],
		name: K("designer.tutorial.practiceName"),
		pages: [e],
		templates: [Ve()],
		version: "1.0"
	};
}
function ti(e, t) {
	let n = e[0].toUpperCase() + e.slice(1), r = t[0].toUpperCase() + t.slice(1);
	return K(`designer.tutorial.courses${n}${r}`);
}
function Y(e, t) {
	return ti(e.id, t);
}
function ni(e, t, n, r, i, a, o = {}) {
	let s = e.element.add("text", {
		height: 8,
		name: n,
		...o,
		props: {
			autoHeight: !1,
			fontSize: 10,
			padding: 1,
			text: n,
			...o.props
		},
		width: a,
		x: r,
		y: i
	}, t);
	if (!s) throw Error(`Tutorial page missing: ${t}`);
	return s;
}
function ri(e, t) {
	e.page.update(e.document.data.pages[0].id, {
		height: t.height,
		margins: {
			bottom: 18,
			left: 18,
			right: 12,
			top: 30
		},
		name: Y(t, "title"),
		templateId: se,
		width: t.width
	});
}
function ii(e, t) {
	let n = e.template.create({
		id: "tutorial-template",
		name: Y(t, "templateName")
	});
	e.template.update(n.id, { facingPages: !0 });
	for (let r of ct(n)) {
		let i = r.id, a = r.id === n.page.id, o = a ? 18 : 12, s = a ? 12 : 18;
		e.template.updatePage(i, { margins: {
			bottom: 18,
			left: o,
			right: s,
			top: 30
		} }), ni(e, i, Y(t, "title"), o, 9, t.width - 30, {
			height: 12,
			props: {
				color: "#1d4ed8",
				fontSize: 20,
				fontWeight: "700"
			}
		}), ni(e, i, K("designer.tutorial.documentFooter"), o, t.height - 13, t.width - 30, {
			height: 6,
			props: {
				color: "#64748b",
				fontSize: 8,
				textAlign: "right"
			}
		});
	}
	e.template.applyToPages([e.document.data.pages[0].id], n.id), e.template.enterEdit(n.id);
}
function ai(e, t) {
	e.template.exitEdit();
	let n = e.document.data.pages[0];
	e.page.setActive(n.id);
	let r = Array.from({ length: t.itemCount }, (e, n) => ({
		amount: (n + 1) * 10,
		name: `${Y(t, "itemName")} ${n + 1}`,
		quantity: n + 1
	}));
	e.dataSource.upsert({
		key: "bill",
		label: Y(t, "title"),
		sampleData: {
			date: "2026-11-08",
			items: r,
			number: `${t.id.toUpperCase()}-001`,
			partner: Y(t, "samplePartner"),
			total: r.reduce((e, t) => e + t.amount, 0)
		},
		schema: [
			{
				name: "number",
				type: "string"
			},
			{
				name: "date",
				type: "string"
			},
			{
				name: "partner",
				type: "string"
			},
			{
				name: "total",
				type: "number"
			},
			{
				children: [
					{
						name: "name",
						type: "string"
					},
					{
						name: "quantity",
						type: "number"
					},
					{
						name: "amount",
						type: "number"
					}
				],
				name: "items",
				type: "array"
			}
		],
		type: "object"
	}), ni(e, n.id, K("designer.tutorial.documentNumber", {
		date: "{{ bill.date }}",
		number: "{{ bill.number }}"
	}), 18, 33, t.width - 30), ni(e, n.id, `${Y(t, "partnerLabel")}：{{ bill.partner }}`, 18, 41, t.width - 30);
}
var oi = "tutorial-details", si = 50, ci = 22, li = 5, ui = [
	{
		align: "left",
		bind: "name",
		key: "columnName"
	},
	{
		align: "center",
		bind: "quantity",
		key: "columnQuantity"
	},
	{
		align: "right",
		bind: "amount",
		key: "columnAmount"
	}
];
function di(e, t) {
	let n = e.document.data.pages[0], r = e.element.add("table", {
		bindings: { rows: "bill.items" },
		height: ci,
		id: oi,
		name: Y(t, "detailsName"),
		width: t.width - 36,
		x: 18,
		y: si
	}, n.id);
	if (!r) throw Error(`Tutorial page missing: ${n.id}`);
	e.element.updateProps(r.id, { columns: ui.map((e, n) => ({
		align: e.align,
		bind: e.bind,
		bodyStyle: e.align === "left" ? void 0 : { align: e.align },
		title: Y(t, e.key),
		width: n === 0 ? 2 : 1
	})) });
}
function fi(e, t) {
	let n = e.document.data.pages[0], r = ni(e, n.id, K("designer.tutorial.documentTotal", { amount: "{{ bill.total | currency }}" }), 18, 77, t.width - 36, { props: {
		fontWeight: "700",
		textAlign: "right"
	} }), i = ni(e, n.id, Y(t, "signature"), 18, 88, t.width - 36);
	if (!e.followBlock.create(n.id, [r.id, i.id], {
		id: "tutorial-details",
		kind: "element"
	}, li, K("designer.tutorial.documentSummary"))) throw Error("Tutorial follow block could not be created");
}
function pi(e, t) {
	let n = e.page.add(t.width, t.height, Y(t, "attachmentTitle"), { templateId: "tutorial-template" });
	ni(e, n.id, Y(t, "attachmentTitle"), 18, 35, t.width - 36, {
		height: 12,
		props: {
			fontSize: 16,
			fontWeight: "700"
		}
	}), ni(e, n.id, K("designer.tutorial.documentNumber", {
		date: "{{ bill.date }}",
		number: "{{ bill.number }}"
	}), 18, 49, t.width - 36), ni(e, n.id, Y(t, "attachmentBody"), 18, 61, t.width - 36, {
		height: 40,
		props: { lineHeight: 1.8 }
	}), ni(e, n.id, Y(t, "signature"), 18, 105, t.width - 36);
}
function mi(e) {
	e.view.updateSettings({ previewWithData: !0 });
}
var hi = [
	{
		id: "welcome",
		target: "menu"
	},
	{
		apply: ri,
		id: "page",
		target: "canvas"
	},
	{
		apply: ii,
		id: "template",
		target: "canvas"
	},
	{
		apply: ai,
		id: "data",
		target: "canvas"
	},
	{
		apply: di,
		id: "table",
		target: "canvas"
	},
	{
		apply: fi,
		id: "follow",
		target: "canvas"
	},
	{
		apply: pi,
		id: "pages",
		target: "canvas"
	},
	{
		apply: mi,
		id: "preview",
		target: "canvas"
	}
];
function gi(e) {
	let t = e.elements ?? U;
	return q("editor-canvas", () => {
		let n = B(0);
		Ge(t.subscribe(() => {
			n.value += 1;
		}));
		let r = /* @__PURE__ */ new WeakMap(), i = w(() => e.scope.pages.map((e) => {
			let t = r.get(e);
			t || (t = /* @__PURE__ */ new WeakMap(), r.set(e, t));
			let n = e.elements.map((n) => {
				let r = t.get(n);
				return r || (r = w(() => s(e, [n])[0]), t.set(n, r)), r.value;
			});
			return {
				...e,
				elements: n
			};
		})), a = w(() => function(e) {
			return i.value.find((t) => t.id === e);
		}), o = w(() => s);
		function s(r, i, a = {}) {
			n.value;
			let o = e.document.data, s = a.withData ?? e.view.settings.previewWithData, c = e.template.editingId ? void 0 : {
				documentName: o.name,
				now: /* @__PURE__ */ new Date(),
				pageCount: o.pages.length,
				pageName: r.name,
				pageNumber: o.pages.findIndex((e) => e.id === r.id) + 1
			}, l = new ie(), u = ve(s ? ze(o) : {}, c);
			u.elements = t;
			let d = e.repeatGroup.getByPage(r.id), f = /* @__PURE__ */ new Map();
			return i.map((n) => {
				let r = pe(o, n, t), i = e.selection.isLocked(r), p = e.selection.isVisible(r);
				(i !== r.locked || p !== r.visible) && (r = {
					...r,
					locked: i,
					visible: p
				}), a.resetSize && (r = {
					...r,
					height: 0
				});
				let m = _i(r, t);
				if (m) return m;
				if (!s) {
					let e = new Set(t.get(r.type)?.previewExpressionKeys);
					return c ? Xe(r, c, l, e) : r;
				}
				let h = vi(r, u, d, f);
				return ue(r, h, l, "preview");
			});
		}
		return {
			getPage: a,
			resolve: o
		};
	})();
}
function _i(e, t) {
	let n = t.get(e.type);
	if (!n?.resolvePreviewProps) return;
	let r = {
		...e,
		props: n.resolvePreviewProps({
			node: e,
			props: e.props
		})
	}, i = n.measureSize?.({
		mode: "preview",
		node: r,
		props: r.props
	});
	return {
		...r,
		...i
	};
}
function vi(e, t, n, r) {
	let i = n.find((t) => t.elementIds.includes(e.id));
	if (!i?.collection) return t;
	let a = r.get(i.id);
	if (!a) {
		let e = Ye(t, i.collection);
		a = Array.isArray(e) ? e : [], r.set(i.id, a);
	}
	return a.length === 0 ? t : F(t, {
		collectionPath: i.collection,
		index: 0,
		item: a[0]
	});
}
function yi(e, t) {
	let n = new Set(t);
	return JSON.parse(JSON.stringify({
		elementGroups: (e.elementGroups ?? []).filter((e) => e.elementIds.every((e) => n.has(e))),
		followBlocks: (e.followBlocks ?? []).filter((e) => e.elementIds.every((e) => n.has(e))),
		repeatGroups: (e.repeatGroups ?? []).filter((e) => e.elementIds.every((e) => n.has(e)))
	}));
}
function bi(e, t, r, i, a, o = {}) {
	function s(e, t) {
		let n = e.get(t);
		if (!n) throw Error(`Missing copied layout reference: ${t}`);
		return n;
	}
	let c = e.pages.some((e) => e.id === i), l = c ? t.repeatGroups : [], u = c ? t.followBlocks : [], d = new Map(l.map((e) => [e.id, a("group")])), f = new Map(u.map((e) => [e.id, a("follow")])), p = l.map((e) => ({
		...e,
		elementIds: e.elementIds.map((e) => s(r, e)),
		id: s(d, e.id),
		pageId: i
	})), m = [];
	for (let t of u) {
		let a;
		a = t.target.kind === "element" ? r.get(t.target.id) : t.target.kind === "repeatGroup" ? d.get(t.target.id) : f.get(t.target.id), !a && o.keepExternalTargets && n(e, i, t.target) && (a = t.target.id), a && m.push({
			...t,
			elementIds: t.elementIds.map((e) => s(r, e)),
			id: s(f, t.id),
			pageId: i,
			target: {
				...t.target,
				id: a
			}
		});
	}
	let h = new Set(m.map((e) => e.id)), g = !0;
	for (; g;) {
		g = !1;
		for (let t of m) h.has(t.id) && t.target.kind === "followBlock" && !h.has(t.target.id) && !e.followBlocks?.some((e) => e.id === t.target.id && e.pageId === i) && (h.delete(t.id), g = !0);
	}
	let _ = xi(e, t.elementGroups ?? [], r, i, a);
	if (p.length > 0 && (e.repeatGroups = [...e.repeatGroups ?? [], ...p]), h.size > 0 && (e.followBlocks = [...e.followBlocks ?? [], ...m.filter((e) => h.has(e.id))]), o.keepExternalTargets) {
		let t = new Set(m.filter((t) => h.has(t.id) && N(e, t)).map((e) => e.id));
		for (let e of t) h.delete(e);
		e.followBlocks = e.followBlocks?.filter((e) => !t.has(e.id));
	}
	return new Map([
		...[..._].map(([e, t]) => [W("elementGroup", e), W("elementGroup", t)]),
		...[...d].map(([e, t]) => [W("repeatGroup", e), W("repeatGroup", t)]),
		...[...f].filter(([, e]) => h.has(e)).map(([e, t]) => [W("followBlock", e), W("followBlock", t)])
	]);
}
function xi(e, t, n, r, i) {
	if (t.length === 0) return /* @__PURE__ */ new Map();
	let a = new Map(t.map((e) => [e.id, i("layer-group")])), o = [];
	for (let e of t) {
		let t = e.elementIds.map((e) => n.get(e)).filter((e) => e !== void 0), i = {
			...e,
			elementIds: t,
			id: a.get(e.id) ?? e.id,
			pageId: r
		};
		delete i.parentId;
		let s = e.parentId ? a.get(e.parentId) : void 0;
		s && (i.parentId = s), o.push(i);
	}
	e.elementGroups = [...e.elementGroups ?? [], ...o], Re(e);
	let s = new Set(e.elementGroups.map((e) => e.id));
	return new Map([...a].filter(([, e]) => s.has(e)));
}
var Si = 1e-9, Ci = {
	x: 0,
	y: 0
};
function wi(e) {
	return {
		x: e.x + e.width / 2,
		y: e.y + e.height / 2
	};
}
function Ti(e, t, n) {
	let { x: r, y: i } = e;
	return r + t.x >= -1e-9 && i + t.y >= -1e-9 && r + t.x + e.width <= n.width + Si && i + t.y + e.height <= n.height + Si;
}
function Ei(e) {
	let { active: n, cursor: r, nodes: i, originOf: a, pages: o, position: s, sourceOrigins: c, viewportCenter: l } = e, u = i[0], d = u ? c.get(u.id) : void 0;
	function f(e) {
		let t = c.get(e);
		return t && d ? sn(d, t) : Ci;
	}
	let p = st(i.map((e) => {
		let { x: n, y: r } = f(e.id), i = we(e) ? We(e.points) : t(e, e.rotation);
		return {
			...i,
			x: i.x + n,
			y: i.y + r
		};
	}));
	if (!p) return {
		offsetOf: () => Ci,
		page: n
	};
	let m = wi(p), h = n, g = sn(m, {
		x: n.width / 2,
		y: n.height / 2
	});
	if (s === "same-page-position") Ti(p, Ci, n) && (g = Ci);
	else {
		let e = s === "cursor" ? r : l, t = [n, ...o.filter((e) => e.id !== n.id)];
		for (let n of t) {
			let t = a(n.id);
			if (!t) continue;
			let r;
			if (s === "in-place" && d) r = sn(t, d);
			else if (s !== "in-place" && e) r = sn(cn(t, m), e);
			else break;
			if (Ti(p, r, n)) {
				h = n, g = r;
				break;
			}
		}
	}
	return {
		offsetOf(e) {
			return cn(g, f(e));
		},
		page: h
	};
}
function Di(e) {
	return q("editor-clipboard", ({ action: t }) => {
		let { unlockedNodes: n } = f(e.selection), r = e.ui.toast, i = e.element.removeSelected, { active: a } = f(e.scope), o = e.history.commit, s = B([]), c = B([]), l = B({
			elementGroups: [],
			followBlocks: [],
			repeatGroups: []
		}), u = B([]), p = B(/* @__PURE__ */ new Map());
		function m(t) {
			let n = new Set(t.map((e) => e.id)), r = /* @__PURE__ */ new Map();
			for (let t of Ue(e.document.data)) {
				let i = e.view.originOf(t.id) ?? t.position;
				if (i) for (let e of t.elements) n.has(e.id) && r.set(e.id, { ...i });
			}
			return r;
		}
		let h = t(() => {
			let t = n.value;
			t.length !== 0 && (u.value = e.selection.groups.map((e) => e.id), p.value = m(t), s.value = t.map((e) => Ce(e)), c.value = g(e.document.data.templates ?? []), l.value = yi(e.document.data, t.map((e) => e.id)), r(K("designer.clipboardStore.selectionCopiedMessage", { count: t.length })));
		}, "copy"), _ = t(() => {
			h(), i();
		}, "cut"), v = t((t = "viewport", n) => {
			if (s.value.length === 0) return;
			let i = a.value;
			if (!i) return;
			let { offsetOf: f, page: m } = Ei({
				active: i,
				cursor: n ?? e.view.cursorContent,
				nodes: s.value,
				originOf: e.view.originOf,
				pages: e.scope.pages,
				position: t,
				sourceOrigins: p.value,
				viewportCenter: e.view.viewportCenter
			}), h = [], g = /* @__PURE__ */ new Map();
			for (let t of s.value) {
				let n = Ce(t);
				n.id = H("el");
				let { x: r, y: i } = f(t.id);
				(r !== 0 || i !== 0) && Object.assign(n, M(n, r, i)), be(e.document.data, t, n, e.elements ?? U, {
					...e.document.data,
					templates: c.value
				}), m.elements.push(n), h.push(n.id), g.set(t.id, n.id);
			}
			let _ = bi(e.document.data, l.value, g, m.id, H, { keepExternalTargets: u.value.length > 0 });
			m.id !== i.id && e.scope.activate(m.id), u.value.length ? (e.layout.apply(h), e.selection.setTargets(Pe(u.value, h, _, d(e.document.data, m.id)))) : e.selection.set(h), o(), r(K("designer.clipboardStore.selectionPastedMessage", { count: h.length }), "success"), u.value.length && l.value.followBlocks.some((e) => !_.has(W("followBlock", e.id))) && r(K("designer.clipboardStore.followTargetNotCopied"));
		}, "paste");
		return {
			copy: h,
			cut: _,
			isEmpty: w(() => s.value.length === 0),
			nodes: s,
			paste: v
		};
	})();
}
function Oi() {
	return q("editor-config", () => {
		let e = B(fe());
		function t(t) {
			e.value = fe({ rendering: {
				...e.value.rendering,
				...t.rendering
			} });
		}
		function n() {
			e.value = fe();
		}
		return {
			configure: t,
			data: e,
			reset: n
		};
	})();
}
function ki(e) {
	return q("editor-dataSource", () => {
		let { data: t } = f(e.document), n = e.history.commit, r = w(() => t.value.dataSources ?? []);
		function i(e) {
			return r.value.find((t) => t.key === e);
		}
		function a(e, r = e.key) {
			let i = t.value.dataSources ?? (t.value.dataSources = []), a = i.findIndex((e) => e.key === r);
			if (r !== e.key) {
				if (i.some((t) => t.key === e.key)) throw new v(K("designer.dataSourceDialog.duplicateKeyError", { sourceKey: e.key }));
				if (a < 0) throw Error(`Data source not found: ${r}`);
			}
			a >= 0 ? i.splice(a, 1, e) : i.push(e), n();
		}
		function o(e) {
			let r = t.value.dataSources;
			r && (t.value.dataSources = r.filter((t) => t.key !== e), n());
		}
		return {
			get: w(() => i),
			has: w(() => function(e) {
				return i(e) !== void 0;
			}),
			list: r,
			remove: o,
			upsert: a
		};
	})();
}
var Ai = "print-studio:document";
function ji(e) {
	if (e.initialDocument) {
		let t = Ze(g(e.initialDocument), e.elements);
		if (e.strictInitialDocument && t.skippedTypes.length > 0) throw new v(K("designer.documentStore.skippedElementTypesMessage", { elementTypes: t.skippedTypes.join(", ") }), { code: "document.unsupported-elements" });
		return t.document;
	}
	try {
		let t = null;
		if (e.storage ? t = e.storage.get() : e.storage !== !1 && (t = localStorage.getItem(Ai)), t) {
			let { document: n, skippedTypes: r } = Ze(JSON.parse(t), e.elements);
			return r.length > 0 && console.warn(K("designer.documentStore.skippedElementTypesDetail", { elementTypes: r.join(", ") })), n;
		}
	} catch (t) {
		let n = new v(K("designer.documentStore.autoSaveRestoreFailed"), {
			cause: t,
			code: "document.restore-failed",
			detail: K("designer.documentStore.autoSaveRestoreFailedDetail")
		});
		(e.errors ?? zr()).capture(n, { source: "store.init" });
	}
	let t = e.createDocument?.() ?? T();
	return Be(t), t;
}
function Mi(e) {
	return q("editor-document", () => {
		let t = e.ui.toast, n = B(ji(e)), r = B(JSON.stringify(n.value)), i = B(!1), a = B([]), o = B(null), s = w(() => JSON.stringify(a.value[0] ?? n.value) !== r.value), c, l = 0, u, d = 0;
		function f() {
			d += 1, clearTimeout(u);
			let e = !1;
			return () => {
				e ||= (--d, !0);
			};
		}
		G([
			n,
			o,
			a
		], () => {
			clearTimeout(u), o.value || a.value.length > 0 || e.storage === !1 || d > 0 || (u = setTimeout(() => {
				if (!(d > 0)) try {
					e.storage ? e.storage.set(JSON.stringify(n.value)) : localStorage.setItem(Ai, JSON.stringify(n.value));
				} catch (t) {
					let n = new v(K("designer.documentStore.autoSaveFailed"), {
						cause: t,
						code: "document.autosave-failed"
					});
					(e.errors ?? zr()).capture(n, { source: "store.autosave" });
				}
			}, 600));
		}, { deep: !0 });
		function p() {
			for (; a.value.length;) a.value.pop(), e.finishPreviewHistory(!1);
		}
		function m() {
			let r = e.createDocument?.() ?? T();
			Be(r), p(), l += 1, n.value = r, n.value.pages[0].elements = [], n.value.pages[0].name = K("designer.documentStore.initialPageName"), e.resetSession(), e.commitHistory(), t(K("designer.documentStore.documentCreatedMessage"));
		}
		function h(i) {
			let a;
			try {
				a = JSON.parse(i);
			} catch (e) {
				throw new v(K("designer.documentStore.invalidDocumentMessage"), {
					cause: e,
					code: "document.invalid"
				});
			}
			let { document: o, skippedTypes: s } = Ze(a, e.elements);
			p(), l += 1, n.value = o, r.value = JSON.stringify(o), e.resetSession(), e.resetHistory(), s.length > 0 ? t(K("designer.documentStore.skippedElementTypesMessage", { elementTypes: s.join(", ") }), "error") : t(K("designer.documentStore.documentOpenedMessage", { documentName: o.name }), "success");
		}
		function _(t) {
			t.trim() && (n.value.name = t.trim(), e.commitHistory());
		}
		function y(e) {
			h(JSON.stringify(e));
		}
		function b() {
			return g(a.value[0] ?? n.value);
		}
		function x() {
			return g(o.value?.document ?? a.value[0] ?? n.value);
		}
		function S() {
			clearTimeout(u), e.beginPreviewHistory(), a.value.push(g(n.value));
		}
		function C() {
			let t = a.value.at(-1);
			t && (e.resetPreviewSession(() => {
				n.value = g(t);
			}), e.resetHistory());
		}
		function E(t) {
			a.value.length !== 0 && (t || C(), a.value.pop(), e.finishPreviewHistory(t));
		}
		function D(t) {
			if (o.value || i.value) throw Error("Document session is busy");
			Be(t), clearTimeout(u), o.value = {
				document: b(),
				savedSnapshot: r.value
			}, p(), l += 1, n.value = g(t), e.resetSession(), e.resetHistory();
		}
		function O(t) {
			let i = o.value;
			i && (p(), l += 1, t || (n.value = i.document), r.value = i.savedSnapshot, o.value = null, e.resetSession());
		}
		function k() {
			if (o.value) return t(K("designer.documentStore.saveAfterTemporarySession")), Promise.resolve();
			if (c) return c;
			let n = e.onSave;
			if (!n) throw Error("No template save handler configured");
			let a = b(), s = JSON.stringify(a), u = l;
			return i.value = !0, c = Promise.resolve().then(() => n(a)).then(() => {
				u === l && (r.value = s);
			}).finally(() => {
				i.value = !1, c = void 0;
			}), c;
		}
		return Ge(() => clearTimeout(u)), {
			beginPreview: S,
			beginTemporary: D,
			create: m,
			data: n,
			dirty: s,
			finishPreview: E,
			finishTemporary: O,
			getDocument: b,
			getPersistentDocument: x,
			hasSaveHandler: !!e.onSave,
			load: y,
			loadJson: h,
			rename: _,
			resetPreview: C,
			save: k,
			saving: i,
			suspendPersistence: f
		};
	})();
}
function Ni(e, t) {
	let n = t.filter((e) => e.kind === "elementGroup").map((e) => ({ ...e })), r = [], i = new Set(e.elements.map((e) => e.id));
	for (let e of t) {
		if (e.kind === "elementGroup") continue;
		let t = new Set(e.elementIds.filter((e) => i.has(e)));
		if (!t.size) continue;
		let a = n.filter((e) => [...t].every((t) => e.elementIds.includes(t)));
		if (n.some((e) => e.elementIds.some((e) => t.has(e)) && !a.includes(e) && !e.elementIds.every((e) => t.has(e)))) {
			r.push(e);
			continue;
		}
		let o = a.find((e) => !a.some((t) => t.parentId === e.id));
		for (let r of n) r.parentId === o?.id && r.elementIds.every((e) => t.has(e)) && (r.parentId = e.id);
		n.push({
			...e,
			parentId: o?.id
		});
	}
	return [...He(e, n), ...r.map((t) => ({
		children: e.elements.filter((e) => t.elementIds.includes(e.id)).map((e) => ({
			kind: "element",
			node: e
		})),
		group: t,
		kind: "group"
	}))];
}
function Pi(e, t, n) {
	let r = te(t), i = e.elements.filter((e) => !n.has(e.id)), a;
	for (let e of [...r].reverse()) n.has(e.id) && i.splice(a ? i.indexOf(a) : i.length, 0, e), a = e;
	return i;
}
function Fi(e) {
	let t = [], n = /* @__PURE__ */ new Map();
	function r(e, i) {
		for (let a of e) {
			if (a.kind !== "group") continue;
			let { group: e } = a, o = e, s = te(a.children).map((e) => e.id);
			if (o.kind === "elementGroup") {
				let { kind: e, sourceId: n, ...c } = o;
				t.push({
					...c,
					elementIds: s,
					id: n,
					parentId: i
				}), r(a.children, n);
			} else n.set(e.id, s), r(a.children, i);
		}
	}
	return r(e), {
		dynamic: n,
		ordinary: t
	};
}
function Ii(e) {
	return q("editor-elementGroup", ({ action: t }) => {
		let { data: n } = f(e.document), { active: r } = f(e.scope), { ids: i } = f(e.selection), o = e.history.commit, s = B([]), c = B(null), { layerGroups: l } = f(e.selection), u = w(() => (e) => l.value.find((t) => t.id === e) ?? r.value.elements.find((t) => t.id === e)), p = w(() => {
			let e = c.value;
			return e === null ? void 0 : u.value(e);
		}), m = w(() => {
			let e = p.value;
			return e ? new Set("elementIds" in e ? e.elementIds : [e.id]) : null;
		});
		G(p, (e) => {
			e || (c.value = null);
		}), G(() => r.value.id, () => {
			c.value = null;
		}, { flush: "sync" });
		let h = w(() => Ni(r.value, l.value)), g = w(() => n.value.elementGroups ?? []);
		function _(e) {
			return g.value.find((t) => t.id === e);
		}
		function v(e) {
			return De(n.value, e.pageId);
		}
		function b(e) {
			return g.value.filter((t) => t.pageId === e);
		}
		function x(e) {
			let t = _(e), n = t ? v(t) : void 0;
			if (!t || !n) return [];
			let r = new Set(t.elementIds);
			return n.elements.filter((e) => r.has(e.id));
		}
		function C(e) {
			let t = De(n.value, e);
			return t ? He(t, g.value) : [];
		}
		function T(e) {
			return s.value.includes(_(e) ? W("elementGroup", e) : e);
		}
		function E(e) {
			let t = De(n.value, e);
			return t ? lt(Ni(t, d(n.value, e)), T) : [];
		}
		function D(e) {
			let t = g.value.filter((t) => t.elementIds.includes(e)), n;
			for (let e of t) (!n || e.elementIds.length <= n.elementIds.length) && (n = e);
			return n;
		}
		function A(e) {
			return _(e) ?? O(n.value, e);
		}
		function j(e, t) {
			let n = A(e);
			return !!n && (t === "visible" ? n.visible !== !1 : n.locked === !0);
		}
		let M = w(() => {
			if (e.selection.groups.length) {
				let [t] = e.selection.groups;
				return e.selection.groups.length === 1 && t.kind === "elementGroup" ? _(t.sourceId) ?? null : null;
			}
			return i.value.length === 0 ? null : S(C(r.value.id), i.value) ?? null;
		}), N = t((t, s) => {
			let c = r.value, u = (t ?? i.value).filter((e) => c.elements.some((t) => t.id === e));
			if (u.length === 0) return null;
			let d = a(n.value, c.id, H, s), f = He(c, g.value);
			if (!ke(f, u, d)) return null;
			let p = { ...n.value }, m = { ...c };
			k(p, m, f);
			let h = p.elementGroups?.find((e) => e.id === d.id);
			if (h && l.value.some((e) => e.kind !== "elementGroup" && tt(h.elementIds, e.elementIds))) return e.ui.toast(K("core.elementGroup.partialOverlap")), null;
			k(n.value, c, f);
			let v = _(d.id);
			return v ? (e.selection.setTargets([W("elementGroup", v.id)]), o(), v) : null;
		}, "create"), P = t((t) => {
			let r = _(t), i = r ? v(r) : void 0;
			if (!r || !i) return;
			let a = [...r.elementIds], c = He(i, g.value);
			me(c, t) && (k(n.value, i, c), s.value = s.value.filter((e) => e !== W("elementGroup", t)), e.selection.set(a), o());
		}, "ungroup"), F = t((t, n = !1) => {
			let r = _(t);
			r && (n ? e.element.removeIds([...r.elementIds]) : P(t));
		}, "remove"), I = t((e, t) => {
			let n = A(e), r = t.trim();
			n && r && (n.name = r, o());
		}, "rename"), L = t((e, t) => {
			let n = _(e) ? W("elementGroup", e) : e, r = s.value.filter((e) => e !== n);
			s.value = t ? [...r, n] : r;
		}, "setCollapsed");
		function R() {
			s.value = [], c.value = null;
		}
		let ee = t((e, t = !1) => {
			let n = _(e) ? W("elementGroup", e) : e, r = !T(n);
			if (!t) {
				L(n, r);
				return;
			}
			function i(e, t) {
				for (let a of e) {
					if (a.kind !== "group") continue;
					let e = t || a.group.id === n;
					e && L(a.group.id, r), i(a.children, e);
				}
			}
			i(h.value, !1);
		}, "toggleCollapsed"), z = t((e, t) => {
			let r = A(e);
			if (!r) return;
			let i = !j(e, t);
			if (t === "visible" && !i) for (let e of v(r)?.elements ?? []) r.elementIds.includes(e.id) && y(n.value, e, { visible: !1 });
			r[t] = i, o();
		}, "toggleFlag"), te = w(() => {
			let t = e.selection.targetSet;
			return {
				groups: l.value.filter((e) => t.has(e.id)),
				nodes: r.value.elements.filter((e) => t.has(e.id))
			};
		}), V = w(() => {
			let { groups: e, nodes: t } = te.value, n = e.length + t.length > 0;
			return {
				enabled: n,
				locked: n && e.every((e) => e.locked === !0) && t.every((e) => e.locked)
			};
		}), re = t(() => {
			if (!V.value.enabled) return;
			let t = !V.value.locked, { groups: n, nodes: r } = te.value;
			for (let { id: e } of n) {
				let n = A(e);
				n && (n.locked = t);
			}
			e.element.setFlag(r.map((e) => e.id), "locked", t, { transient: !0 }), o();
		}, "toggleSelectionLock"), ie = t((e, t) => {
			let n = A(e);
			n && (t === void 0 || ne(t)) && n.color !== t && (t === void 0 ? delete n.color : n.color = t, o());
		}, "setColor"), ae = t((t) => {
			u.value(t) && (c.value === t ? c.value = null : (c.value = t, e.selection.setTargets([t])));
		}, "toggleIsolation"), oe = t(() => {
			c.value = null;
		}, "clearIsolation"), se = t((t) => {
			let n = l.value.find((e) => e.id === t);
			n && (n.kind === "elementGroup" ? P(n.sourceId) : (n.kind === "followBlock" ? e.followBlock.remove(n.sourceId) : e.repeatGroup.remove(n.sourceId), e.selection.set([...n.elementIds])));
		}, "dissolve"), ce = t((t) => {
			let n = A(t);
			n && !v(n)?.elements.some((t) => n.elementIds.includes(t.id) && e.selection.isLocked(t)) && e.element.removeIds([...n.elementIds]);
		}, "deleteGroup"), le = t((t) => {
			let n = A(t);
			if (!n) return;
			let r = l.value.find((e) => e.id === t), i = new Set(n.elementIds);
			e.element.duplicate((v(n)?.elements ?? []).filter((e) => i.has(e.id)).map((e) => e.id), 3, {}, r ? [r.id] : []);
		}, "duplicate"), ue = t((t) => {
			let n = _(t);
			n && e.selection.set([...n.elementIds]);
		}, "selectMembers");
		return {
			clearIsolation: oe,
			create: N,
			deleteGroup: ce,
			dissolve: se,
			duplicate: le,
			find: w(() => _),
			findByElement: w(() => D),
			getByPage: w(() => b),
			getMembers: w(() => x),
			getRows: w(() => E),
			getTree: w(() => C),
			isCollapsed: w(() => T),
			isLocked: w(() => (e) => j(e, "locked")),
			isolated: p,
			isolatedIds: m,
			isVisible: w(() => (e) => j(e, "visible")),
			layerGroups: l,
			layerTree: h,
			list: g,
			remove: F,
			rename: I,
			reset: R,
			selected: M,
			selectionLock: V,
			selectMembers: ue,
			setCollapsed: L,
			setColor: ie,
			toggleCollapsed: ee,
			toggleFlag: z,
			toggleIsolation: ae,
			toggleSelectionLock: re,
			ungroup: P
		};
	})();
}
var Li = {
	bottom: "y",
	hcenter: "x",
	left: "x",
	right: "x",
	top: "y",
	vcenter: "y"
}, Ri = 1e-6;
function zi(e) {
	return Li[e];
}
function Bi(e) {
	return e === "h" ? "x" : "y";
}
function Vi(e, t) {
	return t === "x" ? {
		end: e.x + e.width,
		start: e.x
	} : {
		end: e.y + e.height,
		start: e.y
	};
}
function Hi(e, t) {
	let { end: n, start: r } = Vi(e, Li[t]);
	return t === "left" || t === "top" ? r : t === "right" || t === "bottom" ? n : (r + n) / 2;
}
function Ui(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of e) Math.abs(r) > Ri && t.set(n, r);
	return t;
}
function Wi(e, t) {
	let { keyId: n, pageBounds: r, target: i = "selection" } = t;
	if (r && (i === "page" || i === "selection" && e.length === 1)) return r;
	if (i === "key") {
		let t = e.find((e) => e.id === n);
		if (t) return t.box;
	}
	return st(e.map((e) => e.box));
}
function Gi(e, t, n = {}) {
	if (e.length === 0) return /* @__PURE__ */ new Map();
	let r = Wi(e, n);
	if (!r) return /* @__PURE__ */ new Map();
	let i = Hi(r, t);
	return Ui(e.map((e) => [e.id, i - Hi(e.box, t)]));
}
function Ki(e, t, n = {}) {
	if (e.length < 3) return null;
	let r = Li[t], i = e.map((e) => ({
		item: e,
		point: Hi(e.box, t)
	})).sort((e, t) => e.point - t.point), a = i[0], o = i[i.length - 1], s = a.point, c = o.point;
	if (n.target === "page" && n.pageBounds) {
		let e = Vi(n.pageBounds, r), t = Vi(a.item.box, r), i = Vi(o.item.box, r);
		s = e.start + (a.point - t.start), c = e.end - (i.end - o.point);
	}
	let l = (c - s) / (i.length - 1);
	return Ui(i.map(({ item: e, point: t }, n) => [e.id, s + l * n - t]));
}
function qi(e, t, n = {}) {
	let r = Bi(t), i = typeof n.spacing == "number" && Number.isFinite(n.spacing) ? n.spacing : null;
	if (e.length < (i === null ? 3 : 2)) return null;
	let a = e.map((e) => ({
		item: e,
		...Vi(e.box, r)
	})).sort((e, t) => e.start - t.start || e.end - t.end), o = a.map((e) => e.end - e.start), s = [];
	if (i === null) {
		let e = a[0], t = a[a.length - 1], i = e.start, c = t.end;
		if (n.target === "page" && n.pageBounds) {
			let e = Vi(n.pageBounds, r);
			i = e.start, c = e.end;
		}
		let l = o.reduce((e, t) => e + t, 0), u = (c - i - l) / (a.length - 1), d = i;
		for (let e of o) s.push(d), d += e + u;
	} else {
		let e = n.target === "key" ? a.findIndex((e) => e.item.id === n.keyId) : -1, t = e === -1 ? 0 : e;
		s[t] = a[t].start;
		for (let e = t + 1; e < a.length; e++) s[e] = s[e - 1] + o[e - 1] + i;
		for (let e = t - 1; e >= 0; e--) s[e] = s[e + 1] - i - o[e];
	}
	return Ui(a.map((e, t) => [e.item.id, s[t] - e.start]));
}
function Ji(e) {
	let t = e.elements ?? U;
	return q("editor-element", ({ action: n }) => {
		let { data: a } = f(e.document), { active: o } = f(e.scope), s = e.history.commit, { nodes: c } = f(e.selection), l = e.ui.toast;
		function u(e) {
			return De(a.value, e);
		}
		let p = B(null), m = B(""), h = B({});
		function v(e) {
			let n = t.get(e), r = g({
				...n?.createProps(),
				...h.value[e]
			});
			return n?.normalizeProps?.(r) ?? r;
		}
		function b(e, n) {
			h.value[e] = {
				...h.value[e],
				...g(n)
			};
			let r = p.value;
			if (r?.type === e) {
				let i = {
					...r.props,
					...g(n)
				};
				T({ props: t.get(e)?.normalizeProps?.(i) ?? i });
			}
		}
		function S(e) {
			return rt(e, { props: v(e) }, t);
		}
		function C(e, n) {
			Object.assign(e, Ie(e, { width: e.width }, t, { enforceMinimum: !1 })), p.value = e, m.value = n;
		}
		function T(e) {
			p.value && Object.assign(p.value, Ie(p.value, e, t, { enforceMinimum: !1 }));
		}
		let E = n(() => {
			p.value = null, m.value = "";
		}, "cancelDraft");
		function D(e) {
			return _(a.value, e);
		}
		function O(e) {
			return D(e)?.node;
		}
		function A(e) {
			return e.map((e) => O(e)).filter((e) => e !== void 0);
		}
		function j(t, n = {}) {
			return (u(t)?.elements ?? []).filter((t) => (n.visible === void 0 || e.selection.isVisible(t) === n.visible) && (n.locked === void 0 || e.selection.isLocked(t) === n.locked));
		}
		let N = n((e, n = {}, r) => {
			let i = r ? u(r) : o.value;
			if (!i) return null;
			let c = rt(e, n, t);
			return i.elements.push(c), Ke(a.value, c, t), s(), Ae(c);
		}, "add"), P = n((n) => {
			let r = p.value;
			if (!r || !m.value) return p.value = null, m.value = "", null;
			let i = u(m.value);
			if (p.value = null, m.value = "", !i) return null;
			if (!t.get(r.type)?.pointBased) {
				let e = qe(r, t), i = R(Math.max(r.width, e.width)), a = R(Math.max(r.height, e.height));
				n && i > r.width && r.x < R(n.x) && (r.x = R(n.x - i)), n && a > r.height && r.y < R(n.y) && (r.y = R(n.y - a)), r.width = i, r.height = a;
			}
			return i.elements.push(r), Ke(a.value, r, t), e.selection.set([r.id]), s(), r;
		}, "commitDraft");
		function F(n, r) {
			let i = D(n);
			if (!i || e.selection.isLocked(i.node)) return !1;
			y(a.value, i.node, r);
			let o = {
				...i.node,
				...r
			}, s = pe(a.value, o, t);
			return s !== o && (r = {
				...r,
				bindings: s.bindings,
				props: s.props
			}), ft(a.value, {
				...i.node,
				...r
			}, t), Object.assign(i.node, Ie(i.node, r, t)), ("props" in r || "type" in r || "bindings" in r) && (Ke(a.value, i.node, t), _e(a.value, t)), "props" in r && Se(i.node, t.get(i.node.type)), !0;
		}
		function I(e) {
			return e.y !== void 0 && !L(e);
		}
		function L(e) {
			return e.rotation !== void 0 || e.width !== void 0 || e.height !== void 0;
		}
		let ee = n((n, r = {}, i = []) => {
			for (let { id: e, patch: r } of n) {
				let n = O(e);
				n && (y(a.value, n, r), ft(a.value, pe(a.value, {
					...n,
					...r
				}, t), t));
			}
			for (let { geometry: e, id: t } of i) {
				let n = O(t);
				n && Object.assign(n, e);
			}
			let o = [], c = [];
			for (let { id: e, patch: t } of n) F(e, t) && (I(t) ? o.push(e) : L(t) && c.push(e));
			let l = e.layout.apply(o, c);
			return r.transient || s(), l;
		}, "updateMany"), z = n((t, n, r = {}) => {
			F(t, n) && (e.layout.apply(I(n) ? [t] : [], L(n) ? [t] : []), r.transient || s());
		}, "update"), V = n((n, r, i = {}) => {
			let o = D(n);
			if (!o || e.selection.isLocked(o.node)) return;
			let c = pe(a.value, {
				...o.node,
				props: {
					...o.node.props,
					...r
				}
			}, t);
			ft(a.value, c, t), o.node.props = c.props, Ke(a.value, o.node, t), _e(a.value, t), Se(o.node, t.get(o.node.type)), e.layout.apply(), i.transient || s();
		}, "updateProps"), ne = n((t, n = {}) => {
			if (t.length === 0) return;
			for (let e of t) {
				let t = O(e);
				t && y(a.value, t);
			}
			let r = new Set(t), o = new Set(e.selection.groups.map((e) => e.id));
			for (let e of Ue(a.value)) e.elements = e.elements.filter((e) => !r.has(e.id));
			_e(a.value), Re(a.value), a.value.repeatGroups?.length && (a.value.repeatGroups = a.value.repeatGroups.map((e) => ({
				...e,
				elementIds: e.elementIds.filter((e) => !r.has(e))
			})).filter((e) => e.elementIds.length > 0)), i(a.value);
			let c = new Set(e.selection.groups.map((e) => e.id));
			e.selection.set(e.selection.targetIds.filter((e) => o.has(e) ? c.has(e) : !r.has(e))), e.selection.setEditingId(null), n.transient || s();
		}, "removeIds"), re = n(() => {
			ne(e.selection.unlockedNodes.map((e) => e.id));
		}, "removeSelected"), ie = n((n, r = 3, i = {}, c = e.selection.targetIds) => {
			let l = yi(a.value, n), u = [], f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
			for (let e of n) {
				let n = D(e);
				if (!n) continue;
				let i = Ce(n.node);
				i.id = H("el"), i.name = K("designer.elementStore.duplicateName", { elementName: n.node.name }), Object.assign(i, M(i, r, r)), be(a.value, n.node, i, t), n.page.elements.push(i);
				let o = f.get(n.page.id) ?? /* @__PURE__ */ new Map();
				o.set(e, i.id), f.set(n.page.id, o), u.push(i.id);
			}
			if (u.length > 0) {
				for (let [e, t] of f) {
					let r = bi(a.value, {
						elementGroups: l.elementGroups.filter((t) => t.pageId === e),
						followBlocks: l.followBlocks.filter((t) => t.pageId === e),
						repeatGroups: l.repeatGroups.filter((t) => t.pageId === e)
					}, t, e, H, { keepExternalTargets: c.some((e) => !n.includes(e)) });
					for (let [e, t] of r) p.set(e, t);
				}
				c.some((e) => p.has(e)) ? (i.transient || e.layout.apply(u), e.selection.setTargets(Pe(c, u, p, d(a.value, o.value.id)))) : e.selection.set(u), i.transient || s();
			}
			return u;
		}, "duplicate"), ae = n((t, n) => {
			let r = e.selection.unlockedNodes;
			if (r.length !== 0) {
				for (let e of r) Object.assign(e, M(e, t, n));
				e.layout.apply(n === 0 ? [] : r.map((e) => e.id)), s({ coalesce: `nudge:${r.map((e) => e.id).join(",")}` });
			}
		}, "nudge");
		function oe(e, t) {
			let n = He(e, a.value.elementGroups ?? []);
			return t(n) ? (k(a.value, e, n), !0) : !1;
		}
		let se = n((e, t, n) => {
			let r = u(e);
			if (!r || !r.elements.some((e) => e.id === t)) return;
			let i = [...r.elements].reverse(), a = x(n, 0, i.length), o = a < i.length, c = o ? i[a] : i[i.length - 1];
			c.id !== t && oe(r, (e) => dt(e, [{
				id: t,
				kind: "element"
			}], {
				id: c.id,
				kind: "element"
			}, o ? "above" : "below")), s();
		}, "moveByDisplayIndex");
		function ce(e, t, n) {
			let r = d(a.value, e.id), i = Ni(e, r);
			if (te(i).length !== e.elements.length) return l(K("core.elementGroup.partialOverlap")), !1;
			if (!n(i)) return !1;
			let { dynamic: o, ordinary: s } = Fi(i), c = (e, t = []) => e.length === t.length && e.every((e) => t.includes(e));
			if (r.some((e) => e.kind !== "elementGroup" && !c(e.elementIds, o.get(e.id))) || s.some((e) => [...o.values()].some((t) => tt(e.elementIds, t)))) return !1;
			let u = Pi(e, i, new Set(t)), f = new Map(u.map((e, t) => [e.id, t]));
			return !s.some((e) => {
				let t = e.elementIds.map((e) => f.get(e) ?? -1);
				return Math.max(...t) - Math.min(...t) + 1 !== t.length;
			}) && (e.elements = u, a.value.elementGroups = [...(a.value.elementGroups ?? []).filter((t) => t.pageId !== e.id), ...s], !0);
		}
		let le = n((e, t, n, r) => {
			let i = u(e);
			if (!i) return;
			let o = d(a.value, i.id), c = (e) => e.kind === "element" || o.some((t) => t.id === e.id) ? e : {
				...e,
				id: W("elementGroup", e.id)
			}, l = t.map(c);
			ce(i, l.flatMap((e) => e.kind === "element" ? [e.id] : o.find((t) => t.id === e.id)?.elementIds ?? []), (e) => dt(e, l, c(n), r)) && s();
		}, "moveLayerNodes");
		function ue(t) {
			let n = /* @__PURE__ */ new Map();
			for (let e of c.value) {
				let t = D(e.id);
				if (!t) continue;
				let r = n.get(t.page.id) ?? [];
				r.push(e.id), n.set(t.page.id, r);
			}
			for (let [i, o] of n) {
				let n = u(i);
				if (n) {
					if (!e.selection.groups.length && !d(a.value, i).some((e) => e.kind !== "elementGroup")) oe(n, (e) => r(e, o, t));
					else {
						let i = e.selection.units.filter((e) => e.nodes.every((e) => o.includes(e.id))), a = i.filter((e) => !e.locked).map(({ id: e }) => ({
							id: e,
							kind: o.includes(e) ? "element" : "group"
						}));
						ce(n, i.filter((e) => !e.locked).flatMap((e) => e.nodes.map((e) => e.id)), (e) => r(e, o, t, a));
					}
				}
			}
			s();
		}
		let de = n((e) => {
			ue({ offset: e });
		}, "reorder"), U = n((e) => {
			ue({ edge: e });
		}, "sendTo"), fe = n((e, t, n, r = {}) => {
			let i = A(e).filter((e) => e[t] !== n);
			if (i.length !== 0) {
				if (t === "visible") for (let e of i) y(a.value, e, { visible: n });
				for (let e of i) e[t] = n;
				r.transient || s();
			}
		}, "setFlag"), me = n((e, t) => {
			let n = D(e);
			n && (t === "visible" && y(a.value, n.node, { visible: !n.node.visible }), n.node[t] = !n.node[t], s());
		}, "toggleFlag"), he = n((e, t) => {
			let n = D(e);
			n && t.trim() && (n.node.name = t.trim(), s());
		}, "rename");
		function ge() {
			let n = e.selection.units.filter((e) => !e.locked), r = n[0] ? D(n[0].nodes[0].id)?.page : void 0;
			if (!r) return null;
			let i = new Set(r.elements.map((e) => e.id)), a = n.filter((e) => e.nodes.every((e) => i.has(e.id)));
			return {
				items: a.flatMap(({ id: e, nodes: n }) => {
					let r = Oe(n, t);
					return r ? [{
						box: r,
						id: e
					}] : [];
				}),
				nodes: new Map(a.map(({ id: e, nodes: t }) => [e, t])),
				pageBounds: {
					height: r.height,
					width: r.width,
					x: 0,
					y: 0
				}
			};
		}
		function ve(t, n, r) {
			let i = [];
			for (let [e, a] of r) if (a !== 0) for (let r of t.get(e) ?? []) Object.assign(r, n === "x" ? M(r, a, 0) : M(r, 0, a)), i.push(r.id);
			i.length && (e.layout.apply(n === "y" ? i : []), s());
		}
		return {
			add: N,
			align: n((e, t = {}) => {
				let n = ge();
				if (!n) return;
				let r = Gi(n.items, e, {
					...t,
					pageBounds: n.pageBounds
				});
				ve(n.nodes, zi(e), r);
			}, "align"),
			cancelDraft: E,
			commitDraft: P,
			createToolElement: S,
			distribute: n((e, t = {}) => {
				let n = ge();
				if (!n) return;
				let r = Ki(n.items, e, {
					...t,
					pageBounds: n.pageBounds
				});
				r ? ve(n.nodes, zi(e), r) : l(K("designer.elementStore.insufficientDistributionSelection"));
			}, "distribute"),
			distributeSpacing: n((e, t = {}) => {
				let n = ge();
				if (!n) return;
				let r = qi(n.items, e, {
					...t,
					pageBounds: n.pageBounds
				});
				if (r) ve(n.nodes, Bi(e), r);
				else {
					let e = typeof t.spacing == "number" && Number.isFinite(t.spacing);
					l(K(e ? "designer.elementStore.insufficientSpacingSelection" : "designer.elementStore.insufficientDistributionSelection"));
				}
			}, "distributeSpacing"),
			draftElement: p,
			draftPageId: m,
			duplicate: ie,
			find: w(() => D),
			get: w(() => O),
			getByPage: w(() => j),
			getMany: w(() => A),
			getToolProps: w(() => v),
			moveByDisplayIndex: se,
			moveLayerNodes: le,
			nudge: ae,
			removeIds: ne,
			removeSelected: re,
			rename: he,
			reorder: de,
			sendTo: U,
			setDraft: C,
			setFlag: fe,
			toggleFlag: me,
			toolProps: h,
			update: z,
			updateDraft: T,
			updateMany: ee,
			updateProps: V,
			updateToolProps: b
		};
	})();
}
function Yi(e) {
	return q("editor-followBlock", () => {
		let t = w(() => e.document.data.followBlocks ?? []), r = w(() => (e) => t.value.find((t) => t.id === e)), a = w(() => (e) => t.value.filter((t) => t.pageId === e)), o = w(() => (e) => {
			let n = /* @__PURE__ */ new Set();
			for (let r of e) for (let e of t.value) e.elementIds.includes(r) && n.add(e);
			return [...n];
		}), s = w(() => {
			let n = e.selection.ids;
			if (n.length !== 0) return t.value.find((e) => n.every((t) => e.elementIds.includes(t)));
		}), c = w(() => (e) => t.value.filter((t) => {
			let n = l(t, e);
			return n.elementIds.length > t.elementIds.length && !u(n);
		}));
		function l(e, t) {
			return {
				...e,
				elementIds: [.../* @__PURE__ */ new Set([...e.elementIds, ...t])]
			};
		}
		function u(n) {
			let i = r.value(n.id);
			if ((!i || !xe(i.elementIds, n.elementIds)) && b(e.document.data, n.pageId, n.elementIds)) return "core.elementGroup.partialOverlap";
			let a = {
				...e.document.data,
				followBlocks: [...t.value.filter((e) => e.id !== n.id), n]
			};
			for (let e of a.followBlocks) {
				let t = N(a, e);
				if (t) return `core.followBlock.${t}`;
			}
		}
		function d(t, n = []) {
			for (let { gap: i, id: a } of Jn(e.document.data, t, n, e.elements)) {
				let e = r.value(a);
				e && (e.gap = i);
			}
		}
		function f(n) {
			let i = r.value(n.id), a = u(n);
			return a ? (e.ui.toast(K(a), "error"), !1) : (i ? Object.assign(i, JSON.parse(JSON.stringify(n))) : e.document.data.followBlocks = [...t.value, JSON.parse(JSON.stringify(n))], e.history.commit(), !0);
		}
		function p(t, r, i) {
			let a = e.document.data, o = a.pages.find((e) => e.id === t), s = n(a, t, i)?.elementIds ?? [], c = Oe((o?.elements ?? []).filter((e) => r.includes(e.id)), e.elements), l = Oe((o?.elements ?? []).filter((e) => s.includes(e.id)), e.elements);
			return !c || !l ? 0 : c.y - l.y - l.height;
		}
		function m(e, t, n, i = 2, a = K("designer.followBlock.defaultName"), o = H("follow")) {
			if (r.value(o)) throw Error(`Follow block already exists: ${o}`);
			let s = {
				elementIds: [...t],
				gap: i ?? p(e, t, n),
				id: o,
				name: a,
				pageId: e,
				target: { ...n }
			};
			return f(s) ? r.value(s.id) : void 0;
		}
		function h(e, t) {
			let n = r.value(e);
			return n ? f({
				...n,
				...t
			}) : !1;
		}
		function g(n) {
			r.value(n) && (e.document.data.followBlocks = t.value.filter((e) => e.id !== n), i(e.document.data), e.history.commit());
		}
		function _(e, t) {
			let n = r.value(e);
			if (!n) return !1;
			let i = l(n, t);
			return i.elementIds.length !== n.elementIds.length && f(i);
		}
		function v(n) {
			let r = new Set(n), a = !1, o = t.value.flatMap((e) => {
				let t = e.elementIds.filter((e) => !r.has(e));
				return t.length === e.elementIds.length ? [e] : (a = !0, t.length ? [{
					...e,
					elementIds: t
				}] : []);
			});
			a && (e.document.data.followBlocks = o, i(e.document.data), e.history.commit());
		}
		return {
			addMembers: _,
			create: m,
			find: r,
			getByElements: o,
			getByPage: a,
			getJoinable: c,
			list: t,
			remove: g,
			removeMembers: v,
			selected: s,
			syncGaps: d,
			update: h
		};
	})();
}
function Xi(e) {
	return q("editor-guide", () => {
		let { pages: t } = f(e.scope), n = e.history.commit;
		function r(t) {
			return e.scope.get(t);
		}
		let i = w(() => t.value.some((e) => e.guides.length > 0));
		function a(e) {
			return r(e)?.guides ?? [];
		}
		function o(e, t) {
			return a(e).find((e) => e.id === t);
		}
		function s(e) {
			for (let n of t.value) {
				let t = o(n.id, e);
				if (t) return {
					guide: t,
					page: n
				};
			}
			return null;
		}
		function c(e, t, i, a = {}) {
			let o = r(e);
			if (!o) return null;
			let s = {
				id: H("guide"),
				orientation: t,
				position: R(i)
			};
			return o.guides.push(s), a.transient || n(), s;
		}
		function l(e, t, r, i = {}) {
			let a = o(e, t);
			a && (a.position = R(r), i.transient || n());
		}
		function u(e, t, i = {}) {
			let a = r(e);
			a && (a.guides = a.guides.filter((e) => e.id !== t), i.transient || n());
		}
		function d(e) {
			let i = e === void 0 ? t.value : [r(e)];
			for (let e of i) e && (e.guides = []);
			n();
		}
		return {
			add: c,
			clear: d,
			find: w(() => s),
			get: w(() => o),
			getByPage: w(() => a),
			hasAny: i,
			move: l,
			remove: u
		};
	})();
}
var Zi = 100;
function Qi(e) {
	return q("editor-history", ({ action: t }) => {
		let { data: n } = f(e.document), r = B([]), i = B(-1), a = B([]), o = B(null), s = B(0), c = w(() => i.value > 0), l = w(() => i.value < r.value.length - 1);
		function u() {
			return JSON.stringify({
				dataSources: n.value.dataSources ?? [],
				elementGroups: n.value.elementGroups ?? [],
				followBlocks: n.value.followBlocks ?? [],
				name: n.value.name,
				pages: n.value.pages,
				repeatGroups: n.value.repeatGroups ?? [],
				templates: n.value.templates ?? []
			});
		}
		let d = null, p = 0, m = t((t = {}) => {
			e.applyLayout();
			let n = u();
			if (r.value[i.value] === n) return;
			let a = Date.now();
			t.coalesce !== void 0 && t.coalesce === d && a - p < 800 && i.value === r.value.length - 1 ? (r.value[i.value] = n, p = a) : (d = t.coalesce ?? null, p = a, r.value = r.value.slice(0, i.value + 1), r.value.push(n), r.value.length > Zi && r.value.shift(), i.value = r.value.length - 1);
		}, "commit");
		function h(t) {
			let r = JSON.parse(t);
			n.value = {
				dataSources: r.dataSources ?? [],
				elementGroups: r.elementGroups ?? [],
				followBlocks: r.followBlocks ?? [],
				name: r.name,
				pages: r.pages,
				repeatGroups: r.repeatGroups ?? [],
				templates: r.templates ?? [],
				version: n.value.version
			}, e.applyLayout(), e.resetSession(), s.value += 1;
		}
		let g = t(() => {
			c.value && (--i.value, d = null, h(r.value[i.value]));
		}, "undo"), _ = t(() => {
			l.value && (i.value += 1, d = null, h(r.value[i.value]));
		}, "redo");
		function v() {
			r.value = [], i.value = -1, d = null, p = 0, m();
		}
		function y() {
			m(), a.value.push({
				index: i.value,
				stack: [...r.value]
			}), v();
		}
		function b(e) {
			let t = a.value.pop();
			t && (r.value = t.stack, i.value = t.index, d = null, p = 0, e && m());
		}
		function x() {
			if (o.value) throw Error("History session is busy");
			o.value = {
				index: i.value,
				stack: [...r.value]
			};
		}
		function S(e) {
			let t = o.value;
			t && (r.value = t.stack, i.value = t.index, o.value = null, d = null, p = 0, e && m());
		}
		return {
			beginPreview: y,
			beginTemporary: x,
			canRedo: l,
			canUndo: c,
			commit: m,
			finishPreview: b,
			finishTemporary: S,
			redo: _,
			reset: v,
			restoredRevision: s,
			undo: g
		};
	})();
}
function $i(e) {
	return q("editor-layout", () => {
		let t = P(/* @__PURE__ */ new Map());
		function n(e, n) {
			let r = t.get(e);
			return t.set(e, $e(n)), () => {
				t.get(e) === n && (r ? t.set(e, r) : t.delete(e));
			};
		}
		function r(n = [], r = []) {
			let i = [];
			for (let a of t.values()) for (let t of a(e.document.data, n, r)) {
				let n = _(e.document.data, t.id);
				n && (Object.assign(n.node, t.patch), i.push(t));
			}
			return i;
		}
		return {
			apply: r,
			register: n,
			rules: t
		};
	})();
}
function ea(e) {
	return q("editor-navigation", () => {
		let t = B([]);
		function n(n) {
			if (!e.template.get(n) || e.template.editingId === n) return;
			let r = {
				pageId: e.scope.active?.id ?? "",
				selectionIds: [...e.selection.ids],
				templateId: e.template.editingId
			}, i = e.ui.dialogs.enterContext();
			return t.value.push({
				...r,
				dialogContextId: i.id,
				targetTemplateId: n
			}), e.template.enterEdit(n), i;
		}
		function r(t) {
			if (t.templateId) {
				if (!e.template.get(t.templateId)) return !1;
				e.template.enterEdit(t.templateId);
			}
			if (!e.scope.get(t.pageId)) return !1;
			e.scope.activate(t.pageId);
			let n = t.selectionIds.filter((t) => e.scope.active?.elements.some((e) => e.id === t));
			return e.selection.set(n), !0;
		}
		function i() {
			let n = t.value.pop();
			if (e.template.exitEdit(), !n) {
				e.ui.closeDialog();
				return;
			}
			let i = r(n), a = i && !!e.template.get(n.targetTemplateId);
			e.ui.dialogs.leaveContext(n.dialogContextId, i, a ? { status: "confirmed" } : {
				reason: "invalid-context",
				status: "aborted"
			});
		}
		function a(n = "context-changed") {
			t.value = [], e.ui.dialogs.clear(n);
		}
		return G(() => {
			let n = t.value.at(-1);
			return n && !e.template.get(n.targetTemplateId) ? n.dialogContextId : void 0;
		}, (e) => {
			e !== void 0 && i();
		}), {
			contexts: t,
			enterTemplate: n,
			reset: a,
			returnFromTemplate: i
		};
	})();
}
function ta(e) {
	return q("editor-page", () => {
		let { data: t } = f(e.document), n = e.history.commit, r = e.ui.toast, a = B(""), o = w(() => t.value.pages), s = w(() => o.value.length > 1), c = w(() => u(h.value));
		function l(e) {
			return o.value.find((t) => t.id === e);
		}
		function u(e) {
			return o.value.findIndex((t) => t.id === e);
		}
		let d = w(() => {
			let e = l(a.value) ?? o.value[0];
			if (!e) throw Error("Document must contain at least one page");
			return e;
		}), h = w(() => d.value.id);
		function g(e) {
			l(e) && (a.value = e);
		}
		function _(e, r, i, o = {}) {
			if (o.id && De(t.value, o.id)) throw Error(`Page already exists: ${o.id}`);
			let s = p(t.value, {
				height: r,
				width: e,
				...o
			}, t.value.pages.length + 1), c = A(e, r, i ?? K("designer.pageStore.numberedPageName", { pageNumber: t.value.pages.length + 1 }), {
				...o,
				...s
			});
			return t.value.pages.push(c), a.value = c.id, n(), c;
		}
		function y(r) {
			let i = u(r);
			if (i < 0) return;
			let o = t.value.pages[i], s = yi(t.value, o.elements.map((e) => e.id)), c = {
				...m(o),
				background: o.background,
				elements: o.elements.map((e) => ({
					...Ce(e),
					id: H("el")
				})),
				guides: o.guides.map((e) => ({
					...e,
					id: H("guide")
				})),
				id: H("page"),
				name: K("designer.pageStore.duplicatePageName", { pageName: o.name }),
				templateId: o.templateId
			};
			for (let [n, r] of o.elements.entries()) be(t.value, r, c.elements[n], e.elements ?? U);
			t.value.pages.splice(i + 1, 0, c), bi(t.value, s, new Map(o.elements.map((e, t) => [e.id, c.elements[t].id])), c.id, H), a.value = c.id, n();
		}
		function b(e) {
			if (!s.value) {
				r(K("designer.pageStore.lastPageMessage"));
				return;
			}
			let c = u(e);
			c < 0 || (h.value === e && (a.value = o.value[c > 0 ? c - 1 : 1].id), t.value.pages.splice(c, 1), _e(t.value), t.value.elementGroups = t.value.elementGroups?.filter((t) => t.pageId !== e), t.value.repeatGroups = t.value.repeatGroups?.filter((t) => t.pageId !== e), i(t.value), n());
		}
		function x(e, r) {
			let i = l(e);
			if (!i) return;
			if (t.value.templates?.find((e) => e.id === r.templateId)?.owner) throw new v(K("core.pageExtensions.internalTemplate"), { code: "template.internal-resource" });
			let a = {
				...i,
				...r
			}, o = L(t.value, a), s = m(o?.page ?? a);
			o && (a.background = i.background), Object.assign(i, a, s), n();
		}
		function S(e, t) {
			let r = l(e);
			if (r) {
				if (t && (!Number.isFinite(t.x) || !Number.isFinite(t.y))) throw Error("Page position must contain finite coordinates");
				t === null ? delete r.position : r.position = {
					x: Math.max(0, R(t.x, 2)),
					y: Math.max(0, R(t.y, 2))
				}, n();
			}
		}
		return {
			active: d,
			activeId: h,
			activeIndex: c,
			add: _,
			canRemove: s,
			copy: y,
			get: w(() => l),
			getIndex: w(() => u),
			has: w(() => function(e) {
				return l(e) !== void 0;
			}),
			list: o,
			move: S,
			remove: b,
			setActive: g,
			update: x
		};
	})();
}
var na = "print-studio:panel-layout";
function ra(e) {
	return {
		activeId: e[0] ?? "",
		id: H("panel-group"),
		panelIds: e,
		weight: 1
	};
}
function ia(e) {
	return {
		collapsed: !1,
		floating: !1,
		groups: e,
		height: 480,
		id: H("panel-column"),
		railWidth: 112,
		width: 320,
		x: 80,
		y: 100
	};
}
function aa(e, t, n, r) {
	return typeof e == "number" && Number.isFinite(e) ? x(e, n, r) : t;
}
function oa(e) {
	return Math.max(0, Math.round(e));
}
function sa(e) {
	let t = {
		columns: [],
		version: 1
	};
	if (!e || typeof e != "object" || !("version" in e) || e.version !== 1 || !("columns" in e) || !Array.isArray(e.columns)) return t;
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	for (let i of e.columns) {
		if (!i || typeof i != "object" || !Array.isArray(i.groups)) continue;
		let e = ia([]);
		typeof i.id == "string" && !r.has(i.id) && (e.id = i.id), r.add(e.id);
		for (let t of i.groups) {
			if (!t || typeof t != "object" || !Array.isArray(t.panelIds)) continue;
			let i = t.panelIds.filter((e) => typeof e != "string" || !e || n.has(e) ? !1 : (n.add(e), !0));
			if (!i.length) continue;
			let a = ra(i);
			typeof t.id == "string" && !r.has(t.id) && (a.id = t.id), r.add(a.id), a.activeId = i.includes(t.activeId) ? t.activeId : i[0], t.collapsed === !0 && (a.collapsed = !0), a.weight = aa(t.weight, 1, .05, 100), typeof t.height == "number" && Number.isFinite(t.height) && (a.height = oa(t.height)), e.groups.push(a);
		}
		e.groups.length && (e.collapsed = i.collapsed === !0, e.floating = i.floating === !0, e.width = aa(i.width, 320, 240, 560), e.railWidth = aa(i.railWidth, 112, 36, 180), e.height = aa(i.height, 480, 180, 1600), e.x = aa(i.x, 80, 0, 1e4), e.y = aa(i.y, 100, 0, 1e4), t.columns.push(e));
	}
	return t;
}
function ca(e) {
	try {
		return sa(JSON.parse((e ? e.get(na) : localStorage.getItem(na)) ?? "null"));
	} catch {
		return {
			columns: [],
			version: 1
		};
	}
}
function la(e, t, n) {
	for (let r of e) r !== n && (r.panelIds = r.panelIds.filter((e) => !t.includes(e)));
}
function ua(e, t, n, r) {
	let i = n.panelIds.filter((e) => !t.includes(e)), a = r ? i.indexOf(r) : -1;
	i.splice(a < 0 ? i.length : a, 0, ...t), la(e, t, n), n.panelIds = i, n.activeId = t[0];
}
function da(e) {
	for (let t of e.columns) {
		t.groups = t.groups.filter((e) => e.panelIds.length > 0);
		for (let e of t.groups) e.panelIds.includes(e.activeId) || (e.activeId = e.panelIds[0]);
	}
	e.columns = e.columns.filter((e) => e.groups.length > 0);
}
function fa(e, t, n, r) {
	let i = ia(t);
	if (i.width = e.width, r && (i.collapsed = e.collapsed, i.railWidth = e.railWidth, i.height = e.height), n.placement === "float") {
		i.floating = !0;
		let e = i.collapsed ? i.railWidth : i.width;
		i.x = x(n.x ?? 80, 0, Math.max(0, window.innerWidth - e)), i.y = x(n.y ?? 100, 0, Math.max(0, window.innerHeight - 180));
	}
	return i;
}
function pa(e = !0, t) {
	return q("editor-panel", ({ action: n }) => {
		let r = P({}), i = /* @__PURE__ */ new Map(), a = B(e ? ca(t) : {
			columns: [],
			version: 1
		}), o = B("pages"), s = B(null), c = B(null), l = B(null), u = w(() => a.value.columns.filter((e) => !e.floating)), d = w(() => a.value.columns.filter((e) => e.floating)), f = w(() => function(e) {
			return a.value.columns.find((t) => t.id === e);
		}), p = w(() => function(e) {
			let t = f.value(e.columnId);
			return t ? !e.groupId || t.groups.length === 1 && t.groups[0].id === e.groupId && (!e.panelId || t.groups[0].panelIds.length === 1) : !1;
		});
		function m() {
			if (e && !l.value) {
				if (t) t.set(na, JSON.stringify(a.value));
				else try {
					localStorage.setItem(na, JSON.stringify(a.value));
				} catch {
					return;
				}
			}
		}
		function h(e) {
			let t = a.value.columns.flatMap((e) => e.groups);
			if (t.some((t) => t.panelIds.includes(e.id))) return;
			let n = e.defaultTabWith, r = n && t.find((e) => e.panelIds.includes(n));
			if (r) {
				r.panelIds.push(e.id);
				return;
			}
			if (e.defaultCollapsedColumn) {
				let t = ia([ra([e.id])]);
				t.collapsed = !0, a.value.columns.push(t);
				return;
			}
			let i = u.value[0];
			i || (i = ia([]), a.value.columns.push(i)), i.groups.push(ra([e.id]));
		}
		function g(e) {
			let t = {
				...e,
				component: $e(e.component)
			};
			r[e.id] = t;
			let n = i.get(e.id) ?? [];
			return n.push(t), i.set(e.id, n), h(t), function() {
				let a = n.indexOf(t);
				if (a < 0) return;
				n.splice(a, 1);
				let o = n.at(-1);
				o ? r[e.id] = o : (delete r[e.id], i.delete(e.id));
			};
		}
		function _() {
			if (t?.get(na)) {
				a.value = ca(t);
				for (let e of Object.values(r)) h(e);
			}
		}
		function v(e, t, n = !1) {
			for (let r of a.value.columns) {
				let i = r.groups.find((t) => t.id === e);
				if (i?.panelIds.includes(t)) {
					let r = i.activeId === t && s.value === e;
					i.activeId = t, n ? s.value = r ? null : e : s.value !== e && y(), m();
					return;
				}
			}
		}
		function y() {
			s.value = null;
		}
		function b(e) {
			for (let t of a.value.columns) {
				let n = t.groups.find((t) => t.panelIds.includes(e));
				if (n && r[e]) return n.activeId = e, delete n.collapsed, s.value = n.id, t.floating && E(t.id), m(), !0;
			}
			return !1;
		}
		function S(e) {
			o.value = e;
		}
		function C(e, t) {
			let n = f.value(e)?.groups.find((e) => e.id === t);
			n && (n.collapsed ? delete n.collapsed : n.collapsed = !0, m());
		}
		function T(e) {
			let t = f.value(e);
			t && (t.collapsed = !t.collapsed, y(), m());
		}
		function E(e) {
			let t = f.value(e);
			t?.floating && a.value.columns.at(-1) !== t && (a.value.columns = a.value.columns.filter((t) => t.id !== e), a.value.columns.push(t), m());
		}
		function D(e, t, n) {
			let r = f.value(e);
			r && (n ?? r.collapsed ? r.railWidth = Math.round(x(t, 36, 180)) : r.width = Math.round(x(t, 240, 560)));
		}
		function O(e, t) {
			let n = f.value(e);
			for (let e of n?.groups ?? []) {
				let n = t[e.id];
				n === null ? delete e.height : Number.isFinite(n) && (e.height = oa(n));
			}
		}
		function k(e, t, n) {
			let r = f.value(e);
			r && (r.width = x(t, 240, 560), r.height = x(n, 180, Math.max(180, window.innerHeight - r.y - 12)));
		}
		function A(e, t) {
			N();
			let n = f.value(e.columnId);
			if (n) {
				if (y(), t) {
					l.value = {
						columns: a.value.columns.map((e) => ({
							...e,
							groups: e.groups.map((e) => ({
								...e,
								panelIds: [...e.panelIds]
							}))
						})),
						version: 1
					};
					let r = n, i = Math.max(180, t.height + 53);
					if (p.value(e)) !n.floating && !t.collapsed && (n.height = e.sectionHeight === void 0 ? t.height : i);
					else {
						F(e, {
							placement: "float",
							x: t.x,
							y: t.y
						});
						let a = d.value.at(-1);
						if (!a) {
							N();
							return;
						}
						r = a, r.height = t.collapsed ? n.height : i;
					}
					t.fromPopout && delete r.groups[0]?.collapsed, r.collapsed = t.collapsed, t.collapsed ? r.railWidth = t.width : r.width = t.width, r.floating = !0, r.x = t.x, r.y = t.y, c.value = {
						columnId: r.id,
						sectionHeight: e.sectionHeight,
						target: null,
						x: e.x,
						y: e.y
					};
				} else c.value = {
					...e,
					target: null
				};
			}
		}
		function j(e, t, n) {
			c.value &&= {
				...c.value,
				target: n,
				x: e,
				y: t
			};
		}
		function M(e, t) {
			let n = f.value(c.value?.columnId ?? "");
			l.value && n && (n.x = e, n.y = t);
		}
		function N() {
			l.value &&= (a.value = l.value, null), c.value = null;
		}
		let F = n((e, t) => {
			let n = f.value(e.columnId), r = t.columnId ? f.value(t.columnId) : void 0, i = r?.groups.find((e) => e.id === t.groupId);
			if (!n || t.columnId && !r || t.groupId && !i) return;
			if (n.floating && !e.groupId && !e.panelId && t.placement === "float") {
				let e = n.collapsed ? n.railWidth : n.width;
				n.x = x(t.x ?? n.x, 0, Math.max(0, window.innerWidth - e)), n.y = x(t.y ?? n.y, 0, Math.max(0, window.innerHeight - 180)), m();
				return;
			}
			let o = n.groups.filter((t) => !e.groupId || t.id === e.groupId), s = o.flatMap((t) => t.panelIds.filter((t) => !e.panelId || t === e.panelId));
			if (!(!s.length || i && o.includes(i) && !e.panelId) && !(t.placement === "tab" && i?.panelIds.includes(e.panelId ?? "") && e.panelId === t.panelId) && (n !== r || e.groupId || t.placement !== "left" && t.placement !== "right")) {
				if (t.placement === "tab" && i) ua(o, s, i, t.panelId), delete i.collapsed;
				else {
					let c = e.panelId && o[0].panelIds.length > 1 ? [{
						...ra(s),
						collapsed: o[0].collapsed
					}] : o.map((e) => ({
						...e,
						panelIds: [...e.panelIds]
					}));
					if (la(o, s), (t.placement === "top" || t.placement === "bottom") && r && i) {
						let e = r.groups.indexOf(i);
						r.groups.splice(e + +(t.placement === "bottom"), 0, ...c);
					} else {
						let i = fa(n, c, t, !e.groupId && !e.panelId), o = r ? a.value.columns.indexOf(r) : a.value.columns.length, s = t.placement === "right" || t.placement === "after";
						a.value.columns.splice(o + +!!s, 0, i);
					}
				}
				da(a.value), y(), m();
			}
		}, "movePanels");
		function I() {
			let e = c.value;
			e?.target ? (l.value = null, F(e, e.target), c.value = null) : N();
		}
		function L() {
			a.value = {
				columns: [],
				version: 1
			};
			for (let e of Object.values(r)) h(e);
			y(), m();
		}
		return {
			activate: v,
			beginDrag: A,
			bringToFront: E,
			cancelDrag: N,
			closePopout: y,
			definitions: r,
			dockedColumns: u,
			drag: c,
			dragLayout: l,
			ensureVisible: b,
			findColumn: f,
			finishDrag: I,
			floatingColumns: d,
			isWholeColumnDrag: p,
			layout: a,
			moveDrag: M,
			movePanels: F,
			openGroupId: s,
			pagesView: o,
			persist: m,
			register: g,
			resetLayout: L,
			resizeColumn: D,
			resizeFloating: k,
			resizeGroups: O,
			restorePreferences: _,
			setPagesView: S,
			toggleColumn: T,
			toggleGroup: C,
			updateDrag: j
		};
	})();
}
function ma() {
	return q("editor-plugin", () => {
		let e = B([]), t = B({});
		function n(e, n) {
			t.value[e] = n;
		}
		function r(t) {
			e.value.includes(t) || e.value.push(t);
		}
		function i(n) {
			delete t.value[n], e.value = e.value.filter((e) => e !== n);
		}
		return {
			add: r,
			names: e,
			remove: i,
			statuses: t,
			transition: n
		};
	})();
}
function ha(e) {
	return q("editor-rendering", () => {
		let t = B(null), n = B(null), r = B(!1), i = B(!1), a = B(!0), o = B({
			completed: 0,
			stage: "prepare",
			total: 1
		}), s, c = l({
			config: () => e.config.data.rendering,
			elements: e.elements,
			parsers: e.parsers
		});
		async function u(e, n, r, i) {
			let a = g(e), o = n === void 0 ? void 0 : g(n), s = await _((e) => c.html(a, o, r, {
				...i,
				...e,
				onProgress: (e) => {
					h(e), i?.onProgress?.(e);
				},
				waitIfPaused: p
			}), i);
			return t.value = s.execution, s;
		}
		async function d(e, t, n) {
			return c.preview(g(e), t === void 0 ? void 0 : g(t), n);
		}
		async function f(e, n, r, i) {
			let a = g(e), o = n === void 0 ? void 0 : g(n), s = await _((e) => c.pdf(a, o, r, {
				...i,
				...e,
				onProgress: (e) => {
					h(e), i?.onProgress?.(e);
				},
				waitIfPaused: p
			}), i);
			return t.value = s.execution, s;
		}
		async function p() {
			i.value && await new Promise((e) => {
				s = e;
			});
		}
		function m(e) {
			return _((t) => {
				if (!t.signal) throw Error("Missing render cancellation signal");
				return e(t.signal);
			}, void 0, !1);
		}
		function h(e) {
			o.value = e;
		}
		async function _(e, t, c = !0) {
			if (n.value) throw new DOMException("A render task is already running", "InvalidStateError");
			t?.signal?.throwIfAborted();
			let l = new AbortController(), u = () => {
				l.abort(t?.signal?.reason), b();
			};
			t?.signal?.addEventListener("abort", u, { once: !0 }), n.value = l, r.value = !0, a.value = c, i.value = !1, o.value = {
				completed: 0,
				stage: "prepare",
				total: 1
			};
			try {
				return await D(l.signal), await e({ signal: l.signal });
			} finally {
				t?.signal?.removeEventListener("abort", u), n.value = null, r.value = !1, a.value = !0, i.value = !1, s?.(), s = void 0;
			}
		}
		function v() {
			n.value?.abort(new I("Render cancelled")), s?.(), s = void 0;
		}
		function y() {
			n.value && a.value && (i.value = !0);
		}
		function b() {
			i.value = !1, s?.(), s = void 0;
		}
		return Ge(() => {
			v(), c.dispose();
		}), {
			active: r,
			cancel: v,
			html: u,
			lastExecution: t,
			pausable: a,
			pause: y,
			paused: i,
			pdf: f,
			preview: d,
			progress: o,
			resume: b,
			runExternal: m
		};
	})();
}
function ga(e) {
	return q("editor-repeatGroup", ({ action: t }) => {
		let { data: n } = f(e.document), { ids: r } = f(e.selection), { activeId: a } = f(e.page), o = e.ui.toast, s = e.history.commit, c = e.element.removeIds, l = w(() => n.value.repeatGroups ?? []), u = w(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of l.value) for (let n of t.elementIds) e.has(n) || e.set(n, t);
			return e;
		});
		function d(e) {
			return l.value.find((t) => t.id === e);
		}
		function p(e) {
			return u.value.get(e);
		}
		function m(e) {
			return l.value.filter((t) => t.pageId === e);
		}
		function h(e) {
			let t = /* @__PURE__ */ new Set();
			for (let n of e) {
				let e = p(n);
				e && t.add(e);
			}
			return [...t];
		}
		function g(t) {
			let n = d(t);
			if (!n) return [];
			let r = new Set(n.elementIds);
			return e.element.getByPage(n.pageId).filter((e) => r.has(e.id));
		}
		let _ = w(() => r.value.length === 0 ? null : l.value.find((e) => e.elementIds.length === r.value.length && e.elementIds.every((e) => r.value.includes(e))) ?? null), v = w(() => m(a.value));
		function y(t, n) {
			let r = new Set(e.element.getByPage(t).map((e) => e.id)), i = new Set(n.filter((e) => r.has(e))), a = h([...i]).filter((e) => e.pageId === t);
			for (let e of a) for (let t of e.elementIds) r.has(t) && i.add(t);
			return {
				elementIds: [...i],
				groups: a
			};
		}
		function x(t, r, a, c) {
			if (a.id && d(a.id)) throw Error("Repeat group already exists: " + a.id);
			if (!e.page.get(t) || r.length === 0) return null;
			let u = y(t, r);
			if (r.some((e) => !u.elementIds.includes(e))) return null;
			let f = u.groups;
			if (!c && f.length > 0) return o(K("designer.repeatGroupStore.membersAlreadyGroupedMessage", { groupNames: [...new Set(f.map((e) => e.name))].join("、") })), null;
			let p = c ? u.elementIds : [...new Set(r)];
			if (n.value.followBlocks?.some((e) => e.elementIds.some((e) => p.includes(e)))) return o(K("core.followBlock.memberConflict")), null;
			if (b(n.value, t, p)) return o(K("core.elementGroup.partialOverlap")), null;
			let m = {
				collection: "",
				columns: 2,
				direction: "vertical",
				gapX: 2,
				gapY: 2,
				id: H("group"),
				name: K("designer.repeatGroupStore.numberedGroupName", { groupNumber: l.value.length + 1 }),
				...a,
				elementIds: p,
				pageId: t
			};
			return n.value.repeatGroups = l.value.filter((e) => !f.includes(e)), n.value.repeatGroups.push(m), i(n.value), e.selection.setTargets([W("repeatGroup", m.id)]), s(), m;
		}
		let S = t((e, t, n = {}) => x(e, t, n, !1), "create"), C = t((e, t, n = {}) => x(e, t, n, !0), "applyToSelection"), T = t((e, t) => {
			let r = d(e);
			r && (t.elementIds?.some((e) => n.value.followBlocks?.some((t) => t.elementIds.includes(e))) ? o(K("core.followBlock.memberConflict")) : t.elementIds && !xe(r.elementIds, t.elementIds) && b(n.value, r.pageId, t.elementIds) ? o(K("core.elementGroup.partialOverlap")) : (Object.assign(r, t), i(n.value), s()));
		}, "update"), E = t((e, t = !1) => {
			let r = d(e);
			r && (n.value.repeatGroups = (n.value.repeatGroups ?? []).filter((t) => t.id !== e), i(n.value), t ? c(r.elementIds) : s());
		}, "remove");
		return {
			activePageGroups: v,
			applyToSelection: C,
			create: S,
			find: w(() => d),
			findByElement: w(() => p),
			getApplyTarget: w(() => y),
			getByElements: w(() => h),
			getByPage: w(() => m),
			getMembers: w(() => g),
			list: l,
			remove: E,
			selected: _,
			update: T
		};
	})();
}
function _a(e) {
	return q("editor-scope", () => {
		let t = w(() => {
			for (let t of e) {
				let e = t.resolve();
				if (e) return {
					provider: t,
					scope: e
				};
			}
			throw Error("No editing scope available");
		}), n = w(() => t.value.scope.id), r = w(() => t.value.scope.pages), i = w(() => t.value.scope.layoutMode), a = w(() => t.value.scope.pageGap), o = w(() => r.value.find((e) => e.id === t.value.scope.activeId) ?? r.value[0]), s = w(() => function(e) {
			return r.value.find((t) => t.id === e);
		});
		function c(e) {
			s.value(e) && t.value.provider.activate(e);
		}
		function l(e, n) {
			s.value(e) && t.value.provider.updatePage(e, n);
		}
		return {
			activate: c,
			active: o,
			get: s,
			id: n,
			layoutMode: i,
			pageGap: a,
			pages: r,
			updatePage: l
		};
	})();
}
function va(e, t) {
	return e.length === t.length && e.every((e, n) => t[n] === e);
}
function ya(e) {
	return q("editor-selection", ({ action: t }) => {
		let n = e.elements ?? U, r = B(0), i = n.subscribe(() => {
			r.value += 1;
		});
		Ge(i);
		let { data: a } = f(e.document), { active: o } = f(e.scope), s = B([]), c = w(() => d(a.value, o.value.id)), l = w(() => new Map(c.value.map((e) => [e.id, e]))), u = w(() => new Set(s.value)), p = w(() => s.value.flatMap((e) => {
			let t = l.value.get(e);
			return t ? [t] : [];
		})), m = w(() => p.value.length > 0), h = w(() => {
			if (!m.value) return s.value;
			let e = s.value.flatMap((e) => l.value.get(e)?.elementIds ?? e);
			return [...new Set(e)];
		}), g = w(() => re(a.value, "locked")), _ = w(() => re(a.value, "visible")), v = w(() => (e) => e.locked || g.value.has(e.id)), y = w(() => (e) => e.visible && !_.value.has(e.id)), b = w(() => new Set(h.value)), x = w(() => function(e) {
			return b.value.has(e);
		}), S = B(null), C = B(null), T = B(null), E = B(null), D = t((e) => {
			C.value = e;
		}, "setHoverId"), O = t((e) => {
			T.value = e;
		}, "setRenamingId"), k = t((e) => {
			E.value = e;
		}, "setEditingId"), A = w(() => {
			let e = [];
			for (let t of Ue(a.value)) for (let n of t.elements) x.value(n.id) && e.push(n);
			return e;
		}), j = w(() => A.value[0] ?? null), M = w(() => !m.value && A.value.length > 0 && A.value.every((e) => e.type === j.value?.type)), N = w(() => !m.value && A.value.length === 1 ? A.value[0] : null), P = w(() => A.value.length === 0), F = w(() => {
			let e = new Map(A.value.map((e) => [e.id, e])), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = [];
			for (let i of [...p.value].sort((e, t) => t.elementIds.length - e.elementIds.length)) {
				let a = i.elementIds.flatMap((t) => e.get(t) ?? []), o = a.filter((e) => !t.has(e.id));
				if (o.length) {
					for (let e of o) t.add(e.id);
					if (o.length === a.length) r.push({
						id: i.id,
						locked: o.some(v.value),
						nodes: o
					});
					else for (let e of a) n.add(e.id);
				}
			}
			for (let e of A.value) t.has(e.id) || r.push({
				id: e.id,
				locked: v.value(e),
				nodes: [e]
			});
			return r.map((e) => e.nodes.some((e) => n.has(e.id)) ? {
				...e,
				locked: !0
			} : e);
		}), I = w(() => F.value.some((e) => e.locked)), L = w(() => {
			let e = new Set(F.value.filter((e) => !e.locked).flatMap((e) => e.nodes.map((e) => e.id)));
			return A.value.filter((t) => e.has(t.id));
		}), R = w(() => function(e, t = {}) {
			return (De(a.value, e)?.elements ?? []).filter((e) => x.value(e.id) && (t.visible === void 0 || y.value(e) === t.visible) && (t.locked === void 0 || v.value(e) === t.locked));
		}), ee = w(() => {
			r.value;
			let e = A.value;
			return e.length === 0 ? null : Oe(e, n);
		}), z = B(null), te = t((e) => {
			(e === null || F.value.some((t) => t.id === e)) && (z.value = e);
		}, "setKeyId");
		function V(e, t) {
			let n = new Set(t ? s.value : []);
			for (let r of e) t && n.has(r) ? n.delete(r) : n.add(r);
			let r = t ? [...n] : e;
			va(r, s.value) || (s.value = [...r]), s.value.length > 0 && (S.value = null, E.value = null), z.value && !F.value.some((e) => e.id === z.value) && (z.value = null);
		}
		let ne = t((e, t = !1) => {
			V(e, t);
		}, "set"), ie = t((e, t = !1) => {
			let n = new Set(o.value.elements.map((e) => e.id));
			V(e.filter((e) => n.has(e) || l.value.has(e)), t);
		}, "setTargets");
		G(c, (e, t) => {
			let n = new Set(t.map((e) => e.id)), r = new Set(e.map((e) => e.id));
			s.value.some((e) => n.has(e) && !r.has(e)) && V(s.value.filter((e) => !n.has(e) || r.has(e)), !1);
		});
		let ae = t(() => {
			s.value = [], z.value = null, S.value = null;
		}, "clear"), oe = t(() => {
			let e = o.value;
			e && (z.value = null, s.value = e.elements.filter((e) => y.value(e) && !v.value(e)).map((e) => e.id));
		}, "all"), se = w(() => {
			let t = S.value;
			return t ? e.guide.find(t) : null;
		}), ce = t((e) => {
			S.value = e, e && (s.value = [], E.value = null, z.value = null);
		}, "selectGuide");
		G(h, (e) => {
			e.length > 0 && (S.value = null);
		}), G(se, (e) => {
			S.value && !e && (S.value = null);
		}, { flush: "sync" });
		function le() {
			ae(), C.value = null, E.value = null, T.value = null;
		}
		return {
			all: oe,
			bounds: ee,
			clear: ae,
			editingId: E,
			getNodesOnPage: R,
			groups: p,
			has: x,
			hasLocked: I,
			hoverId: C,
			ids: h,
			isEmpty: P,
			isLocked: v,
			isVisible: y,
			keyId: z,
			layerGroups: c,
			nodes: A,
			primary: j,
			renamingId: T,
			reset: le,
			sameType: M,
			selectedGuide: se,
			selectedGuideId: S,
			selectGuide: ce,
			set: ne,
			setEditingId: k,
			setHoverId: D,
			setKeyId: te,
			setRenamingId: O,
			setTargets: ie,
			single: N,
			targetIds: w(() => s.value),
			targetSet: u,
			units: F,
			unlockedNodes: L
		};
	})();
}
function ba(e) {
	return q("editor-template", () => {
		let { data: t } = f(e.document), n = e.history.commit, r = e.ui.toast, i = B(null), a = B(null), s = w(() => t.value.templates ?? []), c = w(() => s.value.filter((e) => !e.owner)), l = w(() => i.value ? s.value.find((e) => e.id === i.value) : void 0), u = w(() => l.value ? ct(l.value) : []), d = w(() => u.value.find((e) => e.id === a.value) ?? l.value?.page ?? null);
		function p(e) {
			let n = l.value;
			if (!n) return;
			let r = e === n.evenPage?.id ? 2 : 1;
			return o(t.value, n, r);
		}
		function h(e) {
			return s.value.find((t) => t.id === e);
		}
		function _(e, n) {
			return L(t.value, e, n);
		}
		function y(e) {
			let t = _(e);
			return t?.builtin ? void 0 : t;
		}
		function b(e) {
			let t = _(e);
			return t ? et(t) : e.background;
		}
		function x(e) {
			return t.value.pages.filter((t) => (t.templateId ?? "template-blank") === e).length;
		}
		function S(e) {
			return C(e) !== void 0;
		}
		function C(e) {
			return s.value.find((t) => ct(t).some((t) => t.id === e));
		}
		function T(e) {
			t.value.templates || (t.value.templates = []), t.value.templates.push(e), n();
		}
		function E(e) {
			let n = h(e.id);
			if (n) return n;
			let r = g(e);
			return at(r), o({
				...t.value,
				templates: [...s.value, r]
			}, r), T(r), r;
		}
		function D(n = {}) {
			if (n.id && (h(n.id) || De(t.value, n.id))) throw Error(`Template already exists: ${n.id}`);
			let r = e.page.active, i = Ne(n.name ?? K("designer.templateStore.newTemplateName", { templateNumber: c.value.length }), r ? {
				height: r.height,
				width: r.width
			} : void 0);
			return n.id !== void 0 && (i.id = n.id, i.page.id = n.id), T(i), i;
		}
		function O(n) {
			let i = n === void 0 ? e.page.active : e.page.get(n);
			if (!i) return null;
			let a = Ne(K("designer.templateStore.fromPageTemplateName", { pageName: i.name }), i);
			return a.background = b(i), a.page.elements = i.elements.map((n) => {
				let r = Ce(n);
				return r.id = H("el"), be(t.value, n, r, e.elements ?? U), r;
			}), a.page.guides = i.guides.map((e) => ({
				...e,
				id: H("guide")
			})), T(a), r(K("designer.templateStore.createdFromPageMessage")), a;
		}
		function k(e, t) {
			let r = h(e);
			r && t.trim() && (N(r, t.trim()), n());
		}
		function M(e, r, i = {}) {
			let a = h(e);
			if (a) {
				if (r.baseTemplateId && h(r.baseTemplateId)?.owner || a.owner && r.facingPages) throw new v(K("core.pageExtensions.internalTemplate"), { code: "template.internal-resource" });
				if (r.baseTemplateId !== void 0) {
					let e = {
						...a,
						baseTemplateId: r.baseTemplateId || void 0
					};
					o(t.value, e), a.baseTemplateId = e.baseTemplateId;
				}
				r.background !== void 0 && (a.background = r.background || void 0), r.facingPages !== void 0 && (a.facingPages = r.facingPages, a.oddPages = !0, a.evenPages = !0, r.facingPages && !a.evenPage && (a.evenPage = A(a.page.width, a.page.height, a.name, { margins: a.page.margins }), a.evenPage.id = `${a.id}-even`)), r.oddPages !== void 0 && (a.oddPages = r.oddPages), r.evenPages !== void 0 && (a.evenPages = r.evenPages), r.name !== void 0 && N(a, r.name), (r.facingPages !== void 0 || r.oddPages !== void 0 || r.evenPages !== void 0) && F(a.id), i.transient || n();
			}
		}
		function N(e, t) {
			e.name = t, e.page.name = t, e.evenPage && (e.evenPage.name = t);
		}
		function P(e) {
			let r = h(e);
			if (r) {
				if (r.owner) throw new v(K("core.pageExtensions.internalTemplate"), { code: "template.internal-resource" });
				if (r.builtin) throw new v(K("designer.templateStore.builtinRemoveDenied"), { code: "template.builtin-remove" });
				for (let n of t.value.pages) n.templateId === e && (n.templateId = void 0);
				i.value === e && (i.value = null, a.value = null), t.value.templates = (t.value.templates ?? []).filter((t) => t.id !== e);
				for (let t of s.value) t.baseTemplateId === e && (t.baseTemplateId = void 0);
				_e(t.value), Re(t.value), F(j), n();
			}
		}
		function F(e, n) {
			let r = I(t.value, e, n);
			for (let { dimensions: e, page: t } of r) Object.assign(t, e);
		}
		function I(e, t, n) {
			let r = [];
			for (let i of e.pages) {
				if (n && !n.has(i.id) || t && (i.templateId ?? "template-blank") !== t) continue;
				let a = L(e, i);
				if (!a) continue;
				let o = m(a.page);
				r.push({
					dimensions: o,
					page: i
				});
			}
			return r;
		}
		function R(e) {
			let n = e.filter((e) => {
				let n = t.value.pages.find((t) => t.id === e);
				return n && h(n.templateId ?? "template-blank")?.facingPages;
			});
			F(void 0, new Set(n));
		}
		function ee(e, r) {
			let i = h(r);
			if (!i && r !== "template-none" || e.length === 0) return;
			if (i?.owner) throw new v(K("core.pageExtensions.internalTemplate"), { code: "template.internal-resource" });
			let a = new Set(e);
			I({
				...t.value,
				pages: t.value.pages.map((e) => a.has(e.id) ? {
					...e,
					templateId: r
				} : e)
			}, void 0, a);
			for (let e of t.value.pages) if (a.has(e.id)) {
				e.templateId = r;
				let n = L(t.value, e);
				n && Object.assign(e, m(n.page));
			}
			n();
		}
		function z(e) {
			h(e) && (i.value = e, a.value = h(e)?.page.id ?? null);
		}
		function te(e) {
			u.value.some((t) => t.id === e) && (a.value = e);
		}
		function V(e, r) {
			let i = C(e), a = i ? ct(i).find((t) => t.id === e) : void 0;
			if (!a) return;
			let o = m({
				...a,
				...r
			});
			i && I({
				...t.value,
				templates: s.value.map((t) => t.id === i.id ? {
					...t,
					evenPage: t.evenPage?.id === e ? {
						...t.evenPage,
						...r
					} : t.evenPage,
					page: t.page.id === e ? {
						...t.page,
						...r
					} : t.page
				} : t)
			}, i.id), Object.assign(a, r, o), i && F(i.id), i && r.name !== void 0 && N(i, r.name), n();
		}
		function ne() {
			i.value = null, a.value = null;
		}
		function re(r) {
			let i = t.value.pages.find((e) => e.id === r);
			if (!i) return;
			let a = _(i);
			if (!a) return;
			let o = a.page.elements.map((n) => {
				let r = Ce(n);
				return r.id = H("el"), be(t.value, n, r, e.elements ?? U), r;
			});
			i.elements.unshift(...o), i.background = et(a), i.templateId = se, n();
		}
		return {
			activatePage: te,
			applyToPages: ee,
			create: D,
			createFromPage: O,
			detach: re,
			editingId: i,
			editingPage: d,
			editingPages: u,
			editingTemplate: l,
			effectiveBackground: w(() => b),
			effectiveTemplate: w(() => y),
			enterEdit: z,
			exitEdit: ne,
			get: w(() => h),
			getByPage: w(() => C),
			import: E,
			isContainer: w(() => S),
			list: c,
			remove: P,
			rename: k,
			resolveEditingPage: w(() => p),
			resolveFor: w(() => _),
			syncPageDimensions: R,
			update: M,
			updatePage: V,
			usageCount: w(() => x)
		};
	})();
}
function xa(e) {
	return q("editor-tutorial", () => {
		let t = B("idle"), n = B(null), r = B(0), i = nt([]), a = w(() => {
			let e = i.value;
			return typeof e == "function" ? e() : e;
		}), o = B(!1), s = B(!1), c = B("idle"), l = B(1200), u = B(null), d = w(() => a.value[r.value]), f = B(null), p = w(() => $r.find((e) => e.id === n.value));
		function m() {
			t.value !== "running" && t.value !== "finish" && (t.value = "list");
		}
		function h() {
			t.value === "list" && (t.value = "idle");
		}
		function _(l, d = []) {
			$r.find((e) => e.id === l) && t.value === "list" && e.beginSession() && (f.value = g(e.view.settings), n.value = l, r.value = 0, u.value = null, i.value = d, o.value = a.value.length > 0, s.value = !1, c.value = "idle", t.value = "running", e.document.rename(ti(l, "title")), e.ui.closeDialog(), e.view.updateSettings({
				previewWithData: !1,
				showMargins: !0
			}));
		}
		function v() {
			if (t.value !== "running" || !p.value) return;
			let n = r.value + 1;
			if (a.value.length > 0) {
				n >= a.value.length ? y() : r.value = n;
				return;
			}
			let i = hi[n];
			i ? (i.apply?.(e, p.value), r.value = n) : y();
		}
		function y() {
			t.value === "running" && (o.value = !1, e.ui.closeDialog(), t.value = "finish");
		}
		function b(i, c = !1) {
			t.value !== "running" || !n.value || s.value || !Number.isInteger(i) || i < 0 || i >= a.value.length || i === r.value && !c || (o.value = !1, e.ui.closeDialog(), e.finishSession(!1), e.beginSession() ? (e.document.rename(ti(n.value, "title")), e.view.updateSettings({
				previewWithData: !1,
				showMargins: !0
			}), r.value = i, u.value = null) : x(!1));
		}
		function x(r) {
			(t.value === "running" || t.value === "finish") && (e.ui.closeDialog(), e.finishSession(r), f.value && e.view.updateSettings(f.value), f.value = null, u.value = null, o.value = !1, s.value = !1, i.value = [], n.value = null, t.value = "idle", c.value = "idle");
		}
		function S(e) {
			o.value = e && t.value === "running" && c.value === "idle";
		}
		function C(e) {
			s.value = e;
		}
		function T(e) {
			c.value = e;
		}
		function E(e) {
			u.value = e;
		}
		function D(e) {
			l.value = Math.max(200, e);
		}
		return Ge(() => x(!1)), {
			close: h,
			course: p,
			courseId: n,
			current: r,
			executing: s,
			finish: x,
			interval: l,
			next: v,
			open: m,
			operation: d,
			operations: a,
			phase: t,
			playing: o,
			requestFinish: y,
			seek: b,
			setExecuting: C,
			setInterval: D,
			setPlaying: S,
			setTransition: T,
			setUnavailable: E,
			start: _,
			transition: c,
			unavailable: u
		};
	})();
}
function Sa(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t].kind === "context") return t;
	return -1;
}
var Ca = { name: null }, wa = "print-studio:theme-mode";
function Ta(e, t) {
	try {
		let t = e ? e.get(wa) : localStorage.getItem(wa);
		return t === "light" || t === "dark" || t === "system" ? t : void 0;
	} catch (e) {
		t(e);
		return;
	}
}
function Ea(e) {
	return q("editor-ui", ({ action: t }) => {
		let n = e.defaultThemeMode ?? "system";
		function r() {
			return e.persistPreferences === !1 ? n : Ta(e.preferenceStorage, e.capturePreferenceError) ?? n;
		}
		let i = B(r());
		function a() {
			i.value = r();
		}
		function o(t) {
			if (i.value = t, e.persistPreferences !== !1) try {
				e.preferenceStorage ? e.preferenceStorage.set(wa, t) : localStorage.setItem(wa, t);
			} catch (t) {
				e.capturePreferenceError(t);
			}
		}
		let s = B({
			items: [],
			open: !1,
			x: 0,
			y: 0
		}), c = B(null);
		function l(e) {
			c.value = {
				completed: !1,
				format: e,
				minimized: !1
			};
		}
		function u(e) {
			c.value && (c.value.minimized = e);
		}
		function d() {
			c.value && (c.value.completed = !0);
		}
		function f() {
			c.value = null;
		}
		let p = nt([]), m = /* @__PURE__ */ new Map(), h = 0, g = w(() => {
			let e = p.value.at(-1);
			return e?.kind === "dialog" ? e.session : void 0;
		}), _ = w(() => g.value?.dialog ?? Ca), v = w(() => g.value?.id ?? 0), y = w(() => g.value?.elementId), b = w(() => function(e) {
			return p.value.flatMap((t) => t.kind === "dialog" && t.session.dialog.name === e ? [t.session] : []);
		}), x = B({}), S = B(0), C = B([]), T = /* @__PURE__ */ new Map();
		function E(e) {
			S.value += 1, x.value = e;
		}
		Ge(() => {
			for (let e of T.values()) clearTimeout(e);
			T.clear(), oe("disposed");
		});
		function D(e, t = "info") {
			let n = Date.now() + Math.random();
			C.value.push({
				id: n,
				kind: t,
				text: e
			}), A(n);
		}
		function O(e) {
			clearTimeout(T.get(e)), T.delete(e);
		}
		function k(e) {
			O(e), C.value = C.value.filter((t) => t.id !== e);
		}
		function A(e) {
			O(e);
			let t = C.value.find((t) => t.id === e);
			if (!t) return;
			let n = setTimeout(() => {
				k(e);
			}, t.kind === "error" ? 5e3 : 2500);
			T.set(e, n);
		}
		function j(e, t, n) {
			s.value = {
				items: n,
				open: !0,
				x: e,
				y: t
			};
		}
		function M() {
			s.value = {
				...s.value,
				open: !1
			};
		}
		function N(t, n) {
			return {
				kind: "dialog",
				session: {
					dialog: {
						...n,
						name: t
					},
					elementId: e.getElementId(),
					elementIds: e.getElementIds?.() ?? [],
					id: ++h
				}
			};
		}
		function P(e) {
			return new Promise((t) => {
				m.set(e, t);
			});
		}
		function F(e, t) {
			let n = m.get(e);
			m.delete(e), n?.(t);
		}
		function I(e, t) {
			for (let n of e) F(n.kind === "dialog" ? n.session.id : n.id, {
				reason: t,
				status: "aborted"
			});
		}
		function L(e, t = {}) {
			let n = p.value, r = Sa(n) + 1, i = N(e, t);
			x.value = {}, p.value = [...n.slice(0, r), i], I(n.slice(r), "replaced");
		}
		function R(e, t, n, r, i) {
			e ? L(e, {
				groupId: n,
				guideId: r,
				pageId: t,
				...i
			}) : ne();
		}
		function ee(e, t = {}) {
			let n = N(e, t), r = P(n.session.id);
			return x.value = {}, p.value = [...p.value, n], r;
		}
		function z(e, t) {
			return g.value?.id === e && (ie(p.value.slice(0, -1)), F(e, t), !0);
		}
		function te(e, t) {
			return z(e, {
				status: "confirmed",
				value: t
			});
		}
		function V(e) {
			return z(e, { status: "cancelled" });
		}
		function ne() {
			V(v.value);
		}
		function re() {
			let e = ++h, t = P(e);
			return x.value = {}, p.value = [...p.value, {
				id: e,
				kind: "context"
			}], {
				id: e,
				result: t
			};
		}
		function ie(t, n = !0) {
			let r = Sa(t) + 1, i = t.length;
			if (!n) i = r;
			else {
				let n = t.findIndex((t, n) => n >= r && t.kind === "dialog" && e.canRestoreDialog?.(t.session) === !1);
				n !== -1 && (i = n);
			}
			x.value = {}, p.value = t.slice(0, i), I(t.slice(i), "invalid-context");
		}
		function ae(e, t, n) {
			let r = p.value, i = Sa(r), a = r[i];
			a?.kind === "context" && a.id === e && (ie(r.slice(0, i), t), I(r.slice(i + 1), "context-ended"), F(e, n));
		}
		function oe(e) {
			let t = p.value;
			x.value = {}, p.value = [], I(t, e);
		}
		return {
			activeDialog: _,
			closeContextMenu: M,
			closeDialog: ne,
			completeExportDialog: d,
			contextMenu: s,
			dialogElementId: y,
			dialogs: {
				cancel: t(V, "cancelDialog"),
				clear: t(oe, "clearDialogs"),
				confirm: t(te, "confirmDialog"),
				enterContext: t(re, "enterDialogContext"),
				leaveContext: t(ae, "leaveDialogContext"),
				open: t(L, "openDialogState"),
				push: t(ee, "pushDialog")
			},
			dialogSessionId: v,
			dialogSessions: b,
			dialogStack: p,
			dismissToast: k,
			exportDialog: c,
			finishExportDialog: f,
			minimizeExportDialog: u,
			openContextMenu: j,
			openDialog: R,
			openExportDialog: l,
			pauseToast: O,
			restoredState: x,
			restorePreferences: a,
			restoreRevision: S,
			restoreState: E,
			resumeToast: A,
			setThemeMode: o,
			themeMode: i,
			toast: D,
			toasts: C
		};
	})();
}
var Da = [
	{
		color: "var(--color-canvas)",
		id: "default",
		get label() {
			return K("designer.canvasBackground.defaultLabel");
		}
	},
	{
		color: "#000000",
		id: "black",
		get label() {
			return K("designer.canvasBackground.blackLabel");
		}
	},
	{
		color: "#333333",
		id: "dark-gray",
		get label() {
			return K("designer.canvasBackground.darkGrayLabel");
		}
	},
	{
		color: "#5e5e5e",
		id: "medium-gray",
		get label() {
			return K("designer.canvasBackground.mediumGrayLabel");
		}
	},
	{
		color: "#a0a0a0",
		id: "light-gray",
		get label() {
			return K("designer.canvasBackground.lightGrayLabel");
		}
	}
], Oa = "#4d4d4d";
function ka(e) {
	return e === "custom" || Da.some((t) => t.id === e);
}
function Aa(e) {
	return q("editor-view", () => {
		let { layoutMode: t, pageGap: n, pages: r } = f(e.scope), i = B(1), a = B("select"), o = B(!1), s = B(null), c = B({
			left: 0,
			top: 0
		}), l = B({
			height: 0,
			width: 0
		}), u = B(null), d = B(null), p = B({
			h: [],
			pageId: "",
			v: []
		}), m = Ae({
			clickToCreate: !1,
			gridSize: 5,
			guidesLocked: !1,
			pageLayoutMode: "vertical",
			previewWithData: !1,
			showGrid: !1,
			showGuides: !0,
			showMargins: !0,
			showRulers: !0,
			snapToElements: !0,
			snapToGrid: !1,
			snapToGuides: !0,
			snapToMargins: !0
		}), h = Ae({
			spacing: null,
			target: "selection"
		});
		function g(e) {
			Object.assign(m, e);
		}
		function _(e) {
			Object.assign(h, e);
		}
		function v(e) {
			o.value = e;
		}
		function y(e) {
			s.value = e;
		}
		function b(e) {
			c.value = e;
		}
		function S(e) {
			l.value = e;
		}
		let C = "print-studio:canvas-background";
		function T() {
			try {
				let t = null;
				if (e.persistPreferences !== !1 && (t = e.preferenceStorage ? e.preferenceStorage.get(C) : localStorage.getItem(C)), t) {
					let e = JSON.parse(t), n = typeof e.customColor == "string" && e.customColor.trim() !== "" ? e.customColor.trim() : Oa;
					if (ka(e.preset)) return {
						customColor: n,
						preset: e.preset
					};
				}
			} catch {}
			return {
				customColor: Oa,
				preset: "default"
			};
		}
		let E = B(T());
		function D() {
			E.value = T();
		}
		let O = w(() => E.value.preset), k = w(() => E.value.customColor), A = w(() => E.value.preset === "custom" ? E.value.customColor : Da.find((e) => e.id === E.value.preset)?.color ?? "#4d4d4d");
		function j(t, n) {
			if (E.value = {
				customColor: t === "custom" ? n ?? E.value.customColor : E.value.customColor,
				preset: t
			}, e.persistPreferences !== !1) {
				if (e.preferenceStorage) e.preferenceStorage.set(C, JSON.stringify(E.value));
				else try {
					localStorage.setItem(C, JSON.stringify(E.value));
				} catch {}
			}
		}
		let M = w(() => 96 / 25.4 * i.value), N = w(() => {
			let { height: e, width: t } = l.value, n = m.showRulers ? 20 : 0;
			if (!(t <= n || e <= n)) return {
				x: (c.value.left + (t - n) / 2) / M.value,
				y: (c.value.top + (e - n) / 2) / M.value
			};
		}), P = w(() => {
			let e = r.value, i = t.value ?? m.pageLayoutMode, a = Math.max(...e.map((e) => e.width), 1), o = Math.max(...e.map((e) => e.height), 1);
			if (i === "horizontal") {
				let t = 500;
				return e.map((e) => {
					let r = {
						page: e,
						x: t,
						y: 500 + (o - e.height) / 2
					};
					return t += e.width + (n.value ?? 15), r;
				});
			}
			if (i === "grid") {
				let t = Math.max(1, Math.ceil(Math.sqrt(e.length)));
				return e.map((e, n) => {
					let r = n % t, i = Math.floor(n / t);
					return {
						page: e,
						x: 500 + r * (a + 15) + (a - e.width) / 2,
						y: 500 + i * (o + 15) + (o - e.height) / 2
					};
				});
			}
			let s = 500;
			return e.map((e) => {
				let t = {
					page: e,
					x: 500 + (a - e.width) / 2,
					y: s
				};
				return s += e.height + 15, t;
			});
		}), F = w(() => P.value.map((e) => {
			let t = e.page.position;
			return t ? {
				...e,
				x: t.x,
				y: t.y
			} : e;
		})), I = w(() => new Map(F.value.map((e) => [e.page.id, e]))), L = w(() => function(e) {
			return I.value.get(e);
		}), ee = w(() => function(e) {
			let t = I.value.get(e);
			return t ? {
				x: t.x,
				y: t.y
			} : void 0;
		}), z = w(() => function(e, t) {
			let n = ee.value(e);
			return n ? sn(n, t) : void 0;
		}), te = w(() => function(e, t) {
			let n = ee.value(e);
			return n ? cn(n, t) : void 0;
		}), V = w(() => {
			let e = F.value;
			if (e.length === 0) return {
				height: 1e3,
				width: 1e3
			};
			let t = Math.max(...e.map((e) => e.x + e.page.width));
			return {
				height: Math.max(...e.map((e) => e.y + e.page.height)) + 500,
				width: t + 500
			};
		}), ne = w(() => {
			let e = F.value;
			return e.length === 0 ? null : st(e.map((e) => ({
				height: e.page.height,
				width: e.page.width,
				x: e.x,
				y: e.y
			})));
		});
		function re(t) {
			a.value = t, t !== "select" && e.selection.setEditingId(null);
		}
		function ie(e) {
			i.value = x(R(e, 4), .05, 8);
		}
		function ae(e) {
			u.value = e;
		}
		function oe(e) {
			d.value = e;
		}
		function se(e) {
			p.value = e;
		}
		return {
			activeTool: a,
			alignPanel: h,
			canvasBackground: A,
			canvasBackgroundPreset: O,
			contentSizeMm: V,
			cursorContent: s,
			customCanvasColor: k,
			draggingGuide: d,
			getLayout: L,
			marquee: u,
			originOf: ee,
			pageLayouts: F,
			pagesBoundsMm: ne,
			pxPerMm: M,
			restorePreferences: D,
			scrollPos: c,
			setCanvasBackground: j,
			setCursorContent: y,
			setDraggingGuide: oe,
			setMarquee: ae,
			setScrollPos: b,
			setSnapLines: se,
			setSpacePanning: v,
			settings: m,
			setTool: re,
			setViewportSize: S,
			setZoom: ie,
			snapLines: p,
			spacePanning: o,
			toGlobal: te,
			toLocal: z,
			updateAlignPanel: _,
			updateSettings: g,
			viewportCenter: N,
			viewportSize: l,
			zoom: i
		};
	})();
}
var ja = 2e3;
function Ma(e) {
	if (!Number.isInteger(e) || e < 0 || e > 0x7fffffff) throw Error(`Invalid z-index: ${e}`);
}
function Na(e = ja) {
	return Ma(e), {
		currentZIndex: e,
		entries: [],
		initialZIndex: e,
		sequence: 0
	};
}
var Pa = class {
	state;
	get currentZIndex() {
		return this.state.currentZIndex;
	}
	get initialZIndex() {
		return this.state.initialZIndex;
	}
	constructor(e) {
		this.state = e;
	}
	bringToFront(e) {
		let t = this.get(e);
		if (t) return t.zIndex = this.nextZIndex(), t.zIndex;
	}
	close(e) {
		this.state.entries = this.state.entries.filter((t) => t.id !== e);
	}
	configure(e) {
		Ma(e), this.state.initialZIndex = e, this.state.currentZIndex = Math.max(e, this.currentZIndex);
	}
	get(e) {
		return this.state.entries.find((t) => t.id === e);
	}
	isTop(e) {
		let t = this.get(e);
		return t?.interactive ? !this.state.entries.some((e) => e.interactive && (e.zIndex > t.zIndex || e.zIndex === t.zIndex && e.id > t.id)) : !1;
	}
	nextZIndex() {
		let e = Math.max(this.initialZIndex, this.currentZIndex) + 1;
		return Ma(e), this.state.currentZIndex = e, e;
	}
	open(e = {}) {
		let t = e.zIndex ?? this.nextZIndex();
		Ma(t), this.state.currentZIndex = Math.max(this.currentZIndex, t);
		let n = ++this.state.sequence;
		return this.state.entries.push({
			id: n,
			interactive: e.interactive ?? !0,
			zIndex: t
		}), n;
	}
};
function Fa() {
	return q("editor-z-index", () => {
		let e = Ae(Na()), t = new Pa(e), n = w(() => t.initialZIndex), r = w(() => t.currentZIndex), i = w(() => t.get.bind(t)), a = w(() => t.isTop.bind(t));
		function o(e) {
			t.configure(e);
		}
		function s() {
			return t.nextZIndex();
		}
		function c(e) {
			return t.open(e);
		}
		function l(e) {
			t.close(e);
		}
		function u(e) {
			return t.bringToFront(e);
		}
		return {
			bringToFront: u,
			close: l,
			configure: o,
			currentZIndex: r,
			get: i,
			initialZIndex: n,
			isTop: a,
			nextZIndex: s,
			open: c,
			state: e
		};
	})();
}
function Ia(e = {}) {
	return q("editor", () => {
		let t = Oi(), n = ha({
			config: t,
			elements: e.elements,
			parsers: e.parsers
		}), r = Ea({
			canRestoreDialog({ dialog: e, elementId: t, elementIds: n = [] }) {
				return e.pageId && !f.get(e.pageId) && !u.get(e.pageId) || e.groupId && (e.name === "follow" && !y.find(e.groupId) || e.name === "repeat" && !b.find(e.groupId)) ? !1 : e.name !== "element" || t === m.primary?.id && n.length === m.ids.length && n.every((e) => m.has(e));
			},
			capturePreferenceError(t) {
				(e.errors ?? zr()).capture(t, { source: "ui.preferences" });
			},
			defaultThemeMode: e.defaultPreferences?.themeMode,
			getElementId() {
				return m.primary?.id;
			},
			getElementIds() {
				return [...m.ids];
			},
			persistPreferences: e.persistPreferences,
			preferenceStorage: e.preferenceStorage
		}), i = pa(e.persistPreferences, e.preferenceStorage), a = ma(), o = Fa(), s = Mi({
			...e,
			beginPreviewHistory() {
				c.beginPreview();
			},
			commitHistory() {
				c.commit();
			},
			finishPreviewHistory(e) {
				c.finishPreview(e);
			},
			resetHistory() {
				c.reset();
			},
			resetPreviewSession(e) {
				let t = [...m.targetIds];
				e(), g.cancelDraft(), x.reset(), h.setMarquee(null), h.setDraggingGuide(null), h.setSnapLines({
					h: [],
					pageId: "",
					v: []
				}), m.setTargets(t);
			},
			resetSession() {
				D(!0);
			},
			ui: r
		}), c = Qi({
			applyLayout() {
				l.apply();
			},
			document: s,
			resetSession() {
				D(!1);
			}
		}), l = $i({ document: s }), u = ta({
			document: s,
			elements: e.elements,
			history: c,
			ui: r
		}), d = ba({
			document: s,
			elements: e.elements,
			history: c,
			page: u,
			ui: r
		}), f = _a([{
			activate: d.activatePage,
			resolve() {
				if (d.editingTemplate) return {
					activeId: d.editingPage?.id ?? "",
					id: d.editingTemplate.id,
					layoutMode: "horizontal",
					pages: d.editingPages
				};
			},
			updatePage: d.updatePage
		}, {
			activate: u.setActive,
			resolve() {
				return {
					activeId: u.activeId,
					id: "document",
					pages: u.list
				};
			},
			updatePage: u.update
		}]), p = Xi({
			history: c,
			scope: f
		}), m = ya({
			document: s,
			elements: e.elements,
			guide: p,
			scope: f
		}), h = Aa({
			persistPreferences: e.persistPreferences,
			preferenceStorage: e.preferenceStorage,
			scope: f,
			selection: m
		}), g = Ji({
			document: s,
			elements: e.elements,
			history: c,
			layout: l,
			scope: f,
			selection: m,
			ui: r
		}), _ = Di({
			document: s,
			element: g,
			elements: e.elements,
			history: c,
			layout: l,
			scope: f,
			selection: m,
			ui: r,
			view: h
		}), v = ki({
			document: s,
			history: c
		}), y = Yi({
			document: s,
			elements: e.elements,
			history: c,
			selection: m,
			ui: r
		}), b = ga({
			document: s,
			element: g,
			history: c,
			page: u,
			selection: m,
			ui: r
		}), x = Ii({
			document: s,
			element: g,
			followBlock: y,
			history: c,
			repeatGroup: b,
			scope: f,
			selection: m,
			ui: r
		}), S = gi({
			document: s,
			elements: e.elements,
			repeatGroup: b,
			scope: f,
			selection: m,
			template: d,
			view: h
		}), C = ea({
			scope: f,
			selection: m,
			template: d,
			ui: r
		}), w = B(null), T = xa({
			beginSession() {
				return s.saving ? (r.toast(K("designer.tutorial.waitForSave")), !1) : (w.value = E(), c.beginTemporary(), s.beginTemporary(ei()), h.setTool("select"), !0);
			},
			dataSource: v,
			document: s,
			element: g,
			finishSession(e) {
				s.finishTemporary(e), c.finishTemporary(e);
				let t = w.value;
				!e && t && (u.setActive(t.pageId), t.templateId && (d.enterEdit(t.templateId), f.activate(t.scopePageId)), m.set(t.selectionIds), h.setTool(t.tool), h.setZoom(t.zoom), h.setScrollPos(t.scroll)), w.value = null;
			},
			followBlock: y,
			page: u,
			template: d,
			ui: r,
			view: h
		});
		function E() {
			return {
				pageId: u.activeId,
				scopePageId: f.active.id,
				scroll: { ...h.scrollPos },
				selectionIds: [...m.ids],
				templateId: d.editingId,
				tool: h.activeTool,
				zoom: h.zoom
			};
		}
		function D(e) {
			e && C.reset("document-changed");
			let t = d.editingId, n = f.active?.id;
			m.reset(), g.cancelDraft(), x.reset(), d.exitEdit(), !e && C.contexts.length > 0 && t && (d.enterEdit(t), n && f.activate(n)), h.setMarquee(null), h.setDraggingGuide(null), h.setSnapLines({
				h: [],
				pageId: "",
				v: []
			});
			let r = u.has(u.activeId);
			(e || !r) && u.setActive(s.data.pages[0]?.id ?? "");
		}
		G(() => [f.id, ...f.pages.map((e) => e.id)], () => {
			m.reset(), x.clearIsolation(), g.cancelDraft(), h.setMarquee(null), h.setDraggingGuide(null), h.setSnapLines({
				h: [],
				pageId: "",
				v: []
			});
		}, { flush: "sync" }), G(() => s.data.pages.map((e) => e.id), (e, t) => {
			let n = e.filter((e, n) => t.indexOf(e) !== n);
			n.length > 0 && d.syncPageDimensions(n);
		}, { flush: "sync" }), u.setActive(s.data.pages[0]?.id ?? ""), c.commit();
		let O = {
			canvas: S,
			clipboard: _,
			config: t,
			dataSource: v,
			document: s,
			element: g,
			elementGroup: x,
			followBlock: y,
			guide: p,
			history: c,
			layout: l,
			navigation: C,
			page: u,
			panel: i,
			plugin: a,
			rendering: n,
			repeatGroup: b,
			scope: f,
			selection: m,
			template: d,
			tutorial: T,
			ui: r,
			view: h,
			zIndex: o
		};
		return Ge(() => {
			for (let e of Object.values(O)) e.$dispose();
		}), O;
	});
}
var La = Ia(), Ra = class {
	providers = /* @__PURE__ */ new Map();
	async collect() {
		let e = this.list(), t = [], n = [], r = await Promise.all(e.map(async (e) => {
			let t = e.id;
			try {
				return t = e.title(), {
					entries: await e.list(),
					providerId: e.id,
					title: t
				};
			} catch (n) {
				return {
					error: n,
					providerId: e.id,
					title: t
				};
			}
		}));
		for (let e of r) "entries" in e ? t.push(e) : n.push(e);
		return {
			failures: n,
			sections: t
		};
	}
	get(e) {
		return this.providers.get(e)?.at(-1);
	}
	list() {
		return [...this.providers.keys()].flatMap((e) => {
			let t = this.get(e);
			return t ? [t] : [];
		});
	}
	register(e) {
		let t = this.providers.get(e.id) ?? [];
		return t.push(e), this.providers.set(e.id, t), () => {
			let n = t.indexOf(e);
			n < 0 || (t.splice(n, 1), t.length === 0 && this.providers.delete(e.id));
		};
	}
}, za = class {
	#e = /* @__PURE__ */ new Map();
	get(e) {
		return this.#e.get(e)?.at(-1);
	}
	register(e) {
		if (!e.id) throw Error("Guide target ID is required");
		let t = this.#e.get(e.id) ?? [];
		return t.push(e), this.#e.set(e.id, t), () => {
			let n = t.indexOf(e);
			n < 0 || (t.splice(n, 1), t.length === 0 && this.#e.delete(e.id));
		};
	}
};
function X(e, t) {
	return (e.closest("[data-print-studio]") ?? e).querySelector(t);
}
function Ba(e) {
	return !e || e.getClientRects().length === 0 || getComputedStyle(e).visibility === "hidden" ? null : e;
}
function Va(e) {
	return [...(e.editor.root?.() ?? e.root.closest("[data-print-studio]") ?? e.root.ownerDocument).querySelectorAll("[data-dialog-host][data-dialog-active=\"true\"] [data-dialog-panel]")].filter((e) => Ba(e)).at(-1) ?? null;
}
function Z(e, t) {
	return [...Va(e)?.querySelectorAll(t) ?? []].find((e) => e instanceof HTMLElement && !!Ba(e)) ?? null;
}
function Ha(e, t) {
	for (let n of e) {
		let e = n.textContent?.trim() ?? "";
		if (!t || e === t || e.startsWith(t)) return n;
	}
	return null;
}
function Q(e, t) {
	return String(e.params[t] ?? "");
}
function Ua(e, t) {
	return Promise.resolve(t.editor.store().panel.ensureVisible(e));
}
function Wa(e) {
	let t = e.editor.store().panel;
	return t.pagesView !== "templates" && t.setPagesView("templates"), Ua("pages", e);
}
function Ga(e) {
	let t = e.editor.store().scope.active.id;
	return X(e.root, `[data-page-surface="${t}"]`);
}
function $(e, t, n) {
	n.push(e.guides.register(t));
}
function Ka(e) {
	let t = [];
	$(e, {
		getElement: (e) => Z(e, "[data-test-part=\"table-data-source\"] label:has(input[value=\"dynamic\"])"),
		id: "dialog.dynamic-rows"
	}, t), $(e, {
		getElement: ({ root: e }) => X(e, "[data-tutorial=\"menu\"]"),
		id: "designer.menu",
		selector: "[data-tutorial=\"menu\"]"
	}, t), $(e, {
		getElement: ({ root: e }) => X(e, "[data-tutorial=\"canvas\"]"),
		id: "designer.canvas",
		selector: "[data-tutorial=\"canvas\"]"
	}, t), $(e, {
		getElement: ({ params: e, root: t }) => X(t, `[data-tutorial="tool-element:${String(e.type ?? "")}"]`),
		id: "toolbar.element-tool",
		selector: "[data-tutorial=\"tool-element:${type}\"]"
	}, t), $(e, {
		getElement: ({ params: e, root: t }) => X(t, `[data-element-id="${String(e.id ?? "")}"]`),
		id: "canvas.element",
		selector: "[data-element-id=\"${id}\"]"
	}, t), $(e, {
		getElement: Ga,
		id: "canvas.page",
		selector: "[data-page-surface=\"active\"]"
	}, t), $(e, {
		ensureMounted: Wa,
		ensureVisible: Wa,
		getElement: ({ editor: e, params: t, root: n }) => {
			let r = t.id ? String(t.id) : void 0, i = e.store().template.list.filter((e) => !e.builtin), a;
			return r && (a = i.find((e) => e.id === r)?.id), !a && i.length === 1 && (a = i[0]?.id), a ? X(n, `[data-template-id="${a}"]`) : null;
		},
		id: "template.row",
		selector: "[data-template-id=\"${id}\"]"
	}, t), $(e, {
		ensureMounted: (e) => Ua("pages", e),
		ensureVisible: (e) => Ua("pages", e),
		getElement: ({ root: e }) => X(e, "[data-pages-tab=\"templates\"]"),
		id: "pages.templates-tab",
		selector: "[data-pages-tab=\"templates\"]"
	}, t), $(e, {
		ensureMounted: Wa,
		ensureVisible: Wa,
		getElement: ({ root: e }) => X(e, "[data-tutorial=\"new-template\"]"),
		id: "pages.new-template",
		selector: "[data-tutorial=\"new-template\"]",
		waitForElement: async (e) => (await ae(), X(e.root, "[data-tutorial=\"new-template\"]"))
	}, t), $(e, {
		getElement: ({ params: e, root: t }) => X(t, `[data-tutorial-control="${String(e.name ?? "")}"]`),
		id: "template.control",
		selector: "[data-tutorial-control=\"${name}\"]"
	}, t), $(e, {
		getElement: ({ params: e, root: t }) => X(t, `[data-tutorial-control="${String(e.name ?? "")}"] input`),
		id: "template.control-input",
		selector: "[data-tutorial-control=\"${name}\"] input"
	}, t), $(e, {
		getElement: ({ params: e, root: t }) => {
			let n = e.text ? String(e.text) : void 0;
			return Ha(t.querySelectorAll("[data-menu-label]"), n);
		},
		id: "menu.item",
		selector: "[data-menu-label]"
	}, t), $(e, {
		getElement: ({ editor: e, params: t, root: n }) => {
			let r = String(t.id ?? "");
			return (e.root?.() ?? n.closest("[data-print-studio]") ?? n.ownerDocument).querySelector(`[data-command="${r}"]`);
		},
		id: "command",
		selector: "[data-command=\"${id}\"]"
	}, t), $(e, {
		getElement: (e) => Va(e),
		id: "dialog.root",
		selector: "$dialog"
	}, t), $(e, {
		getElement: (e) => Z(e, `[data-sform-field="${Q(e, "key")}"]`),
		id: "dialog.field",
		selector: "$dialog [data-sform-field=\"${key}\"]"
	}, t), $(e, {
		getElement: (e) => Z(e, `[data-inspector-key="${Q(e, "key")}"]`),
		id: "dialog.inspector",
		selector: "$dialog [data-inspector-key=\"${key}\"]"
	}, t), $(e, {
		getElement: (e) => Ha(Va(e)?.querySelectorAll("[data-settings-group]") ?? [], Q(e, "text")),
		id: "dialog.settings-group",
		selector: "$dialog [data-settings-group]"
	}, t), $(e, {
		getElement: (e) => Ha(Va(e)?.querySelectorAll("[data-settings-section]") ?? [], Q(e, "text")),
		id: "dialog.settings-section",
		selector: "$dialog [data-settings-section]"
	}, t), $(e, {
		getElement: (e) => Ha(Va(e)?.querySelectorAll("[data-dialog-tab]") ?? [], Q(e, "text")),
		id: "dialog.tab",
		selector: "$dialog [data-dialog-tab]"
	}, t), $(e, {
		getElement: (e) => Z(e, "[data-dialog-close]"),
		id: "dialog.close",
		selector: "$dialog [data-dialog-close]"
	}, t), $(e, {
		getElement: (e) => Ha(Va(e)?.querySelectorAll("button") ?? [], Q(e, "text")),
		id: "dialog.button",
		selector: "$dialog button"
	}, t), $(e, {
		getElement: (e) => Ha(Va(e)?.querySelectorAll("[data-dialog-action], [data-dialog-footer] button") ?? [], Q(e, "text")),
		id: "dialog.footer-button",
		selector: "$dialog [data-dialog-action], [data-dialog-footer] button"
	}, t), $(e, {
		getElement: (e) => Z(e, "[data-dialog-action=\"confirm\"]"),
		id: "dialog.footer-primary",
		selector: "$dialog [data-dialog-action=\"confirm\"]"
	}, t), $(e, {
		getElement: (e) => Z(e, `#${Q(e, "id")}`),
		id: "dialog.id",
		selector: "$dialog #${id}"
	}, t), $(e, {
		getElement: (e) => Z(e, "textarea"),
		id: "dialog.textarea",
		selector: "$dialog textarea"
	}, t), $(e, {
		getElement: (e) => Z(e, `[data-sform-field="${Q(e, "key")}"] input`),
		id: "dialog.select-field",
		selector: "$dialog [data-sform-field=\"${key}\"] input"
	}, t), $(e, {
		getElement: (e) => Z(e, `[data-sform-field="${Q(e, "key")}"] input`),
		id: "dialog.select-field-input",
		selector: "$dialog [data-sform-field=\"${key}\"] input"
	}, t), $(e, {
		getElement: (e) => Ha(e.root.ownerDocument.querySelectorAll("[data-select-option]"), Q(e, "text")),
		id: "select.option",
		selector: "[data-select-option]"
	}, t), $(e, {
		getElement: (e) => Z(e, `[data-header-row="${Q(e, "row")}"][data-header-col="${Q(e, "col")}"]`),
		id: "dialog.header-cell",
		selector: "$dialog [data-header-row=\"${row}\"][data-header-col=\"${col}\"]"
	}, t), $(e, {
		getElement: (e) => Z(e, "[data-table-structure]"),
		id: "dialog.table-structure",
		selector: "$dialog [data-table-structure]"
	}, t), $(e, {
		getElement: (e) => Z(e, `[data-table-column-button="${Number(Q(e, "index")) + 1 - 1}"]`),
		id: "dialog.column-button",
		selector: "$dialog [data-table-column-button=\"${index}\"]"
	}, t);
	for (let n of ["open-column", "subpage-back"]) {
		let r = `[data-part="${n}"]`;
		$(e, {
			getElement: (e) => Z(e, r),
			id: `dialog.${n}`,
			selector: `$dialog ${r}`
		}, t);
	}
	return $(e, {
		getElement: (e) => Z(e, "[data-part=\"column-binding\"] input"),
		id: "dialog.field-table-input",
		selector: "$dialog [data-part=\"column-binding\"] input"
	}, t), $(e, {
		getElement: (e) => Z(e, `button[title="${Q(e, "title")}"]`),
		id: "dialog.collection",
		selector: "$dialog button[title=\"${title}\"]"
	}, t), () => {
		for (let e of t.reverse()) e();
	};
}
var qa = /* @__PURE__ */ e({
	EditorContextKey: () => Ja,
	createEditorRuntime: () => Ya
}), Ja = Symbol("editor-context");
function Ya(e = {}, t) {
	let n = h() ? void 0 : Tt(), r = Bt(), i = new nn(), a = e.errors ?? je(), o = new sr(), c = new za(), l = new Qr(e.persistPreferences ? e.preferenceStorage ?? Zr() : void 0), u, d;
	try {
		let n = s({
			...e,
			builtinElements: le
		}), f = Ia({
			...e,
			...n,
			errors: a,
			persistPreferences: !0,
			preferenceStorage: l,
			storage: e.storage ?? !1
		})(r);
		Yr(f, n.elements), qr(f, a), hn(f), f.config.configure(e);
		let p = E(() => f.config.data.rendering.imageLoadTimeoutMs);
		d = p;
		let m = !1, h = {
			classPrefix: de(e.classPrefix),
			commands: new on(() => h, i),
			dispose() {
				m ||= (Je(h), h.plugins.close(), p.dispose(), i.offAll(), Vt(r), !0);
			},
			elements: n.elements,
			errors: a,
			events: i,
			extensions: o,
			getSelection() {
				return {
					bounds: f.selection.bounds,
					ids: [...f.selection.ids],
					nodes: f.selection.nodes,
					primary: f.selection.primary,
					targetIds: [...f.selection.targetIds]
				};
			},
			guides: c,
			output: p,
			parsers: n.parsers,
			plugins: new Fr(() => h, e.pluginPolicy),
			preferences: l,
			store() {
				if (m) throw Error("Designer has been disposed");
				return f;
			},
			templateLibrary: new Ra(),
			get use() {
				return h.plugins.use.bind(h.plugins);
			},
			get zIndex() {
				return f.zIndex;
			}
		};
		u = h;
		let g = Ka(h), _ = h.dispose;
		return h.dispose = () => {
			g(), _?.();
		}, ar(h), t?.(h), h;
	} catch (e) {
		throw u ? u.dispose?.() : (d?.dispose(), i.offAll(), Vt(r)), e;
	} finally {
		wt(n);
	}
}
export { Da as $, Dn as A, Tr as B, Zr as C, ar as D, sn as E, ur as F, wr as G, Ra as H, Sr as I, rr as J, Cn as K, En as L, vr as M, xr as N, on as O, ui as P, br as Q, Er as R, Zn as S, oi as T, zr as U, mr as V, yr as W, _r as X, mn as Y, dr as Z, qa as _, Xr as a, ht as at, Fr as b, Qn as c, mt as ct, Ka as d, On as et, Ur as f, ln as g, cr as h, Ya as i, yt as it, Dr as j, sr as k, Qr as l, vt as lt, Wr as m, un as n, Oa as nt, ti as o, bt as ot, La as p, Cr as q, za as r, Ja as rt, tn as s, pt as st, lr as t, Na as tt, an as u, xt as ut, Jr as v, er as w, $r as x, Pa as y, Tn as z };
