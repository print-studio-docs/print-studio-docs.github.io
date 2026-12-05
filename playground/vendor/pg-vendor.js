import { $ as e, $r as t, Ar as n, Bi as r, Bn as i, Bt as a, Ei as o, Ft as s, J as c, Kn as l, Kr as u, Li as d, Lt as f, Mi as p, Mt as ee, Ni as m, Oi as h, P as g, Pi as _, Pn as v, Pt as te, Qn as ne, Ri as y, Rn as b, Rt as re, T as ie, Tr as ae, Un as oe, Ut as se, Va as ce, Vr as x, Wt as le, Xn as ue, Yt as de, a as fe, b as pe, bi as S, c as C, ci as me, dr as w, er as he, et as ge, ft as _e, h as T, it as ve, j as ye, jt as E, ki as be, lr as xe, nr as Se, nt as Ce, p as we, qt as Te, rt as Ee, st as D, tn as De, v as O, vr as Oe, xn as k, z as ke, zi as A } from "./types-BllerVV0-BepxsXZK.js";
// ../packages/print-studio/dist/es/print-renderer-D08dt7YB.js
function Ae(e) {
	let n = [...e?.printTargets ?? []];
	s(n);
	let r = ne(e), i = e?.errors ?? E(), { elements: o, parsers: c } = f({
		...e,
		builtinElements: e?.elements ? [] : u
	}), l = ee({
		config: () => r.rendering,
		elements: o,
		parsers: c
	}), d = a(() => r.rendering.imageLoadTimeoutMs), p = !1, m = te(l, d, () => {
		if (p) throw Error("Print renderer has been disposed");
	});
	async function h(e, t) {
		if (p) throw Error("Print renderer has been disposed");
		try {
			return await t();
		} catch (t) {
			throw await i.capture(t, { source: e }), t;
		}
	}
	function g(e, n, r, i) {
		return h("runtime.html", () => m.toHTML(t(e), t(n), r, i));
	}
	function _(e, n, r, i) {
		return h("runtime.pdf", () => m.toPDF(t(e), t(n), r, i));
	}
	function v(e, n, r) {
		return h("runtime.preview", () => m.preview(t(e), t(n), r));
	}
	function y(e, r, i) {
		return h("runtime.print", () => re(n, e, r, i, (n) => m.print(t(e), t(r), n)));
	}
	function b() {
		p || (p = !0, l.dispose(), d.dispose());
	}
	return {
		dispose: b,
		elements: o,
		errors: i,
		parsers: c,
		preview: v,
		print: y,
		toHTML: g,
		toPDF: _
	};
}
// ../packages/print-studio/dist/es/index.js
var je = {
	barcode: "barcode",
	customText: "text",
	emptyTable: "table",
	hline: "hline",
	html: "html",
	image: "image",
	longText: "longText",
	oval: "oval",
	qrcode: "qrcode",
	rect: "rect",
	table: "table",
	text: "text",
	vline: "vline"
}, j = S();
function M(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function N(e, t) {
	if (e && Object.hasOwn(e, t)) return e[t];
}
function P(e, t) {
	if (typeof e != "number" && (typeof e != "string" || !e.trim())) return t;
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function F(e, t = "") {
	return typeof e == "string" ? e : t;
}
function I(e) {
	return F(e.options.field).trim() || F(e.type.field).trim();
}
function L(e) {
	return `{{ ${e} }}`;
}
function Me(e) {
	let t = I(e);
	return t ? L(t) : F(e.options.title || e.type.title || e.type.data);
}
function R(e) {
	let t = e.options, n = Math.max(.01, w(P(t.width, 100)));
	return {
		height: Math.max(.01, w(P(t.height, 20))),
		locked: t.draggable === !1,
		name: F(t.title || e.type.title, e.sourceType),
		rotation: P(t.rotate, 0),
		width: n,
		x: w(P(t.left, 0)),
		y: w(P(t.top, 0))
	};
}
function z(e, t, n, r = "string") {
	let i = I(e);
	i && e.collectField(i, r, e.path);
	let a = R(e), o = x(t, {
		...a,
		props: n
	}, j);
	return o.height = a.height, o;
}
function B(e) {
	let t = e.options, n = I(e), r = F(t.title || e.type.title || e.type.data), i = n && !t.hideTitle && r ? `${r}：` : "", a = Math.max(1, P(t.fontSize, 10.5)), o = {
		fontSize: a,
		text: n ? i + L(n) : r
	};
	for (let e of [
		"fontFamily",
		"fontWeight",
		"fontStyle",
		"color",
		"textAlign",
		"textDecoration"
	]) typeof t[e] == "string" && (o[e] = t[e]);
	typeof t.backgroundColor == "string" && (o.background = t.backgroundColor), typeof t.textContentVerticalAlign == "string" && (o.verticalAlign = t.textContentVerticalAlign);
	let s = P(t.lineHeight, 0);
	return s > 0 && (o.lineHeight = s / a), t.letterSpacing !== void 0 && (o.letterSpacing = P(t.letterSpacing, 0)), e.sourceType === "longText" && e.warn("long-text-pagination", e.path, y("core.hiprint.longTextPagination")), z(e, "text", o);
}
function V(e, t) {
	let n = e.options, r = { value: Me(e) };
	if ((n.color || n.barColor) && (r.color = F(n.color || n.barColor, "#000000")), t === "barcode") {
		r.displayValue = !n.hideTitle;
		let t = F(n.barcodeMode || n.barcodeType);
		t && (r.format = t.toUpperCase()), e.warn("barcode-rendering", e.path, y("core.hiprint.barcodeRendering"));
	} else n.hideTitle || e.warn("qrcode-label", e.path, y("core.hiprint.qrCodeLabel"));
	return z(e, t, r);
}
function Ne(e) {
	let t = I(e);
	return z(e, "image", {
		fit: F(e.options.fit, "contain"),
		src: t ? L(t) : F(e.options.src || e.type.data)
	});
}
function H(e, t) {
	let n = e.options, r = {
		fill: "transparent",
		stroke: F(n.borderColor, "#000000"),
		strokeWidth: w(.75)
	};
	return (n.borderStyle === "dotted" || n.borderStyle === "dashed") && (r.dash = n.borderStyle), n.borderWidth !== void 0 && (r.strokeWidth = w(P(n.borderWidth, .75))), z(e, t, r);
}
function U(e, t) {
	let n = e.options, r = R(e), { x: i, y: a } = r, o = t ? r.height : r.width, s = {
		color: F(n.borderColor, "#000000"),
		strokeWidth: w(P(n.borderWidth, .75))
	};
	(n.borderStyle === "dotted" || n.borderStyle === "dashed") && (s.dash = n.borderStyle);
	let c = z(e, "line", s);
	return c.points = t ? [{
		x: i,
		y: a
	}, {
		x: i,
		y: a + o
	}] : [{
		x: i,
		y: a
	}, {
		x: i + o,
		y: a
	}], c.x = i, c.y = a, c.width = t ? 0 : o, c.height = t ? o : 0, c.rotation &&= (e.warn("line-rotation", e.path, y("core.hiprint.lineRotation")), 0), c;
}
var Pe = 128, Fe = 256;
function Ie(e) {
	if (e.length > Pe) return;
	let t = e.map(() => []);
	for (let [n, r] of e.entries()) {
		if (!Array.isArray(r)) return;
		let i = 0;
		for (let a of r) {
			for (; t[n][i];) i++;
			let r = M(a), o = P(r.rowspan, 1), s = P(r.colspan, 1);
			if (!Number.isInteger(o) || !Number.isInteger(s) || o < 1 || s < 1 || n + o > e.length || i + s > Fe) return;
			let c = {
				col: i,
				colspan: s,
				row: n,
				rowspan: o,
				source: r
			};
			for (let e = n; e < n + o; e++) for (let n = i; n < i + s; n++) {
				if (t[e][n]) return;
				t[e][n] = c;
			}
			i += s;
		}
	}
	let n = t.at(-1) ?? [];
	if (!(n.some((e) => e.colspan !== 1) || t.some((e) => e.length !== n.length || Array.from(e).some((e) => e === void 0)))) return t;
}
function Le(e) {
	let t = [];
	return {
		headerMerges: t,
		headerRows: e.map((e, n) => e.map((e, r) => n !== e.row || r !== e.col ? "" : ((e.rowspan > 1 || e.colspan > 1) && t.push({
			col: r,
			colspan: e.colspan,
			row: n,
			rowspan: e.rowspan
		}), F(e.source.title))))
	};
}
function Re(e) {
	let t = e.options, n = Array.isArray(t.columns) ? t.columns : e.type.columns, r = Array.isArray(n) ? n : [], i = Ie(r), a = r.at(-1), o = i?.at(-1)?.map((e) => e.source) ?? (Array.isArray(a) ? a.slice(0, Fe).map(M) : []), s = o.filter((e) => e.checked !== !1).map((e) => {
		let t = P(e.width, 0), n = e.align === "right" || e.align === "center" ? e.align : "left";
		return {
			align: n,
			bind: F(e.field).trim(),
			bodyStyle: n === "left" ? void 0 : { align: n },
			title: F(e.title),
			width: t > 0 ? w(t) : 1,
			widthMode: t > 0 ? "fixed" : "weight"
		};
	});
	if (!s.length && Array.isArray(t.fields)) for (let e of t.fields) {
		let t = M(e);
		s.push({
			align: "left",
			bind: F(t.field).trim(),
			bodyStyle: void 0,
			title: F(t.text || t.title || t.field),
			width: 1,
			widthMode: "weight"
		});
	}
	s.length || e.warn("table-no-columns", e.path, y("core.hiprint.tableNoColumns"));
	let c = Math.max(0, Math.trunc(P(t.maxRows, 0))), l = {
		columns: s,
		headerBackground: "transparent",
		headerVisible: t.tableHeaderRepeat !== "none",
		pagination: {
			crossPage: !0,
			fillEmptyRows: !!t.autoCompletion,
			fixedRows: c > 0,
			positionMode: "fixed",
			repeatHeader: t.tableHeaderRepeat !== "first" && t.tableHeaderRepeat !== "none",
			rowsPerPage: c
		},
		rows: []
	};
	i ? r.length > 1 && o.every((e) => e.checked !== !1) ? Object.assign(l, Le(i)) : r.length > 1 && e.warn("table-multilevel-header", `${e.path}.options.columns`, y("core.hiprint.tableMultilevelHeader")) : e.warn("table-invalid-header", `${e.path}.options.columns`, y("core.hiprint.tableInvalidHeader")), t.fontSize !== void 0 && (l.fontSize = P(t.fontSize, 9)), typeof t.fontFamily == "string" && (l.fontFamily = t.fontFamily), t.tableBodyRowHeight !== void 0 && (l.minRowHeightMm = w(P(t.tableBodyRowHeight, 0)));
	let u = z(e, "table", l, "array"), d = I(e);
	if (d) {
		u.bindings = { rows: d };
		for (let t of s) t.bind && e.collectField(`${d}[0].${t.bind}`, "string", e.path);
	}
	return e.warn("table-layout", e.path, y("core.hiprint.tableLayout")), u;
}
var ze = {
	barcode: (e) => V(e, "barcode"),
	hline: (e) => U(e, !1),
	image: Ne,
	longText: B,
	oval: (e) => H(e, "ellipse"),
	qrcode: (e) => V(e, "qrcode"),
	rect: (e) => H(e, "rect"),
	table: Re,
	text: (e) => {
		let t = F(e.options.textType, "text");
		return t === "barcode" || t === "qrcode" ? V(e, t) : (t !== "text" && e.warn("unsupported-text-type", e.path, y("core.hiprint.unsupportedTextType", { type: t })), B(e));
	},
	vline: (e) => U(e, !0)
}, Be = /* @__PURE__ */ new Set(/* @__PURE__ */ "backgroundImage.barAutoWidth.barTextMode.barWidth.borderBottom.borderLeft.borderRadius.borderRight.borderTop.content.contentPaddingBottom.contentPaddingLeft.contentPaddingRight.contentPaddingTop.dataType.evenPaperFooter.firstPaperFooter.fixed.footerFormatter.format.formatter.gridColumns.gridColumnsDirection.groupFields.groupFieldsFormatter.groupFooterFormatter.groupFormatter.lastPaperFooter.leftOffset.oddPaperFooter.orient.pageBreak.panelLayoutOptions.panelPaperRule.qrCodeLevel.rotate.rowsColumnsMerge.rowsColumnsMergeClean.rowStyler.scale.showInPage.style.styler.tableFooterRepeat.tableHeaderRowHeight.tableSummary.tableTextType.textContentWrap.topOffset.transform.unShowInPage.upperCase.watermark.watermarkOptions.zIndex".split("."));
function Ve(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	function i(e, t, a) {
		if (e && typeof e == "object") {
			if (a >= 64 || r.has(e)) n("unsupported-behavior", t, y("core.hiprint.skippedConfig"));
			else {
				if (r.add(e), Array.isArray(e)) e.forEach((e, n) => i(e, `${t}[${n}]`, a + 1));
				else for (let [r, o] of Object.entries(e)) {
					let e = `${t}.${r}`;
					typeof o == "function" || Be.has(r) && o != null && o !== "" && o !== !1 && o !== 0 ? n("unsupported-behavior", e, y("core.hiprint.unsupportedBehavior", { property: r })) : i(o, e, a + 1);
				}
				r.delete(e);
			}
		}
	}
	i(e, t, 0);
}
function He(e, t) {
	return e === t ? e : e === "array" || t === "array" ? "array" : e === "object" || t === "object" ? "object" : t;
}
function Ue(e) {
	let t = /* @__PURE__ */ new Map();
	function n(n, r, i) {
		if (n.startsWith("$document.") || n === "$index") return;
		let a = oe(n);
		if (!a.length || !be(a[0]) || /[{}|]/.test(n)) {
			e("invalid-field-path", i, y("core.hiprint.invalidFieldPath", { field: n }));
			return;
		}
		let o;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], i = a[e + 1], s = r;
			i !== void 0 && (s = "object", /^\d+$/.test(i) && (s = "array", e++));
			let c = o ? o.children?.find((e) => e.name === n) : t.get(n);
			c ? c.type = He(c.type, s) : (c = {
				name: n,
				type: s
			}, o ? (o.children ??= [], o.children.push(c)) : t.set(n, c)), o = c;
		}
	}
	function r() {
		return Array.from(t, ([e, t]) => ({
			key: e,
			label: e,
			schema: t.children,
			type: t.type
		}));
	}
	return {
		add: n,
		toDataSources: r
	};
}
function We(e, t, n, r) {
	if (e.paperNumberDisabled) return;
	let i = (F(e.paperNumberFormat) || "${paperNo}-${paperCount}").replace(/\$\{([^}]+)\}/g, (e, t) => t === "paperNo" ? L("$document.pageNumber") : t === "paperCount" ? L("$document.pageCount") : (r("page-number-format", `${n}.paperNumberFormat`, y("core.hiprint.pageNumberFormat", { variable: e })), e)), a = P(e.paperNumberLeft, 0) || Math.trunc(t.width / .35277777777777775 - 30), o = P(e.paperNumberTop, 0) || Math.trunc(t.height / .35277777777777775 - 22), s = x("text", {
		height: w(14),
		name: y("core.hiprint.pageNumberName"),
		props: {
			fontSize: 9,
			text: i
		},
		width: w(100),
		x: w(a),
		y: w(o)
	}, j);
	return r("page-number-pagination", n, y("core.hiprint.pageNumberPagination")), s;
}
function Ge(e, t, n, r, i) {
	let a = M(e), o = F(a.tid), s = M(a.printElementType), c = o.startsWith("defaultModule.") ? N(je, o.slice(14)) : void 0, l = N(n, o), u = {
		...c ? { type: c } : {},
		...M(l),
		...s
	};
	l && Ve(l, `${t}.provider`, r);
	let d = F(u.type), f = N(ze, d);
	if (!f) r("unsupported-element", t, y("core.hiprint.unsupportedElement", { type: d || o || y("core.hiprint.missingType") }));
	else return f({
		collectField: i,
		options: {
			...M(u.options),
			...M(a.options)
		},
		path: t,
		sourceType: d,
		type: u,
		warn: r
	});
}
function Ke(e, t, n, r, i) {
	return e.map((e, a) => {
		let o = M(e), s = `panels[${a}]`, c = P(o.width, 0), l = P(o.height, 0);
		if (c <= 0 || l <= 0) throw new k(y("core.hiprint.invalidPanel", { path: s }), { code: "hiprint.invalid-panel" });
		let u = _(c, l, F(o.name) || y("core.hiprint.panelName", { number: a + 1 }));
		u.templateId = p, Ve(o, s, r), r("panel-pagination", s, y("core.hiprint.panelPagination")), o.fontFamily && r("panel-font", `${s}.fontFamily`, y("core.hiprint.panelFont"));
		let d = We(o, u, s, r);
		if (d) {
			let e = de(y("core.hiprint.pageTemplateName", { name: u.name }), u);
			e.page.elements.push(d), u.templateId = e.id, t.push(e);
		}
		return Array.isArray(o.printElements) ? (o.printElements.forEach((e, t) => {
			let a = Ge(e, `${s}.printElements[${t}]`, n.types, r, i);
			a && u.elements.push(a);
		}), u) : (r("missing-elements", `${s}.printElements`, y("core.hiprint.missingElements")), u);
	});
}
function qe(e, t = {}) {
	let n = e;
	if (typeof e == "string") try {
		n = JSON.parse(e);
	} catch {
		throw new k(y("core.hiprint.invalidJson"), { code: "hiprint.invalid-json" });
	}
	let r = M(n);
	if (!Array.isArray(r.panels) || r.panels.length === 0) throw new k(y("core.hiprint.invalidTemplate"), { code: "hiprint.invalid-template" });
	let i = [];
	function a(e, t, n) {
		i.push({
			code: e,
			message: n,
			path: t
		});
	}
	let o = Ue(a), s = [], c = Ke(r.panels, s, t, a, o.add);
	return {
		document: {
			dataSources: o.toDataSources(),
			name: t.name || y("core.hiprint.importedName"),
			pages: c,
			templates: s,
			version: "1.0"
		},
		warnings: i
	};
}
function Je(e) {
	let t = !1, n;
	function r(t) {
		e.onError(t, "preview");
	}
	async function i() {
		try {
			let { createDesignerFrame: i } = await import("./host-BQGngxCo-B5G49YOF.js").then((e) => e.n);
			if (t) return;
			let a = i(e.container, {
				onDispose: () => {},
				onError: r,
				preview: {
					dialog: e.dialog,
					source: {
						capture: r,
						close: e.onClose,
						name: e.name,
						async render(t, { signal: n }) {
							return {
								html: await e.load(n),
								warnings: []
							};
						},
						request: {},
						revision: 0,
						showPrintData: !1
					},
					themeMode: e.themeMode
				}
			});
			t ? a() : n = a;
		} catch (n) {
			t || e.onError(n, "mount");
		}
	}
	return i(), () => {
		t = !0;
		let e = n;
		n = void 0, e?.();
	};
}
function Ye(e, t = {}) {
	if (t.studio) return fe(t.studio, e, t);
	let n = C({
		...t,
		createDocument: t.createDocument ?? (t.presets ? () => c(t.presets) : void 0)
	});
	try {
		return fe(n, e, t, n.dispose);
	} catch (e) {
		throw n.dispose(), e;
	}
}
function Xe(e) {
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
function Ze(e) {
	let t = e.fetcher ?? ((e, t) => fetch(e, t));
	function n(e, t) {
		return new k(y("designer.templateLibrary.remoteFailed", { url: e }), {
			cause: t,
			code: "template-library.remote-failed"
		});
	}
	async function r(r) {
		try {
			let n = await t(r, { headers: e.headers });
			if (!n.ok) throw Error(`HTTP ${n.status}`);
			return await n.json();
		} catch (e) {
			throw n(r, e);
		}
	}
	function i(t) {
		return {
			category: t.category,
			description: t.description,
			id: t.id,
			async load() {
				if (t.document) return t.document;
				if (!t.url) throw n(t.id);
				let i = new URL(e.manifestUrl, location.href);
				return await r(new URL(t.url, i).href);
			},
			name: t.name
		};
	}
	return {
		id: e.id,
		async list() {
			let t = await r(e.manifestUrl);
			if (!Array.isArray(t?.templates)) throw n(e.manifestUrl);
			return t.templates.map(i);
		},
		title: e.title
	};
}
function W() {
	let e = /* #__PURE__ */ Object.assign({});
	return async function(t) {
		if (!O(t)) throw Error(`Invalid locale: ${t}`);
		if (t === "zh-CN") return T([r]);
		let n = `../translations/${t}/`, i = await Promise.all(Object.entries(e).filter(([e]) => e.startsWith(n)).map(async ([e, t]) => {
			let r = await t();
			if (!D(r.default)) throw Error(`Invalid translations: ${e}`);
			return { [e.slice(n.length, -5)]: r.default };
		}));
		return T(i);
	};
}
function Qe(e) {
	return async function(t) {
		if (!O(t)) throw Error(`Invalid locale: ${t}`);
		let n = await e(t);
		if (!D(n)) throw Error(`Invalid remote translations: ${t}`);
		return n;
	};
}
var G, K, $e = [W()], q = 0, J = /* @__PURE__ */ new Set([A]), Y = /* @__PURE__ */ new Map(), X = /* @__PURE__ */ new Map([[A, r]]), Z = [];
function et(e, t) {
	return T([t, ...Z.flatMap((t) => t[e] ? [t[e]] : [])]);
}
function Q(t) {
	for (let n of t) {
		let t = X.get(n) ?? (n === "zh-CN" ? r : {});
		d.global.setLocaleMessage(n, e(n, et(n, t)));
	}
}
function tt(e) {
	"storage" in e && (G = e.storage), "onError" in e && (K = e.onError), "loaders" in e && (q++, $e = e.loaders ? [...e.loaders] : [W()], J.clear(), Y.clear(), e.loaders || (X.set(A, r), Q([A]), J.add(A)));
}
function nt(e) {
	let t = Object.entries(e), n = {};
	for (let [e, r] of t) {
		if (!O(e) || !D(r)) throw Error(`Invalid locale messages: ${e}`);
		n[e] = T([r]);
	}
	Z.push(n);
	let r = Object.keys(n);
	Q(r);
	let i = !0;
	return () => {
		i && (i = !1, Z.splice(Z.indexOf(n), 1), Q(r));
	};
}
function rt(e, t) {
	if (t) for (let n of e) t(n);
	else {
		if (e.length === 1) throw e[0];
		if (e.length > 1) throw AggregateError(e, "Locale operation failed");
	}
}
function it(e) {
	let t = Y.get(e);
	if (t) return t;
	let n = Promise.allSettled($e.map(async (t) => {
		let n = await t(e);
		if (!D(n)) throw Error(`Invalid translations: ${e}`);
		return n;
	})).then((e) => {
		let t = [], n = [];
		for (let r of e) r.status === "fulfilled" ? t.push(r.value) : n.push(r.reason);
		return {
			failures: n,
			messages: T(t)
		};
	}).finally(() => {
		Y.get(e) === n && Y.delete(e);
	});
	return Y.set(e, n), n;
}
async function $(t, n = {
	onError: K,
	storage: G
}) {
	let i = ++q, a = t, o = !0, s = [];
	try {
		if (!O(t)) throw Error(`Invalid locale: ${t}`);
		if (!J.has(t) || !g(d.global.getLocaleMessage(t))) {
			J.delete(t);
			let n = await it(t);
			if (i !== q) return !1;
			let a = t === "zh-CN" ? T([r, n.messages]) : n.messages, o = e(t, et(t, a));
			if (!g(o)) throw n.failures.length === 1 ? n.failures[0] : n.failures.length > 1 ? AggregateError(n.failures, `Failed to load locale: ${t}`) : Error(`No locale messages found for ${t}`);
			X.set(t, a), d.global.setLocaleMessage(t, o), s.push(...n.failures), n.failures.length === 0 && J.add(t);
		}
	} catch (e) {
		if (i !== q) return !1;
		a = A, o = !1, s.push(e);
	}
	if (i !== q) return !1;
	d.global.locale.value = a;
	try {
		n.storage?.set(a);
	} catch (e) {
		s.push(e);
	}
	return await ce(), rt(s, n.onError), o;
}
function at(e) {
	return $(e);
}
async function ot(e = A) {
	let t = {
		onError: K,
		storage: G
	}, n;
	try {
		n = t.storage?.get();
	} catch (e) {
		rt([e], t.onError);
	}
	return $(O(n) ? n : e, t);
}
export { se as DEFAULT_CLASS_PREFIX, he as DEFAULT_IMAGE_LOAD_TIMEOUT_MS, A as DEFAULT_LOCALE, o as DOCUMENT_VERSION, k as DesignerException, h as ElementRegistry, n as INITIAL_PARSER_VERSION, me as PAGE_PRESETS, ye as PLUGIN_API_VERSION, ae as SCHEMA_FIELD_TYPES, Ye as attachDesigner, Je as attachPrintPreview, xe as buildSampleInput, u as builtinElements, tt as configureAppI18n, qe as convertHiprintTemplate, le as createBem, S as createBuiltinElementRegistry, C as createDesigner, x as createElement, E as createErrorRuntime, W as createLocalLocaleLoader, we as createLocalPreferenceStorage, _ as createPage, ie as createPluginLocale, Ae as createPrinter, Qe as createRemoteLocaleLoader, Ze as createRemoteTemplateProvider, Xe as createSandboxedPlugin, l as createSeedDocument, de as createTemplate, De as defineElement, Ce as definePlugin, ue as deserializeDocument, b as elementRegistry, ve as getDesignerContext, Te as imageToDataUrl, ke as installBrowserErrors, ge as installBuiltinCommands, Ee as installVueErrors, pe as loadBuiltinDocument, Se as loadImageElement, i as penElement, m as penPointToPage, Oe as readPenPath, nt as registerLocaleMessages, _e as registerPluginLocale, v as resolveDocumentTemplate, ot as restoreLocale, at as setLocale, y as trans };
