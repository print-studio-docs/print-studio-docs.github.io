import { C as e, F as t, M as n, V as r, X as i, Z as a, h as o, i as s, it as c, lt as l, ot as u, st as d, t as f, ut as p, w as m } from "./editor-runtime-DDZ3MGhN-DfQG4jg3.js";
import { Ai as h, B as g, F as ee, Fo as te, Ha as _, Ht as v, In as y, Kt as b, Na as x, No as ne, Oa as re, Os as ie, Ri as S, Xo as ae, Yr as oe, _n as se, a as ce, b as le, bo as ue, dt as de, et as fe, jt as pe, ln as me, m as he, mi as ge, o as _e, oa as C, ot as w, pt as ve, ua as T, va as ye, wi as E, yn as be, yr as D, zi as xe } from "./editor-view-B25fZVOj-CugWohfN.js";
import { i as Se, n as Ce, t as we } from "./presets-JHCYTD2v-DIiQ7MFA.js";
// ../packages/print-studio/dist/es/index.js
var Te = {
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
}, Ee = me();
function O(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function k(e, t) {
	if (e && Object.hasOwn(e, t)) return e[t];
}
function A(e, t) {
	if (typeof e != "number" && (typeof e != "string" || !e.trim())) return t;
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function j(e, t = "") {
	return typeof e == "string" ? e : t;
}
function M(e) {
	return j(e.options.field).trim() || j(e.type.field).trim();
}
function N(e) {
	return `{{ ${e} }}`;
}
function De(e) {
	let t = M(e);
	return t ? N(t) : j(e.options.title || e.type.title || e.type.data);
}
function P(e) {
	let t = e.options, n = Math.max(.01, S(A(t.width, 100)));
	return {
		height: Math.max(.01, S(A(t.height, 20))),
		locked: t.draggable === !1,
		name: j(t.title || e.type.title, e.sourceType),
		rotation: A(t.rotate, 0),
		width: n,
		x: S(A(t.left, 0)),
		y: S(A(t.top, 0))
	};
}
function F(e, t, n, r = "string") {
	let i = M(e);
	i && e.collectField(i, r, e.path);
	let a = P(e), o = E(t, {
		...a,
		props: n
	}, Ee);
	return o.height = a.height, o;
}
function Oe(e) {
	let t = e.options, n = M(e), r = j(t.title || e.type.title || e.type.data), i = n && !t.hideTitle && r ? `${r}：` : "", a = Math.max(1, A(t.fontSize, 10.5)), o = {
		fontSize: a,
		text: n ? i + N(n) : r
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
	let s = A(t.lineHeight, 0);
	return s > 0 && (o.lineHeight = s / a), t.letterSpacing !== void 0 && (o.letterSpacing = A(t.letterSpacing, 0)), e.sourceType === "longText" && e.warn("long-text-pagination", e.path, D("core.hiprint.longTextPagination")), F(e, "text", o);
}
function I(e, t) {
	let n = e.options, r = { value: De(e) };
	if ((n.color || n.barColor) && (r.color = j(n.color || n.barColor, "#000000")), t === "barcode") {
		r.displayValue = !n.hideTitle;
		let t = j(n.barcodeMode || n.barcodeType);
		t && (r.format = t.toUpperCase()), e.warn("barcode-rendering", e.path, D("core.hiprint.barcodeRendering"));
	} else n.hideTitle || e.warn("qrcode-label", e.path, D("core.hiprint.qrCodeLabel"));
	return F(e, t, r);
}
function ke(e) {
	let t = M(e);
	return F(e, "image", {
		fit: j(e.options.fit, "contain"),
		src: t ? N(t) : j(e.options.src || e.type.data)
	});
}
function Ae(e, t) {
	let n = e.options, r = {
		fill: "transparent",
		stroke: j(n.borderColor, "#000000"),
		strokeWidth: S(.75)
	};
	return (n.borderStyle === "dotted" || n.borderStyle === "dashed") && (r.dash = n.borderStyle), n.borderWidth !== void 0 && (r.strokeWidth = S(A(n.borderWidth, .75))), F(e, t, r);
}
function je(e, t) {
	let n = e.options, r = P(e), { x: i, y: a } = r, o = t ? r.height : r.width, s = {
		color: j(n.borderColor, "#000000"),
		strokeWidth: S(A(n.borderWidth, .75))
	};
	(n.borderStyle === "dotted" || n.borderStyle === "dashed") && (s.dash = n.borderStyle);
	let c = F(e, "line", s);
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
	}], c.x = i, c.y = a, c.width = t ? 0 : o, c.height = t ? o : 0, c.rotation &&= (e.warn("line-rotation", e.path, D("core.hiprint.lineRotation")), 0), c;
}
var Me = 128, Ne = 256;
function Pe(e) {
	if (e.length > Me) return;
	let t = e.map(() => []);
	for (let [n, r] of e.entries()) {
		if (!Array.isArray(r)) return;
		let i = 0;
		for (let a of r) {
			for (; t[n][i];) i++;
			let r = O(a), o = A(r.rowspan, 1), s = A(r.colspan, 1);
			if (!Number.isInteger(o) || !Number.isInteger(s) || o < 1 || s < 1 || n + o > e.length || i + s > Ne) return;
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
function Fe(e) {
	let t = [];
	return {
		headerMerges: t,
		headerRows: e.map((e, n) => e.map((e, r) => n !== e.row || r !== e.col ? "" : ((e.rowspan > 1 || e.colspan > 1) && t.push({
			col: r,
			colspan: e.colspan,
			row: n,
			rowspan: e.rowspan
		}), j(e.source.title))))
	};
}
function Ie(e) {
	let t = e.options, n = Array.isArray(t.columns) ? t.columns : e.type.columns, r = Array.isArray(n) ? n : [], i = Pe(r), a = r.at(-1), o = i?.at(-1)?.map((e) => e.source) ?? (Array.isArray(a) ? a.slice(0, Ne).map(O) : []), s = o.filter((e) => e.checked !== !1).map((e) => {
		let t = A(e.width, 0), n = e.align === "right" || e.align === "center" ? e.align : "left";
		return {
			align: n,
			bind: j(e.field).trim(),
			bodyStyle: n === "left" ? void 0 : { align: n },
			title: j(e.title),
			width: t > 0 ? S(t) : 1,
			widthMode: t > 0 ? "fixed" : "weight"
		};
	});
	if (!s.length && Array.isArray(t.fields)) for (let e of t.fields) {
		let t = O(e);
		s.push({
			align: "left",
			bind: j(t.field).trim(),
			bodyStyle: void 0,
			title: j(t.text || t.title || t.field),
			width: 1,
			widthMode: "weight"
		});
	}
	s.length || e.warn("table-no-columns", e.path, D("core.hiprint.tableNoColumns"));
	let c = Math.max(0, Math.trunc(A(t.maxRows, 0))), l = {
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
	i ? r.length > 1 && o.every((e) => e.checked !== !1) ? Object.assign(l, Fe(i)) : r.length > 1 && e.warn("table-multilevel-header", `${e.path}.options.columns`, D("core.hiprint.tableMultilevelHeader")) : e.warn("table-invalid-header", `${e.path}.options.columns`, D("core.hiprint.tableInvalidHeader")), t.fontSize !== void 0 && (l.fontSize = A(t.fontSize, 9)), typeof t.fontFamily == "string" && (l.fontFamily = t.fontFamily), t.tableBodyRowHeight !== void 0 && (l.minRowHeightMm = S(A(t.tableBodyRowHeight, 0)));
	let u = F(e, "table", l, "array"), d = M(e);
	if (d) {
		u.bindings = { rows: d };
		for (let t of s) t.bind && e.collectField(`${d}[0].${t.bind}`, "string", e.path);
	}
	return e.warn("table-layout", e.path, D("core.hiprint.tableLayout")), u;
}
var Le = {
	barcode: (e) => I(e, "barcode"),
	hline: (e) => je(e, !1),
	image: ke,
	longText: Oe,
	oval: (e) => Ae(e, "ellipse"),
	qrcode: (e) => I(e, "qrcode"),
	rect: (e) => Ae(e, "rect"),
	table: Ie,
	text: (e) => {
		let t = j(e.options.textType, "text");
		return t === "barcode" || t === "qrcode" ? I(e, t) : (t !== "text" && e.warn("unsupported-text-type", e.path, D("core.hiprint.unsupportedTextType", { type: t })), Oe(e));
	},
	vline: (e) => je(e, !0)
}, Re = /* @__PURE__ */ new Set(/* @__PURE__ */ "backgroundImage.barAutoWidth.barTextMode.barWidth.borderBottom.borderLeft.borderRadius.borderRight.borderTop.content.contentPaddingBottom.contentPaddingLeft.contentPaddingRight.contentPaddingTop.dataType.evenPaperFooter.firstPaperFooter.fixed.footerFormatter.format.formatter.gridColumns.gridColumnsDirection.groupFields.groupFieldsFormatter.groupFooterFormatter.groupFormatter.lastPaperFooter.leftOffset.oddPaperFooter.orient.pageBreak.panelLayoutOptions.panelPaperRule.qrCodeLevel.rotate.rowsColumnsMerge.rowsColumnsMergeClean.rowStyler.scale.showInPage.style.styler.tableFooterRepeat.tableHeaderRowHeight.tableSummary.tableTextType.textContentWrap.topOffset.transform.unShowInPage.upperCase.watermark.watermarkOptions.zIndex".split("."));
function ze(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	function i(e, t, a) {
		if (e && typeof e == "object") {
			if (a >= 64 || r.has(e)) n("unsupported-behavior", t, D("core.hiprint.skippedConfig"));
			else {
				if (r.add(e), Array.isArray(e)) e.forEach((e, n) => i(e, `${t}[${n}]`, a + 1));
				else for (let [r, o] of Object.entries(e)) {
					let e = `${t}.${r}`;
					typeof o == "function" || Re.has(r) && o != null && o !== "" && o !== !1 && o !== 0 ? n("unsupported-behavior", e, D("core.hiprint.unsupportedBehavior", { property: r })) : i(o, e, a + 1);
				}
				r.delete(e);
			}
		}
	}
	i(e, t, 0);
}
function Be(e, t) {
	return e === t ? e : e === "array" || t === "array" ? "array" : e === "object" || t === "object" ? "object" : t;
}
function Ve(e) {
	let t = /* @__PURE__ */ new Map();
	function n(n, r, i) {
		if (n.startsWith("$document.") || n === "$index") return;
		let a = ee(n);
		if (!a.length || !re(a[0]) || /[{}|]/.test(n)) {
			e("invalid-field-path", i, D("core.hiprint.invalidFieldPath", { field: n }));
			return;
		}
		let o;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], i = a[e + 1], s = r;
			i !== void 0 && (s = "object", /^\d+$/.test(i) && (s = "array", e++));
			let c = o ? o.children?.find((e) => e.name === n) : t.get(n);
			c ? c.type = Be(c.type, s) : (c = {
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
function He(e, t, n, r) {
	if (e.paperNumberDisabled) return;
	let i = (j(e.paperNumberFormat) || "${paperNo}-${paperCount}").replace(/\$\{([^}]+)\}/g, (e, t) => t === "paperNo" ? N("$document.pageNumber") : t === "paperCount" ? N("$document.pageCount") : (r("page-number-format", `${n}.paperNumberFormat`, D("core.hiprint.pageNumberFormat", { variable: e })), e)), a = A(e.paperNumberLeft, 0) || Math.trunc(t.width / .35277777777777775 - 30), o = A(e.paperNumberTop, 0) || Math.trunc(t.height / .35277777777777775 - 22), s = E("text", {
		height: S(14),
		name: D("core.hiprint.pageNumberName"),
		props: {
			fontSize: 9,
			text: i
		},
		width: S(100),
		x: S(a),
		y: S(o)
	}, Ee);
	return r("page-number-pagination", n, D("core.hiprint.pageNumberPagination")), s;
}
function Ue(e, t, n, r, i) {
	let a = O(e), o = j(a.tid), s = O(a.printElementType), c = o.startsWith("defaultModule.") ? k(Te, o.slice(14)) : void 0, l = k(n, o), u = {
		...c ? { type: c } : {},
		...O(l),
		...s
	};
	l && ze(l, `${t}.provider`, r);
	let d = j(u.type), f = k(Le, d);
	if (!f) r("unsupported-element", t, D("core.hiprint.unsupportedElement", { type: d || o || D("core.hiprint.missingType") }));
	else return f({
		collectField: i,
		options: {
			...O(u.options),
			...O(a.options)
		},
		path: t,
		sourceType: d,
		type: u,
		warn: r
	});
}
function We(e, t, n, r, i) {
	return e.map((e, a) => {
		let o = O(e), s = `panels[${a}]`, c = A(o.width, 0), l = A(o.height, 0);
		if (c <= 0 || l <= 0) throw new v(D("core.hiprint.invalidPanel", { path: s }), { code: "hiprint.invalid-panel" });
		let u = ie(c, l, j(o.name) || D("core.hiprint.panelName", { number: a + 1 }));
		u.templateId = oe, ze(o, s, r), r("panel-pagination", s, D("core.hiprint.panelPagination")), o.fontFamily && r("panel-font", `${s}.fontFamily`, D("core.hiprint.panelFont"));
		let d = He(o, u, s, r);
		if (d) {
			let e = ge(D("core.hiprint.pageTemplateName", { name: u.name }), u);
			e.page.elements.push(d), u.templateId = e.id, t.push(e);
		}
		return Array.isArray(o.printElements) ? (o.printElements.forEach((e, t) => {
			let a = Ue(e, `${s}.printElements[${t}]`, n.types, r, i);
			a && u.elements.push(a);
		}), u) : (r("missing-elements", `${s}.printElements`, D("core.hiprint.missingElements")), u);
	});
}
function Ge(e, t = {}) {
	let n = e;
	if (typeof e == "string") try {
		n = JSON.parse(e);
	} catch {
		throw new v(D("core.hiprint.invalidJson"), { code: "hiprint.invalid-json" });
	}
	let r = O(n);
	if (!Array.isArray(r.panels) || r.panels.length === 0) throw new v(D("core.hiprint.invalidTemplate"), { code: "hiprint.invalid-template" });
	let i = [];
	function a(e, t, n) {
		i.push({
			code: e,
			message: n,
			path: t
		});
	}
	let o = Ve(a), s = [], c = We(r.panels, s, t, a, o.add);
	return {
		document: {
			dataSources: o.toDataSources(),
			name: t.name || D("core.hiprint.importedName"),
			pages: c,
			templates: s,
			version: "1.0"
		},
		warnings: i
	};
}
var L = /* @__PURE__ */ new WeakSet();
function R(e, t, n, r, i = Se(t)) {
	try {
		return Ke(e, t, n, i, r);
	} catch (e) {
		throw i(), e;
	}
}
function Ke(e, t, n, r, i) {
	let a = u(e);
	if (L.has(e) || a.root) throw Error("A view is already mounted for this designer");
	let o = n.mode === "standalone", s = we(a, t, {
		...n,
		standalone: o
	}), c = !1, d, f = !1, p, m, h = new Promise((e, t) => {
		p = e, m = t;
	}), g = e.errors.subscribe((e) => {
		c || n.onError?.(e.error);
	}), ee = {
		ready: h,
		studio: e,
		unmount: v
	}, te = l(e, v);
	function _(t) {
		e.errors.capture(t, { source: "designer.mount" });
	}
	function v() {
		if (!c) {
			c = !0, g(), te(), f || m(new DOMException("Designer unmounted before ready", "AbortError"));
			try {
				s.dispose();
			} finally {
				y();
			}
		}
	}
	function y() {
		try {
			d?.();
		} catch (e) {
			a.errors.capture(e, { source: "designer.cleanup" });
		} finally {
			r(), L.delete(e), i?.();
		}
	}
	h.catch(() => {}), L.add(e);
	async function b() {
		let e;
		e = o ? (await import("./standalone-Cmf_PGXY-CKUFb_on.js")).mountStandaloneView : (await import("./host-DV0a2EYk-8POSrd8N.js")).createDesignerFrame, s.signal.throwIfAborted();
		let r;
		if (d = e(t, {
			classPrefix: n.classPrefix,
			context: a,
			"onDirty-change": n.onDirtyChange,
			onDispose: v,
			onError: _,
			registerWorkspace(e) {
				r = e;
			},
			standalone: o,
			ui: n.ui
		}), c && (d(), s.signal.throwIfAborted()), !r) throw Error("The designer workspace failed to mount");
		return r;
	}
	async function x() {
		try {
			await s.run(b), c || (f = !0, p());
		} catch (e) {
			if (c) return;
			m(e), n.startup?.onRetry && n.startup.showLoading !== !1 || v();
		}
	}
	return queueMicrotask(() => void x()), ee;
}
function qe(e, t) {
	return {
		dataSource: {
			get: (t) => _(e.store().dataSource.get(typeof t == "string" ? t : t.key)),
			getSampleInput: () => _(ve(e.store().document.data)),
			infer: (t) => e.run("dataSource.infer", () => w(t)),
			get list() {
				return _(e.store().dataSource.list);
			},
			remove: (t) => e.run("dataSource.remove", () => e.command("dataSource.remove", typeof t == "string" ? t : t.key)),
			upsert: (...t) => e.run("dataSource.upsert", () => e.command("dataSource.upsert", ..._(t)))
		},
		document: {
			convertHiprint(n, r) {
				return e.run("document.convertHiprint", () => {
					let e = Ge(n, r);
					return {
						...T(e.document, t),
						warnings: e.warnings
					};
				});
			},
			create: () => e.command("document.create"),
			get data() {
				return e.store().document.getDocument();
			},
			get dirty() {
				return e.store().document.dirty;
			},
			getPersistent: () => e.store().document.getPersistentDocument(),
			load: (...t) => e.run("document.load", () => e.command("document.load", ...t)),
			loadJson: (t) => e.run("document.loadJson", () => e.command("document.loadJson", t)),
			normalize(n) {
				return e.run("document.normalize", () => T(_(n), t));
			},
			rename: (t) => e.run("document.rename", () => e.command("document.rename", t)),
			save: () => e.command("document.save"),
			suspendPersistence: () => e.store().document.suspendPersistence()
		}
	};
}
function z(e) {
	if (e === void 0) throw Error("Design entity is unavailable");
	return e;
}
function B(e) {
	return typeof e == "string" ? e : e.id;
}
function Je(e) {
	let t = !1, n = 0;
	function r() {
		if (t) throw Error("Designer facade has been disposed");
		return e.store();
	}
	function i(t, i) {
		r();
		let a = n === 0;
		n += 1;
		try {
			let n = i();
			return a && n instanceof Promise ? n.catch(async (n) => {
				throw await e.errors.capture(n, { source: `studio.${t}` }), n;
			}) : n;
		} catch (n) {
			throw a && e.errors.capture(n, { source: `studio.${t}` }), n;
		} finally {
			--n;
		}
	}
	return {
		command(t, ...n) {
			return i(t, () => e.commands.invoke(t, ...n));
		},
		dispose() {
			t = !0;
		},
		run: i,
		store: r
	};
}
function V(e, t, n) {
	function r(t) {
		return e.store(), n.list().find((e) => e.id === B(t));
	}
	function i(e) {
		let n = r(e);
		if (!n) throw Error(`${t} not found: ${B(e)}`);
		return n;
	}
	function a(r, a) {
		e.run(`${t}.update`, () => {
			i(r), n.update(B(r), _(a));
		});
	}
	function o(i) {
		e.run(`${t}.remove`, () => {
			r(i) && n.remove(B(i));
		});
	}
	function s(e) {
		let t = B(e);
		return {
			get data() {
				let e = r(t);
				return e ? _(e) : void 0;
			},
			id: t,
			remove() {
				o(t);
			},
			update(e) {
				a(t, e);
			}
		};
	}
	return {
		get(e) {
			return r(e) ? s(e) : void 0;
		},
		get list() {
			return e.store(), n.list().map((e) => s(e));
		},
		remove: o,
		update: a
	};
}
function Ye(e) {
	return {
		edit: {
			align: (t, n) => e.command("element.align", t, n),
			copy: () => e.command("edit.copy"),
			cut: () => e.command("edit.cut"),
			delete: () => e.command("edit.delete"),
			distribute: (t, n) => e.command("element.distribute", t, n),
			distributeSpacing: (t, n) => e.command("element.distributeSpacing", t, n),
			duplicate: () => e.command("edit.duplicate"),
			nudge: (t, n) => e.command("element.nudge", t, n),
			paste: (t) => t === void 0 ? e.command("edit.paste") : e.command("edit.paste", t),
			reorder: (t) => e.command("element.reorder", t),
			sendTo: (t) => e.command("element.sendTo", t)
		},
		selection: {
			all: () => e.command("edit.selectAll"),
			get bounds() {
				return _(e.store().selection.bounds);
			},
			clear: () => e.command("selection.clear"),
			get ids() {
				return [...e.store().selection.ids];
			},
			get keyId() {
				return e.store().selection.keyId;
			},
			get nodes() {
				return _(e.store().selection.nodes);
			},
			get primary() {
				return _(e.store().selection.primary);
			},
			get selectedGuideId() {
				return e.store().selection.selectedGuide?.guide.id ?? null;
			},
			selectGuide: (t) => e.command("selection.selectGuide", t === void 0 ? null : B(t)),
			set: (t) => e.command("selection.set", t.map(B)),
			setKey: (t) => e.command("selection.setKey", t === void 0 ? null : B(t)),
			setTargets: (t) => e.command("selection.setTargets", t),
			get targetIds() {
				return [...e.store().selection.targetIds];
			}
		}
	};
}
function Xe(e) {
	let t = V(e, "elementGroup", {
		list: () => e.store().elementGroup.list,
		remove: (t) => e.command("elementGroup.remove", t),
		update: (t, n) => e.command("elementGroup.rename", t, n.name ?? "")
	});
	return {
		create(n, r) {
			let i = e.run("elementGroup.create", () => e.command("elementGroup.create", n?.map(B), r));
			return i ? t.get(i) : void 0;
		},
		get: t.get,
		getByPage(n) {
			return e.store().elementGroup.getByPage(B(n)).map((e) => z(t.get(e)));
		},
		getMembers(t) {
			return _(e.store().elementGroup.getMembers(B(t)));
		},
		get list() {
			return t.list;
		},
		remove: ((t, n = !1) => e.command("elementGroup.remove", B(t), n)),
		rename(t, n) {
			e.command("elementGroup.rename", B(t), n);
		},
		selectMembers(t) {
			e.command("elementGroup.selectMembers", B(t));
		},
		toggleCollapsed: (t) => e.command("elementGroup.toggleCollapsed", B(t)),
		toggleFlag(t, n) {
			e.command("elementGroup.toggleFlag", B(t), n);
		},
		ungroup(t) {
			e.command("elementGroup.ungroup", B(t));
		},
		update: t.update
	};
}
function Ze(e) {
	let t = V(e, "followBlock", {
		list: () => e.store().followBlock.list,
		remove: (t) => e.command("followBlock.remove", t),
		update: (t, n) => {
			let r = z(e.store().followBlock.find(t));
			e.command("followBlock.update", t, {
				...r,
				...n
			});
		}
	});
	return {
		addMembers(t, n) {
			return e.run("followBlock.addMembers", () => e.command("followBlock.addMembers", B(t), n.map(B)));
		},
		create(n) {
			return e.run("followBlock.create", () => {
				let r = e.command("followBlock.create", n.pageId, [...n.elementIds], _(n.target), n.gap, n.name, n.id);
				return r ? t.get(r) : void 0;
			});
		},
		get: t.get,
		getByElements(n) {
			return e.store().followBlock.getByElements(n.map(B)).map((e) => z(t.get(e)));
		},
		getByPage(n) {
			return e.store().followBlock.getByPage(B(n)).map((e) => z(t.get(e)));
		},
		get list() {
			return t.list;
		},
		remove: t.remove,
		removeMembers(t) {
			e.run("followBlock.removeMembers", () => e.command("followBlock.removeMembers", t.map(B)));
		},
		update: t.update
	};
}
function Qe(e) {
	let t = V(e, "repeatGroup", {
		list: () => e.store().repeatGroup.list,
		remove: (t) => e.command("repeatGroup.remove", t),
		update: (t, r) => {
			r.elementIds && n(z(e.store().repeatGroup.find(t)).pageId, r.elementIds, t), e.command("repeatGroup.update", t, r);
		}
	});
	function n(t, n, r) {
		let i = e.store(), a = i.page.get(t);
		if (!a || n.length === 0 || new Set(n).size !== n.length) throw Error("Repeat group requires distinct elements on a document page");
		for (let e of n) {
			if (!a.elements.some((t) => t.id === e)) throw Error(`Element not found on page ${t}: ${e}`);
			let n = i.repeatGroup.findByElement(e);
			if (n && n.id !== r) throw Error(`Element already belongs to repeat group: ${e}`);
		}
	}
	return {
		applyToSelection(n) {
			return e.run("repeatGroup.applyToSelection", () => {
				let { elementIds: r, pageId: i, ...a } = n, o = e.command("repeatGroup.applyToSelection", i, [...r], _(a));
				return o ? t.get(o) : void 0;
			});
		},
		create(r) {
			return e.run("repeatGroup.create", () => {
				let { elementIds: i, pageId: a, ...o } = r;
				n(a, i);
				let s = e.command("repeatGroup.create", a, [...i], _(o));
				return s ? t.get(s) : void 0;
			});
		},
		get: t.get,
		getByPage(n) {
			return e.store().repeatGroup.getByPage(B(n)).map((e) => z(t.get(e)));
		},
		getMembers(t) {
			return _(e.store().repeatGroup.getMembers(B(t)));
		},
		get list() {
			return t.list;
		},
		remove(t, n = !1) {
			e.run("repeatGroup.remove", () => e.command("repeatGroup.remove", B(t), n));
		},
		update: t.update
	};
}
function H(e) {
	let t = !1, n;
	function r(t) {
		e.onError(t, "preview");
	}
	async function i() {
		try {
			let { createDesignerFrame: i } = await import("./host-DV0a2EYk-8POSrd8N.js");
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
function $e(e) {
	function t(t, n, r) {
		return e.command("output.html", t, n, r);
	}
	function n(t, n, r) {
		return e.command("output.pdf", t, n, r);
	}
	function r(t, n) {
		return e.command("output.print", t, n);
	}
	return {
		export: {
			html: t,
			json: () => e.command("output.json"),
			pdf: n
		},
		preview: (t, n) => e.command("output.preview", t, n),
		print: r,
		toHTML: t,
		toPDF: n
	};
}
function et(e, t, n) {
	return function(r) {
		return e.run("previewHtml", () => {
			let { signal: i } = r;
			if (i?.aborted) return () => {};
			let a = H({
				...r,
				onClose() {
					s(), r.onClose?.();
				},
				onError(e, n) {
					n === "mount" && s(), t.capture(e, { source: `studio.previewHtml.${n}` }), r.onError?.(e, n);
				},
				themeMode: r.themeMode ?? e.store().ui.themeMode
			}), o = n(s);
			function s() {
				i?.removeEventListener("abort", s), o(), a();
			}
			return i?.addEventListener("abort", s, { once: !0 }), s;
		});
	};
}
function U(e, t, n) {
	function r(n) {
		let r = B(n);
		if (!e.store().element.getByPage(t).some((e) => e.id === r)) throw Error(`Element not found on page ${t}: ${r}`);
		return r;
	}
	let i = V(e, "element", {
		list: () => e.store().element.getByPage(t),
		remove: (t) => e.command("element.removeIds", [t]),
		update: (t, n) => e.command("element.update", t, n)
	});
	function a(r = {}) {
		return e.run("element.add", () => {
			let a = e.store();
			if (r.id && a.element.get(r.id)) throw Error(`Element already exists: ${r.id}`);
			let o = e.command("element.add", r.type ?? n, _(r), t);
			if (!o) throw Error(`Page not found: ${t}`);
			return z(i.get(o));
		});
	}
	return {
		add: a,
		clear() {
			e.run("element.clear", () => {
				let n = e.store();
				e.command("element.removeIds", n.element.getByPage(t).map((e) => e.id));
			});
		},
		duplicate(t) {
			return e.run("element.duplicate", () => {
				let n = e.store();
				return e.command("element.duplicate", [r(t)]), n.selection.ids.map((e) => i.get(e));
			});
		},
		get: i.get,
		get list() {
			return i.list;
		},
		move(n, i) {
			e.run("element.move", () => {
				e.command("element.moveByDisplayIndex", t, r(n), i);
			});
		},
		remove: i.remove,
		rename(t, n) {
			e.run("element.rename", () => {
				e.command("element.setName", r(t), n);
			});
		},
		toggleFlag(t, n) {
			e.run("element.toggleFlag", () => {
				e.command(n === "locked" ? "element.toggleLock" : "element.toggleVisibility", r(t));
			});
		},
		update(t, n, i) {
			e.run("element.update", () => {
				e.command("element.update", r(t), _(n), i);
			});
		},
		updateProps(t, n, i) {
			e.run("element.updateProps", () => {
				e.command("element.updateProps", r(t), _(n), i);
			});
		}
	};
}
function tt(e, t) {
	let n = V(e, "page", {
		list: () => e.store().page.list,
		remove: (t) => e.command("page.remove", t),
		update: (t, n) => e.command("page.update", t, n)
	});
	function r(r) {
		let i = n.get(r);
		if (i) return {
			get data() {
				return i.data;
			},
			elements: U(e, i.id, t),
			id: i.id,
			remove: i.remove,
			update: i.update
		};
	}
	function i(t = {}) {
		return e.run("page.create", () => z(r(e.command("page.create", t.width ?? 210, t.height ?? 297, t.name, _(t)))));
	}
	return {
		get active() {
			return z(r(e.store().page.active));
		},
		create: i,
		duplicate(t) {
			return e.run("page.duplicate", () => {
				if (r(t)) return e.command("page.copy", B(t)), r(e.store().page.activeId);
			});
		},
		get: r,
		get list() {
			return e.store().page.list.map((e) => z(r(e)));
		},
		move(t, n) {
			e.command("page.move", B(t), n);
		},
		get presets() {
			return e.store(), xe.map((e) => ({
				height: e.height,
				label: e.label,
				width: e.width
			}));
		},
		remove: n.remove,
		setActive(t) {
			e.run("page.setActive", () => {
				r(t) && e.command("page.activate", B(t));
			});
		},
		update: n.update
	};
}
function nt(e, t) {
	let n = t.store(), r = /* @__PURE__ */ new Set(), i = x(() => Object.freeze({
		activePageId: n.page.active?.id,
		canRedo: n.history.canRedo,
		canUndo: n.history.canUndo,
		dirty: n.document.dirty,
		selectionIds: Object.freeze([...n.selection.ids]),
		selectionTargetIds: Object.freeze([...n.selection.targetIds])
	}));
	return {
		dispose() {
			for (let e of r) e();
			r.clear();
		},
		state: {
			getSnapshot() {
				return t.store(), i.value;
			},
			subscribe(n) {
				t.store();
				let i = e.events.on("state:changed", () => {
					try {
						n();
					} catch (t) {
						e.errors.capture(t, { source: "studio.state" });
					}
				});
				return r.add(i), () => {
					i(), r.delete(i);
				};
			}
		}
	};
}
function W(e) {
	let t = e.fetcher ?? ((e, t) => fetch(e, t));
	function n(e, t) {
		return new v(D("designer.templateLibrary.remoteFailed", { url: e }), {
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
function rt(e, t, n) {
	let r = {
		apply: (t) => e.command("templateLibrary.apply", t),
		collect: () => e.run("templateLibrary.collect", () => t.templateLibrary.collect()),
		create: (t, n) => e.command("templateLibrary.create", t, n),
		get: (n) => e.run("templateLibrary.get", () => t.templateLibrary.get(n)),
		list: () => e.run("templateLibrary.list", () => t.templateLibrary.list()),
		load: (n, r) => e.run("templateLibrary.load", async () => {
			let e;
			if (e = typeof n == "string" ? (await t.templateLibrary.get(n)?.list())?.find((e) => e.id === r) : n, !e) throw Error(`Template library entry not found: ${n}/${r}`);
			return _(await e.load());
		}),
		register(r) {
			return e.run("templateLibrary.register", () => {
				let e = t.templateLibrary.register(r), i = n(e);
				return () => {
					i(), e();
				};
			});
		},
		registerRemote: (e) => r.register(W(e)),
		remove: (t) => e.command("templateLibrary.delete", t),
		update: (t, n) => e.command("templateLibrary.update", t, n)
	};
	return r;
}
function it(e, t) {
	let n = V(e, "template", {
		list: () => e.store().template.list,
		remove: (t) => e.command("template.remove", t),
		update: (t, n) => e.command("template.update", t, n)
	});
	function r(n, r = "odd") {
		let i = e.store().template.get(B(n)), a = r === "even" ? i?.evenPage : i?.page;
		if (!a) return;
		let o = a.id;
		return {
			get data() {
				let t = e.store().template.getByPage(o), n = t?.page.id === o ? t.page : t?.evenPage;
				return n ? _(n) : void 0;
			},
			elements: U(e, o, t),
			id: o,
			update(t) {
				e.run("template.updatePage", () => e.command("template.updatePage", o, _(t)));
			}
		};
	}
	function i(e) {
		let t = n.get(e);
		if (t) return {
			get data() {
				return t.data;
			},
			get evenPage() {
				return r(t, "even");
			},
			id: t.id,
			get page() {
				return z(r(t));
			},
			remove: t.remove,
			update: t.update
		};
	}
	return {
		apply(t, n) {
			e.run("template.apply", () => e.command("template.apply", n.map(B), B(t)));
		},
		create(t) {
			return e.run("template.create", () => z(i(e.command("template.create", t))));
		},
		createFromPage(t) {
			let n = e.command("template.createFromPage", t === void 0 ? void 0 : B(t));
			return n ? i(n) : void 0;
		},
		detach(t) {
			e.run("template.detach", () => e.command("template.detach", B(t)));
		},
		get editing() {
			let t = e.store().template.editingId;
			return t ? i(t) : void 0;
		},
		get editingPage() {
			let { editingPage: t, editingTemplate: n } = e.store().template;
			if (t && n) return r(n, t.id === n.page.id ? "odd" : "even");
		},
		effectiveBackground(t) {
			let n = e.store(), r = n.page.get(B(t));
			return r ? n.template.effectiveBackground(r) : void 0;
		},
		enterEdit(t) {
			e.command("template.enterEdit", B(t));
		},
		exitEdit() {
			e.store().template.editingId && e.command("template.exitEdit");
		},
		get: i,
		import(t) {
			return e.run("template.import", () => z(i(e.command("template.import", t))));
		},
		get list() {
			return e.store().template.list.map((e) => z(i(e)));
		},
		remove: n.remove,
		resolveFor(t, n) {
			let r = e.store().page.get(B(t));
			return r ? _(e.store().template.resolveFor(r, n)) : void 0;
		},
		setEditingPage: (t) => e.command("template.activatePage", B(t)),
		update: n.update,
		usageCount: (t) => e.store().template.usageCount(B(t))
	};
}
function at(e) {
	return {
		guide: {
			add(t, n, r, i) {
				return _(e.command("guide.create", B(t), n, r, i) ?? void 0);
			},
			clear(t) {
				e.command("guide.clear", t === void 0 ? void 0 : B(t));
			},
			get(t, n) {
				return _(e.store().guide.get(B(t), B(n)));
			},
			list(t) {
				return _(e.store().guide.getByPage(B(t)));
			},
			move(t, n, r, i) {
				e.command("guide.move", B(t), B(n), r, i);
			},
			remove(t, n, r) {
				e.command("guide.remove", B(t), B(n), r);
			}
		},
		rendering: {
			get active() {
				return e.store().rendering.active;
			},
			cancel: () => e.command("export.cancel"),
			get pausable() {
				return e.store().rendering.pausable;
			},
			pause: () => e.command("export.pause"),
			get paused() {
				return e.store().rendering.paused;
			},
			get progress() {
				return { ...e.store().rendering.progress };
			},
			resume: () => e.command("export.resume")
		},
		view: {
			get activeTool() {
				return e.store().view.activeTool;
			},
			get canvasBackground() {
				return e.store().view.canvasBackground;
			},
			get canvasBackgroundPreset() {
				return e.store().view.canvasBackgroundPreset;
			},
			centerPages: (t) => e.command("view.centerPages", t === void 0 ? void 0 : B(t)),
			fit: () => e.command("view.zoomFit"),
			setCanvasBackground: (t, n) => e.command("canvas.setBackground", t, n),
			get settings() {
				return { ...e.store().view.settings };
			},
			setTool: (t) => e.command("view.setTool", t),
			setZoom: (t) => e.command("view.setZoom", t),
			updateSettings: (t) => e.command("view.updateSettings", t),
			get zoom() {
				return e.store().view.zoom;
			},
			zoomActual: () => e.command("view.zoomActual")
		}
	};
}
function ot(e, t = {}, n) {
	let r = !1, i, a = Je(e), o = nt(e, a), s = t.defaultElementType ?? "text";
	function u(e) {
		return l(g, e);
	}
	function d() {
		r || (r = !0, f(), o.dispose(), a.dispose(), p(g), n?.());
	}
	function f() {
		let e = i;
		i = void 0, e?.unmount();
	}
	async function m(e) {
		if (r) throw Error("Designer has been disposed");
		if (i) throw Error("A view is already mounted for this designer");
		let t = h(e.el);
		i = R(g, t, e, () => {
			i = void 0;
		}), await i.ready;
	}
	function h(e) {
		if (typeof document > "u") throw Error("A designer requires an HTML container in a browser");
		let t = typeof e == "string" ? document.querySelector(e) : e;
		if (!(t instanceof HTMLElement)) throw Error(`Designer mount target not found: ${e}`);
		return t;
	}
	let g = {
		...qe(a, e.elements),
		dispose: d,
		elementGroup: Xe(a),
		errors: e.errors,
		events: { on: e.events.on.bind(e.events) },
		followBlock: Ze(a),
		history: {
			get canRedo() {
				return a.store().history.canRedo;
			},
			get canUndo() {
				return a.store().history.canUndo;
			},
			commit: () => a.command("history.commit"),
			redo: () => a.command("edit.redo"),
			undo: () => a.command("edit.undo")
		},
		mount: (e) => m(e),
		page: tt(a, s),
		plugins: {
			disable: e.plugins.disable.bind(e.plugins),
			dispose: e.plugins.dispose.bind(e.plugins),
			enable: e.plugins.enable.bind(e.plugins),
			has: e.plugins.has.bind(e.plugins),
			install: e.plugins.install.bind(e.plugins),
			list: e.plugins.list.bind(e.plugins),
			load: e.plugins.load.bind(e.plugins),
			status: e.plugins.status.bind(e.plugins),
			uninstall: e.plugins.uninstall.bind(e.plugins),
			use: e.plugins.use.bind(e.plugins)
		},
		previewHtml: et(a, e.errors, u),
		repeatGroup: Qe(a),
		state: o.state,
		template: it(a, s),
		templateLibrary: rt(a, e, u),
		toast: (e, t) => a.store().ui.toast(e, t),
		unmount: () => f(),
		use: e.plugins.use.bind(e.plugins),
		...at(a),
		...$e(a),
		...Ye(a)
	};
	return c(g, e), ye(g);
}
function st(e = {}) {
	let t = s(e);
	try {
		return ot(t, e, () => t.dispose?.());
	} catch (e) {
		throw t.dispose?.(), e;
	}
}
function ct(e, t = {}) {
	if (t.studio) return R(t.studio, e, t);
	let n = Se(e), r;
	try {
		return r = st({
			...t,
			createDocument: t.createDocument ?? (t.presets ? () => Ce(t.presets) : void 0)
		}), R(r, e, t, r.dispose, n);
	} catch (e) {
		throw n(), r?.dispose(), e;
	}
}
var lt = "1.0";
function ut(e) {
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
function dt(e) {
	return e;
}
function G() {
	let e = /* #__PURE__ */ Object.assign({});
	return async function(n) {
		if (!o(n)) throw Error(`Invalid locale: ${n}`);
		if (n === "zh-CN") return t([g]);
		let r = `../translations/${n}/`, i = await Promise.all(Object.entries(e).filter(([e]) => e.startsWith(r)).map(async ([e, t]) => {
			let n = await t();
			if (!f(n.default)) throw Error(`Invalid translations: ${e}`);
			return { [e.slice(r.length, -5)]: n.default };
		}));
		return t(i);
	};
}
function ft(e) {
	return async function(t) {
		if (!o(t)) throw Error(`Invalid locale: ${t}`);
		let n = await e(t);
		if (!f(n)) throw Error(`Invalid remote translations: ${t}`);
		return n;
	};
}
var K, q, pt = [G()], J = 0, Y = /* @__PURE__ */ new Set([h]), X = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Map([[h, g]]), Q = [];
function mt(e, n) {
	return t([n, ...Q.flatMap((t) => t[e] ? [t[e]] : [])]);
}
function $(e) {
	for (let t of e) {
		let e = Z.get(t) ?? (t === "zh-CN" ? g : {});
		C.global.setLocaleMessage(t, n(t, mt(t, e)));
	}
}
function ht(e) {
	"storage" in e && (K = e.storage), "onError" in e && (q = e.onError), "loaders" in e && (J++, pt = e.loaders ? [...e.loaders] : [G()], Y.clear(), X.clear(), e.loaders || (Z.set(h, g), $([h]), Y.add(h)));
}
function gt(e) {
	let n = Object.entries(e), r = {};
	for (let [e, i] of n) {
		if (!o(e) || !f(i)) throw Error(`Invalid locale messages: ${e}`);
		r[e] = t([i]);
	}
	Q.push(r);
	let i = Object.keys(r);
	$(i);
	let a = !0;
	return () => {
		a && (a = !1, Q.splice(Q.indexOf(r), 1), $(i));
	};
}
function _t(e, t) {
	if (t) for (let n of e) t(n);
	else {
		if (e.length === 1) throw e[0];
		if (e.length > 1) throw AggregateError(e, "Locale operation failed");
	}
}
function vt(e) {
	let n = X.get(e);
	if (n) return n;
	let r = Promise.allSettled(pt.map(async (t) => {
		let n = await t(e);
		if (!f(n)) throw Error(`Invalid translations: ${e}`);
		return n;
	})).then((e) => {
		let n = [], r = [];
		for (let t of e) t.status === "fulfilled" ? n.push(t.value) : r.push(t.reason);
		return {
			failures: r,
			messages: t(n)
		};
	}).finally(() => {
		X.get(e) === r && X.delete(e);
	});
	return X.set(e, r), r;
}
async function yt(e, r = {
	onError: q,
	storage: K
}) {
	let i = ++J, s = e, c = !0, l = [];
	try {
		if (!o(e)) throw Error(`Invalid locale: ${e}`);
		if (!Y.has(e) || !a(C.global.getLocaleMessage(e))) {
			Y.delete(e);
			let r = await vt(e);
			if (i !== J) return !1;
			let o = e === "zh-CN" ? t([g, r.messages]) : r.messages, s = n(e, mt(e, o));
			if (!a(s)) throw r.failures.length === 1 ? r.failures[0] : r.failures.length > 1 ? AggregateError(r.failures, `Failed to load locale: ${e}`) : Error(`No locale messages found for ${e}`);
			Z.set(e, o), C.global.setLocaleMessage(e, s), l.push(...r.failures), r.failures.length === 0 && Y.add(e);
		}
	} catch (e) {
		if (i !== J) return !1;
		s = h, c = !1, l.push(e);
	}
	if (i !== J) return !1;
	C.global.locale.value = s;
	try {
		r.storage?.set(s);
	} catch (e) {
		l.push(e);
	}
	return await ae(), _t(l, r.onError), c;
}
function bt(e) {
	return yt(e);
}
async function xt(e = h) {
	let t = {
		onError: q,
		storage: K
	}, n;
	try {
		n = t.storage?.get();
	} catch (e) {
		_t([e], t.onError);
	}
	return yt(o(n) ? n : e, t);
}
function St(e, t, n) {
	return D(e, t, n);
}
export { ce as DEFAULT_CLASS_PREFIX, de as DEFAULT_IMAGE_LOAD_TIMEOUT_MS, h as DEFAULT_LOCALE, v as DesignerException, pe as INITIAL_PARSER_VERSION, lt as PLUGIN_API_VERSION, ct as attachDesigner, H as attachPrintPreview, ue as builtinElements, ht as configureAppI18n, Ge as convertHiprintTemplate, _e as createBem, ne as createBlankDocument, st as createDesigner, he as createErrorRuntime, G as createLocalLocaleLoader, e as createLocalPreferenceStorage, r as createPluginLocale, le as createPrinter, ft as createRemoteLocaleLoader, W as createRemoteTemplateProvider, ut as createSandboxedPlugin, te as defineElement, dt as definePlugin, w as inferSourceSchema, d as installBrowserErrors, m as loadBuiltinDocument, be as penElement, fe as penPointToPage, y as readPenPath, gt as registerLocaleMessages, i as registerPluginLocale, xt as restoreLocale, bt as setLocale, b as tableElement, se as textElement, St as trans };
