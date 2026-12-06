import { $r as e, Ar as t, F as n, Fi as r, Ft as i, H as a, Ht as o, Ii as s, J as c, Jt as l, Kr as u, L as d, Li as f, Mi as p, Pt as m, Ri as h, Rt as ee, S as g, Tn as _, Vt as te, Wn as v, Wt as ne, X as y, Xn as b, Z as x, _ as re, a as S, at as ie, b as ae, bi as C, br as oe, er as w, et as T, fr as E, h as se, ht as ce, ii as le, ir as ue, jr as de, jt as fe, mt as D, ot as O, q as pe, qt as k, rn as A, rt as j, st as M, t as N, un as P, z as F, za as I, zn as L, zt as R } from "./types-B8tu2Vnx-DanZ2vha.js";
// ../packages/print-studio/dist/es/print-renderer-BlCYSP47.js
function z(t) {
	let n = [...t?.printTargets ?? []];
	R(n);
	let r = w(t), a = t?.errors ?? m(), { elements: s, parsers: c } = te({
		builtinElements: t?.elements ? [] : C,
		...t
	}), l = i({
		config: () => r.rendering,
		elements: s,
		parsers: c
	}), u = ne(() => r.rendering.imageLoadTimeoutMs), d = !1;
	function f() {
		if (d) throw Error("Print renderer has been disposed");
	}
	let p = ee(l, u, f);
	async function h(e, t) {
		f();
		try {
			return await t();
		} catch (t) {
			throw await a.capture(t, { source: e }), t;
		}
	}
	function g(t, n, r, i) {
		return h("runtime.html", () => p.toHTML(e(t), e(n), r, i));
	}
	function _(t, n, r, i) {
		return h("runtime.pdf", () => p.toPDF(e(t), e(n), r, i));
	}
	function v(t, n, r) {
		return h("runtime.preview", () => p.preview(e(t), e(n), r));
	}
	function y(t, r, i) {
		return h("runtime.print", () => o(n, t, r, i, (n) => p.print(e(t), e(r), n)));
	}
	function b() {
		d || (d = !0, l.dispose(), u.dispose());
	}
	return {
		dispose: b,
		document: {
			getSampleInput(t) {
				return f(), e(E(t));
			},
			normalize(t) {
				f();
				try {
					return P(e(t), s);
				} catch (e) {
					throw a.capture(e, { source: "runtime.document.normalize" }), e;
				}
			},
			resolveTemplate(t, n, r) {
				return f(), e(L(t, n, r));
			}
		},
		elements: s,
		errors: a,
		parsers: c,
		preview: v,
		print: y,
		toHTML: g,
		toPDF: _
	};
}
// ../packages/print-studio/dist/es/index.js
function B(e, t = {}) {
	if (t.studio) return O(t.studio, e, t);
	let n = fe(e), r;
	try {
		return r = S({
			...t,
			createDocument: t.createDocument ?? (t.presets ? () => g(t.presets) : void 0)
		}), O(r, e, t, r.dispose, n);
	} catch (e) {
		throw n(), r?.dispose(), e;
	}
}
function me(e) {
	let t = new URL(e.url, globalThis.location?.href);
	if (t.protocol !== "https:" && t.protocol !== "http:") throw Error("Sandbox plugins require an HTTP module URL");
	return {
		manifest: e.manifest,
		async setup(n) {
			let r = document.createElement("iframe");
			r.hidden = !0, r.sandbox.add("allow-scripts"), r.referrerPolicy = "no-referrer";
			let i = new MessageChannel(), a = /* @__PURE__ */ new Map(), o = 0, s = () => {}, c = () => {}, l = new Promise((e, t) => {
				s = e, c = t;
			}), u = setTimeout(() => c(/* @__PURE__ */ Error(`Sandbox plugin timed out: ${n.pluginId}`)), e.timeoutMs ?? 1e4);
			n.onDispose(() => {
				clearTimeout(u), c(new DOMException("Plugin unloaded", "AbortError"));
				for (let e of a.values()) e.reject(new DOMException("Plugin unloaded", "AbortError"));
				a.clear(), i.port1.close(), r.remove();
			});
			function d(e, t, n) {
				i.port1.postMessage({
					error: n ? String(n) : void 0,
					id: e,
					type: "reply",
					value: t
				});
			}
			function f(e, t) {
				let n = String(++o);
				return new Promise((r, o) => {
					a.set(n, {
						reject: o,
						resolve: r
					}), i.port1.postMessage({
						args: t,
						command: e,
						id: n,
						type: "invoke"
					});
				});
			}
			i.port1.onmessage = (e) => {
				let t = e.data;
				if (!t || typeof t != "object" || !("type" in t)) return;
				if (t.type === "ready") {
					clearTimeout(u), s();
					return;
				}
				if (t.type === "failed") {
					c(/* @__PURE__ */ Error("Sandbox module failed to load"));
					return;
				}
				if (!("id" in t) || typeof t.id != "string") return;
				let r = t.id;
				if (t.type === "result") {
					let e = a.get(r);
					a.delete(r), "error" in t && t.error ? e?.reject(Error(String(t.error))) : e?.resolve("value" in t ? t.value : void 0);
				} else try {
					if (t.type === "command" && "command" in t && typeof t.command == "string" && "title" in t && typeof t.title == "string") {
						let e = t.command;
						n.commands.register({
							id: e,
							run: (t, ...n) => f(e, n),
							title: t.title
						}), d(r);
					} else if (t.type === "document:get") d(r, n.document.getDocument());
					else if (t.type === "execute" && "command" in t && typeof t.command == "string") {
						let e = "args" in t && Array.isArray(t.args) ? t.args : [];
						n.commands.execute(t.command, ...e).then((e) => d(r, e), (e) => d(r, void 0, e));
					} else throw Error("Unsupported sandbox request");
				} catch (e) {
					d(r, void 0, e), c(e), n.errors.capture(e, { source: "plugin.sandbox" });
				}
			}, r.srcdoc = "<!doctype html><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' http: https:; connect-src 'none'; img-src 'none'; style-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'\"><script>\n        addEventListener('message', async function connect(event) {\n          if (!event.ports[0]) {\n            return;\n          }\n          removeEventListener('message', connect);\n          const port = event.ports[0];\n          const calls = new Map();\n          const commands = new Map();\n          let sequence = 0;\n\n          function request(type, data = {}) {\n            const id = String(++sequence);\n            return new Promise((resolve, reject) => {\n              calls.set(id, { resolve, reject });\n              port.postMessage({ type, id, ...data });\n            });\n          }\n\n          port.onmessage = async ({ data }) => {\n            if (data.type === 'reply') {\n              const call = calls.get(data.id);\n              calls.delete(data.id);\n              if (data.error) {\n                call?.reject(new Error(data.error));\n              } else {\n                call?.resolve(data.value);\n              }\n            }\n            if (data.type === 'invoke') {\n              try {\n                const value = await commands.get(data.command)?.(...data.args);\n                port.postMessage({ type: 'result', id: data.id, value });\n              } catch (error) {\n                port.postMessage({\n                  type: 'result',\n                  id: data.id,\n                  error: String(error)\n                });\n              }\n            }\n          };\n\n          const api = Object.freeze({\n            commands: Object.freeze({\n              async register(definition) {\n                commands.set(definition.id, definition.run);\n                await request('command', {\n                  command: definition.id,\n                  title: definition.title\n                });\n              },\n              execute(command, ...args) {\n                return request('execute', { command, args });\n              }\n            }),\n            document: Object.freeze({\n              getDocument() {\n                return request('document:get');\n              }\n            }),\n          });\n\n          try {\n            const module = await import(event.data.url);\n            await (module.default ?? module.setup)(api);\n            port.postMessage({ type: 'ready' });\n          } catch (error) {\n            port.postMessage({ type: 'failed', error: String(error) });\n          }\n        });<\/script>", r.addEventListener("load", () => {
				r.contentWindow?.postMessage({ url: t.href }, "*", [i.port2]);
			}, { once: !0 }), document.body.appendChild(r), await l;
		}
	};
}
function V() {
	let e = /* #__PURE__ */ Object.assign({});
	return async function(t) {
		if (!N(t)) throw Error(`Invalid locale: ${t}`);
		if (t === "zh-CN") return D([h]);
		let n = `../translations/${t}/`, r = await Promise.all(Object.entries(e).filter(([e]) => e.startsWith(n)).map(async ([e, t]) => {
			let r = await t();
			if (!y(r.default)) throw Error(`Invalid translations: ${e}`);
			return { [e.slice(n.length, -5)]: r.default };
		}));
		return D(r);
	};
}
function he(e) {
	return async function(t) {
		if (!N(t)) throw Error(`Invalid locale: ${t}`);
		let n = await e(t);
		if (!y(n)) throw Error(`Invalid remote translations: ${t}`);
		return n;
	};
}
var H, U, W = [V()], G = 0, K = /* @__PURE__ */ new Set([f]), q = /* @__PURE__ */ new Map(), J = /* @__PURE__ */ new Map([[f, h]]), Y = [];
function X(e, t) {
	return D([t, ...Y.flatMap((t) => t[e] ? [t[e]] : [])]);
}
function Z(e) {
	for (let t of e) {
		let e = J.get(t) ?? (t === "zh-CN" ? h : {});
		r.global.setLocaleMessage(t, j(t, X(t, e)));
	}
}
function ge(e) {
	"storage" in e && (H = e.storage), "onError" in e && (U = e.onError), "loaders" in e && (G++, W = e.loaders ? [...e.loaders] : [V()], K.clear(), q.clear(), e.loaders || (J.set(f, h), Z([f]), K.add(f)));
}
function _e(e) {
	let t = Object.entries(e), n = {};
	for (let [e, r] of t) {
		if (!N(e) || !y(r)) throw Error(`Invalid locale messages: ${e}`);
		n[e] = D([r]);
	}
	Y.push(n);
	let r = Object.keys(n);
	Z(r);
	let i = !0;
	return () => {
		i && (i = !1, Y.splice(Y.indexOf(n), 1), Z(r));
	};
}
function Q(e, t) {
	if (t) for (let n of e) t(n);
	else {
		if (e.length === 1) throw e[0];
		if (e.length > 1) throw AggregateError(e, "Locale operation failed");
	}
}
function ve(e) {
	let t = q.get(e);
	if (t) return t;
	let n = Promise.allSettled(W.map(async (t) => {
		let n = await t(e);
		if (!y(n)) throw Error(`Invalid translations: ${e}`);
		return n;
	})).then((e) => {
		let t = [], n = [];
		for (let r of e) r.status === "fulfilled" ? t.push(r.value) : n.push(r.reason);
		return {
			failures: n,
			messages: D(t)
		};
	}).finally(() => {
		q.get(e) === n && q.delete(e);
	});
	return q.set(e, n), n;
}
async function $(e, t = {
	onError: U,
	storage: H
}) {
	let n = ++G, i = e, a = !0, o = [];
	try {
		if (!N(e)) throw Error(`Invalid locale: ${e}`);
		if (!K.has(e) || !M(r.global.getLocaleMessage(e))) {
			K.delete(e);
			let t = await ve(e);
			if (n !== G) return !1;
			let i = e === "zh-CN" ? D([h, t.messages]) : t.messages, a = j(e, X(e, i));
			if (!M(a)) throw t.failures.length === 1 ? t.failures[0] : t.failures.length > 1 ? AggregateError(t.failures, `Failed to load locale: ${e}`) : Error(`No locale messages found for ${e}`);
			J.set(e, i), r.global.setLocaleMessage(e, a), o.push(...t.failures), t.failures.length === 0 && K.add(e);
		}
	} catch (e) {
		if (n !== G) return !1;
		i = f, a = !1, o.push(e);
	}
	if (n !== G) return !1;
	r.global.locale.value = i;
	try {
		t.storage?.set(i);
	} catch (e) {
		o.push(e);
	}
	return await I(), Q(o, t.onError), a;
}
function ye(e) {
	return $(e);
}
async function be(e = f) {
	let t = {
		onError: U,
		storage: H
	}, n;
	try {
		n = t.storage?.get();
	} catch (e) {
		Q([e], t.onError);
	}
	return $(N(n) ? n : e, t);
}
export { k as DEFAULT_CLASS_PREFIX, ue as DEFAULT_IMAGE_LOAD_TIMEOUT_MS, f as DEFAULT_LOCALE, _ as DesignerException, de as INITIAL_PARSER_VERSION, a as PLUGIN_API_VERSION, B as attachDesigner, x as attachPrintPreview, C as builtinElements, ge as configureAppI18n, d as convertHiprintTemplate, l as createBem, b as createBlankDocument, S as createDesigner, m as createErrorRuntime, V as createLocalLocaleLoader, se as createLocalPreferenceStorage, pe as createPluginLocale, z as createPrinter, he as createRemoteLocaleLoader, ce as createRemoteTemplateProvider, me as createSandboxedPlugin, A as defineElement, re as definePlugin, F as getDesignerContext, t as inferSourceSchema, ie as installBrowserErrors, ae as installBuiltinCommands, T as installVueErrors, n as loadBuiltinDocument, v as penElement, p as penPointToPage, oe as readPenPath, _e as registerLocaleMessages, c as registerPluginLocale, be as restoreLocale, ye as setLocale, le as tableElement, u as textElement, s as trans };
