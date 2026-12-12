import { Dr as e, Ha as t, N as n, Os as r, Xo as i, c as a, o, qt as s, yr as c } from "./editor-view-B25fZVOj-CugWohfN.js";
// ../packages/print-studio/dist/es/mount-container-DN0Ey4k9.js
var l = 1200, u = 360, d = "(prefers-reduced-motion: reduce)";
function f(e) {
	return h(e, (e) => {
		let t, n = requestAnimationFrame(() => {
			t = setTimeout(e, 0);
		});
		return () => {
			t === void 0 ? cancelAnimationFrame(n) : clearTimeout(t);
		};
	});
}
async function p(e, t, n) {
	let r = l - (performance.now() - t);
	if (r > 0 && await h(n, (e) => {
		let t = setTimeout(e, r);
		return () => clearTimeout(t);
	}), !n.aborted) {
		e.inert = !0;
		try {
			window.matchMedia(d).matches || await m(e, n);
		} catch (t) {
			throw e.inert = !1, t;
		}
	}
}
async function m(e, t) {
	let n = e.animate([{ opacity: 1 }, { opacity: 0 }], {
		duration: u,
		easing: "ease-in-out",
		fill: "forwards"
	});
	t.addEventListener("abort", r, { once: !0 });
	try {
		await n.finished, t.aborted || (e.style.opacity = "0");
	} catch (e) {
		if (!t.aborted) throw e;
	} finally {
		t.removeEventListener("abort", r), t.aborted || r();
	}
	function r() {
		n.cancel();
	}
}
function h(e, t) {
	return e.aborted ? Promise.resolve() : new Promise((n) => {
		let r = t(i);
		e.addEventListener("abort", a, { once: !0 });
		function i() {
			e.removeEventListener("abort", a), n();
		}
		function a() {
			r(), i();
		}
	});
}
var g = "[data-component=startup-loading]{z-index:2147483647;-webkit-user-select:none;user-select:none;background:var(--color-app,var(--dark-bg-base));color:var(--color-ink,var(--dark-text-primary));place-items:center;font:14px/1.6 Segoe UI,Microsoft YaHei,sans-serif;display:grid;position:absolute;inset:0}[data-component=startup-loading__content]{width:min(400px,100% - 48px)}[data-component=startup-loading__mark]{object-fit:cover;border-radius:12px;width:48px;height:48px;display:block}[data-component=startup-loading__title]{color:inherit;letter-spacing:-.5px;margin:20px 0 28px;font-size:24px;font-weight:500}[data-component=startup-loading__status]{justify-content:space-between;gap:16px;min-height:23px;display:flex}[data-component=startup-loading__percentage]{color:var(--color-ink-dim,var(--dark-text-secondary));font-variant-numeric:tabular-nums}[data-component=startup-loading__progress]{background:var(--color-panel-2,var(--dark-bg-surface));border-radius:4px;width:100%;height:4px;margin:12px 0 16px;overflow:hidden}[data-component=startup-loading__progress-bar]{background:var(--color-accent,var(--dark-primary));border-radius:999px;height:100%;transition:width .2s cubic-bezier(.38,0,.24,1)}[data-component=startup-loading__hint]{color:var(--color-ink-dim,var(--dark-text-secondary));font-size:12px}[data-component=startup-loading__retry]{border:1px solid var(--color-edge-2,var(--dark-border-strong));background:var(--color-panel,var(--dark-bg-elevated));color:inherit;font:inherit;cursor:pointer;border-radius:4px;margin-top:16px;padding:6px 16px}@media (prefers-reduced-motion:reduce){[data-component=startup-loading__progress-bar]{transition:none}}[data-component=startup-loading][data-fullscreen=true]{position:fixed}", _ = {
	designer: 60,
	modules: 10,
	ready: 100,
	workspace: 95
};
function v(e, t) {
	let { classPrefix: n, fullscreen: r = !1, logoUrl: i, onRetry: o, translate: s } = t, c = a(n), l = y(e.ownerDocument, r, c, i), { element: u, retry: d } = l, f = b(e, u, r);
	d.addEventListener("click", p);
	function p() {
		o?.();
	}
	function m(e, t = !1) {
		let { bar: n, hint: i, logo: a, percentage: c, progress: u, status: f, title: p } = l, m = s("productName"), h = String(_[e]);
		a.alt = m, p.textContent = m, f.textContent = s(t ? "failed" : e), c.textContent = `${h}%`, c.hidden = t, u.hidden = t, u.setAttribute("aria-label", m), u.setAttribute("aria-valuenow", h), n.style.width = `${h}%`, i.textContent = s("hint"), d.textContent = s(r ? "reload" : "retry"), d.hidden = !t || !o;
	}
	function h(e) {
		d.disabled = e;
	}
	function g() {
		d.removeEventListener("click", p), f();
	}
	return {
		dispose: g,
		element: u,
		setRetryPending: h,
		update: m
	};
}
function y(e, t, n, r) {
	let i = o("startup-loading", n);
	function a(t, n) {
		let r = e.createElement(t);
		return n && (r.className = i(n), r.dataset.component = `startup-loading__${n}`), r;
	}
	let s = a("div");
	s.className = [i(), t ? i(void 0, "fullscreen") : ""].join(" "), s.dataset.component = "startup-loading", s.dataset.fullscreen = String(t), s.dataset.startupLoading = "";
	let c = a("div", "content"), l = a("img", "mark");
	l.src = r, l.draggable = !1;
	let u = a("h1", "title"), d = a("div", "status"), f = a("span");
	f.setAttribute("role", "status"), f.setAttribute("aria-live", "polite");
	let p = a("span", "percentage");
	d.append(f, p);
	let m = a("div", "progress");
	m.setAttribute("role", "progressbar"), m.setAttribute("aria-valuemin", "0"), m.setAttribute("aria-valuemax", "100");
	let h = a("div", "progress-bar");
	m.append(h);
	let g = a("div", "hint"), _ = a("button", "retry");
	return _.type = "button", c.append(l, u, d, m, g, _), s.append(c), {
		bar: h,
		element: s,
		hint: g,
		logo: l,
		percentage: p,
		progress: m,
		retry: _,
		status: f,
		title: u
	};
}
function b(e, t, r) {
	let i = e.ownerDocument, a = i.createElement("style");
	a.textContent = `${n.replaceAll(":root", "[data-component='startup-loading']")}\n${g}`, i.head.append(a);
	let o = e.style.position, s = !r && i.defaultView?.getComputedStyle(e).position === "static";
	return s && (e.style.position = "relative"), e.append(t), () => {
		t.remove(), a.remove(), s && e.style.position === "relative" && (e.style.position = o);
	};
}
function x(e, { onRetry: t, onRetryError: n = console.error, ...r }) {
	let i = performance.now(), a = new AbortController(), { signal: o } = a, s = "modules", c = !1, l = !1, u, d = v(e, {
		...r,
		onRetry: t ? g : void 0
	});
	f();
	function f() {
		d.update(s, c);
	}
	function m(e) {
		o.aborted || c || (s = e, f());
	}
	function h() {
		o.aborted || (c = !0, f());
	}
	async function g() {
		if (!(o.aborted || !c || l)) {
			l = !0, d.setRetryPending(!0);
			try {
				await t?.();
			} catch (e) {
				try {
					await n(e);
				} catch (e) {
					console.error(e);
				}
			} finally {
				l = !1, d.setRetryPending(!1);
			}
		}
	}
	function _() {
		return u ??= p(d.element, i, o), u;
	}
	function y() {
		o.aborted || (a.abort(), d.dispose());
	}
	return {
		dismiss: _,
		dispose: y,
		fail: h,
		refresh: f,
		showStage: m
	};
}
var S = /* @__PURE__ */ new WeakSet(), C = /* @__PURE__ */ new WeakMap();
function w(e) {
	let t = C.get(e);
	C.delete(e), t?.();
}
function T(e) {
	if (S.has(e)) throw Error("A designer is already mounted or starting in this container");
}
function E(e) {
	if (typeof HTMLElement > "u" || !(e instanceof HTMLElement)) throw Error("A designer requires an HTML container in a browser");
	T(e), w(e), S.add(e);
	let t = !1;
	return () => {
		t || (t = !0, S.delete(e));
	};
}
// ../packages/print-studio/dist/es/presets-JHCYTD2v.js
var D = "data:image/png;base64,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", O = class {
	#e = !1;
	#t = [];
	defer(e) {
		this.#e ? e() : this.#t.push(e);
	}
	dispose() {
		if (this.#e) return;
		this.#e = !0;
		let e = [];
		for (let t of this.#t.splice(0).reverse()) try {
			t();
		} catch (t) {
			e.push(t);
		}
		if (e.length === 1) throw e[0];
		if (e.length > 1) throw AggregateError(e, "Application cleanup failed");
	}
	rollback(e) {
		try {
			this.dispose();
		} catch (t) {
			throw AggregateError([e, t], "Application startup and cleanup failed", { cause: t });
		}
		throw e;
	}
}, k = class {
	tasks;
	constructor(e) {
		this.tasks = e;
	}
	async run(e, t) {
		for (let n of this.tasks) t.throwIfAborted(), await e(n.stage), t.throwIfAborted(), await n.run();
		t.throwIfAborted();
	}
};
function A(t, n, r) {
	let a = new O(), o = new AbortController(), { startup: s } = r, l = s?.showLoading === !1 ? void 0 : d(), u = l ? e(l.refresh) : void 0;
	function d() {
		return x(n, {
			classPrefix: r.classPrefix ?? t.classPrefix,
			fullscreen: r.standalone,
			logoUrl: D,
			onRetry: s?.onRetry,
			async onRetryError(e) {
				await t.errors.capture(e, { source: "designer.startup.retry" });
			},
			translate(e) {
				return c(e === "reload" ? "app.app.reloadButton" : `app.startup.${e}`);
			}
		});
	}
	async function p(e) {
		s?.onStageChange?.(e), l && (l.showStage(e), await f(o.signal));
	}
	function m() {
		u?.(), l?.dispose();
	}
	async function h() {
		await l?.dismiss(), m();
	}
	async function g(e) {
		let n, s = new k([
			{
				async run() {
					n = await e(), o.signal.throwIfAborted(), await n.load();
				},
				stage: "modules"
			},
			{
				run: () => n?.initialize(r, o.signal, a),
				stage: "designer"
			},
			{
				async run() {
					n?.show(!0), await i();
				},
				stage: "workspace"
			},
			{
				run: h,
				stage: "ready"
			}
		]);
		try {
			await s.run(p, o.signal);
		} catch (e) {
			if (o.signal.aborted) throw e;
			o.abort(), n?.show(!1), l?.fail();
			try {
				a.rollback(e);
			} catch (e) {
				throw await t.errors.capture(e, { source: "designer.startup" }), e;
			}
		}
	}
	function _() {
		o.abort();
		try {
			m();
		} finally {
			v();
		}
	}
	function v() {
		try {
			a.dispose();
		} catch (e) {
			t.errors.capture(e, { source: "designer.cleanup" });
		}
	}
	return {
		dispose: _,
		run: g,
		signal: o.signal
	};
}
function j(e = {}) {
	return {
		dataSources: t(e.dataSources ?? []),
		name: c("core.documentModel.defaultDocumentName"),
		pages: [r()],
		templates: [s()],
		version: "1.0"
	};
}
function M(e) {
	let n = t(e);
	return {
		name: "host:presets",
		setup(e) {
			let r = [];
			for (let i of n.dataSources ?? []) {
				let n = `preset.datasource.${i.key}`;
				r.push({
					group: "data",
					id: n,
					run() {
						e.store().dataSource.get(i.key) || e.store().dataSource.upsert(t(i));
					},
					title: i.label
				});
			}
			for (let t of n.pageTemplates ?? []) {
				let n = `preset.pageTemplate.${t.id}`;
				r.push({
					group: "page",
					id: n,
					run() {
						let n = e.store(), r = n.page.active;
						if (r) {
							let e = n.template.import(t);
							n.template.applyToPages([r.id], e.id);
						}
					},
					title: t.name
				});
			}
			return e.commands.registerScoped(r);
		}
	};
}
export { E as i, j as n, M as r, A as t };
