import { n as e, r as t, t as n } from "./rolldown-runtime-DKYsOz5J-BDdmfl6Z.js";
var r = {
	startup: {
		retry: "重试",
		productName: "Print Studio",
		hint: "首次加载可能需要一点时间，请稍候",
		modules: "正在加载界面与渲染模块",
		designer: "正在初始化设计器与扩展",
		workspace: "正在准备画布与工作区",
		ready: "画布准备好了，等你落下第一笔。",
		failed: "加载失败，请检查网络后重新加载"
	},
	app: {
		browserTitle: "Print Studio · Web 打印设计器",
		logoAccessibleLabel: "Print Studio 标志",
		reloadButton: "重新加载",
		fatalErrorTitle: "设计器暂时无法使用",
		resetInterfaceButton: "重置界面"
	},
	templateConverter: {
		cannotFormat: "JSON 格式无效，请检查括号、引号和逗号后再格式化。",
		checkInput: "请检查 JSON 格式和模板结构后重试。",
		checkResult: "请查看下方提示，并核对设计器与打印效果。",
		clearButton: "清空",
		clearedInput: "已清空输入",
		conversionFailed: "模板转换失败，请检查输入结构。",
		convertButton: "开始转换",
		convertingButton: "转换中…",
		convertingStatus: "正在转换",
		copied: "已复制 PrintDocument JSON",
		copyButton: "复制 JSON",
		copyFailed: "复制失败，请手动选择结果文本复制。",
		inputDescription: "粘贴或导入 hiprint 导出的 JSON，转换为可在设计器中编辑的模板。转换器根据 vue-plugin-hiprint 实现，可能与官方原版存在差异。",
		downloadButton: "保存文件",
		elements: "元素",
		emptyOutput: "转换结果会显示在这里",
		emptyOutputHint: "输入模板后点击“开始转换”",
		errorHeading: "无法完成转换",
		errorStatus: "转换失败",
		formatButton: "格式化",
		formattedJson: "JSON 已格式化",
		idleStatus: "等待转换",
		importButton: "导入文件",
		importedFile: "已导入 {name}",
		inputHeading: "1. 输入 hiprint 模板",
		inputLabel: "源模板 JSON",
		invalidJson: "JSON 格式无效，请检查括号、引号和逗号。",
		invalidPanel: "页面尺寸无效，请检查 panel 的 width 和 height。",
		invalidTemplate: "模板中缺少有效的 panels，请检查源模板结构。",
		loadedSample: "已载入内置示例",
		localProcessing: "转换在浏览器本地完成。结果可能需要手动调整，请查看转换提示并核对打印效果。",
		missingInput: "请先提供模板 JSON。",
		outputHeading: "2. 获取转换结果",
		pages: "页面",
		inputPlaceholder: "粘贴 vue-plugin-hiprint 的 getJson() 或 getJsonTid() 输出…",
		readyToSave: "转换完成，可以复制或保存结果",
		sampleButton: "载入示例",
		sampleFieldTitle: "商品名称",
		sampleName: "商品标签",
		saved: "已保存 print-studio-template.json",
		shortcutHint: "支持 Ctrl / ⌘ + Enter 快速转换",
		successStatus: "转换完成",
		successWithWarnings: "转换完成，发现 {count} 条需要复核的提示",
		pageTitle: "hiprint 模板转换",
		unreadableFile: "无法读取文件，请确认它是 UTF-8 编码的 JSON 文件。",
		warningCount: "{count} 条",
		warnings: "提示",
		warningsHeading: "转换提示",
		warningsLabel: "转换提示列表"
	}
}, i = typeof window < "u", a = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), o = (e, t, n) => s({
	l: e,
	k: t,
	s: n
}), s = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), c = (e) => typeof e == "number" && isFinite(e), l = (e) => O(e) === "[object Date]", u = (e) => O(e) === "[object RegExp]", d = (e) => k(e) && Object.keys(e).length === 0, f = Object.assign, p = Object.create, m = (e = null) => p(e), h, g = () => h ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : m(), _ = Object.prototype.hasOwnProperty;
function v(e, t) {
	return _.call(e, t);
}
function y(e, t) {
	let n = e[t];
	return v(e, t) ? n : void 0;
}
function b(e) {
	return v(Object.prototype, e);
}
var x = Array.isArray, S = (e) => typeof e == "function", C = (e) => typeof e == "string", w = (e) => typeof e == "boolean", T = (e) => typeof e == "object" && !!e, E = (e) => T(e) && S(e.then) && S(e.catch), D = Object.prototype.toString, O = (e) => D.call(e), k = (e) => O(e) === "[object Object]", ee = (e) => e == null ? "" : x(e) || k(e) && e.toString === D ? JSON.stringify(e, null, 2) : String(e);
function A(e, t = "") {
	return e.reduce((e, n, r) => r === 0 ? e + n : e + t + n, "");
}
function te(e, t) {
	typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function ne(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function j(e) {
	return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var re = /^javascript:/i, ie = /^(?:href|xlink:href|src|action|formaction)$/i, ae = /&#(?:x([0-9a-f]+)|(\d+));?/gi, oe = /&(?:Tab|NewLine);/g, se = /&colon;?/gi, ce = /[\u0000-\u0020\u007f-\u009f]/g, le = /^on\w/i, ue = /^srcdoc$/i, de = /^(?:base|animate|set|script|plaintext)$/i, fe = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, pe = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, me = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, he = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function ge(e, t, n) {
	let r = t || n;
	if (!r) return e;
	let i = Number.parseInt(r, t ? 16 : 10);
	return i <= 127 ? String.fromCharCode(i) : e;
}
function _e(e) {
	let t = e.replace(ae, ge).replace(oe, "").replace(se, ":").replace(ce, "");
	return re.test(t);
}
function ve(e) {
	let t = /url\s*\(/gi, n = "", r = 0, i;
	for (; (i = t.exec(e)) !== null;) {
		let a = i.index, o = t.lastIndex - 1, s = o + 1, c = 1, l = null;
		for (; s < e.length; s++) {
			let t = e[s];
			if (l) t === l && (l = null);
			else if (t === "\"" || t === "'") l = t;
			else if (t === "(") c++;
			else if (t === ")" && (c--, c === 0)) break;
		}
		if (c !== 0) break;
		let u = e.slice(o + 1, s).trim(), d = u.startsWith("\"") && u.endsWith("\"") || u.startsWith("'") && u.endsWith("'") ? u.slice(1, -1).trim() : u;
		n += e.slice(r, a), n += _e(d) ? "url(about:blank)" : e.slice(a, s + 1), r = s + 1;
	}
	return n + e.slice(r);
}
function ye(e, t) {
	return ie.test(e) && _e(t) ? "about:blank" : j(e.toLowerCase() === "style" ? ve(t) : t);
}
function be(e) {
	return e.replace(/</g, "&lt;");
}
function xe(e, t, n, r) {
	let i = e;
	if (le.test(e) ? (r.eventHandler = !0, i = `&#111;n${e.slice(2)}`) : ue.test(e) && (r.srcdoc = !0, i = `&#115;${e.slice(1)}`), t === void 0) return i;
	let a = n || "";
	return `${i}=${a}${ye(e, t)}${a}`;
}
var Se = 0, Ce = 1, we = 2, Te = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Ee = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, De = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Oe = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, ke = /^(?:foreignobject|desc|title)$/, Ae = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, je = /^(?:mi|mo|mn|ms|mtext)$/, Me = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Ne(e) {
	return e.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function Pe(e, t) {
	return !!e && e.namespace !== Se && (!e.integration || je.test(e.name) && (t === "mglyph" || t === "malignmark")) && (e.name !== "annotation-xml" || t !== "svg");
}
function Fe(e, t) {
	return Ee.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function Ie(e, t, n) {
	let r = "";
	for (let i = e.length - 1; i >= t; i--) {
		let t = e[i];
		t.namespace === Se && t.name === "form" ? n[t.part] = be(n[t.part]) : r += `</${t.name}>`;
	}
	return e.length = t, r;
}
function Le(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1].namespace !== Se && !e[n - 1].integration;) n--;
	return Ie(e, n, t);
}
function Re(e, t, n, r, i) {
	let a = t.length + 1, o = "", s = e[e.length - 1];
	if (Pe(s, n)) {
		if (!Fe(n, r)) return i || e.push({
			name: n,
			namespace: s.namespace,
			integration: s.namespace === Ce ? ke.test(n) : je.test(n) || n === "annotation-xml" && Me.test((r.get("encoding") || "").replace(ae, ge)),
			part: a
		}), o;
		o = Le(e, t);
	}
	if (De.test(n)) for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (r.namespace === Se ? Oe.test(r.name) : r.integration) break;
		if (r.namespace === Se && r.name === "p") {
			o += Ie(e, n, t);
			break;
		}
	}
	if (!Ae.test(n)) return n === "svg" || n === "math" ? i || e.push({
		name: n,
		namespace: n === "svg" ? Ce : we,
		integration: !1,
		part: a
	}) : Te.test(n) || e.push({
		name: n,
		namespace: Se,
		integration: !1,
		part: a
	}), o;
}
function ze(e, t, n) {
	let r = "";
	(n === "p" || n === "br") && (r = Le(e, t));
	let i = e.length - 1;
	for (; i >= 0 && e[i].namespace !== Se && e[i].name !== n;) i--;
	if (!(i >= 0 && e[i].namespace !== Se)) for (; i >= 0 && (e[i].namespace !== Se || e[i].name !== n);) i--;
	return i < 0 ? n === "br" || n === "p" ? r : void 0 : (r += Ie(e, i + 1, t), e.length = i, r);
}
function Be(e, t, n) {
	pe.lastIndex = t;
	let r = pe.exec(e);
	if (!r) return;
	let [, i, a] = r, o = r[0], s = /* @__PURE__ */ new Map(), c;
	for (me.lastIndex = pe.lastIndex; c = me.exec(e);) {
		let [r, l, u, d, f, p, m, h] = c;
		if (u) {
			let n = me.lastIndex;
			return [
				i ? e.slice(t, n) : o + r,
				a,
				n,
				!i && l.endsWith("/"),
				s
			];
		}
		if (f && !m) break;
		if (!i) {
			let e = f ? p : h, t = Ne(d);
			s.has(t) || s.set(t, e || ""), o += l + xe(d, e, f, n);
		}
	}
	return [
		o,
		a,
		-1,
		!1,
		s
	];
}
function Ve(e, t, n) {
	for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
		let t = Be(e, r, {});
		if (t && t[1].toLowerCase() === n.toLowerCase()) return t[2] === -1 ? -1 : r;
	}
	return -1;
}
function He(e) {
	let t = {}, n = [], r = [], i = 0, a;
	for (; (a = e.indexOf("<", i)) !== -1;) {
		n.push(e.slice(i, a)), i = a + 1;
		let o = Be(e, a, t);
		if (o) {
			let [s, c, l, u, d] = o;
			if (l === -1) {
				t.unclosed = !0, n.push(be(e.slice(a))), i = e.length;
				break;
			}
			if (i = l, s[1] === "/") {
				let e = ze(r, n, Ne(c));
				e === void 0 ? t.closed = !0 : (e && (t.closed = !0), n.push(e + s));
			} else if (de.test(c)) t.element = !0, n.push(be(s));
			else {
				let a = "";
				if (fe.test(c)) {
					let r = Ve(e, l, c);
					if (r === -1) {
						t.unclosed = !0, n.push(be(s));
						continue;
					}
					a = be(e.slice(l, r)), i = r;
				}
				let o = Re(r, n, Ne(c), d, u);
				o === void 0 ? (t.closed = !0, n.push(be(s) + a)) : n.push(o, s + a);
			}
		} else he.lastIndex = a, he.test(e) ? (n.push(e.slice(a, he.lastIndex)), i = he.lastIndex) : (e.startsWith("<!--", a) && (t.unclosed = !0), n.push("&lt;"));
	}
	n.push(e.slice(i));
	for (let e = r.length - 1; e >= 0; e--) {
		let i = r[e];
		t.closed = !0, i.namespace === Se && i.name === "form" ? n[i.part] = be(n[i.part]) : n.push(`</${i.name}>`);
	}
	return n.join("");
}
var Ue = (e) => !T(e) || x(e);
function We(e, t) {
	if (Ue(e) || Ue(t) || t === Object.prototype) throw Error("Invalid value");
	let n = [{
		src: e,
		des: t
	}];
	for (; n.length;) {
		let { src: e, des: t } = n.pop();
		Object.keys(e).forEach((r) => {
			if (r === "__proto__") return;
			let i = e[r];
			if (x(i)) {
				let e = [];
				e.length = i.length, t[r] = e, n.push({
					src: i,
					des: e
				});
			} else T(i) ? ((!T(t[r]) || x(t[r])) && (t[r] = m()), n.push({
				src: i,
				des: t[r]
			})) : t[r] = i;
		});
	}
}
function Ge(e, t, n) {
	return {
		line: e,
		column: t,
		offset: n
	};
}
function Ke(e, t, n) {
	let r = {
		start: e,
		end: t
	};
	return n != null && (r.source = n), r;
}
var M = {
	EXPECTED_TOKEN: 1,
	INVALID_TOKEN_IN_PLACEHOLDER: 2,
	UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
	UNKNOWN_ESCAPE_SEQUENCE: 4,
	INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
	UNBALANCED_CLOSING_BRACE: 6,
	UNTERMINATED_CLOSING_BRACE: 7,
	EMPTY_PLACEHOLDER: 8,
	NOT_ALLOW_NEST_PLACEHOLDER: 9,
	INVALID_LINKED_FORMAT: 10,
	MUST_HAVE_MESSAGES_IN_PLURAL: 11,
	UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
	UNEXPECTED_EMPTY_LINKED_KEY: 13,
	UNEXPECTED_LEXICAL_ANALYSIS: 14,
	UNHANDLED_CODEGEN_NODE_TYPE: 15,
	UNHANDLED_MINIFIER_NODE_TYPE: 16
};
M.EXPECTED_TOKEN, M.INVALID_TOKEN_IN_PLACEHOLDER, M.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, M.UNKNOWN_ESCAPE_SEQUENCE, M.INVALID_UNICODE_ESCAPE_SEQUENCE, M.UNBALANCED_CLOSING_BRACE, M.UNTERMINATED_CLOSING_BRACE, M.EMPTY_PLACEHOLDER, M.NOT_ALLOW_NEST_PLACEHOLDER, M.INVALID_LINKED_FORMAT, M.MUST_HAVE_MESSAGES_IN_PLURAL, M.UNEXPECTED_EMPTY_LINKED_MODIFIER, M.UNEXPECTED_EMPTY_LINKED_KEY, M.UNEXPECTED_LEXICAL_ANALYSIS, M.UNHANDLED_CODEGEN_NODE_TYPE, M.UNHANDLED_MINIFIER_NODE_TYPE;
function qe(e, t, n = {}) {
	let { domain: r, messages: i, args: a } = n, o = SyntaxError(String(e));
	return o.code = e, t && (o.location = t), o.domain = r, o;
}
function Je(e) {
	throw e;
}
var Ye = " ", Xe = "\r", Ze = "\n", Qe = "\u2028", $e = "\u2029";
function et(e) {
	let t = e, n = 0, r = 1, i = 1, a = 0, o = (e) => t[e] === Xe && t[e + 1] === Ze, s = (e) => t[e] === Ze, c = (e) => t[e] === $e, l = (e) => t[e] === Qe, u = (e) => o(e) || s(e) || c(e) || l(e), d = () => n, f = () => r, p = () => i, m = () => a, h = (e) => o(e) || c(e) || l(e) ? Ze : t[e], g = () => h(n), _ = () => h(n + a);
	function v() {
		return a = 0, u(n) && (r++, i = 0), o(n) && n++, n++, i++, t[n];
	}
	function y() {
		return o(n + a) && a++, a++, t[n + a];
	}
	function b() {
		n = 0, r = 1, i = 1, a = 0;
	}
	function x(e = 0) {
		a = e;
	}
	function S() {
		let e = n + a;
		for (; e !== n;) v();
		a = 0;
	}
	return {
		index: d,
		line: f,
		column: p,
		peekOffset: m,
		charAt: h,
		currentChar: g,
		currentPeek: _,
		next: v,
		peek: y,
		reset: b,
		resetPeek: x,
		skipToPeek: S
	};
}
var tt = void 0, nt = "	", rt = "'", it = "tokenizer";
function at(e, t = {}) {
	let n = t.location !== !1, r = et(e), i = () => r.index(), a = () => Ge(r.line(), r.column(), r.index()), o = a(), s = i(), c = {
		currentType: 13,
		offset: s,
		startLoc: o,
		endLoc: o,
		lastType: 13,
		lastOffset: s,
		lastStartLoc: o,
		lastEndLoc: o,
		braceNest: 0,
		inLinked: !1,
		text: ""
	}, l = () => c, { onError: u } = t;
	function d(e, t, r, ...i) {
		let a = l();
		if (t.column += r, t.offset += r, u) {
			let r = qe(e, n ? Ke(a.startLoc, t) : null, {
				domain: it,
				args: i
			});
			u(r);
		}
	}
	function f(e, t, r) {
		e.endLoc = a(), e.currentType = t;
		let i = { type: t };
		return n && (i.loc = Ke(e.startLoc, e.endLoc)), r != null && (i.value = r), i;
	}
	let p = (e) => f(e, 13);
	function m(e, t) {
		return e.currentChar() === t ? (e.next(), t) : (d(M.EXPECTED_TOKEN, a(), 0, t), "");
	}
	function h(e) {
		let t = "";
		for (; e.currentPeek() === Ye || e.currentPeek() === Ze;) t += e.currentPeek(), e.peek();
		return t;
	}
	function g(e) {
		let t = h(e);
		return e.skipToPeek(), t;
	}
	function _(e) {
		if (e === tt) return !1;
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t === 95;
	}
	function v(e) {
		if (e === tt) return !1;
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function y(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = _(e.currentPeek());
		return e.resetPeek(), r;
	}
	function b(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = v(e.currentPeek() === "-" ? e.peek() : e.currentPeek());
		return e.resetPeek(), r;
	}
	function x(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = e.currentPeek() === rt;
		return e.resetPeek(), r;
	}
	function S(e, t) {
		let { currentType: n } = t;
		if (n !== 7) return !1;
		h(e);
		let r = e.currentPeek() === ".";
		return e.resetPeek(), r;
	}
	function C(e, t) {
		let { currentType: n } = t;
		if (n !== 8) return !1;
		h(e);
		let r = _(e.currentPeek());
		return e.resetPeek(), r;
	}
	function w(e, t) {
		let { currentType: n } = t;
		if (n !== 7 && n !== 11) return !1;
		h(e);
		let r = e.currentPeek() === ":";
		return e.resetPeek(), r;
	}
	function T(e, t) {
		let { currentType: n } = t;
		if (n !== 9) return !1;
		let r = () => {
			let t = e.currentPeek();
			return t === "{" ? _(e.peek()) : t === "@" || t === "|" || t === ":" || t === "." || t === Ye || !t ? !1 : t === Ze ? (e.peek(), r()) : D(e, !1);
		}, i = r();
		return e.resetPeek(), i;
	}
	function E(e) {
		h(e);
		let t = e.currentPeek() === "|";
		return e.resetPeek(), t;
	}
	function D(e, t = !0) {
		let n = (t = !1, r = "") => {
			let i = e.currentPeek();
			return i === "{" || i === "@" || !i ? t : i === "|" ? r !== Ye && r !== Ze : i === Ye ? (e.peek(), n(!0, Ye)) : i !== Ze || (e.peek(), n(!0, Ze));
		}, r = n();
		return t && e.resetPeek(), r;
	}
	function O(e, t) {
		let n = e.currentChar();
		if (n !== tt) return t(n) ? (e.next(), n) : null;
	}
	function k(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36;
	}
	function ee(e) {
		return O(e, k);
	}
	function A(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36 || t === 45;
	}
	function te(e) {
		return O(e, A);
	}
	function ne(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function j(e) {
		return O(e, ne);
	}
	function re(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57 || t >= 65 && t <= 70 || t >= 97 && t <= 102;
	}
	function ie(e) {
		return O(e, re);
	}
	function ae(e) {
		let t = "", n = "";
		for (; t = j(e);) n += t;
		return n;
	}
	function oe(e) {
		let t = "";
		for (;;) {
			let n = e.currentChar();
			if (n === "\\") {
				let r = e.peek();
				r === "{" || r === "}" || r === "@" || r === "|" || r === "\\" ? (t += n + r, e.next(), e.next()) : (e.resetPeek(), t += n, e.next());
			} else if (n === "{" || n === "}" || n === "@" || n === "|" || !n) break;
			else if (n === Ye || n === Ze) {
				if (D(e)) t += n, e.next();
				else if (E(e)) break;
				else t += n, e.next();
			} else t += n, e.next();
		}
		return t;
	}
	function se(e) {
		g(e);
		let t = "", n = "";
		for (; t = te(e);) n += t;
		let r = e.currentChar();
		if (r && r !== "}" && r !== tt && r !== Ye && r !== Ze && r !== "　") {
			let t = me(e);
			return d(M.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n + t), n + t;
		}
		return e.currentChar() === tt && d(M.UNTERMINATED_CLOSING_BRACE, a(), 0), n;
	}
	function ce(e) {
		g(e);
		let t = "";
		return e.currentChar() === "-" ? (e.next(), t += `-${ae(e)}`) : t += ae(e), e.currentChar() === tt && d(M.UNTERMINATED_CLOSING_BRACE, a(), 0), t;
	}
	function le(e) {
		return e !== rt && e !== Ze;
	}
	function ue(e) {
		g(e), m(e, "'");
		let t = "", n = "";
		for (; t = O(e, le);) n += t === "\\" ? de(e) : t;
		let r = e.currentChar();
		return r === Ze || r === tt ? (d(M.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), r === Ze && (e.next(), m(e, "'")), n) : (m(e, "'"), n);
	}
	function de(e) {
		let t = e.currentChar();
		switch (t) {
			case "\\":
			case "'": return e.next(), `\\${t}`;
			case "u": return fe(e, t, 4);
			case "U": return fe(e, t, 6);
			default: return d(M.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, t), "";
		}
	}
	function fe(e, t, n) {
		m(e, t);
		let r = "";
		for (let i = 0; i < n; i++) {
			let n = ie(e);
			if (!n) {
				d(M.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${t}${r}${e.currentChar()}`);
				break;
			}
			r += n;
		}
		return `\\${t}${r}`;
	}
	function pe(e) {
		return e !== "{" && e !== "}" && e !== Ye && e !== Ze;
	}
	function me(e) {
		g(e);
		let t = "", n = "";
		for (; t = O(e, pe);) n += t;
		return n;
	}
	function he(e) {
		let t = "", n = "";
		for (; t = ee(e);) n += t;
		return n;
	}
	function ge(e) {
		return e !== "{" && e !== "@" && e !== "|" && e !== "(" && e !== ")" && e !== Ye && e !== nt && e !== Ze;
	}
	function _e(e) {
		for (; e.currentChar() === nt;) e.next();
		let t = "", n;
		for (; (n = e.currentChar()) && ge(n);) t += n, e.next();
		return t;
	}
	function ve(e) {
		g(e);
		let t = m(e, "|");
		return g(e), t;
	}
	function ye(e, t) {
		let n = null;
		switch (e.currentChar()) {
			case "{": return t.braceNest >= 1 && d(M.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), e.next(), n = f(t, 2, "{"), g(e), t.braceNest++, n;
			case "}": return t.braceNest > 0 && t.currentType === 2 && d(M.EMPTY_PLACEHOLDER, a(), 0), e.next(), n = f(t, 3, "}"), t.braceNest--, t.braceNest > 0 && g(e), t.inLinked && t.braceNest === 0 && (t.inLinked = !1), n;
			case "@": return t.braceNest > 0 && d(M.UNTERMINATED_CLOSING_BRACE, a(), 0), n = be(e, t) || p(t), t.braceNest = 0, n;
			default: {
				let r = !0, i = !0, o = !0;
				if (E(e)) return t.braceNest > 0 && d(M.UNTERMINATED_CLOSING_BRACE, a(), 0), n = f(t, 1, ve(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (t.braceNest > 0 && (t.currentType === 4 || t.currentType === 5 || t.currentType === 6)) return d(M.UNTERMINATED_CLOSING_BRACE, a(), 0), t.braceNest = 0, xe(e, t);
				if (r = y(e, t)) return n = f(t, 4, se(e)), g(e), n;
				if (i = b(e, t)) return n = f(t, 5, ce(e)), g(e), n;
				if (o = x(e, t)) return n = f(t, 6, ue(e)), g(e), n;
				if (!r && !i && !o) return n = f(t, 12, me(e)), d(M.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n.value), g(e), n;
				break;
			}
		}
		return n;
	}
	function be(e, t) {
		let { currentType: n } = t, r = null, i = e.currentChar();
		switch (n !== 7 && n !== 8 && n !== 11 && n !== 9 || i !== Ze && i !== Ye || d(M.INVALID_LINKED_FORMAT, a(), 0), i) {
			case "@": return e.next(), r = f(t, 7, "@"), t.inLinked = !0, r;
			case ".": return g(e), e.next(), f(t, 8, ".");
			case ":": return g(e), e.next(), f(t, 9, ":");
			default: return E(e) ? (r = f(t, 1, ve(e)), t.braceNest = 0, t.inLinked = !1, r) : S(e, t) || w(e, t) ? (g(e), be(e, t)) : C(e, t) ? (g(e), f(t, 11, he(e))) : T(e, t) ? (g(e), i === "{" ? ye(e, t) || r : f(t, 10, _e(e))) : (n === 7 && d(M.INVALID_LINKED_FORMAT, a(), 0), t.braceNest = 0, t.inLinked = !1, xe(e, t));
		}
	}
	function xe(e, t) {
		let n = { type: 13 };
		if (t.braceNest > 0) return ye(e, t) || p(t);
		if (t.inLinked) return be(e, t) || p(t);
		switch (e.currentChar()) {
			case "{": return ye(e, t) || p(t);
			case "}": return d(M.UNBALANCED_CLOSING_BRACE, a(), 0), e.next(), f(t, 3, "}");
			case "@": return be(e, t) || p(t);
			default:
				if (E(e)) return n = f(t, 1, ve(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (D(e)) return f(t, 0, oe(e));
		}
		return n;
	}
	function Se() {
		let { currentType: e, offset: t, startLoc: n, endLoc: o } = c;
		return c.lastType = e, c.lastOffset = t, c.lastStartLoc = n, c.lastEndLoc = o, c.offset = i(), c.startLoc = a(), r.currentChar() === tt ? f(c, 13) : xe(r, c);
	}
	return {
		nextToken: Se,
		currentOffset: i,
		currentPosition: a,
		context: l
	};
}
var ot = "parser", st = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, ct = /\\([\\@{}|])/g;
function lt(e, t) {
	return t;
}
function ut(e, t, n) {
	switch (e) {
		case "\\\\": return "\\";
		case "\\'": return "'";
		default: {
			let e = parseInt(t || n, 16);
			return e <= 55295 || e >= 57344 ? String.fromCodePoint(e) : "�";
		}
	}
}
function dt(e = {}) {
	let t = e.location !== !1, { onError: n } = e;
	function r(e, r, i, a, ...o) {
		let s = e.currentPosition();
		if (s.offset += a, s.column += a, n) {
			let e = qe(r, t ? Ke(i, s) : null, {
				domain: ot,
				args: o
			});
			n(e);
		}
	}
	function i(e, n, r) {
		let i = { type: e };
		return t && (i.start = n, i.end = n, i.loc = {
			start: r,
			end: r
		}), i;
	}
	function a(e, n, r, i) {
		t && (e.end = n, e.loc && (e.loc.end = r));
	}
	function o(e, t) {
		let n = e.context(), r = i(3, n.offset, n.startLoc);
		return r.value = t.replace(ct, lt), a(r, e.currentOffset(), e.currentPosition()), r;
	}
	function s(e, t) {
		let { lastOffset: n, lastStartLoc: r } = e.context(), o = i(5, n, r);
		return o.index = parseInt(t, 10), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function c(e, t) {
		let { lastOffset: n, lastStartLoc: r } = e.context(), o = i(4, n, r);
		return o.key = t, e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function l(e, t) {
		let { lastOffset: n, lastStartLoc: r } = e.context(), o = i(9, n, r);
		return o.value = t.replace(st, ut), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function u(e) {
		let t = e.nextToken(), n = e.context(), { lastOffset: o, lastStartLoc: s } = n, c = i(8, o, s);
		return t.type === 11 ? (t.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, n.lastStartLoc, 0, ft(t)), c.value = t.value || "", a(c, e.currentOffset(), e.currentPosition()), { node: c }) : (r(e, M.UNEXPECTED_EMPTY_LINKED_MODIFIER, n.lastStartLoc, 0), c.value = "", a(c, o, s), {
			nextConsumeToken: t,
			node: c
		});
	}
	function d(e, t) {
		let n = e.context(), r = i(7, n.offset, n.startLoc);
		return r.value = t, a(r, e.currentOffset(), e.currentPosition()), r;
	}
	function p(e) {
		let t = e.context(), n = i(6, t.offset, t.startLoc), o = e.nextToken();
		if (o.type === 8) {
			let t = u(e);
			n.modifier = t.node, o = t.nextConsumeToken || e.nextToken();
		}
		switch (o.type !== 9 && r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(o)), o = e.nextToken(), o.type === 2 && (o = e.nextToken()), o.type) {
			case 10:
				o.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(o)), n.key = d(e, o.value || "");
				break;
			case 4:
				o.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(o)), n.key = c(e, o.value || "");
				break;
			case 5:
				o.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(o)), n.key = s(e, o.value || "");
				break;
			case 6:
				o.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(o)), n.key = l(e, o.value || "");
				break;
			default: {
				r(e, M.UNEXPECTED_EMPTY_LINKED_KEY, t.lastStartLoc, 0);
				let s = e.context(), c = i(7, s.offset, s.startLoc);
				return c.value = "", a(c, s.offset, s.startLoc), n.key = c, a(n, s.offset, s.startLoc), {
					nextConsumeToken: o,
					node: n
				};
			}
		}
		return a(n, e.currentOffset(), e.currentPosition()), { node: n };
	}
	function m(e) {
		let t = e.context(), n = i(2, t.currentType === 1 ? e.currentOffset() : t.offset, t.currentType === 1 ? t.endLoc : t.startLoc);
		n.items = [];
		let u = null;
		do {
			let i = u || e.nextToken();
			switch (u = null, i.type) {
				case 0:
					i.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(i)), n.items.push(o(e, i.value || ""));
					break;
				case 5:
					i.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(i)), n.items.push(s(e, i.value || ""));
					break;
				case 4:
					i.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(i)), n.items.push(c(e, i.value || ""));
					break;
				case 6:
					i.value ?? r(e, M.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, ft(i)), n.items.push(l(e, i.value || ""));
					break;
				case 7: {
					let t = p(e);
					n.items.push(t.node), u = t.nextConsumeToken || null;
					break;
				}
			}
		} while (t.currentType !== 13 && t.currentType !== 1);
		return a(n, t.currentType === 1 ? t.lastOffset : e.currentOffset(), t.currentType === 1 ? t.lastEndLoc : e.currentPosition()), n;
	}
	function h(e, t, n, o) {
		let s = e.context(), c = o.items.length === 0, l = i(1, t, n);
		l.cases = [], l.cases.push(o);
		do {
			let t = m(e);
			c ||= t.items.length === 0, l.cases.push(t);
		} while (s.currentType !== 13);
		return c && r(e, M.MUST_HAVE_MESSAGES_IN_PLURAL, n, 0), a(l, e.currentOffset(), e.currentPosition()), l;
	}
	function g(e) {
		let t = e.context(), { offset: n, startLoc: r } = t, i = m(e);
		return t.currentType === 13 ? i : h(e, n, r, i);
	}
	function _(n) {
		let o = at(n, f({}, e)), s = o.context(), c = i(0, s.offset, s.startLoc);
		return t && c.loc && (c.loc.source = n), c.body = g(o), e.onCacheKey && (c.cacheKey = e.onCacheKey(n)), s.currentType !== 13 && r(o, M.UNEXPECTED_LEXICAL_ANALYSIS, s.lastStartLoc, 0, n[s.offset] || ""), a(c, o.currentOffset(), o.currentPosition()), c;
	}
	return { parse: _ };
}
function ft(e) {
	if (e.type === 13) return "EOF";
	let t = (e.value || "").replace(/\r?\n/gu, "\\n");
	return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function pt(e, t = {}) {
	let n = {
		ast: e,
		helpers: /* @__PURE__ */ new Set()
	};
	return {
		context: () => n,
		helper: (e) => (n.helpers.add(e), e)
	};
}
function mt(e, t) {
	for (let n = 0; n < e.length; n++) ht(e[n], t);
}
function ht(e, t) {
	switch (e.type) {
		case 1:
			mt(e.cases, t), t.helper("plural");
			break;
		case 2:
			mt(e.items, t);
			break;
		case 6:
			ht(e.key, t), t.helper("linked"), t.helper("type");
			break;
		case 5:
			t.helper("interpolate"), t.helper("list");
			break;
		case 4: t.helper("interpolate"), t.helper("named");
	}
}
function gt(e, t = {}) {
	let n = pt(e);
	n.helper("normalize"), e.body && ht(e.body, n);
	let r = n.context();
	e.helpers = Array.from(r.helpers);
}
function _t(e) {
	let t = e.body;
	return t.type === 2 ? vt(t) : t.cases.forEach((e) => vt(e)), e;
}
function vt(e) {
	if (e.items.length === 1) {
		let t = e.items[0];
		(t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
	} else {
		let t = [];
		for (let n = 0; n < e.items.length; n++) {
			let r = e.items[n];
			if (r.type !== 3 && r.type !== 9 || r.value == null) break;
			t.push(r.value);
		}
		if (t.length === e.items.length) {
			e.static = A(t);
			for (let t = 0; t < e.items.length; t++) {
				let n = e.items[t];
				(n.type === 3 || n.type === 9) && delete n.value;
			}
		}
	}
}
function yt(e) {
	switch (e.t = e.type, e.type) {
		case 0: {
			let t = e;
			yt(t.body), t.b = t.body, delete t.body;
			break;
		}
		case 1: {
			let t = e, n = t.cases;
			for (let e = 0; e < n.length; e++) yt(n[e]);
			t.c = n, delete t.cases;
			break;
		}
		case 2: {
			let t = e, n = t.items;
			for (let e = 0; e < n.length; e++) yt(n[e]);
			t.i = n, delete t.items, t.static && (t.s = t.static, delete t.static);
			break;
		}
		case 3:
		case 9:
		case 8:
		case 7: {
			let t = e;
			t.value && (t.v = t.value, delete t.value);
			break;
		}
		case 6: {
			let t = e;
			yt(t.key), t.k = t.key, delete t.key, t.modifier && (yt(t.modifier), t.m = t.modifier, delete t.modifier);
			break;
		}
		case 5: {
			let t = e;
			t.i = t.index, delete t.index;
			break;
		}
		case 4: {
			let t = e;
			t.k = t.key, delete t.key;
			break;
		}
	}
	delete e.type;
}
function bt(e, t) {
	let { filename: n, breakLineCode: r, needIndent: i } = t, a = t.location !== !1, o = {
		filename: n,
		code: "",
		column: 1,
		line: 1,
		offset: 0,
		map: void 0,
		breakLineCode: r,
		needIndent: i,
		indentLevel: 0
	};
	a && e.loc && (o.source = e.loc.source);
	let s = () => o;
	function c(e, t) {
		o.code += e;
	}
	function l(e, t = !0) {
		let n = t ? r : "";
		c(i ? n + "  ".repeat(e) : n);
	}
	function u(e = !0) {
		let t = ++o.indentLevel;
		e && l(t);
	}
	function d(e = !0) {
		let t = --o.indentLevel;
		e && l(t);
	}
	function f() {
		l(o.indentLevel);
	}
	return {
		context: s,
		push: c,
		indent: u,
		deindent: d,
		newline: f,
		helper: (e) => `_${e}`,
		needIndent: () => o.needIndent
	};
}
function xt(e, t) {
	let { helper: n } = e;
	e.push(`${n("linked")}(`), Tt(e, t.key), t.modifier ? (e.push(", "), Tt(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function St(e, t) {
	let { helper: n, needIndent: r } = e;
	e.push(`${n("normalize")}([`), e.indent(r());
	let i = t.items.length;
	for (let n = 0; n < i && (Tt(e, t.items[n]), n !== i - 1); n++) e.push(", ");
	e.deindent(r()), e.push("])");
}
function Ct(e, t) {
	let { helper: n, needIndent: r } = e;
	if (t.cases.length > 1) {
		e.push(`${n("plural")}([`), e.indent(r());
		let i = t.cases.length;
		for (let n = 0; n < i && (Tt(e, t.cases[n]), n !== i - 1); n++) e.push(", ");
		e.deindent(r()), e.push("])");
	}
}
function wt(e, t) {
	t.body ? Tt(e, t.body) : e.push("null");
}
function Tt(e, t) {
	let { helper: n } = e;
	switch (t.type) {
		case 0:
			wt(e, t);
			break;
		case 1:
			Ct(e, t);
			break;
		case 2:
			St(e, t);
			break;
		case 6:
			xt(e, t);
			break;
		case 8:
		case 7:
			e.push(JSON.stringify(t.value), t);
			break;
		case 5:
			e.push(`${n("interpolate")}(${n("list")}(${t.index}))`, t);
			break;
		case 4:
			e.push(`${n("interpolate")}(${n("named")}(${JSON.stringify(t.key)}))`, t);
			break;
		case 9:
		case 3: e.push(JSON.stringify(t.value), t);
	}
}
var Et = (e, t = {}) => {
	let n = C(t.mode) ? t.mode : "normal", r = C(t.filename) ? t.filename : "message.intl";
	t.sourceMap;
	let i = t.breakLineCode == null ? n === "arrow" ? ";" : "\n" : t.breakLineCode, a = t.needIndent ? t.needIndent : n !== "arrow", o = e.helpers || [], s = bt(e, {
		filename: r,
		breakLineCode: i,
		needIndent: a
	});
	s.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), s.indent(a), o.length > 0 && (s.push(`const { ${A(o.map((e) => `${e}: _${e}`), ", ")} } = ctx`), s.newline()), s.push("return "), Tt(s, e), s.deindent(a), s.push("}"), delete e.helpers;
	let { code: c, map: l } = s.context();
	return {
		ast: e,
		code: c,
		map: l ? l.toJSON() : void 0
	};
};
function Dt(e, t = {}) {
	let n = f({}, t), r = !!n.jit, i = !!n.minify, a = n.optimize == null || n.optimize, o = dt(n).parse(e);
	return r ? (a && _t(o), i && yt(o), {
		ast: o,
		code: ""
	}) : (gt(o, n), Et(o, n));
}
function Ot() {
	typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (g().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (g().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function kt(e) {
	return T(e) && zt(e) === 0 && (v(e, "b") || v(e, "body"));
}
var At = ["b", "body"];
function jt(e) {
	return Kt(e, At);
}
var Mt = ["c", "cases"];
function Nt(e) {
	return Kt(e, Mt, []);
}
var Pt = ["s", "static"];
function Ft(e) {
	return Kt(e, Pt);
}
var It = ["i", "items"];
function Lt(e) {
	return Kt(e, It, []);
}
var Rt = ["t", "type"];
function zt(e) {
	return Kt(e, Rt);
}
var Bt = ["v", "value"];
function Vt(e, t) {
	let n = Kt(e, Bt);
	if (n != null) return n;
	throw Jt(t);
}
var Ht = ["m", "modifier"];
function Ut(e) {
	return Kt(e, Ht);
}
var Wt = ["k", "key"];
function Gt(e) {
	let t = Kt(e, Wt);
	if (t) return t;
	throw Jt(6);
}
function Kt(e, t, n) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (v(e, r) && e[r] != null) return e[r];
	}
	return n;
}
var qt = [
	...At,
	...Mt,
	...Pt,
	...It,
	...Wt,
	...Ht,
	...Bt,
	...Rt
];
function Jt(e) {
	return /* @__PURE__ */ Error(`unhandled node type: ${e}`);
}
function Yt(e) {
	return (t) => Xt(t, e);
}
function Xt(e, t) {
	let n = jt(t);
	if (n == null) throw Jt(0);
	if (zt(n) === 1) {
		let t = Nt(n);
		return e.plural(t.reduce((t, n) => [...t, Zt(e, n)], []));
	}
	return Zt(e, n);
}
function Zt(e, t) {
	let n = Ft(t);
	if (n != null) return e.type === "text" ? n : e.normalize([n]);
	{
		let n = Lt(t).reduce((t, n) => [...t, Qt(e, n)], []);
		return e.normalize(n);
	}
}
function Qt(e, t) {
	let n = zt(t);
	switch (n) {
		case 3:
		case 9: return Vt(t, n);
		case 4: {
			let r = t;
			if (v(r, "k") && r.k) return e.interpolate(e.named(r.k));
			if (v(r, "key") && r.key) return e.interpolate(e.named(r.key));
			throw Jt(n);
		}
		case 5: {
			let r = t;
			if (v(r, "i") && c(r.i)) return e.interpolate(e.list(r.i));
			if (v(r, "index") && c(r.index)) return e.interpolate(e.list(r.index));
			throw Jt(n);
		}
		case 6: {
			let n = t, r = Ut(n), i = Gt(n);
			return e.linked(Qt(e, i), r ? Qt(e, r) : void 0, e.type);
		}
		case 7:
		case 8: return Vt(t, n);
		default: throw Error(`unhandled node on format message part: ${n}`);
	}
}
var $t = (e) => e, en = m();
function tn(e, t = {}) {
	let n = !1, r = t.onError || Je;
	return t.onError = (e) => {
		n = !0, r(e);
	}, {
		...Dt(e, t),
		detectError: n
	};
}
/* #__NO_SIDE_EFFECTS__ */
function nn(e, t) {
	if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && C(e)) {
		w(t.warnHtmlMessage) && t.warnHtmlMessage;
		let n = (t.onCacheKey || $t)(e), r = en[n];
		if (r) return r;
		let { ast: i, detectError: a } = tn(e, {
			...t,
			location: !1,
			jit: !0
		}), o = Yt(i);
		return a ? o : en[n] = o;
	}
	{
		if (!kt(e)) return (() => e);
		let t = e.cacheKey;
		return t ? en[t] || (en[t] = Yt(e)) : Yt(e);
	}
}
var rn = null;
function an(e) {
	rn = e;
}
function on(e, t, n) {
	rn && rn.emit("i18n:init", {
		timestamp: Date.now(),
		i18n: e,
		version: t,
		meta: n
	});
}
var sn = /* #__PURE__*/ cn("function:translate");
function cn(e) {
	return (t) => rn && rn.emit(e, t);
}
var ln = {
	INVALID_ARGUMENT: 17,
	INVALID_DATE_ARGUMENT: 18,
	INVALID_ISO_DATE_ARGUMENT: 19,
	NOT_SUPPORT_NON_STRING_MESSAGE: 20,
	NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
	NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
	NOT_SUPPORT_LOCALE_TYPE: 23
};
function un(e) {
	return qe(e, null, void 0);
}
ln.INVALID_ARGUMENT, ln.INVALID_DATE_ARGUMENT, ln.INVALID_ISO_DATE_ARGUMENT, ln.NOT_SUPPORT_NON_STRING_MESSAGE, ln.NOT_SUPPORT_LOCALE_PROMISE_VALUE, ln.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION, ln.NOT_SUPPORT_LOCALE_TYPE;
function dn(e, t) {
	return t.locale == null ? pn(e.locale) : pn(t.locale);
}
var fn;
function pn(e) {
	if (C(e)) return e;
	if (S(e)) {
		if (e.resolvedOnce && fn != null) return fn;
		if (e.constructor.name === "Function") {
			let t = e();
			if (E(t)) throw un(ln.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
			return fn = t;
		}
		throw un(ln.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
	}
	throw un(ln.NOT_SUPPORT_LOCALE_TYPE);
}
function mn(e, t, n) {
	return [.../* @__PURE__ */ new Set([n, ...x(t) ? t : T(t) ? Object.keys(t).filter((e) => e !== "default") : C(t) ? [t] : [n]])];
}
function hn(e, t, n) {
	let r = C(n) ? n : jn, i = e, a;
	T(t) ? (i.__localeChainObjectCache ||= /* @__PURE__ */ new WeakMap(), a = i.__localeChainObjectCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainObjectCache.set(t, a))) : (i.__localeChainCache ||= /* @__PURE__ */ new Map(), a = i.__localeChainCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainCache.set(t, a)));
	let o = a.get(r);
	if (o) return o;
	let s = [], c = [n];
	for (; x(c);) c = gn(s, c, t);
	let l = x(t) || !k(t) ? t : t.default ? t.default : null;
	return c = C(l) ? [l] : l, x(c) && gn(s, c, !1), a.set(r, s), s;
}
function gn(e, t, n) {
	let r = !0;
	for (let i = 0; i < t.length && w(r); i++) C(t[i]) && (r = _n(e, t[i], n));
	return r;
}
function _n(e, t, n) {
	let r, i = t.split("-");
	do
		r = vn(e, i.join("-"), n), i.splice(-1, 1);
	while (i.length && r === !0);
	return r;
}
function vn(e, t, n) {
	let r = !1;
	if (!e.includes(t) && (r = !0, t)) {
		r = t[t.length - 1] !== "!";
		let i = t.replace(/!/g, "");
		e.push(i), (x(n) || k(n)) && n[i] && (r = n[i]);
	}
	return r;
}
var yn = [];
yn[0] = {
	w: [0],
	i: [3, 0],
	"[": [4],
	o: [7]
}, yn[1] = {
	w: [1],
	".": [2],
	"[": [4],
	o: [7]
}, yn[2] = {
	w: [2],
	i: [3, 0],
	0: [3, 0]
}, yn[3] = {
	i: [3, 0],
	0: [3, 0],
	w: [1, 1],
	".": [2, 1],
	"[": [4, 1],
	o: [7, 1]
}, yn[4] = {
	"'": [5, 0],
	"\"": [6, 0],
	"[": [4, 2],
	"]": [1, 3],
	o: 8,
	l: [4, 0]
}, yn[5] = {
	"'": [4, 0],
	o: 8,
	l: [5, 0]
}, yn[6] = {
	"\"": [4, 0],
	o: 8,
	l: [6, 0]
};
var bn = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function xn(e) {
	return bn.test(e);
}
function Sn(e) {
	let t = e.charCodeAt(0);
	return t === e.charCodeAt(e.length - 1) && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Cn(e) {
	if (e == null) return "o";
	switch (e.charCodeAt(0)) {
		case 91:
		case 93:
		case 46:
		case 34:
		case 39: return e;
		case 95:
		case 36:
		case 45: return "i";
		case 9:
		case 10:
		case 13:
		case 160:
		case 65279:
		case 8232:
		case 8233: return "w";
	}
	return "i";
}
function wn(e) {
	let t = e.trim();
	return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : xn(t) ? Sn(t) : "*" + t;
}
function Tn(e) {
	let t = [], n = -1, r = 0, i = 0, a, o, s, c, l, u, d, f = [];
	f[0] = () => {
		o === void 0 ? o = s : o += s;
	}, f[1] = () => {
		o !== void 0 && (t.push(o), o = void 0);
	}, f[2] = () => {
		f[0](), i++;
	}, f[3] = () => {
		if (i > 0) i--, r = 4, f[0]();
		else {
			if (i = 0, o === void 0 || (o = wn(o), o === !1)) return !1;
			f[1]();
		}
	};
	function p() {
		let t = e[n + 1];
		if (r === 5 && t === "'" || r === 6 && t === "\"") return n++, s = "\\" + t, f[0](), !0;
	}
	for (; r !== null;) if (n++, a = e[n], !(a === "\\" && p())) {
		if (c = Cn(a), d = yn[r], l = d[c] || d.l || 8, l === 8 || (r = l[0], l[1] !== void 0 && (u = f[l[1]], u && (s = a, u() === !1)))) return;
		if (r === 7) return t;
	}
}
var En = /* @__PURE__ */ new Map();
function Dn(e, t) {
	return T(e) ? y(e, t) : null;
}
function On(e, t) {
	if (!T(e)) return null;
	let n = En.get(t);
	if (n || (n = Tn(t), n && En.set(t, n)), !n) return null;
	let r = n.length, i = e, a = 0;
	for (; a < r;) {
		let e = n[a];
		if (qt.includes(e) && kt(i) || !T(i)) return null;
		let t = y(i, e);
		if (t === void 0 || S(i)) return null;
		i = t, a++;
	}
	return i;
}
var kn = {
	NOT_FOUND_KEY: 1,
	FALLBACK_TO_TRANSLATE: 2,
	CANNOT_FORMAT_NUMBER: 3,
	FALLBACK_TO_NUMBER_FORMAT: 4,
	CANNOT_FORMAT_DATE: 5,
	FALLBACK_TO_DATE_FORMAT: 6,
	EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER: 7,
	INVALID_NUMBER_ARGUMENT: 8,
	INVALID_DATE_ARGUMENT: 9
};
kn.NOT_FOUND_KEY, kn.FALLBACK_TO_TRANSLATE, kn.CANNOT_FORMAT_NUMBER, kn.FALLBACK_TO_NUMBER_FORMAT, kn.CANNOT_FORMAT_DATE, kn.FALLBACK_TO_DATE_FORMAT, kn.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER, kn.INVALID_NUMBER_ARGUMENT, kn.INVALID_DATE_ARGUMENT;
var An = "11.4.24", jn = "en-US", Mn = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Nn() {
	return {
		upper: (e, t) => t === "text" && C(e) ? e.toUpperCase() : t === "vnode" && T(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
		lower: (e, t) => t === "text" && C(e) ? e.toLowerCase() : t === "vnode" && T(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
		capitalize: (e, t) => t === "text" && C(e) ? Mn(e) : t === "vnode" && T(e) && "__v_isVNode" in e ? Mn(e.children) : e
	};
}
var Pn;
function Fn(e) {
	Pn = e;
}
var In;
function Ln(e) {
	In = e;
}
var Rn;
function zn(e) {
	Rn = e;
}
var Bn = null, Vn = /* @__NO_SIDE_EFFECTS__ */ () => Bn, Hn = null, Un = (e) => {
	Hn = e;
}, Wn = () => Hn, Gn = 0;
function Kn(e = {}) {
	let t = S(e.onWarn) ? e.onWarn : te, n = C(e.version) ? e.version : An, r = C(e.locale) || S(e.locale) ? e.locale : jn, i = S(r) ? jn : r, a = x(e.fallbackLocale) || k(e.fallbackLocale) || C(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i, o = k(e.messages) ? e.messages : qn(i), s = k(e.datetimeFormats) ? e.datetimeFormats : qn(i), c = k(e.numberFormats) ? e.numberFormats : qn(i), l = f(m(), e.modifiers, Nn()), d = e.pluralRules || m(), p = S(e.missing) ? e.missing : null, h = w(e.missingWarn) || u(e.missingWarn) ? e.missingWarn : !0, g = w(e.fallbackWarn) || u(e.fallbackWarn) ? e.fallbackWarn : !0, _ = !!e.fallbackFormat, v = !!e.unresolving, y = S(e.postTranslation) ? e.postTranslation : null, b = k(e.processor) ? e.processor : null, E = !w(e.warnHtmlMessage) || e.warnHtmlMessage, D = !!e.escapeParameter, O = S(e.messageCompiler) ? e.messageCompiler : Pn, ee = S(e.messageResolver) ? e.messageResolver : In || Dn, A = S(e.localeFallbacker) ? e.localeFallbacker : Rn || mn, ne = T(e.fallbackContext) ? e.fallbackContext : void 0, j = e, re = T(j.__datetimeFormatters) ? j.__datetimeFormatters : /* @__PURE__ */ new Map(), ie = T(j.__numberFormatters) ? j.__numberFormatters : /* @__PURE__ */ new Map(), ae = T(j.__meta) ? j.__meta : {};
	Gn++;
	let oe = {
		version: n,
		cid: Gn,
		locale: r,
		fallbackLocale: a,
		messages: o,
		modifiers: l,
		pluralRules: d,
		missing: p,
		missingWarn: h,
		fallbackWarn: g,
		fallbackFormat: _,
		unresolving: v,
		postTranslation: y,
		processor: b,
		warnHtmlMessage: E,
		escapeParameter: D,
		messageCompiler: O,
		messageResolver: ee,
		localeFallbacker: A,
		fallbackContext: ne,
		onWarn: t,
		__meta: ae
	};
	return oe.datetimeFormats = s, oe.numberFormats = c, oe.__datetimeFormatters = re, oe.__numberFormatters = ie, __INTLIFY_PROD_DEVTOOLS__ && on(oe, n, ae), oe;
}
var qn = (e) => ({ [e]: m() });
function Jn(e, t, n, r, i) {
	let { missing: a, onWarn: o } = e;
	if (a !== null) {
		let r = a(e, n, t, i);
		return C(r) ? r : t;
	}
	return t;
}
function Yn(e, t) {
	let n = e;
	T(t) ? n.__localeChainObjectCache?.delete(t) : n.__localeChainCache?.delete(t);
}
function Xn(e, t, n) {
	Yn(e, n), e.fallbackContext && Yn(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Zn(e, t) {
	return e !== t && e.split("-")[0] === t.split("-")[0];
}
function Qn(e, t) {
	let n = t.indexOf(e);
	if (n === -1) return !1;
	for (let r = n + 1; r < t.length; r++) if (Zn(e, t[r])) return !0;
	return !1;
}
function $n(e, t, n, r, i, a, o) {
	let { fallbackLocale: s, localeFallbacker: c, onWarn: l } = e, u = c(e, s, n);
	for (let n = 0; n < u.length; n++) {
		let a = u[n];
		if (k(y(y(r, a) || {}, t)) && C(a)) return a;
		Jn(e, t, a, i, o);
	}
	return null;
}
function er(e, t, n) {
	let r = `${e}__${t}`;
	return k(n) && !d(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function tr(e, t, n) {
	for (let r in n) {
		let n = `${t}__${r}`;
		for (let t of e.keys()) (t === n || t.startsWith(`${n}__`)) && e.delete(t);
	}
}
function nr(e, t, n, r) {
	let [, i, a, o] = e, s = n;
	return C(i) ? t.key = i : k(i) && Object.keys(i).forEach((e) => {
		r.includes(e) ? s[e] = i[e] : t[e] = i[e];
	}), C(a) ? t.locale = a : k(a) && (s = a), k(o) && (s = o), s;
}
var rr = typeof Intl < "u";
rr && Intl.DateTimeFormat, rr && Intl.NumberFormat;
function ir(e, ...t) {
	let { datetimeFormats: n, unresolving: r, onWarn: i } = e, { __datetimeFormatters: a } = e;
	if (!C(t[0]) && !l(t[0]) && !c(t[0])) return "";
	let [o, s, u, d] = or(...t), p = w(u.missingWarn) ? u.missingWarn : e.missingWarn, m = w(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, h = !!u.part, g = dn(e, u);
	if (!C(o) || o === "") {
		let e = new Intl.DateTimeFormat(g.replace(/!/g, ""), d);
		return h ? e.formatToParts(s) : e.format(s);
	}
	let _ = $n(e, o, g, n, p, m, "datetime format");
	if (!C(_)) return r ? -1 : o;
	let v = n[_][o], y = er(_, o, d), b = a.get(y);
	return b || (b = new Intl.DateTimeFormat(_, f({}, v, d)), a.set(y, b)), h ? b.formatToParts(s) : b.format(s);
}
var ar = [
	"localeMatcher",
	"weekday",
	"era",
	"year",
	"month",
	"day",
	"hour",
	"minute",
	"second",
	"timeZoneName",
	"formatMatcher",
	"hour12",
	"timeZone",
	"dateStyle",
	"timeStyle",
	"calendar",
	"dayPeriod",
	"numberingSystem",
	"hourCycle",
	"fractionalSecondDigits"
];
function or(...e) {
	let [t] = e, n = m(), r = m(), i;
	if (C(t)) {
		let e = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
		if (!e) throw un(ln.INVALID_ISO_DATE_ARGUMENT);
		let n = e[3] ? e[3].trim().startsWith("T") ? `${e[1].trim()}${e[3].trim()}` : `${e[1].trim()}T${e[3].trim()}` : e[1].trim();
		i = new Date(n);
		try {
			i.toISOString();
		} catch {
			throw un(ln.INVALID_ISO_DATE_ARGUMENT);
		}
	} else if (l(t)) {
		if (isNaN(t.getTime())) throw un(ln.INVALID_DATE_ARGUMENT);
		i = t;
	} else if (c(t)) i = t;
	else throw un(ln.INVALID_ARGUMENT);
	let a = nr(e, n, r, ar);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function sr(e, t, n) {
	tr(e.__datetimeFormatters, t, n);
}
function cr(e, ...t) {
	let { numberFormats: n, unresolving: r, onWarn: i } = e, { __numberFormatters: a } = e;
	if (!c(t[0])) return "";
	let [o, s, l, u] = ur(...t), d = w(l.missingWarn) ? l.missingWarn : e.missingWarn, p = w(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, m = !!l.part, h = dn(e, l);
	if (!C(o) || o === "") {
		let e = new Intl.NumberFormat(h.replace(/!/g, ""), u);
		return m ? e.formatToParts(s) : e.format(s);
	}
	let g = $n(e, o, h, n, d, p, "number format");
	if (!C(g)) return r ? -1 : o;
	let _ = n[g][o], v = er(g, o, u), y = a.get(v);
	return y || (y = new Intl.NumberFormat(g, f({}, _, u)), a.set(v, y)), m ? y.formatToParts(s) : y.format(s);
}
var lr = [
	"localeMatcher",
	"style",
	"currency",
	"currencyDisplay",
	"currencySign",
	"useGrouping",
	"minimumIntegerDigits",
	"minimumFractionDigits",
	"maximumFractionDigits",
	"minimumSignificantDigits",
	"maximumSignificantDigits",
	"compactDisplay",
	"notation",
	"signDisplay",
	"unit",
	"unitDisplay",
	"roundingMode",
	"roundingPriority",
	"roundingIncrement",
	"trailingZeroDisplay"
];
function ur(...e) {
	let [t] = e, n = m(), r = m();
	if (!c(t)) throw un(ln.INVALID_ARGUMENT);
	let i = t, a = nr(e, n, r, lr);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function dr(e, t, n) {
	tr(e.__numberFormatters, t, n);
}
var fr = (e) => e, pr = (e) => "", mr = "text", hr = (e) => e.length === 0 ? "" : A(e), gr = ee;
function _r(e, t) {
	return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function vr(e) {
	let t = c(e.pluralIndex) ? e.pluralIndex : -1;
	return c(e.named?.count) ? e.named.count : c(e.named?.n) ? e.named.n : t;
}
function yr(e = {}) {
	let t = e.locale, n = vr(e), r = C(t) && e.pluralRules && S(y(e.pluralRules, t)) ? e.pluralRules[t] : _r, i = r === _r ? void 0 : _r, a = (e) => e[r(n, e.length, i)], o = e.list || [], s = (e) => o[e], l = e.named || m(), u = c(e.pluralIndex), d = (t) => {
		let n = b(t) ? y(l, t) : l[t];
		return u && !n && (t === "count" || t === "n") ? e.pluralIndex : n;
	};
	function p(t, n) {
		return (S(e.messages) ? e.messages(t, !!n) : T(e.messages) ? e.messages[t] : !1) || (e.parent ? e.parent.message(t) : pr);
	}
	let h = (t) => e.modifiers ? y(e.modifiers, t) : fr, g = S(e.processor?.normalize) ? e.processor.normalize : hr, _ = S(e.processor?.interpolate) ? e.processor.interpolate : gr, v = {
		list: s,
		named: d,
		plural: a,
		linked: (e, ...t) => {
			let [n, r] = t, i = "text", a = "";
			t.length === 1 ? T(n) ? (a = n.modifier || a, i = n.type || i) : C(n) && (a = n || a) : t.length === 2 && (C(n) && (a = n || a), C(r) && (i = r || i));
			let o = p(e, !0)(v), s = o === "" || o === void 0 ? e : o, c = i === "vnode" && x(s) && a ? s[0] : s;
			if (!a) return c;
			let l = h(a);
			return S(l) ? l(c, i) : c;
		},
		message: p,
		type: C(e.processor?.type) ? e.processor.type : mr,
		interpolate: _,
		normalize: g,
		values: f(m(), o, l, u ? {
			count: d("count"),
			n: d("n")
		} : {})
	};
	return v;
}
var br = () => "", xr = (e) => S(e), Sr = (e) => C(e) || kt(e) || xr(e);
function Cr(e, ...t) {
	let { fallbackFormat: n, postTranslation: r, unresolving: i, messageCompiler: a, fallbackLocale: o, messages: s } = e, [c, l] = Ar(...t), u = w(l.missingWarn) ? l.missingWarn : e.missingWarn, d = w(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, p = w(l.escapeParameter) ? l.escapeParameter : e.escapeParameter, h = !!l.resolvedMessage, g = C(l.default) || w(l.default) ? w(l.default) ? a ? c : () => c : l.default : n ? a ? c : () => c : null, _ = n || g != null && (C(g) || S(g)), v = dn(e, l);
	p && wr(l);
	let [b, x, T] = h ? [
		c,
		v,
		y(s, v) || m()
	] : Dr(e, c, v, o, d, u), E = b, D = c;
	if (!h && !Sr(E) && _ && (E = g, D = E), !h && (!Sr(E) || !C(x))) return i ? -1 : c;
	let O = !1, k = xr(E) ? E : Or(e, c, x, E, D, () => {
		O = !0;
	});
	if (O) return E;
	let ee = kr(e, k, yr(Mr(e, x, T, l, p))), A = r ? r(ee, c) : ee;
	if (p && C(A) && (A = He(A)), __INTLIFY_PROD_DEVTOOLS__) {
		let t = {
			timestamp: Date.now(),
			key: C(c) ? c : xr(E) ? E.key : "",
			locale: x || (xr(E) ? E.locale : ""),
			format: C(E) ? E : xr(E) ? E.source : "",
			message: A
		};
		t.meta = f({}, e.__meta, /* @__PURE__ */ Vn() || {}), sn(t);
	}
	return A;
}
function wr(e) {
	if (x(e.list) && (e.list = e.list.map((e) => C(e) ? ne(e) : e)), T(e.named)) {
		let t = e.named, n = m();
		for (let e of Object.keys(t)) {
			let r = t[e];
			n[e] = C(r) ? ne(r) : r;
		}
		e.named = n;
	}
}
function Tr(e) {
	return C(e) ? e : ne(ee(e));
}
function Er(e, t) {
	return !t || S(e?.interpolate) ? e : f({}, e, { interpolate: Tr });
}
function Dr(e, t, n, r, i, a) {
	let { messages: o, onWarn: s, messageResolver: c, localeFallbacker: l } = e, u = l(e, r, n), d = m(), f, p = null;
	for (let n = 0; n < u.length && (f = u[n], d = y(o, f) || m(), (p = c(d, t)) === null && (p = y(d, t)), !Sr(p)); n++) if (!Qn(f, u)) {
		let n = Jn(e, t, f, a, "translate");
		n !== t && (p = n);
	}
	return [
		p,
		f,
		d
	];
}
function Or(e, t, n, r, i, a) {
	let { messageCompiler: o, warnHtmlMessage: s } = e;
	if (xr(r)) {
		let e = r;
		return e.locale = e.locale || n, e.key = e.key || t, e;
	}
	if (o == null) {
		let e = (() => r);
		return e.locale = n, e.key = t, e;
	}
	let c = o(r, jr(e, n, i, r, s, a));
	return c.locale = n, c.key = t, c.source = r, c;
}
function kr(e, t, n) {
	return t(n);
}
function Ar(...e) {
	let [t, n, r] = e, i = m();
	if (!C(t) && !c(t) && !xr(t) && !kt(t)) throw un(ln.INVALID_ARGUMENT);
	let a = c(t) ? String(t) : (xr(t), t);
	return c(n) ? i.plural = n : C(n) ? i.default = n : k(n) && !d(n) ? i.named = n : x(n) && (i.list = n), c(r) ? i.plural = r : C(r) ? i.default = r : k(r) && f(i, r), [a, i];
}
function jr(e, t, n, r, i, a) {
	return {
		locale: t,
		key: n,
		warnHtmlMessage: i,
		onError: (e) => {
			throw a && a(e), e;
		},
		onCacheKey: (e) => o(t, n, e)
	};
}
function Mr(e, t, n, r, i) {
	let { modifiers: a, pluralRules: o, messageResolver: s, fallbackLocale: l, fallbackWarn: u, missingWarn: d, fallbackContext: f } = e, p = {
		locale: t,
		modifiers: a,
		pluralRules: o,
		messages: (r, i) => {
			let a = s(n, r);
			if (a == null && (f || i)) {
				let [n, , i] = Dr(f || e, r, t, l, u, d);
				a = n ?? s(i, r);
			}
			if (C(a) || kt(a)) {
				let n = !1, i = Or(e, r, t, a, r, () => {
					n = !0;
				});
				return n ? br : i;
			}
			return xr(a) ? a : br;
		}
	}, m = Er(e.processor, i);
	return m && (p.processor = m), r.list && (p.list = r.list), r.named && (p.named = r.named), c(r.plural) && (p.pluralIndex = r.plural), p;
}
Ot();
// @__NO_SIDE_EFFECTS__
function Nr(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var N = {}, Pr = [], Fr = () => {}, Ir = () => !1, Lr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Rr = (e) => e.startsWith("onUpdate:"), zr = Object.assign, Br = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, Vr = Object.prototype.hasOwnProperty, P = (e, t) => Vr.call(e, t), F = Array.isArray, Hr = (e) => Zr(e) === "[object Map]", Ur = (e) => Zr(e) === "[object Set]", Wr = (e) => Zr(e) === "[object Date]", Gr = (e) => Zr(e) === "[object RegExp]", I = (e) => typeof e == "function", Kr = (e) => typeof e == "string", qr = (e) => typeof e == "symbol", Jr = (e) => typeof e == "object" && !!e, Yr = (e) => (Jr(e) || I(e)) && I(e.then) && I(e.catch), Xr = Object.prototype.toString, Zr = (e) => Xr.call(e), Qr = (e) => Zr(e).slice(8, -1), $r = (e) => Zr(e) === "[object Object]", ei = (e) => Kr(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ti = /* @__PURE__ */ Nr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ni = 1e4, ri = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ni && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ii = /-\w/g, ai = /* @__PURE__ */ ri((e) => e.replace(ii, (e) => e.slice(1).toUpperCase())), oi = /\B([A-Z])/g, si = /* @__PURE__ */ ri((e) => e.replace(oi, "-$1").toLowerCase()), ci = /* @__PURE__ */ ri((e) => e.charAt(0).toUpperCase() + e.slice(1)), li = /* @__PURE__ */ ri((e) => e ? `on${ci(e)}` : ""), ui = (e, t) => !Object.is(e, t), di = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, fi = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, pi = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, mi = (e) => {
	let t = Kr(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, hi, gi = () => hi ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, _i = /* @__PURE__ */ Nr("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function vi(e) {
	if (F(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = Kr(r) ? Si(r) : vi(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (Kr(e) || Jr(e)) return e;
}
var yi = /;(?![^(]*\))/g, bi = /:([^]+)/, xi = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Si(e) {
	let t = {};
	return e.replace(xi, (e) => e.startsWith("/*") ? "" : e).split(yi).forEach((e) => {
		if (e) {
			let n = e.split(bi);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ci(e) {
	let t = "";
	if (Kr(e)) t = e;
	else if (F(e)) for (let n = 0; n < e.length; n++) {
		let r = Ci(e[n]);
		r && (t += r + " ");
	}
	else if (Jr(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function wi(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !Kr(t) && (e.class = Ci(t)), n && (e.style = vi(n)), e;
}
var Ti = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Ei = /* @__PURE__ */ Nr(Ti);
Ti + "";
function Di(e) {
	return !!e || e === "";
}
function Oi(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Mi(e[i], t[i], n);
	return r;
}
function ki(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Mi(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ai(e, t, n) {
	let r = Hr(e), i = Hr(t);
	if (r || i || (r = Ur(e), i = Ur(t), r || i)) return r && i ? ki(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = P(e, r), a = P(t, r);
		if (i && !a || !i && a || !Mi(e[r], t[r], n)) return !1;
	}
	return Pi(e) === Pi(t);
}
function ji(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Mi(e, t, n) {
	if (e === t) return !0;
	let r = Wr(e), i = Wr(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = qr(e), i = qr(t), r || i ? e === t : (r = F(e), i = F(t), r || i ? r && i ? ji(e, t, n, Oi) : !1 : (r = Jr(e), i = Jr(t), r || i ? !r || !i ? !1 : ji(e, t, n, Ai) : String(e) === String(t))));
}
function Ni(e, t) {
	return e.findIndex((e) => Mi(e, t));
}
function Pi(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Zr(e) : String(e);
}
var Fi = (e) => !!(e && e.__v_isRef === !0), Ii = (e) => Kr(e) ? e : e == null ? "" : F(e) || Jr(e) && (e.toString === Xr || !I(e.toString)) ? Fi(e) ? Ii(e.value) : JSON.stringify(e, Li, 2) : String(e), Li = (e, t) => Fi(t) ? Li(e, t.value) : Hr(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ri(t, r) + " =>"] = n, e), {}) } : Ur(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ri(e)) } : qr(t) ? Ri(t) : Jr(t) && !F(t) && !$r(t) ? String(t) : t, Ri = (e, t = "") => qr(e) ? `Symbol(${e.description ?? t})` : e;
function zi(e) {
	return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
var Bi, Vi = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Bi && (Bi.active ? (this.parent = Bi, this.index = (Bi.scopes || (Bi.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = Bi;
			try {
				return Bi = this, e();
			} finally {
				Bi = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Bi, Bi = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Bi === this) Bi = this.prevScope;
			else {
				let e = Bi;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Hi(e) {
	return new Vi(e);
}
function Ui() {
	return Bi;
}
function Wi(e, t = !1) {
	Bi && (Bi.active ? Bi.cleanups.push(e) : e());
}
var Gi, Ki = /* @__PURE__ */ new WeakSet(), qi = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Bi && (Bi.active ? Bi.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ki.has(this) && (Ki.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Zi(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, fa(this), ea(this);
		let e = Gi, t = ca;
		Gi = this, ca = !0;
		try {
			return this.fn();
		} finally {
			ta(this), Gi = e, ca = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ia(e);
			this.deps = this.depsTail = void 0, fa(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ki.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		na(this) && this.run();
	}
	get dirty() {
		return na(this);
	}
}, Ji = 0, Yi, Xi;
function Zi(e, t = !1) {
	e.flags |= 8, t ? (e.next = Xi, Xi = e) : (e.next = Yi, Yi = e);
}
function Qi() {
	Ji++;
}
function $i() {
	if (--Ji > 0) return;
	if (Xi) {
		let e = Xi;
		for (Xi = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Yi;) {
		let t = Yi;
		for (Yi = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function ea(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ta(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ia(r), aa(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function na(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ra(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ra(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pa) || (e.globalVersion = pa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !na(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Gi, r = ca;
	Gi = e, ca = !0;
	try {
		ea(e);
		let n = e.fn(e._value);
		(t.version === 0 || ui(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Gi = n, ca = r, ta(e), e.flags &= -3;
	}
}
function ia(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ia(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function aa(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function oa(e, t) {
	e.effect instanceof qi && (e = e.effect.fn);
	let n = new qi(e);
	t && zr(n, t);
	try {
		n.run();
	} catch (e) {
		throw n.stop(), e;
	}
	let r = n.run.bind(n);
	return r.effect = n, r;
}
function sa(e) {
	e.effect.stop();
}
var ca = !0, la = [];
function ua() {
	la.push(ca), ca = !1;
}
function da() {
	let e = la.pop();
	ca = e === void 0 || e;
}
function fa(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Gi;
		Gi = void 0;
		try {
			t();
		} finally {
			Gi = e;
		}
	}
}
var pa = 0, ma = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, ha = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Gi || !ca || Gi === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Gi) t = this.activeLink = new ma(Gi, this), Gi.deps ? (t.prevDep = Gi.depsTail, Gi.depsTail.nextDep = t, Gi.depsTail = t) : Gi.deps = Gi.depsTail = t, ga(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Gi.depsTail, t.nextDep = void 0, Gi.depsTail.nextDep = t, Gi.depsTail = t, Gi.deps === t && (Gi.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, pa++, this.notify(e);
	}
	notify(e) {
		Qi();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			$i();
		}
	}
};
function ga(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) ga(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var _a = /* @__PURE__ */ new WeakMap(), va = /* @__PURE__ */ Symbol(""), ya = /* @__PURE__ */ Symbol(""), ba = /* @__PURE__ */ Symbol("");
function xa(e, t, n) {
	if (ca && Gi) {
		let t = _a.get(e);
		t || _a.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new ha()), r.map = t, r.key = n), r.track();
	}
}
function Sa(e, t, n, r, i, a) {
	let o = _a.get(e);
	if (!o) {
		pa++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Qi(), t === "clear") o.forEach(s);
	else {
		let i = F(e), a = i && ei(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ba || !qr(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ba)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(va)), Hr(e) && s(o.get(ya)));
				break;
			case "delete":
				i || (s(o.get(va)), Hr(e) && s(o.get(ya)));
				break;
			case "set": Hr(e) && s(o.get(va));
		}
	}
	$i();
}
function Ca(e, t) {
	let n = _a.get(e);
	return n && n.get(t);
}
function wa(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e || (xa(t, "iterate", ba), /* @__PURE__ */ mo(e)) ? t : /* @__PURE__ */ po(e) ? /* @__PURE__ */ fo(e) ? t.map((e) => vo(_o(e))) : t.map(vo) : t.map(_o);
}
function Ta(e) {
	return xa(e = /* @__PURE__ */ L(e), "iterate", ba), e;
}
function Ea(e, t) {
	return /* @__PURE__ */ po(e) ? vo(/* @__PURE__ */ fo(e) ? _o(t) : t) : _o(t);
}
var Da = {
	__proto__: null,
	[Symbol.iterator]() {
		return Oa(this, Symbol.iterator, (e) => Ea(this, e));
	},
	concat(...e) {
		return wa(this).concat(...e.map((e) => F(e) ? wa(e) : e));
	},
	entries() {
		return Oa(this, "entries", (e) => (e[1] = Ea(this, e[1]), e));
	},
	every(e, t) {
		return ja(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ja(this, "filter", e, t, (e) => e.map((e) => Ea(this, e)), arguments);
	},
	find(e, t) {
		return ja(this, "find", e, t, (e) => Ea(this, e), arguments);
	},
	findIndex(e, t) {
		return ja(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ja(this, "findLast", e, t, (e) => Ea(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ja(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ja(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Na(this, "includes", e);
	},
	indexOf(...e) {
		return Na(this, "indexOf", e);
	},
	join(e) {
		return wa(this).join(e);
	},
	lastIndexOf(...e) {
		return Na(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ja(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Pa(this, "pop");
	},
	push(...e) {
		return Pa(this, "push", e);
	},
	reduce(e, ...t) {
		return Ma(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Ma(this, "reduceRight", e, t);
	},
	shift() {
		return Pa(this, "shift");
	},
	some(e, t) {
		return ja(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Pa(this, "splice", e);
	},
	toReversed() {
		return wa(this).toReversed();
	},
	toSorted(e) {
		return wa(this).toSorted(e);
	},
	toSpliced(...e) {
		return wa(this).toSpliced(...e);
	},
	unshift(...e) {
		return Pa(this, "unshift", e);
	},
	values() {
		return Oa(this, "values", (e) => Ea(this, e));
	}
};
function Oa(e, t, n) {
	let r = Ta(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ mo(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ka(a.next(), n), i !== Aa[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => ka(a._next(), n);
	}
	return a;
}
function ka(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Aa = Array.prototype;
function ja(e, t, n, r, i, a) {
	let o = Ta(e), s = o !== e && !/* @__PURE__ */ mo(e), c = o[t];
	if (c !== Aa[t]) {
		let t = c.apply(e, a);
		return s ? _o(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Ea(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Ma(e, t, n, r) {
	let i = Ta(e), a = i !== e && !/* @__PURE__ */ mo(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Ea(e, t)), n.call(this, t, Ea(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Ea(e, c) : c;
}
function Na(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	xa(r, "iterate", ba);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ ho(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function Pa(e, t, n = []) {
	ua(), Qi();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return $i(), da(), r;
}
var Fa = /* @__PURE__ */ Nr("__proto__,__v_isRef,__isVue"), Ia = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qr));
function La(e) {
	qr(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return xa(t, "has", e), t.hasOwnProperty(e);
}
var Ra = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? io : ro : i ? no : to).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = F(e);
		if (!r) {
			let e;
			if (a && (e = Da[t])) return e;
			if (t === "hasOwnProperty") return La;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ yo(e) ? e : n);
		if ((qr(t) ? Ia.has(t) : Fa(t)) || (r || xa(e, "get", t), i)) return o;
		if (/* @__PURE__ */ yo(o)) {
			let e = a && ei(t) ? o : o.value;
			return r && Jr(e) ? /* @__PURE__ */ co(e) : e;
		}
		return Jr(o) ? r ? /* @__PURE__ */ co(o) : /* @__PURE__ */ oo(o) : o;
	}
}, za = class extends Ra {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = F(e) && ei(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ po(i);
			if (!/* @__PURE__ */ mo(n) && !/* @__PURE__ */ po(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ yo(i) && !/* @__PURE__ */ yo(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : P(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ yo(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? ui(n, i) && Sa(e, "set", t, n, i) : Sa(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = P(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Sa(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return qr(t) && Ia.has(t) || xa(e, "has", t), n;
	}
	ownKeys(e) {
		return xa(e, "iterate", F(e) ? "length" : va), Reflect.ownKeys(e);
	}
}, Ba = class extends Ra {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Va = /* @__PURE__ */ new za(), Ha = /* @__PURE__ */ new Ba(), Ua = /* @__PURE__ */ new za(!0), Wa = /* @__PURE__ */ new Ba(!0), Ga = (e) => e, Ka = (e) => Reflect.getPrototypeOf(e);
function qa(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = Hr(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Ga : t ? vo : _o;
		return !t && xa(a, "iterate", c ? ya : va), zr(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function Ja(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ya(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (ui(n, a) && xa(i, "get", n), xa(i, "get", a));
			let { has: o } = Ka(i), s = t ? Ga : e ? vo : _o;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && xa(/* @__PURE__ */ L(t), "iterate", va), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (ui(t, i) && xa(r, "has", t), xa(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? Ga : e ? vo : _o;
			return !e && xa(o, "iterate", va), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return zr(n, e ? {
		add: Ja("add"),
		set: Ja("set"),
		delete: Ja("delete"),
		clear: Ja("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = Ka(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ mo(e) && !/* @__PURE__ */ po(e) ? i : e;
			return r.has.call(n, a) || ui(e, a) && r.has.call(n, e) || ui(i, a) && r.has.call(n, i) || (n.add(a), Sa(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ mo(n) || /* @__PURE__ */ po(n) || (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = Ka(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ L(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ui(n, s) && Sa(r, "set", e, n, s) : Sa(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = Ka(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ L(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Sa(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = e.clear();
			return t && Sa(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = qa(r, e, t);
	}), n;
}
function Xa(e, t) {
	let n = Ya(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(P(n, i) && i in r ? n : r, i, a);
}
var Za = { get: /* @__PURE__ */ Xa(!1, !1) }, Qa = { get: /* @__PURE__ */ Xa(!1, !0) }, $a = { get: /* @__PURE__ */ Xa(!0, !1) }, eo = { get: /* @__PURE__ */ Xa(!0, !0) }, to = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), ro = /* @__PURE__ */ new WeakMap(), io = /* @__PURE__ */ new WeakMap();
function ao(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function oo(e) {
	return /* @__PURE__ */ po(e) ? e : uo(e, !1, Va, Za, to);
}
// @__NO_SIDE_EFFECTS__
function so(e) {
	return uo(e, !1, Ua, Qa, no);
}
// @__NO_SIDE_EFFECTS__
function co(e) {
	return uo(e, !0, Ha, $a, ro);
}
// @__NO_SIDE_EFFECTS__
function lo(e) {
	return uo(e, !0, Wa, eo, io);
}
function uo(e, t, n, r, i) {
	if (!Jr(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = ao(Qr(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function fo(e) {
	return /* @__PURE__ */ po(e) ? /* @__PURE__ */ fo(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function po(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function mo(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ho(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function go(e) {
	return !P(e, "__v_skip") && Object.isExtensible(e) && fi(e, "__v_skip", !0), e;
}
var _o = (e) => Jr(e) ? /* @__PURE__ */ oo(e) : e, vo = (e) => Jr(e) ? /* @__PURE__ */ co(e) : e;
// @__NO_SIDE_EFFECTS__
function yo(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function bo(e) {
	return So(e, !1);
}
// @__NO_SIDE_EFFECTS__
function xo(e) {
	return So(e, !0);
}
function So(e, t) {
	return /* @__PURE__ */ yo(e) ? e : new Co(e, t);
}
var Co = class {
	constructor(e, t) {
		this.dep = new ha(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : _o(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ mo(e) || /* @__PURE__ */ po(e);
		e = n ? e : /* @__PURE__ */ L(e), ui(e, t) && (this._rawValue = e, this._value = n ? e : _o(e), this.dep.trigger());
	}
};
function wo(e) {
	e.dep && e.dep.trigger();
}
function To(e) {
	return /* @__PURE__ */ yo(e) ? e.value : e;
}
function Eo(e) {
	return I(e) ? e() : To(e);
}
var Do = {
	get: (e, t, n) => t === "__v_raw" ? e : To(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ yo(i) && !/* @__PURE__ */ yo(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Oo(e) {
	return /* @__PURE__ */ fo(e) ? e : new Proxy(e, Do);
}
var ko = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new ha(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function Ao(e) {
	return new ko(e);
}
// @__NO_SIDE_EFFECTS__
function jo(e) {
	let t = F(e) ? Array(e.length) : {};
	for (let n in e) t[n] = Fo(e, n);
	return t;
}
var Mo = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = qr(t) ? t : String(t), this._raw = /* @__PURE__ */ L(e);
		let r = !0, i = e;
		if (!F(e) || qr(this._key) || !ei(this._key)) do
			r = !/* @__PURE__ */ ho(i) || /* @__PURE__ */ mo(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = To(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ yo(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ yo(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return Ca(this._raw, this._key);
	}
}, No = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function Po(e, t, n) {
	return /* @__PURE__ */ yo(e) ? e : I(e) ? new No(e) : Jr(e) && arguments.length > 1 ? Fo(e, t, n) : /* @__PURE__ */ bo(e);
}
function Fo(e, t, n) {
	return new Mo(e, t, n);
}
var Io = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new ha(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Gi !== this) return Zi(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ra(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Lo(e, t, n = !1) {
	let r, i;
	return I(e) ? r = e : (r = e.get, i = e.set), new Io(r, i, n);
}
var Ro = {
	GET: "get",
	HAS: "has",
	ITERATE: "iterate"
}, zo = {
	SET: "set",
	ADD: "add",
	DELETE: "delete",
	CLEAR: "clear"
}, Bo = {}, Vo = /* @__PURE__ */ new WeakMap(), Ho = void 0;
function Uo() {
	return Ho;
}
function Wo(e, t = !1, n = Ho) {
	if (n) {
		let t = Vo.get(n);
		t || Vo.set(n, t = []), t.push(e);
	}
}
function Go(e, t, n = N) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ mo(e) || i === !1 || i === 0 ? Ko(e, 1) : Ko(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ yo(e) ? (d = () => e.value, m = /* @__PURE__ */ mo(e)) : /* @__PURE__ */ fo(e) ? (d = () => l(e), m = !0) : F(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ fo(e) || /* @__PURE__ */ mo(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ yo(e)) return e.value;
		if (/* @__PURE__ */ fo(e)) return l(e);
		if (I(e)) return c ? c(e, 2) : e();
	})) : d = I(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			ua();
			try {
				f();
			} finally {
				da();
			}
		}
		let t = Ho;
		Ho = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Ho = t;
		}
	} : Fr, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => Ko(e(), t);
	}
	let g = Ui(), _ = () => {
		u.stop(), g && g.active && Br(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(Bo) : Bo, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => ui(e, v[t])) : ui(n, v))) {
					let e = Ho;
					ua();
					try {
						f && f(), Ho = u;
						let e = [
							n,
							v === Bo ? void 0 : h && v[0] === Bo ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Ho = e, da();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new qi(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Wo(e, !1, u), f = u.onStop = () => {
		let e = Vo.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Vo.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Ko(e, t = 1e400, n) {
	if (t <= 0 || !Jr(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ yo(e)) Ko(e.value, t, n);
	else if (F(e)) for (let r = 0; r < e.length; r++) Ko(e[r], t, n);
	else if (Ur(e) || Hr(e)) e.forEach((e) => {
		Ko(e, t, n);
	});
	else if ($r(e)) {
		for (let r in e) Ko(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Ko(e[r], t, n);
	}
	return e;
}
var qo = [];
function Jo(e) {
	qo.push(e);
}
function Yo() {
	qo.pop();
}
function Xo(e, t) {}
var Zo = {
	SETUP_FUNCTION: 0,
	0: "SETUP_FUNCTION",
	RENDER_FUNCTION: 1,
	1: "RENDER_FUNCTION",
	NATIVE_EVENT_HANDLER: 5,
	5: "NATIVE_EVENT_HANDLER",
	COMPONENT_EVENT_HANDLER: 6,
	6: "COMPONENT_EVENT_HANDLER",
	VNODE_HOOK: 7,
	7: "VNODE_HOOK",
	DIRECTIVE_HOOK: 8,
	8: "DIRECTIVE_HOOK",
	TRANSITION_HOOK: 9,
	9: "TRANSITION_HOOK",
	APP_ERROR_HANDLER: 10,
	10: "APP_ERROR_HANDLER",
	APP_WARN_HANDLER: 11,
	11: "APP_WARN_HANDLER",
	FUNCTION_REF: 12,
	12: "FUNCTION_REF",
	ASYNC_COMPONENT_LOADER: 13,
	13: "ASYNC_COMPONENT_LOADER",
	SCHEDULER: 14,
	14: "SCHEDULER",
	COMPONENT_UPDATE: 15,
	15: "COMPONENT_UPDATE",
	APP_UNMOUNT_CLEANUP: 16,
	16: "APP_UNMOUNT_CLEANUP"
}, Qo = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function $o(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ts(e, t, n);
	}
}
function es(e, t, n, r) {
	if (I(e)) {
		let i = $o(e, t, n, r);
		return i && Yr(i) && i.catch((e) => {
			ts(e, t, n, void 0, !0);
		}), i;
	}
	if (F(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(es(e[a], t, n, r));
		return i;
	}
}
function ts(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || N;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			ua(), $o(o, null, 10, [
				e,
				a,
				s
			]), da();
			return;
		}
	}
	ns(e, n, a, r, s);
}
function ns(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var rs = [], is = -1, as = [], os = null, ss = 0, cs = /* @__PURE__ */ Promise.resolve(), ls = null;
function us(e) {
	let t = ls || cs;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ds(e) {
	let t = is + 1, n = rs.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = rs[r], a = ys(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function fs(e) {
	if (!(e.flags & 1)) {
		let t = ys(e), n = rs[rs.length - 1];
		!n || !(e.flags & 2) && t >= ys(n) ? rs.push(e) : rs.splice(ds(t), 0, e), e.flags |= 1, ps();
	}
}
function ps() {
	ls ||= cs.then(bs);
}
function ms(e) {
	if (!F(e)) os && e.id === -1 ? os.splice(ss + 1, 0, e) : e.flags & 1 || (as.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) as.push(e[t]);
	ps();
}
function hs(e, t, n, r = is + 1) {
	for (; r < rs.length; r++) {
		let n = rs[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			rs.splice(r, 1), r = e ? r - 1 : is, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function gs(e, t, n = 0) {
	if (as.length) {
		let e = as, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < as.length; i++) {
				let a = as[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? as[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => ys(e) - ys(t));
		if (as.length = r, os) {
			for (let e = 0; e < i.length; e++) os.push(i[e]);
			return;
		}
		for (os = i, ss = 0; ss < os.length; ss++) {
			let e = os[ss];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		os = null, ss = 0;
	}
}
var _s = !1;
function vs(e, t) {
	if (_s) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(as);
	e(), _s = !0;
	try {
		hs(void 0, t), gs(void 0, n, t);
	} finally {
		_s = !1;
	}
}
var ys = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function bs(e) {
	try {
		for (is = 0; is < rs.length; is++) {
			let e = rs[is];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), $o(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; is < rs.length; is++) {
			let e = rs[is];
			e && (e.flags &= -2);
		}
		is = -1, rs.length = 0, gs(e), ls = null, (rs.length || as.length) && bs(e);
	}
}
var xs, Ss = [];
function Cs(e, t) {
	xs = e, xs ? (xs.enabled = !0, Ss.forEach(({ event: e, args: t }) => xs.emit(e, ...t)), Ss = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		Cs(e, t);
	}), setTimeout(() => {
		xs || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, Ss = []);
	}, 3e3)) : Ss = [];
}
var ws = null, Ts = null;
function Es(e) {
	let t = ws;
	return ws = e, Ts = e && e.type.__scopeId || null, t;
}
function Ds(e) {
	Ts = e;
}
function Os() {
	Ts = null;
}
var ks = (e) => As;
function As(e, t = ws, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Id(-1);
		let i = Es(t), a = jd.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = jd.length; e > a; e--) Pd();
			Es(i), r._d && Id(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function js(e, t) {
	if (ws === null) return e;
	let n = Of(ws), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = N] = t[e];
		i && (I(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Ko(a), r.push({
			dir: i,
			instance: n,
			value: a,
			oldValue: void 0,
			arg: o,
			modifiers: s
		}));
	}
	return e;
}
function Ms(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = zr({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (ua(), es(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), da());
	}
}
function Ns(e, t) {
	if (lf) {
		let n = lf.provides, r = lf.parent && lf.parent.provides;
		r === n && (n = lf.provides = Object.create(r)), n[e] = t;
	}
}
function Ps(e, t, n = !1) {
	let r = uf();
	if (r || yu) {
		let i = yu ? yu._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && I(t) ? t.call(r && r.proxy) : t;
	}
}
function Fs() {
	return !!(uf() || yu);
}
var Is = /* @__PURE__ */ Symbol.for("v-scx"), Ls = () => Ps(Is);
function Rs(e, t) {
	return Hs(e, null, t);
}
function zs(e, t) {
	return Hs(e, null, { flush: "post" });
}
function Bs(e, t) {
	return Hs(e, null, { flush: "sync" });
}
function Vs(e, t, n) {
	return Hs(e, t, n);
}
function Hs(e, t, n = N) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = zr({}, n), c = t && r || !t && a !== "post", l;
	if (gf) {
		if (a === "sync") {
			let e = Ls();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Fr, e.resume = Fr, e.pause = Fr, e;
		}
	}
	let u = lf;
	s.call = (e, t, n) => es(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Qu(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : fs(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Go(e, t, s);
	return gf && (l ? l.push(f) : c && f()), f;
}
function Us(e, t, n) {
	let r = this.proxy, i = Kr(e) ? e.includes(".") ? Ws(r, e) : () => r[e] : e.bind(r, r), a;
	I(t) ? a = t : (a = t.handler, n = t);
	let o = pf(this), s = Hs(i, a.bind(r), n);
	return o(), s;
}
function Ws(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Gs = /* @__PURE__ */ new WeakMap(), Ks = /* @__PURE__ */ Symbol("_vte"), qs = (e) => e.__isTeleport, Js = (e) => e && (e.disabled || e.disabled === ""), Ys = (e) => e && (e.defer || e.defer === ""), Xs = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Zs = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Qs = (e, t) => {
	let n = e && e.to;
	return Kr(n) ? t ? t(n) : null : n;
}, $s = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Js(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Js(e.props), r = e.target = Qs(e.props, m), a = ic(r, e, h, p);
			r && (o !== "svg" && Xs(r) ? o = "svg" : o !== "mathml" && Zs(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), rc(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (Gs.get(e) === t) {
					if (Gs.delete(e), Js(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), rc(e, !0);
					}
					x(e);
				}
			};
			Gs.set(e, t), Qu(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Ys(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), rc(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Gs.get(e);
			if (u) {
				u.flags |= 8, Gs.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Js(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Xs(p) ? o = "svg" : (o === "mathml" || Zs(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), ad(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ec(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = Qs(t.props, m);
				e && (t.target = e, ec(t, e, null, l, 0));
			} else g && ec(t, p, h, l, 1);
			rc(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = Js(f), m = a || !p, h = Gs.get(e);
		if (h && (h.flags |= 8, Gs.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: ec,
	hydrate: tc
};
function ec(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Gs.has(e) && (!d || Js(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function tc(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = Qs(t.props, c), h = Js(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (f(m, c), p(e, t), t.targetAnchor || ic(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || ic(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), rc(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var nc = $s;
function rc(e, t) {
	let n = e.ctx;
	n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function ic(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Ks] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var ac = /* @__PURE__ */ Symbol("_leaveCb"), oc = /* @__PURE__ */ Symbol("_enterCb");
function sc() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return pl(() => {
		e.isMounted = !0;
	}), gl(() => {
		e.isUnmounting = !0;
	}), e;
}
var cc = [Function, Array], lc = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: cc,
	onEnter: cc,
	onAfterEnter: cc,
	onEnterCancelled: cc,
	onBeforeLeave: cc,
	onLeave: cc,
	onAfterLeave: cc,
	onLeaveCancelled: cc,
	onBeforeAppear: cc,
	onAppear: cc,
	onAfterAppear: cc,
	onAppearCancelled: cc
}, uc = {
	name: "BaseTransition",
	props: lc,
	setup(e, { slots: t }) {
		let n = uf(), r = sc();
		return () => {
			let i = t.default && vc(t.default(), !0), a = i && i.length ? dc(i) : n.subTree ? Qd() : void 0;
			if (!a) return;
			let o = /* @__PURE__ */ L(e), { mode: s } = o;
			if (r.isLeaving) return hc(a);
			let c = gc(a);
			if (!c) return hc(a);
			let l = mc(c, o, r, n);
			c.type !== kd && _c(c, l);
			let u = n.subTree && gc(n.subTree);
			if (u && u.type !== kd && !Vd(u, c) && yc(n.subTree)) {
				let e = mc(u, o, r, n);
				if (_c(u, e), s === "out-in" && c.type !== kd) return r.isLeaving = !0, e.afterLeave = () => {
					if (r.isLeaving = !1, !(n.job.flags & 8)) {
						if (n.effect.flags & 2) {
							let e = () => {
								n.job.flags & 8 || n.update();
							};
							e.i = n, fs(e);
						} else n.update();
					}
					delete e.afterLeave, u = void 0;
				}, hc(a);
				s === "in-out" && c.type !== kd ? e.delayLeave = (e, t, n) => {
					let i = pc(r, u);
					i[String(u.key)] = u, e[ac] = () => {
						t(), e[ac] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function dc(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== kd) {
			t = n;
			break;
		}
	}
	return t;
}
var fc = uc;
function pc(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function mc(e, t, n, r) {
	let { appear: i, mode: a, persisted: o = !1, onBeforeEnter: s, onEnter: c, onAfterEnter: l, onEnterCancelled: u, onBeforeLeave: d, onLeave: f, onAfterLeave: p, onLeaveCancelled: m, onBeforeAppear: h, onAppear: g, onAfterAppear: _, onAppearCancelled: v } = t, y = String(e.key), b = pc(n, e), x = (e, t) => {
		e && es(e, r, 9, t);
	}, S = (e, t) => {
		let n = t[1];
		x(e, t), F(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, C = {
		mode: a,
		persisted: o,
		beforeEnter(t) {
			let r = s;
			if (!n.isMounted) {
				if (i) r = h || s;
				else return;
			}
			t[ac] && t[ac](!0);
			let a = b[y];
			if (a && Vd(e, a)) {
				let e = a.el[ac];
				if (!e) {
					let t = yc(a);
					e = t && t.el[ac];
				}
				e && e();
			}
			x(r, [t]);
		},
		enter(e) {
			if (e[ac]) {
				C.delayedLeave && C.delayedLeave();
				return;
			}
			let t = c, r = l, a = u;
			if (!n.isMounted) {
				if (i) t = g || c, r = _ || l, a = v || u;
				else return;
			}
			let o = !1;
			e[oc] = (t) => {
				o || (o = !0, x(t ? a : r, [e]), C.delayedLeave && C.delayedLeave(), e[oc] = void 0);
			};
			let s = e[oc].bind(null, !1);
			t ? S(t, [e, s]) : s();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[oc] && t[oc](!0), n.isUnmounting) return r();
			x(d, [t]);
			let a = !1;
			t[ac] = (n) => {
				a || (a = !0, r(), x(n ? m : p, [t]), t[ac] = void 0, b[i] === e && delete b[i]);
			};
			let o = t[ac].bind(null, !1);
			b[i] = e, f ? S(f, [t, o]) : o();
		},
		clone(e) {
			let i = mc(e, t, n, r);
			return i.afterLeave = () => {
				C.afterLeave && C.afterLeave();
			}, i.delayLeave = (e, t, n) => {
				C.delayLeave ? C.delayLeave(e, t, n) : n();
			}, i.delayedLeave = () => {
				C.delayedLeave && C.delayedLeave();
			}, i;
		}
	};
	return C;
}
function hc(e) {
	if (tl(e)) return e = Yd(e), e.children = null, e;
}
function gc(e) {
	if (!tl(e)) return qs(e.type) && e.children ? dc(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && I(n.default)) return n.default();
	}
}
function _c(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		_c(qs(n.type) && gc(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && _c(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === Dd && F(e.children)) {
		let n = Du(e.children, !1);
		n && _c(n, t);
	}
}
function vc(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === Dd ? (o.patchFlag & 128 && i++, r = r.concat(vc(o.children, t, s))) : (t || o.type !== kd) && r.push(s == null ? o : Yd(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
function yc(e) {
	if (e.component) return yc(e.component.subTree);
	if (e.type === Dd) {
		let t = F(e.children) && Du(e.children, !1);
		return t ? yc(t) : void 0;
	}
	if (e.type !== kd) return e;
}
// @__NO_SIDE_EFFECTS__
function bc(e, t) {
	return I(e) ? /* @__PURE__ */ zr({ name: e.name }, t, { setup: e }) : e;
}
function xc() {
	let e = uf();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Sc(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Cc(e) {
	let t = uf(), n = /* @__PURE__ */ xo(null);
	if (t) {
		let r = t.refs === N ? t.refs = {} : t.refs;
		Object.defineProperty(r, e, {
			enumerable: !0,
			get: () => n.value,
			set: (e) => n.value = e
		});
	}
	return n;
}
function wc(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Tc = /* @__PURE__ */ new WeakMap();
function Ec(e, t, n, r, i = !1) {
	if (F(e)) {
		e.forEach((e, a) => Ec(e, t && (F(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Qc(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Ec(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Of(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === N ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ L(d), p = d === N ? Ir : (e) => !wc(u, e) && P(f, e), m = (e, t) => !(t && wc(u, t));
	if (l != null && l !== c) {
		if (Dc(t), Kr(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ yo(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (I(c)) $o(c, s, 12, [o, u]);
	else {
		let t = Kr(c), r = /* @__PURE__ */ yo(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) F(n) && Br(n, a);
					else if (F(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), Tc.delete(e);
				};
				t.id = -1, Tc.set(e, t), Qu(t, n);
			} else Dc(e), s();
		}
	}
}
function Dc(e) {
	let t = Tc.get(e);
	t && (t.flags |= 8, Tc.delete(e));
}
var Oc = !1, kc = () => {
	Oc ||= (console.error("Hydration completed but contains mismatches."), !0);
}, Ac = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", jc = (e) => e.namespaceURI.includes("MathML"), Mc = (e) => {
	if (e.nodeType === 1) {
		if (Ac(e)) return "svg";
		if (jc(e)) return "mathml";
	}
}, Nc = (e) => e.nodeType === 8;
function Pc(e) {
	let { mt: t, p: n, o: { patchProp: r, createText: i, nextSibling: a, parentNode: o, remove: s, insert: c, createComment: l } } = e, u = (e, t) => {
		t.hasChildNodes() ? (d(t.firstChild, e, null, null, null), gs(), t._vnode = e) : (n(null, e, t), gs(), t._vnode = e);
	}, d = (n, r, s, l, u, y = !1) => {
		y ||= !!r.dynamicChildren;
		let b = Nc(n) && n.data === "[", x = () => h(n, r, s, l, u, b), { type: S, ref: C, shapeFlag: w, patchFlag: T } = r, E = n.nodeType;
		r.el = n, T === -2 && (y = !1, r.dynamicChildren = null);
		let D = null;
		switch (S) {
			case Od:
				E === 3 ? (n.data !== r.children && (kc(), n.data = r.children), D = a(n)) : r.children === "" ? (c(r.el = i(""), o(n), n), D = n) : D = x();
				break;
			case kd:
				v(n) ? (D = a(n), _(r.el = n.content.firstChild, n, s)) : D = E !== 8 || b ? x() : a(n);
				break;
			case Ad:
				if (b && (n = a(n), E = n.nodeType), E === 1 || E === 3) {
					D = n;
					let e = !r.children.length;
					for (let t = 0; t < r.staticCount; t++) e && (r.children += D.nodeType === 1 ? D.outerHTML : D.data), t === r.staticCount - 1 && (r.anchor = D), D = a(D);
					return b ? a(D) : D;
				}
				x();
				break;
			case Dd:
				D = b ? m(n, r, s, l, u, y) : x();
				break;
			default: if (w & 1) D = (E !== 1 || r.type.toLowerCase() !== n.tagName.toLowerCase()) && !v(n) ? x() : f(n, r, s, l, u, y);
			else if (w & 6) {
				r.slotScopeIds = u;
				let e = o(n);
				if (D = b ? g(n) : Nc(n) && n.data === "teleport start" ? g(n, n.data, "teleport end") : a(n), t(r, e, null, s, l, Mc(e), y), (Qc(r) || r.component.asyncDep) && !r.component.subTree) {
					let t;
					b ? (t = Kd(Ad), t.anchor = D ? D.previousSibling : e.lastChild) : t = n.nodeType === 3 ? Xd("") : Kd(n.nodeType === 8 ? kd : "div"), t.el = n, r.component.subTree = t;
				}
			} else w & 64 ? D = E === 8 ? r.type.hydrate(n, r, s, l, u, y, e, p) : x() : w & 128 && (D = r.type.hydrate(n, r, s, l, Mc(o(n)), u, y, e, d));
		}
		return C != null && Ec(C, null, l, r), D;
	}, f = (e, t, n, i, a, o) => {
		o ||= !!t.dynamicChildren;
		let { type: c, dynamicProps: l, props: u, patchFlag: d, shapeFlag: f, dirs: m, transition: h } = t, g = c === "input" || c === "option", y = !!l;
		if (g || y || d !== -1) {
			m && Ms(t, null, n, "created");
			let c = !1;
			if (v(e)) {
				c = id(null, h) && n && n.vnode.props && n.vnode.props.appear;
				let r = e.content.firstChild;
				if (c) {
					let e = r.getAttribute("class");
					e && (r.$cls = e), h.beforeEnter(r);
				}
				_(r, e, n), t.el = e = r;
			}
			if (f & 16 && !(u && (u.innerHTML || u.textContent))) {
				let r = p(e.firstChild, t, e, n, i, a, o);
				for (r && !zc(e, 1) && kc(); r;) {
					let e = r;
					r = r.nextSibling, s(e);
				}
			} else if (f & 8) {
				let n = t.children;
				n[0] === "\n" && (e.tagName === "PRE" || e.tagName === "TEXTAREA") && (n = n.slice(1));
				let { textContent: r } = e;
				r !== n && r !== n.replace(/\r\n|\r/g, "\n") && (zc(e, 0) || kc(), e.textContent = t.children);
			}
			if (u) {
				if (g || y || !o || d & 48) {
					let t = e.tagName.includes("-"), i = e.namespaceURI.includes("svg") ? "svg" : e.namespaceURI.includes("MathML") ? "mathml" : void 0;
					for (let a in u) if (g && (a.endsWith("value") || a === "indeterminate") || Lr(a) && !ti(a) || a[0] === "." || t && !ti(a) || l && l.includes(a)) {
						if (Ic(e, a, u[a])) continue;
						r(e, a, null, u[a], i, n);
					}
				} else if (u.onClick) r(e, "onClick", null, u.onClick, void 0, n);
				else if (d & 4 && /* @__PURE__ */ fo(u.style)) for (let e in u.style) u.style[e];
			}
			let b;
			(b = u && u.onVnodeBeforeMount) && rf(b, n, t), m && Ms(t, null, n, "beforeMount"), ((b = u && u.onVnodeMounted) || m || c) && wd(() => {
				b && rf(b, n, t), c && h.enter(e), m && Ms(t, null, n, "mounted");
			}, i);
		}
		return e.nextSibling;
	}, p = (e, t, r, o, s, l, u) => {
		u ||= !!t.dynamicChildren;
		let f = t.children, p = f.length, m = !1;
		for (let t = 0; t < p; t++) {
			let h = u ? f[t] : f[t] = $d(f[t]), g = h.type === Od;
			e ? (g && !u && t + 1 < p && $d(f[t + 1]).type === Od && (c(i(e.data.slice(h.children.length)), r, a(e)), e.data = h.children), e = d(e, h, o, s, l, u)) : g && !h.children ? c(h.el = i(""), r) : (m || (m = !0, zc(r, 1) || kc()), n(null, h, r, null, o, s, Mc(r), l));
		}
		return e;
	}, m = (e, t, n, r, i, s) => {
		let { slotScopeIds: u } = t;
		u && (i = i ? i.concat(u) : u);
		let d = o(e), f = p(a(e), t, d, n, r, i, s);
		return f && Nc(f) && f.data === "]" ? a(t.anchor = f) : (kc(), c(t.anchor = l("]"), d, f), f);
	}, h = (e, t, r, i, c, l) => {
		if (Vc(e, t) || kc(), t.el = null, l) {
			let t = g(e);
			for (;;) {
				let n = a(e);
				if (n && n !== t) s(n);
				else break;
			}
		}
		let u = a(e), d = o(e);
		return s(e), n(null, t, d, u, r, i, Mc(d), c), r && r.vnode.el === e && (r.vnode.el = t.el, Nu(r, t.el)), u;
	}, g = (e, t = "[", n = "]") => {
		let r = 0;
		for (; e;) if (e = a(e), e && Nc(e) && (e.data === t && r++, e.data === n)) {
			if (r === 0) return a(e);
			r--;
		}
		return e;
	}, _ = (e, t, n) => {
		let r = t.parentNode;
		r && r.replaceChild(e, t);
		let i = n;
		for (; i;) i.vnode.el === t && (i.vnode.el = i.subTree.el = e), i = i.parent;
	}, v = (e) => e.nodeType === 1 && e.tagName === "TEMPLATE";
	return [u, d];
}
var Fc = /* @__PURE__ */ new Set([
	"src",
	"srcset",
	"href",
	"poster"
]);
function Ic(e, t, n) {
	return Fc.has(t) ? e.getAttribute(t) === (n == null ? null : `${n}`) : !1;
}
var Lc = "data-allow-mismatch", Rc = {
	0: "text",
	1: "children",
	2: "class",
	3: "style",
	4: "attribute"
};
function zc(e, t) {
	if (t === 0 || t === 1) for (; e && !e.hasAttribute(Lc);) e = e.parentElement;
	return Bc(e && e.getAttribute(Lc), t);
}
function Bc(e, t) {
	if (e == null) return !1;
	if (e === "") return !0;
	{
		let n = e.split(",");
		return t === 0 && n.includes("children") ? !0 : n.includes(Rc[t]);
	}
}
function Vc(e, t) {
	return zc(e.parentElement, 1) || Hc(e) || Uc(t);
}
function Hc(e) {
	return e.nodeType === 1 && Bc(e.getAttribute(Lc), 1);
}
function Uc({ props: e }) {
	let t = e && e[Lc];
	return typeof t == "string" && Bc(t, 1);
}
var Wc = gi().requestIdleCallback || ((e) => setTimeout(e, 1)), Gc = gi().cancelIdleCallback || ((e) => clearTimeout(e)), Kc = (e = 1e4) => (t) => {
	let n = Wc(t, { timeout: e });
	return () => Gc(n);
};
function qc(e) {
	let { top: t, left: n, bottom: r, right: i } = e.getBoundingClientRect(), { innerHeight: a, innerWidth: o } = window;
	return (t > 0 && t < a || r > 0 && r < a) && (n > 0 && n < o || i > 0 && i < o);
}
var Jc = (e) => (t, n) => {
	let r = new IntersectionObserver((e) => {
		for (let n of e) if (n.isIntersecting) {
			r.disconnect(), t();
			break;
		}
	}, e), i = (e) => {
		if (qc(e)) return t(), r.disconnect(), !1;
		if (getComputedStyle(e).display === "contents") {
			for (let t = 0; t < e.children.length; t++) if (i(e.children[t]) === !1) return !1;
		}
		r.observe(e);
	};
	return n((e) => {
		if (e instanceof Element) return i(e);
	}), () => r.disconnect();
}, Yc = (e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
	}
}, Xc = (e = []) => (t, n) => {
	Kr(e) && (e = [e]);
	let r = !1, i = (e) => {
		r || (r = !0, a(), t(), e.target.dispatchEvent(new e.constructor(e.type, e)));
	}, a = () => {
		n((t) => {
			for (let n of e) t.removeEventListener(n, i);
		});
	};
	return n((t) => {
		for (let n of e) t.addEventListener(n, i, { once: !0 });
	}), a;
};
function Zc(e, t) {
	if (Nc(e) && e.data === "[") {
		let n = 1, r = e.nextSibling;
		for (; r;) {
			if (r.nodeType === 1) {
				if (t(r) === !1) break;
			} else if (Nc(r)) {
				if (r.data === "]") {
					if (--n === 0) break;
				} else r.data === "[" && n++;
			}
			r = r.nextSibling;
		}
	} else t(e);
}
var Qc = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function $c(e) {
	I(e) && (e = { loader: e });
	let { loader: t, loadingComponent: n, errorComponent: r, delay: i = 200, hydrate: a, timeout: o, suspensible: s = !0, onError: c } = e, l = null, u, d = 0, f = () => (d++, l = null, p()), p = () => {
		let e;
		return l || (e = l = t().catch((e) => {
			if (e = e instanceof Error ? e : Error(String(e)), c) return new Promise((t, n) => {
				c(e, () => t(f()), () => n(e), d + 1);
			});
			throw e;
		}).then((t) => e !== l && l ? l : (t && (t.__esModule || t[Symbol.toStringTag] === "Module") && (t = t.default), u = t, t)));
	};
	return /* @__PURE__ */ bc({
		name: "AsyncComponentWrapper",
		__asyncLoader: p,
		__asyncHydrate(e, t, n) {
			let r = e.isConnected, i = !1;
			(t.bu ||= []).push(() => i = !0);
			let o = () => {
				i || !e.parentNode || r && !e.isConnected || n();
			}, s = a ? () => {
				let n = a(o, (t) => Zc(e, t));
				n && (t.bum ||= []).push(n);
			} : o;
			u ? s() : p().then(() => !t.isUnmounted && s());
		},
		get __asyncResolved() {
			return u;
		},
		setup() {
			let e = lf;
			if (Sc(e), u) return () => el(u, e);
			let t = (t) => {
				l = null, ts(t, e, 13, !r, !0);
			};
			if (s && e.suspense || gf) return p().then((t) => () => el(t, e)).catch((e) => (t(e), () => r ? Kd(r, { error: e }) : null));
			let a = /* @__PURE__ */ bo(!1), c = /* @__PURE__ */ bo(), d = /* @__PURE__ */ bo(!!i), f, m;
			return Wi(() => {
				f != null && clearTimeout(f), m != null && clearTimeout(m);
			}), i && (m = setTimeout(() => {
				e.isUnmounted || (d.value = !1);
			}, i)), o != null && (f = setTimeout(() => {
				if (!e.isUnmounted && !a.value && !c.value) {
					let e = /* @__PURE__ */ Error(`Async component timed out after ${o}ms.`);
					t(e), c.value = e;
				}
			}, o)), p().then(() => {
				e.isUnmounted || (a.value = !0, e.parent && tl(e.parent.vnode) && e.parent.update());
			}).catch((n) => {
				e.isUnmounted ? l = null : (t(n), c.value = n);
			}), () => {
				if (a.value && u) return el(u, e);
				if (c.value && r) return Kd(r, { error: c.value });
				if (n && !d.value) return el(n, e);
			};
		}
	});
}
function el(e, t) {
	let { ref: n, props: r, children: i, ce: a } = t.vnode, o = Kd(e, r, i);
	return o.ref = n, o.ce = a, delete t.vnode.ce, o;
}
var tl = (e) => e.type.__isKeepAlive, nl = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = uf(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), Qu(() => {
				a.isDeactivated = !1, a.a && di(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && rf(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = i.get(e.key == null ? e.type : e.key);
			if (!t || t.component !== e.component) return !1;
			let n = e.component;
			return cd(n.m), cd(n.a), l(e, f, null, 1, s), Qu(() => {
				n.da && di(n.da);
				let t = e.props && e.props.onVnodeUnmounted;
				t && rf(t, n.parent, e), n.isDeactivated = !0;
			}, s), !0;
		};
		function p(e) {
			cl(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = kf(Qc(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !Vd(t, o)) ? p(t) : o && (cl(o), t && cl(t)), i.delete(e), a.delete(e);
		}
		Vs(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => rl(e, t)), t && m((e) => !rl(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			if (g != null) {
				if (ud(n.subTree.type)) {
					let e = () => {
						let e = ll(n.subTree);
						e.component && i.set(g, e);
					};
					n.subTree.suspense.pendingBranch ? Qu(e, n.subTree.suspense) : e();
				} else i.set(g, ll(n.subTree));
			}
		};
		return pl(_), hl(_), gl(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = ll(t);
				if (e.type === i.type && e.key === i.key) {
					cl(i);
					let e = i.component.da;
					e && Qu(e, r);
				} else p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!Bd(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = ll(r);
			if (s.type === kd) return o = null, s;
			let c = s.type, l = kf(Qc(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !rl(u, l)) || d && l && rl(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = Yd(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && _c(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, ud(r.type) ? r : s;
		};
	}
};
function rl(e, t) {
	return F(e) ? e.some((e) => rl(e, t)) : Kr(e) ? e.split(",").includes(t) : Gr(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function il(e, t) {
	ol(e, "a", t);
}
function al(e, t) {
	ol(e, "da", t);
}
function ol(e, t, n = lf) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (ul(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) tl(e.parent.vnode) && sl(r, t, n, e), e = e.parent;
	}
}
function sl(e, t, n, r) {
	let i = ul(t, e, r, !0), a = ul("um", () => Br(r[t], i), n);
	a.flags = 16;
}
function cl(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function ll(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function ul(e, t, n = lf, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ua();
			let i = pf(n), a = es(t, n, e, r);
			return i(), da(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var dl = (e) => (t, n = lf) => {
	gf && e !== "sp" || ul(e, (...e) => t(...e), n);
}, fl = dl("bm"), pl = dl("m"), ml = dl("bu"), hl = dl("u"), gl = dl("bum"), _l = dl("um"), vl = dl("sp"), yl = dl("rtg"), bl = dl("rtc");
function xl(e, t = lf) {
	ul("ec", e, t);
}
var Sl = "components", Cl = "directives";
function wl(e, t) {
	return Ol(Sl, e, !0, t) || e;
}
var Tl = /* @__PURE__ */ Symbol.for("v-ndc");
function El(e) {
	return Kr(e) ? Ol(Sl, e, !1) || e : e || Tl;
}
function Dl(e) {
	return Ol(Cl, e);
}
function Ol(e, t, n = !0, r = !1) {
	let i = ws || lf;
	if (i) {
		let n = i.type;
		if (e === Sl) {
			let e = kf(n, !1);
			if (e && (e === t || e === ai(t) || e === ci(ai(t)))) return n;
		}
		let a = kl(i[e] || n[e], t) || kl(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function kl(e, t) {
	return e && (e[t] || e[ai(t)] || e[ci(ai(t))]);
}
function Al(e, t, n, r) {
	let i, a = n && n[r], o = F(e);
	if (o || Kr(e)) {
		let n = o && /* @__PURE__ */ fo(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ mo(e), s = /* @__PURE__ */ po(e), e = Ta(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? vo(_o(e[n])) : _o(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (Jr(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function jl(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (F(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function Ml(e, t, n, r, i, a) {
	if (n ??= {}, ws.ce || ws.parent && Qc(ws.parent) && ws.parent.ce) {
		let e = a != null && n.key == null ? zr({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), Nd(), zd(Dd, null, [Kd("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = jd.length;
	Nd();
	let c;
	try {
		let i = o && Nl(o(n)), s = n.key || a || i && i.key;
		c = zd(Dd, { key: (s && !qr(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = jd.length; e > s; e--) Pd();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function Nl(e) {
	return e.some((e) => !Bd(e) || !(e.type === kd || e.type === Dd && !Nl(e.children))) ? e : null;
}
function Pl(e, t) {
	let n = {};
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : li(r)] = e[r];
	return n;
}
var Fl = (e) => e ? hf(e) ? Of(e) : Fl(e.parent) : null, Il = /* @__PURE__ */ zr(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Fl(e.parent),
	$root: (e) => Fl(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ou(e),
	$forceUpdate: (e) => e.f ||= () => {
		fs(e.update);
	},
	$nextTick: (e) => e.n ||= us.bind(e.proxy),
	$watch: (e) => Us.bind(e)
}), Ll = (e, t) => e !== N && !e.__isScriptSetup && P(e, t), Rl = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (Ll(r, t)) return o[t] = 1, r[t];
			else if (i !== N && P(i, t)) return o[t] = 2, i[t];
			else if (P(a, t)) return o[t] = 3, a[t];
			else if (n !== N && P(n, t)) return o[t] = 4, n[t];
			else tu && (o[t] = 0);
		}
		let l = Il[t], u, d;
		if (l) return t === "$attrs" && xa(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== N && P(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, P(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Ll(i, t) ? (i[t] = n, !0) : r !== N && P(r, t) ? (r[t] = n, !0) : P(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== N && s[0] !== "$" && P(e, s) || Ll(t, s) || P(a, s) || P(r, s) || P(Il, s) || P(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? P(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
}, zl = /* @__PURE__ */ zr({}, Rl, {
	get(e, t) {
		if (t !== Symbol.unscopables) return Rl.get(e, t, e);
	},
	has(e, t) {
		return t[0] !== "_" && !_i(t);
	}
});
function Bl() {
	return null;
}
function Vl() {
	return null;
}
function Hl(e) {}
function Ul(e) {}
function Wl() {
	return null;
}
function Gl() {}
function Kl(e, t) {
	return null;
}
function ql() {
	return Yl("useSlots").slots;
}
function Jl() {
	return Yl("useAttrs").attrs;
}
function Yl(e) {
	let t = uf();
	return t.setupContext ||= Df(t);
}
function Xl(e) {
	return F(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Zl(e, t) {
	let n = Xl(e);
	for (let e in t) {
		if (e.startsWith("__skip")) continue;
		let r = n[e];
		r ? F(r) || I(r) ? r = n[e] = {
			type: r,
			default: t[e]
		} : r.default = t[e] : r === null && (r = n[e] = { default: t[e] }), r && t[`__skip_${e}`] && (r.skipFactory = !0);
	}
	return n;
}
function Ql(e, t) {
	return !e || !t ? e || t : F(e) && F(t) ? e.concat(t) : zr({}, Xl(e), Xl(t));
}
function $l(e, t) {
	let n = {};
	for (let r in e) t.includes(r) || Object.defineProperty(n, r, {
		enumerable: !0,
		get: () => e[r]
	});
	return n;
}
function eu(e) {
	let t = uf(), n = gf, r = e();
	mf(), n && ff(!1);
	let i = () => {
		pf(t), n && ff(!0);
	}, a = () => {
		uf() !== t && t.scope.off(), mf(), n && ff(!1);
	};
	return Yr(r) && (r = r.catch((e) => {
		throw i(), Promise.resolve().then(() => Promise.resolve().then(a)), e;
	})), [r, () => {
		i(), Promise.resolve().then(a);
	}];
}
var tu = !0;
function nu(e) {
	let t = ou(e), n = e.proxy, r = e.ctx;
	tu = !1, t.beforeCreate && iu(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: S, renderTriggered: C, errorCaptured: w, serverPrefetch: T, expose: E, inheritAttrs: D, components: O, directives: k, filters: ee } = t;
	if (l && ru(l, r, null), o) for (let e in o) {
		let t = o[e];
		I(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		Jr(t) && (e.data = /* @__PURE__ */ oo(t));
	}
	if (tu = !0, a) for (let e in a) {
		let t = a[e], i = jf({
			get: I(t) ? t.bind(n, n) : I(t.get) ? t.get.bind(n, n) : Fr,
			set: !I(t) && I(t.set) ? t.set.bind(n) : Fr
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) au(s[e], r, n, e);
	if (c) {
		let e = I(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Ns(t, e[t]);
		});
	}
	u && iu(u, e, "c");
	function A(e, t) {
		F(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (A(fl, d), A(pl, f), A(ml, p), A(hl, m), A(il, h), A(al, g), A(xl, w), A(bl, S), A(yl, C), A(gl, v), A(_l, b), A(vl, T), F(E)) {
		if (E.length) {
			let t = e.exposed ||= {};
			E.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === Fr && (e.render = x), D != null && (e.inheritAttrs = D), O && (e.components = O), k && (e.directives = k), T && Sc(e);
}
function ru(e, t, n = Fr) {
	F(e) && (e = du(e));
	for (let n in e) {
		let r = e[n], i;
		i = Jr(r) ? "default" in r ? Ps(r.from || n, r.default, !0) : Ps(r.from || n) : Ps(r), /* @__PURE__ */ yo(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function iu(e, t, n) {
	es(F(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function au(e, t, n, r) {
	let i = r.includes(".") ? Ws(n, r) : () => n[r];
	if (Kr(e)) {
		let n = t[e];
		I(n) && Vs(i, n);
	} else if (I(e)) Vs(i, e.bind(n));
	else if (Jr(e)) {
		if (F(e)) e.forEach((e) => au(e, t, n, r));
		else {
			let r = I(e.handler) ? e.handler.bind(n) : t[e.handler];
			I(r) && Vs(i, r, e);
		}
	}
}
function ou(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => su(c, e, o, !0)), su(c, t, o)), Jr(t) && a.set(t, c), c;
}
function su(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && su(e, a, n, !0), i && i.forEach((t) => su(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = cu[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var cu = {
	data: lu,
	props: mu,
	emits: mu,
	methods: pu,
	computed: pu,
	beforeCreate: fu,
	created: fu,
	beforeMount: fu,
	mounted: fu,
	beforeUpdate: fu,
	updated: fu,
	beforeDestroy: fu,
	beforeUnmount: fu,
	destroyed: fu,
	unmounted: fu,
	activated: fu,
	deactivated: fu,
	errorCaptured: fu,
	serverPrefetch: fu,
	components: pu,
	directives: pu,
	watch: hu,
	provide: lu,
	inject: uu
};
function lu(e, t) {
	return t ? e ? function() {
		return zr(I(e) ? e.call(this, this) : e, I(t) ? t.call(this, this) : t);
	} : t : e;
}
function uu(e, t) {
	return pu(du(e), du(t));
}
function du(e) {
	if (F(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function fu(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function pu(e, t) {
	return e ? zr(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function mu(e, t) {
	return e ? F(e) && F(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : zr(/* @__PURE__ */ Object.create(null), Xl(e), Xl(t ?? {})) : t;
}
function hu(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = zr(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = fu(e[r], t[r]);
	return n;
}
function gu() {
	return {
		app: null,
		config: {
			isNativeTag: Ir,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var _u = 0;
function vu(e, t) {
	return function(n, r = null) {
		I(n) || (n = zr({}, n)), r != null && !Jr(r) && (r = null);
		let i = gu(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: _u++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: If,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && I(e.install) ? (a.add(e), e.install(c, ...t)) : I(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || Kd(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Of(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (es(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = yu;
				yu = c;
				try {
					return e();
				} finally {
					yu = t;
				}
			}
		};
		return c;
	};
}
var yu = null;
function bu(e, t, n = N) {
	let r = uf(), i = ai(t), a = si(t), o = xu(e, i), s = Ao((o, s) => {
		let c, l = N, u;
		return Bs(() => {
			let t = e[i];
			ui(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!ui(o, c) && !(l !== N && ui(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), ui(e, l) && (ui(e, o) && !ui(o, u) || f && l !== N && !ui(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || N : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var xu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ai(t)}Modifiers`] || e[`${si(t)}Modifiers`];
function Su(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || N, i = n, a = t.startsWith("update:"), o = a && xu(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => Kr(e) ? e.trim() : e)), o.number && (i = i.map(pi)));
	let s, c = r[s = li(t)] || r[s = li(ai(t))];
	!c && a && (c = r[s = li(si(t))]), c && es(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, es(l, e, 6, i);
	}
}
var Cu = /* @__PURE__ */ new WeakMap();
function wu(e, t, n = !1) {
	let r = n ? Cu : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!I(e)) {
		let r = (e) => {
			let n = wu(e, t, !0);
			n && (s = !0, zr(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (Jr(e) && r.set(e, null), null) : (F(a) ? a.forEach((e) => o[e] = null) : zr(o, a), Jr(e) && r.set(e, o), o);
}
function Tu(e, t) {
	return !e || !Lr(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), P(e, t[0].toLowerCase() + t.slice(1)) || P(e, si(t)) || P(e, t));
}
function Eu(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Es(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = $d(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = $d(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Ou(s);
		}
	} catch (t) {
		jd.length = 0, ts(t, e, 1), _ = Kd(kd);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Rr) && (v = ku(v, a)), y = Yd(y, v, !1, !0));
	}
	return n.dirs && (y = Yd(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && _c(qs(y.type) && gc(y) || y, n.transition), _ = y, Es(g), _;
}
function Du(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Bd(r)) {
			if (r.type !== kd || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Ou = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Lr(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ku = (e, t) => {
	let n = {};
	for (let r in e) Rr(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Au(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ju(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Mu(o, r, n) && !Tu(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ju(r, o, l) : !!o;
	return !1;
}
function ju(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!P(e, a) || Mu(t, e, a) && !Tu(n, a)) return !0;
	}
	return !1;
}
function Mu(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && Jr(r) && Jr(i) ? !Mi(r, i) : r !== i;
}
function Nu({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Pu = {}, Fu = () => Object.create(Pu), Iu = (e) => Object.getPrototypeOf(e) === Pu;
function Lu(e, t, n, r = !1) {
	let i = {}, a = Fu();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), zu(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ so(i) : e.type.props ? i : a, e.attrs = a;
}
function Ru(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Tu(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (P(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = ai(o);
						i[t] = Bu(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		zu(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (P(t, a) || (r = si(a)) !== a && P(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Bu(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && P(t, e) || (delete a[e], l = !0);
	}
	l && Sa(e.attrs, "set", "");
}
function zu(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (ti(c)) continue;
		let l = t[c], u;
		i && P(i, u = ai(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Tu(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ L(n), r = s || N;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Bu(i, t, s, r[s], e, !P(r, s));
		}
	}
	return o;
}
function Bu(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = P(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && I(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = pf(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === si(n)) && (r = !0));
	}
	return r;
}
var Vu = /* @__PURE__ */ new WeakMap();
function Hu(e, t, n = !1) {
	let r = n ? Vu : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!I(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Hu(e, t, !0);
			zr(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return Jr(e) && r.set(e, Pr), Pr;
	if (F(a)) for (let e = 0; e < a.length; e++) {
		let t = ai(a[e]);
		Uu(t) && (o[t] = N);
	}
	else if (a) for (let e in a) {
		let t = ai(e);
		if (Uu(t)) {
			let n = a[e], r = o[t] = F(n) || I(n) ? { type: n } : zr({}, n), i = r.type, c = !1, l = !0;
			if (F(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = I(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = I(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || P(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return Jr(e) && r.set(e, l), l;
}
function Uu(e) {
	return e[0] !== "$" && !ti(e);
}
var Wu = (e) => e === "_" || e === "_ctx" || e === "$stable", Gu = (e) => F(e) ? e.map($d) : [$d(e)], Ku = (e, t, n) => {
	if (t._n) return t;
	let r = As((...e) => Gu(t(...e)), n);
	return r._c = !1, r;
}, qu = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Wu(n)) continue;
		let i = e[n];
		if (I(i)) t[n] = Ku(n, i, r);
		else if (i != null) {
			let e = Gu(i);
			t[n] = () => e;
		}
	}
}, Ju = (e, t) => {
	let n = Gu(t);
	e.slots.default = () => n;
}, Yu = (e, t, n) => {
	for (let r in t) (n || !Wu(r)) && (e[r] = t[r]);
}, Xu = (e, t, n) => {
	let r = e.slots = Fu();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Yu(r, t, n), n && fi(r, "_", e, !0)) : qu(t, r);
	} else t && Ju(e, t);
}, Zu = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = N;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Yu(i, t, n) : (a = !t.$stable, qu(t, i)), o = t;
	} else t && (Ju(e, t), o = { default: 1 });
	if (a) for (let e in i) !Wu(e) && o[e] == null && delete i[e];
}, Qu = wd;
function $u(e) {
	return td(e);
}
function ed(e) {
	return td(e, Pc);
}
function td(e, t) {
	let n = gi();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Fr, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Vd(e, t) && (r = de(e), oe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Pr && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Od:
				g(e, t, n, r);
				break;
			case kd:
				_(e, t, n, r);
				break;
			case Ad:
				e ?? v(t, n, r, o);
				break;
			case Dd:
				O(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? k(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, pe);
		}
		u != null && i ? Ec(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Ec(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) S(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), T(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, S = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && w(e.children, f, null, i, s, nd(e, c), l, d), _ && Ms(e, null, i, "created"), C(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !ti(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && rf(p, i, e);
		}
		_ && Ms(e, null, i, "beforeMount");
		let v = id(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[fd] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Qu(() => {
			try {
				p && rf(p, i, e), v && g.enter(f), _ && Ms(e, null, i, "mounted");
			} finally {}
		}, s);
	}, C = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ud(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				C(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, w = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ef(e[l]) : $d(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, T = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || N, m = t.props || N, h;
		if (n && rd(n, !1), (h = m.onVnodeBeforeUpdate) && rf(h, n, t, e), f && Ms(t, e, n, "beforeUpdate"), n && rd(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? E(e.dynamicChildren, d, c, n, r, nd(t, i), o) : s || j(e, t, c, null, n, r, nd(t, i), o, !1), l > 0) {
			if (l & 16) D(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && D(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && Qu(() => {
			h && rf(h, n, t, e), f && Ms(t, e, n, "updated");
		}, r);
	}, E = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || ld(c), f = u && (c.type === Dd || !Vd(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, D = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== N) for (let o in t) !ti(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (ti(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, O = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), w(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (E(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && ad(e, t, !0)) : j(e, t, n, f, a, o, c, l, u);
	}, k = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ee(t, n, r, i, a, o, c) : A(e, t, c);
	}, ee = (e, t, n, r, i, a, o) => {
		let s = e.component = cf(e, r, i);
		if (tl(e) && (s.ctx.renderer = pe), _f(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, te, o, a), !e.el) {
				let r = s.subTree = Kd(kd);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else te(s, e, t, n, i, a, o);
	}, A = (e, t, n) => {
		let r = t.component = e.component;
		if (Au(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ne(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, te = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = sd(e);
					if (n) {
						t && (t.el = c.el, ne(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? Qu(t, i) : l());
							};
							t.flags = 48, Qu(t, i);
						});
						return;
					}
				}
				let u = t, f;
				rd(e, !1), t ? (t.el = c.el, ne(e, t, o)) : t = c, n && di(n), (f = t.props && t.props.onVnodeBeforeUpdate) && rf(f, s, t, c), rd(e, !0);
				let p = Eu(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || ld(m)), de(m), e, i, a), t.el = p.el, u === null && Nu(e, p.el), r && Qu(r, i), (f = t.props && t.props.onVnodeUpdated) && Qu(() => rf(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Qc(t);
				if (rd(e, !1), l && di(l), !m && (o = c && c.onVnodeBeforeMount) && rf(o, d, t), rd(e, !0), s && he) {
					let t = () => {
						e.subTree = Eu(e), he(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Eu(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Qu(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Qu(() => rf(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Qc(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Qu(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new qi(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => fs(u), rd(e, !0), l();
	}, ne = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ru(e, t.props, r, n), Zu(e, t.children, n), ua(), hs(e), da();
	}, j = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				ie(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				re(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && ue(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? ie(l, f, n, r, i, a, o, s, c) : ue(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && w(f, n, r, i, a, o, s, c));
	}, re = (e, t, n, r, i, a, o, s, c) => {
		e ||= Pr, t ||= Pr;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? ef(t[f]) : $d(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? ue(e, i, a, !0, !1, d) : w(t, n, r, i, a, o, s, c, d);
	}, ie = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? ef(t[l]) : $d(t[l]);
			if (Vd(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? ef(t[f]) : $d(t[f]);
			if (Vd(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? ef(t[l]) : $d(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) oe(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? ef(t[l]) : $d(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					oe(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && Vd(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? oe(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let C = b ? od(S) : Pr;
			for (_ = C.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || ld(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== C[_] ? ae(d, n, p, 2) : _--);
			}
		}
	}, ae = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ae(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, pe);
		else if (c === Dd) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ae(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Ad) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[ac] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Qu(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[ac];
					s._isLeaving && s[ac](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, oe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ua(), Ec(s, null, n, e, !0), da()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Qc(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && rf(_, t, e), u & 6) le(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Ms(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, pe, r) : l && !l.hasOnce && (a !== Dd || d > 0 && d & 64) ? ue(l, t, n, !1, !0) : (a === Dd && d & 384 || !i && u & 16) && ue(c, t, n), r && se(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Qu(() => {
			_ && rf(_, t, e), h && Ms(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, se = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === Dd;
		if (o && !a) {
			ce(n, r);
			return;
		}
		if (t === Ad) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? yc(e) : e, c = () => {
			o ? d(n) && ce(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ce = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, le = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		cd(c), cd(l), r && di(r), i.stop(), a ? (a.flags |= 8, oe(o, e, t, n)) : o && (o.transition = e.vnode.transition, oe(o, e, t, n)), s && Qu(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, Qu(u, t);
	}, ue = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) oe(e[o], t, n, r, i);
	}, de = (e) => {
		if (e.shapeFlag & 6) return de(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[Ks];
		return n ? f(n) : t;
	}, fe = (e, t, n) => {
		vs(() => {
			e == null ? t._vnode && oe(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : sf());
	}, pe = {
		p: h,
		um: oe,
		m: ae,
		r: se,
		mt: ee,
		mc: w,
		pc: j,
		pbc: E,
		n: de,
		o: e
	}, me, he;
	return t && ([me, he] = t(pe)), {
		render: fe,
		hydrate: me,
		createApp: vu(fe, me)
	};
}
function nd({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function rd({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function id(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ad(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (F(r) && F(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ef(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ad(t, a)), a.type === Od && (a.patchFlag === -1 && (a = i[e] = ef(a)), a.el = t.el), a.type === kd && !a.el && (a.el = t.el);
	}
}
function od(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function sd(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : sd(t);
}
function cd(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ld(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return ld(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? ld(n.activeBranch) : null;
}
var ud = (e) => e.__isSuspense, dd = 0, fd = /* @__PURE__ */ Symbol("_deferredEnter"), pd = {
	name: "Suspense",
	__isSuspense: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		if (e == null) _d(t, n, r, i, a, o, s, c, l);
		else {
			let u = e.suspense;
			if (a && a.deps > 0 && !a.isHydrating) {
				let n = u.parentComponent;
				if (n && n.suspense === a && n.suspenseId !== a.pendingId ? a.pendingBranch && !Vd(t.ssContent, u.pendingBranch || u.activeBranch) : !u.isInFallback) {
					t.suspense = u, u.vnode = t, t.el = e.el;
					return;
				}
			}
			vd(e, t, n, r, i, o, s, c, l);
		}
	},
	hydrate: bd,
	normalize: xd
};
function md(e, t) {
	let n = e.props && e.props[t];
	I(n) && n();
}
function hd(e) {
	let t = [];
	gd(e, t, !0), t.length && ms(t);
}
function gd(e, t, n) {
	let { el: r, transition: i, children: a, shapeFlag: o } = e;
	if (o & 6) gd(e.component.subTree, t, n);
	else if (!(o & 192) && (o & 1 && (!n && r && r[fd] && (r[fd] = void 0, i && !i.persisted && (i.beforeEnter(r), t.push(() => i.enter(r)))), n = !1), o & 16)) for (let e = 0; e < a.length; e++) gd(a[e], t, n);
}
function _d(e, t, n, r, i, a, o, s, c) {
	let { p: l, o: { createElement: u } } = c, d = u("div"), f = e.suspense = yd(e, i, r, t, d, n, a, o, s, c);
	l(null, f.pendingBranch = e.ssContent, d, null, r, f, a, o), f.deps > 0 ? (md(e, "onPending"), md(e, "onFallback"), l(null, e.ssFallback, t, n, r, null, a, o), Td(f, e.ssFallback)) : f.resolve(!1, !0);
}
function vd(e, t, n, r, i, a, o, s, { p: c, um: l, o: { createElement: u } }) {
	let d = t.suspense = e.suspense;
	d.vnode = t, t.el = e.el;
	let f = t.ssContent, p = t.ssFallback, { activeBranch: m, pendingBranch: h, isInFallback: g, isHydrating: _ } = d;
	if (h) d.pendingBranch = f, Vd(h, f) ? (d.deps++, c(h, f, _ ? n : d.hiddenContainer, null, i, d, a, o, s), d.deps--, d.deps <= 0 ? d.resolve() : g && !_ && !d.isFallbackMountPending && (c(m, p, n, r, i, null, a, o, s), Td(d, p))) : (d.pendingId = dd++, _ ? (d.isHydrating = !1, d.activeBranch = h) : l(h, i, d), d.deps = 0, Cd(d), d.hiddenContainer = u("div"), g ? (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : d.isFallbackMountPending || (c(m, p, n, r, i, null, a, o, s), Td(d, p))) : m && Vd(m, f) ? (c(m, f, n, r, i, d, a, o, s), d.resolve(!0)) : (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 && d.resolve()));
	else if (m && Vd(m, f)) c(m, f, n, r, i, d, a, o, s), Td(d, f);
	else if (md(t, "onPending"), d.pendingBranch = f, d.pendingId = dd++, c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0) d.resolve();
	else {
		let { timeout: e } = d;
		e > 0 ? d.timeoutTimer = setTimeout(() => {
			d.timeoutTimer = void 0, d.fallback(d.vnode.ssFallback);
		}, e) : e === 0 && d.fallback(p);
	}
}
function yd(e, t, n, r, i, a, o, s, c, l, u = !1) {
	let { p: d, m: f, um: p, n: m, o: { parentNode: h, remove: g } } = l, _, v = Ed(e);
	v && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
	let y = e.props ? mi(e.props.timeout) : void 0, b = a, x = {
		vnode: e,
		parent: t,
		parentComponent: n,
		namespace: o,
		container: r,
		hiddenContainer: i,
		deps: 0,
		pendingId: dd++,
		timeout: typeof y == "number" ? y : -1,
		timeoutTimer: void 0,
		activeBranch: null,
		isFallbackMountPending: !1,
		pendingBranch: null,
		isInFallback: !u,
		isHydrating: u,
		isUnmounted: !1,
		effects: [],
		resolve(e = !1, n = !1) {
			let { vnode: r, activeBranch: i, pendingBranch: o, pendingId: s, effects: c, parentComponent: l, container: u, isInFallback: d } = x, g = x.parent;
			for (; g && !g.pendingBranch;) g = g.parent;
			let y = !1;
			if (x.isHydrating) x.isHydrating = !1;
			else if (!e) {
				y = i && o.transition && o.transition.mode === "out-in";
				let e = !1;
				y && (i.transition.afterLeave = () => {
					if (s === x.pendingId && !x.isUnmounted) {
						hd(o), f(o, u, a === b && !e ? m(i) : a, 0);
						let t = !1;
						if (g) {
							let e = u, n;
							for (; n = h(e);) e = n;
							t = e === g.hiddenContainer;
						}
						t || ms(c), d && r.ssFallback && (r.ssFallback.el = null);
					}
				}), i && !x.isFallbackMountPending && (h(i.el || ld(i)) === u && (a = m(i), e = !0), p(i, l, x, !0), !y && d && r.ssFallback && Qu(() => r.ssFallback.el = null, x)), y || (hd(o), f(o, u, a, 0));
			}
			clearTimeout(x.timeoutTimer), x.timeoutTimer = void 0, x.isFallbackMountPending = !1, Td(x, o), x.pendingBranch = null, x.isInFallback = !1;
			let S = 0;
			for (let e = 0; e < c.length; e++) {
				let t = c[e];
				t.flags & 32 ? ms(t) : c[S++] = t;
			}
			if (c.length = S, g) for (let e = 0; e < c.length; e++) g.effects.push(c[e]);
			else y || ms(c);
			x.effects = [], v && t && t.pendingBranch && _ === t.pendingId && (_ = void 0, t.deps--, t.deps === 0 && !n && t.resolve()), md(r, "onResolve");
		},
		fallback(e) {
			if (x.isUnmounted || !x.pendingBranch) return;
			let { vnode: t, activeBranch: n, parentComponent: r, container: i, namespace: a } = x;
			md(t, "onFallback");
			let o = m(n), l = () => {
				if (x.isFallbackMountPending = !1, x.isUnmounted || !x.isInFallback) return;
				let e = x.vnode.ssFallback;
				d(null, e, i, o, r, null, a, s, c), Td(x, e);
			}, u = e.transition && e.transition.mode === "out-in";
			u && (x.isFallbackMountPending = !0, n.transition.afterLeave = l), x.isInFallback = !0, p(n, r, null, !0), u || l();
		},
		move(e, t, n) {
			x.activeBranch && f(x.activeBranch, e, t, n), x.container = e;
		},
		next() {
			return x.activeBranch && m(x.activeBranch);
		},
		registerDep(e, t, n, r) {
			let i = !!x.pendingBranch;
			i && x.deps++;
			let a = e.vnode.el, o = (i) => {
				e.asyncResolved = !0;
				let { vnode: o } = e;
				yf(e, i, !1), a && (o.el = a);
				let s = !a && e.subTree.el;
				t(e, o, h(a || e.subTree.el), a ? null : m(e.subTree), x, r, n), s && (o.placeholder = null, g(s)), Nu(e, o.el);
			};
			e.asyncDep.catch((t) => (e.scope.active && ts(t, e, 0, !1, !0), () => null)).then((t) => {
				if (e.isUnmounted || x.isUnmounted) return;
				let n = i && x.pendingId === e.suspenseId;
				if (mf(), !e.scope.active) n && --x.deps === 0 && x.resolve();
				else if (!n && x.pendingBranch) {
					let n = () => {
						e.isUnmounted || x.isUnmounted || !e.scope.active || (x.pendingBranch ? wd(n, x) : o(t));
					};
					n.flags = 48, wd(n, x);
				} else o(t), n && --x.deps === 0 && x.resolve();
			});
		},
		unmount(e, t) {
			if (x.isUnmounted = !0, clearTimeout(x.timeoutTimer), x.timeoutTimer = void 0, _ !== void 0) {
				let e = x.parent, t = _;
				_ = void 0, ms(() => {
					e.pendingId === t && !e.isUnmounted && --e.deps === 0 && e.resolve();
				});
			}
			x.activeBranch && p(x.activeBranch, n, e, t), x.pendingBranch && (p(x.pendingBranch, n, x, t), Cd(x));
		}
	};
	return x;
}
function bd(e, t, n, r, i, a, o, s, c) {
	let l = t.suspense = yd(t, r, n, e.parentNode, document.createElement("div"), null, i, a, o, s, !0), u = c(e, l.pendingBranch = t.ssContent, n, l, a, o);
	return l.deps === 0 && l.resolve(!1, !0), u;
}
function xd(e) {
	let { shapeFlag: t, children: n } = e, r = t & 32;
	e.ssContent = Sd(r ? n.default : n), e.ssFallback = r ? Sd(n.fallback) : Kd(kd);
}
function Sd(e) {
	let t;
	if (I(e)) {
		let n = Fd && e._c;
		n && (e._d = !1, Nd()), e = e(), n && (e._d = !0, t = Md, Pd());
	}
	return F(e) && (e = Du(e)), e = $d(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((t) => t !== e)), e;
}
function Cd(e) {
	let { effects: t } = e;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		n.flags & 16 && ms(n);
	}
	t.length = 0;
}
function wd(e, t) {
	t && t.pendingBranch ? F(e) ? t.effects.push(...e) : t.effects.push(e) : ms(e);
}
function Td(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: r } = e, i = t.el;
	for (; !i && t.component;) t = t.component.subTree, i = t.el;
	n.el = i, r && r.subTree === n && (r.vnode.el = i, Nu(r, i));
}
function Ed(e) {
	let t = e.props && e.props.suspensible;
	return t != null && t !== !1;
}
var Dd = /* @__PURE__ */ Symbol.for("v-fgt"), Od = /* @__PURE__ */ Symbol.for("v-txt"), kd = /* @__PURE__ */ Symbol.for("v-cmt"), Ad = /* @__PURE__ */ Symbol.for("v-stc"), jd = [], Md = null;
function Nd(e = !1) {
	jd.push(Md = e ? null : []);
}
function Pd() {
	jd.pop(), Md = jd[jd.length - 1] || null;
}
var Fd = 1;
function Id(e, t = !1) {
	Fd += e, e < 0 && Md && t && (Md.hasOnce = !0);
}
function Ld(e) {
	return e.dynamicChildren = Fd > 0 ? Md || Pr : null, Pd(), Fd > 0 && Md && Md.push(e), e;
}
function Rd(e, t, n, r, i, a) {
	return Ld(Gd(e, t, n, r, i, a, !0));
}
function zd(e, t, n, r, i) {
	return Ld(Kd(e, t, n, r, i, !0));
}
function Bd(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Vd(e, t) {
	return e.type === t.type && e.key === t.key;
}
function Hd(e) {}
var Ud = ({ key: e }) => e ?? null, Wd = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : Kr(e) || /* @__PURE__ */ yo(e) || I(e) ? {
	i: ws,
	r: e,
	k: t,
	f: !!n
} : e);
function Gd(e, t = null, n = null, r = 0, i = null, a = e === Dd ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ud(t),
		ref: t && Wd(t),
		scopeId: Ts,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: ws
	};
	return s ? (tf(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= Kr(n) ? 8 : 16), Fd > 0 && !o && Md && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Md.push(c), c;
}
var Kd = qd;
function qd(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Tl || (e = kd), Bd(e)) {
		let r = Yd(e, t, !0);
		return n && tf(r, n), Fd > 0 && !a && Md && (r.shapeFlag & 6 ? Md[Md.indexOf(e)] = r : Md.push(r)), r.patchFlag = -2, r;
	}
	if (Af(e) && (e = e.__vccOpts), t) {
		t = Jd(t);
		let { class: e, style: n } = t;
		e && !Kr(e) && (t.class = Ci(e)), Jr(n) && (/* @__PURE__ */ ho(n) && !F(n) && (n = zr({}, n)), t.style = vi(n));
	}
	let o = Kr(e) ? 1 : ud(e) ? 128 : qs(e) ? 64 : Jr(e) ? 4 : I(e) ? 2 : 0;
	return Gd(e, t, n, r, i, o, a, !0);
}
function Jd(e) {
	return e ? /* @__PURE__ */ ho(e) ? zr({}, e) : Iu(e) ? zr({}, e[Tf] || e) : e : null;
}
function Yd(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? nf(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ud(l),
		ref: t && t.ref ? n && a ? F(a) ? a.concat(Wd(t)) : [a, Wd(t)] : Wd(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== Dd ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Yd(e.ssContent),
		ssFallback: e.ssFallback && Yd(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && _c(u, c.clone(u)), u;
}
function Xd(e = " ", t = 0) {
	return Kd(Od, null, e, t);
}
function Zd(e, t) {
	let n = Kd(Ad, null, e);
	return n.staticCount = t, n;
}
function Qd(e = "", t = !1) {
	return t ? (Nd(), zd(kd, null, e)) : Kd(kd, null, e);
}
function $d(e) {
	return e == null || typeof e == "boolean" ? Kd(kd) : F(e) ? Kd(Dd, null, e.slice()) : Bd(e) ? ef(e) : Kd(Od, null, String(e));
}
function ef(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Yd(e);
}
function tf(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (F(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), tf(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Iu(t) ? t._ctx = ws : r === 3 && ws && (ws.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (I(t)) {
		if (r & 65) {
			tf(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: ws
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Xd(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function nf(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ci([t.class, r.class]));
		else if (e === "style") t.style = vi([t.style, r.style]);
		else if (Lr(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(F(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Rr(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function rf(e, t, n, r = null) {
	es(e, t, 7, [n, r]);
}
var af = /* @__PURE__ */ gu(), of = 0;
function sf() {
	return of;
}
function cf(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || af, a = {
		uid: of++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Vi(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Hu(r, i),
		emitsOptions: wu(r, i),
		emit: null,
		emitted: null,
		propsDefaults: N,
		inheritAttrs: r.inheritAttrs,
		ctx: N,
		data: N,
		props: N,
		attrs: N,
		slots: N,
		refs: N,
		setupState: N,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Su.bind(null, a), e.ce && e.ce(a), a;
}
var lf = null, uf = () => lf || ws, df, ff;
{
	let e = gi(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	df = t("__VUE_INSTANCE_SETTERS__", (e) => lf = e), ff = t("__VUE_SSR_SETTERS__", (e) => gf = e);
}
var pf = (e) => {
	let t = lf;
	return df(e), e.scope.on(), () => {
		e.scope.off(), df(t);
	};
}, mf = () => {
	lf && lf.scope.off(), df(null);
};
function hf(e) {
	return e.vnode.shapeFlag & 4;
}
var gf = !1;
function _f(e, t = !1, n = !1) {
	t && ff(t);
	let { props: r, children: i } = e.vnode, a = hf(e);
	Lu(e, r, a, t), Xu(e, i, n || t);
	let o = a ? vf(e, t) : void 0;
	return t && ff(!1), o;
}
function vf(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Rl);
	let { setup: r } = n;
	if (r) {
		ua();
		let n = e.setupContext = r.length > 1 ? Df(e) : null, i = pf(e), a = $o(r, e, 0, [e.props, n]), o = Yr(a);
		if (da(), i(), (o || e.sp) && !Qc(e) && Sc(e), o) {
			if (a.then(mf, mf), t) return a.then((n) => {
				ff(!0);
				try {
					yf(e, n, t);
				} finally {
					ff(!1);
				}
			}).catch((t) => {
				ts(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else yf(e, a, t);
	} else wf(e, t);
}
function yf(e, t, n) {
	I(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Jr(t) && (e.setupState = Oo(t)), wf(e, n);
}
var bf, xf;
function Sf(e) {
	bf = e, xf = (e) => {
		e.render._rc && (e.withProxy = new Proxy(e.ctx, zl));
	};
}
var Cf = () => !bf;
function wf(e, t, n) {
	let r = e.type;
	if (!e.render) {
		if (!t && bf && !r.render) {
			let t = r.template || ou(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: i } = e.appContext.config, { delimiters: a, compilerOptions: o } = r, s = zr(zr({
					isCustomElement: n,
					delimiters: a
				}, i), o);
				r.render = bf(t, s);
			}
		}
		e.render = r.render || Fr, xf && xf(e);
	}
	{
		let t = pf(e);
		ua();
		try {
			nu(e);
		} finally {
			da(), t();
		}
	}
}
var Tf = /* @__PURE__ */ Symbol(), Ef = { get(e, t) {
	return xa(e, "get", ""), t === Tf ? e : e[t];
} };
function Df(e) {
	return {
		attrs: new Proxy(e.attrs, Ef),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Of(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Oo(go(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Il) return Il[n](e);
		},
		has(e, t) {
			return t in e || t in Il;
		}
	}) : e.proxy;
}
function kf(e, t = !0) {
	return I(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Af(e) {
	return I(e) && "__vccOpts" in e;
}
var jf = (e, t) => /* @__PURE__ */ Lo(e, t, gf);
function Mf(e, t, n) {
	try {
		Id(-1);
		let r = arguments.length;
		return r === 2 ? Jr(t) && !F(t) ? Bd(t) ? Kd(e, null, [t]) : Kd(e, t) : Kd(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Bd(n) && (n = [n]), Kd(e, t, n));
	} finally {
		Id(1);
	}
}
function Nf() {}
function Pf(e, t, n, r) {
	let i = n[r];
	if (i && Ff(i, e)) return i;
	let a = t();
	return a.memo = e.slice(), a.cacheIndex = r, n[r] = a;
}
function Ff(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let e = 0; e < n.length; e++) if (ui(n[e], t[e])) return !1;
	return Fd > 0 && Md && Md.push(e), !0;
}
var If = "3.5.46", Lf = Fr, Rf = Qo, zf = xs, Bf = Cs, Vf = {
	createComponentInstance: cf,
	setupComponent: _f,
	renderComponentRoot: Eu,
	setCurrentRenderingInstance: Es,
	isVNode: Bd,
	normalizeVNode: $d,
	getComponentPublicInstance: Of,
	ensureValidVNode: Nl,
	pushWarningContext: Jo,
	popWarningContext: Yo
}, Hf = "11.4.24";
function Uf() {
	typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (g().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (g().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (g().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (g().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
var Wf = {
	UNEXPECTED_RETURN_TYPE: 24,
	INVALID_ARGUMENT: 25,
	MUST_BE_CALL_SETUP_TOP: 26,
	NOT_INSTALLED: 27,
	REQUIRED_VALUE: 28,
	INVALID_VALUE: 29,
	CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN: 30,
	NOT_INSTALLED_WITH_PROVIDE: 31,
	UNEXPECTED_ERROR: 32,
	NOT_COMPATIBLE_LEGACY_VUE_I18N: 33,
	NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function Gf(e, ...t) {
	return qe(e, null, void 0);
}
Wf.UNEXPECTED_RETURN_TYPE, Wf.INVALID_ARGUMENT, Wf.MUST_BE_CALL_SETUP_TOP, Wf.NOT_INSTALLED, Wf.UNEXPECTED_ERROR, Wf.REQUIRED_VALUE, Wf.INVALID_VALUE, Wf.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN, Wf.NOT_INSTALLED_WITH_PROVIDE, Wf.NOT_COMPATIBLE_LEGACY_VUE_I18N, Wf.NOT_AVAILABLE_COMPOSITION_IN_LEGACY;
var Kf = /* #__PURE__*/ a("__translateVNode"), qf = /* #__PURE__*/ a("__datetimeParts"), Jf = /* #__PURE__*/ a("__numberParts"), Yf = a("__setPluralRules");
a("__intlifyMeta");
var Xf = /* #__PURE__*/ a("__injectWithOption"), Zf = /* #__PURE__*/ a("__dispose"), Qf = {
	FALLBACK_TO_ROOT: 10,
	NOT_FOUND_PARENT_SCOPE: 11,
	IGNORE_OBJ_FLATTEN: 12,
	DEPRECATE_LEGACY_MODE: 13,
	DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE: 14,
	DUPLICATE_USE_I18N_CALLING: 15,
	IGNORE_UNSAFE_LOCALE: 16
};
Qf.FALLBACK_TO_ROOT, Qf.NOT_FOUND_PARENT_SCOPE, Qf.IGNORE_OBJ_FLATTEN, Qf.DEPRECATE_LEGACY_MODE, Qf.DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE, Qf.DUPLICATE_USE_I18N_CALLING, Qf.IGNORE_UNSAFE_LOCALE;
var $f = null;
{
	let e = g().__VUE_INSTANCE_SETTERS__;
	x(e) && e.push((e) => {
		$f = e;
	});
}
function ep(e) {
	return !!b(e);
}
function tp(e) {
	if (!T(e) || kt(e)) return e;
	for (let t in e) if (v(e, t)) {
		if (!t.includes(".")) T(e[t]) && tp(e[t]);
		else {
			let n = t.split("."), r = n.length - 1, i = e, a = !1;
			for (let e = 0; e < r; e++) {
				if (n[e] === "__proto__") throw Error(`unsafe key: ${n[e]}`);
				if (n[e] in i || (i[n[e]] = m()), !T(i[n[e]]) || kt(i[n[e]]) && (qt.includes(n[e + 1]) || n[e + 1] === "cacheKey")) {
					a = !0;
					break;
				}
				i = i[n[e]];
			}
			a || (i[n[r]] = e[t], delete e[t]);
			let o = i[n[r]];
			T(o) && tp(o);
		}
	}
	return e;
}
function np(e, t) {
	let { messages: n, __i18n: r, messageResolver: i, flatJson: a } = t, o = k(n) ? n : x(r) ? m() : { [e]: m() };
	if (x(r) && r.forEach((e) => {
		if ("locale" in e && "resource" in e) {
			let { locale: t, resource: n } = e;
			if (t) {
				if (ep(t)) return;
				o[t] = y(o, t) || m(), We(n, o[t]);
			} else We(n, o);
		} else C(e) && We(JSON.parse(e), o);
	}), i == null && a) for (let e in o) v(o, e) && tp(o[e]);
	return o;
}
function rp(e) {
	return e.type;
}
function ip(e, t, n) {
	let r = T(t.messages) ? t.messages : m();
	"__i18nGlobal" in n && (r = np(e.locale.value, {
		messages: r,
		__i18n: n.__i18nGlobal
	}));
	let i = Object.keys(r);
	if (i.length && i.forEach((t) => {
		e.mergeLocaleMessage(t, r[t]);
	}), T(t.datetimeFormats)) {
		let n = Object.keys(t.datetimeFormats);
		n.length && n.forEach((n) => {
			e.mergeDateTimeFormat(n, t.datetimeFormats[n]);
		});
	}
	if (T(t.numberFormats)) {
		let n = Object.keys(t.numberFormats);
		n.length && n.forEach((n) => {
			e.mergeNumberFormat(n, t.numberFormats[n]);
		});
	}
}
function ap(e) {
	return Kd(Od, null, e, 0);
}
function op() {
	return $f ?? uf();
}
function sp(e) {
	return e.scope;
}
function cp(e, t) {
	let n = sp(e);
	n.active ? n.run(() => Wi(t)) : t();
}
var lp = () => [], up = () => !1, dp = 0;
function fp(e) {
	return ((t, n, r, i) => e(n, r, op() || void 0, i));
}
function pp(e = {}) {
	let { __root: t, __injectWithOption: n } = e, r = t === void 0, a = e.flatJson, o = i ? bo : xo, s = !w(e.inheritLocale) || e.inheritLocale, l = o(t && s ? t.locale.value : C(e.locale) ? e.locale : jn), d = o(t && s ? t.fallbackLocale.value : C(e.fallbackLocale) || x(e.fallbackLocale) || k(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : l.value), p = o(np(l.value, e)), m = o(k(e.datetimeFormats) ? e.datetimeFormats : { [l.value]: {} }), h = o(k(e.numberFormats) ? e.numberFormats : { [l.value]: {} }), g = t ? t.missingWarn : w(e.missingWarn) || u(e.missingWarn) ? e.missingWarn : !0, _ = t ? t.fallbackWarn : w(e.fallbackWarn) || u(e.fallbackWarn) ? e.fallbackWarn : !0, v = t ? t.fallbackRoot : !w(e.fallbackRoot) || e.fallbackRoot, b = !!e.fallbackFormat, E = S(e.missing) ? e.missing : null, D = S(e.missing) ? fp(e.missing) : null, O = S(e.postTranslation) ? e.postTranslation : null, ee = t ? t.warnHtmlMessage : !w(e.warnHtmlMessage) || e.warnHtmlMessage, A = !!e.escapeParameter, te = t ? t.modifiers : k(e.modifiers) ? e.modifiers : {}, ne = e.pluralRules || t && t.pluralRules, j;
	j = (() => {
		r && Un(null);
		let t = {
			version: Hf,
			locale: l.value,
			fallbackLocale: d.value,
			messages: p.value,
			modifiers: te,
			pluralRules: ne,
			missing: D === null ? void 0 : D,
			missingWarn: g,
			fallbackWarn: _,
			fallbackFormat: b,
			unresolving: !0,
			postTranslation: O === null ? void 0 : O,
			warnHtmlMessage: ee,
			escapeParameter: A,
			messageResolver: e.messageResolver,
			messageCompiler: e.messageCompiler,
			__meta: { framework: "vue" }
		};
		t.datetimeFormats = m.value, t.numberFormats = h.value;
		let n = Kn(t);
		return r && Un(n), n;
	})(), Xn(j, l.value, d.value);
	function re() {
		return [
			l.value,
			d.value,
			p.value,
			m.value,
			h.value
		];
	}
	let ie = jf({
		get: () => l.value,
		set: (e) => {
			j.locale = e, l.value = e;
		}
	});
	function ae(e) {
		r || (j.fallbackContext = Wn());
		try {
			return e();
		} finally {
			r || (j.fallbackContext = void 0);
		}
	}
	function oe(e) {
		ae(() => Xn(j, l.value, e));
	}
	let se = jf({
		get: () => d.value,
		set: (e) => {
			d.value = e, j.fallbackLocale = d.value, oe(d.value);
		}
	}), ce = jf(() => p.value), le = /* #__PURE__*/ jf(() => m.value), ue = /* #__PURE__*/ jf(() => h.value);
	function de() {
		return S(O) ? O : null;
	}
	function fe(e) {
		O = e, j.postTranslation = e;
	}
	function pe() {
		return E;
	}
	function me(e) {
		e !== null && (D = fp(e)), E = e, j.missing = D;
	}
	let he = (e, n, r, i, a, o) => {
		re();
		let s;
		try {
			__INTLIFY_PROD_DEVTOOLS__, s = ae(() => e(j));
		} finally {
			__INTLIFY_PROD_DEVTOOLS__;
		}
		if (r !== "translate exists" && c(s) && s === -1 || r === "translate exists" && !s) {
			let [e, r] = n();
			return t && v ? i(t) : a(e);
		}
		if (o(s)) return s;
		/* istanbul ignore next */
		throw Gf(Wf.UNEXPECTED_RETURN_TYPE);
	};
	function ge(...e) {
		return he((t) => Reflect.apply(Cr, null, [t, ...e]), () => Ar(...e), "translate", (t) => Reflect.apply(t.t, t, [...e]), (e) => e, (e) => C(e));
	}
	function _e(e) {
		return e.map((e) => C(e) || c(e) || w(e) ? ap(String(e)) : e);
	}
	let ve = {
		normalize: _e,
		interpolate: (e) => e,
		type: "vnode"
	};
	function ye(e) {
		ne = e, j.pluralRules = ne;
	}
	function be(e, t) {
		let n = Se(e), r = j.messageResolver(n, t);
		return r === null ? y(n, t) : r;
	}
	function xe(e) {
		let t = null, n = j.localeFallbacker(j, d.value, l.value);
		for (let r = 0; r < n.length; r++) {
			let i = be(n[r], e);
			if (i != null) {
				t = i;
				break;
			}
		}
		return t;
	}
	function Se(e) {
		return y(p.value, e) || {};
	}
	function Ce(e, t) {
		ep(e) || (a && tp(t), p.value[e] = t, j.messages = p.value);
	}
	function we(e, t) {
		ep(e) || (p.value[e] = y(p.value, e) || {}, a && tp(t), We(t, p.value[e]), j.messages = p.value);
	}
	dp++, Vs(d, () => oe(d.value), {
		deep: !0,
		flush: "sync"
	}), t && i && (Vs(t.locale, (e) => {
		s && (l.value = e, j.locale = e, Xn(j, l.value, d.value));
	}), Vs(t.fallbackLocale, (e) => {
		s && (d.value = e, j.fallbackLocale = d.value, Xn(j, l.value, d.value));
	}));
	let Te = {
		id: dp,
		locale: ie,
		fallbackLocale: se,
		get inheritLocale() {
			return s;
		},
		set inheritLocale(e) {
			s = e, e && t && (ie.value = t.locale.value, se.value = t.fallbackLocale.value);
		},
		get availableLocales() {
			return Object.keys(p.value).sort();
		},
		messages: ce,
		get modifiers() {
			return te;
		},
		get pluralRules() {
			return ne || {};
		},
		get isGlobal() {
			return r;
		},
		get missingWarn() {
			return g;
		},
		set missingWarn(e) {
			g = e, j.missingWarn = g;
		},
		get fallbackWarn() {
			return _;
		},
		set fallbackWarn(e) {
			_ = e, j.fallbackWarn = _;
		},
		get fallbackRoot() {
			return v;
		},
		set fallbackRoot(e) {
			v = e;
		},
		get fallbackFormat() {
			return b;
		},
		set fallbackFormat(e) {
			b = e, j.fallbackFormat = b;
		},
		get warnHtmlMessage() {
			return ee;
		},
		set warnHtmlMessage(e) {
			ee = e, j.warnHtmlMessage = e;
		},
		get escapeParameter() {
			return A;
		},
		set escapeParameter(e) {
			A = e, j.escapeParameter = e;
		},
		t: ge,
		getLocaleMessage: Se,
		setLocaleMessage: Ce,
		mergeLocaleMessage: we,
		getPostTranslationHandler: de,
		setPostTranslationHandler: fe,
		getMissingHandler: pe,
		setMissingHandler: me,
		[Yf]: ye
	};
	return Te.datetimeFormats = le, Te.numberFormats = ue, Te.rt = function(...e) {
		let [t, n, r] = e;
		if (r && !T(r)) throw Gf(Wf.INVALID_ARGUMENT);
		return ge(t, n, f({ resolvedMessage: !0 }, r || {}));
	}, Te.te = function(e, t) {
		return he(() => {
			if (!e) return !1;
			let n = C(t) ? t : l.value, r = C(t) ? [n] : j.localeFallbacker(j, d.value, n);
			for (let t = 0; t < r.length; t++) if (Sr(be(r[t], e))) return !0;
			return !1;
		}, () => [e], "translate exists", (n) => Reflect.apply(n.te, n, [e, t]), up, (e) => w(e));
	}, Te.tm = function(e) {
		return xe(e) ?? (t && t.tm(e) || {});
	}, Te.d = function(...e) {
		return he((t) => Reflect.apply(ir, null, [t, ...e]), () => or(...e), "datetime format", (t) => Reflect.apply(t.d, t, [...e]), () => "", (e) => C(e) || x(e));
	}, Te.n = function(...e) {
		return he((t) => Reflect.apply(cr, null, [t, ...e]), () => ur(...e), "number format", (t) => Reflect.apply(t.n, t, [...e]), () => "", (e) => C(e) || x(e));
	}, Te.getDateTimeFormat = function(e) {
		return y(m.value, e) || {};
	}, Te.setDateTimeFormat = function(e, t) {
		ep(e) || (m.value[e] = t, j.datetimeFormats = m.value, sr(j, e, t));
	}, Te.mergeDateTimeFormat = function(e, t) {
		ep(e) || (m.value[e] = f(y(m.value, e) || {}, t), j.datetimeFormats = m.value, sr(j, e, t));
	}, Te.getNumberFormat = function(e) {
		return y(h.value, e) || {};
	}, Te.setNumberFormat = function(e, t) {
		ep(e) || (h.value[e] = t, j.numberFormats = h.value, dr(j, e, t));
	}, Te.mergeNumberFormat = function(e, t) {
		ep(e) || (h.value[e] = f(y(h.value, e) || {}, t), j.numberFormats = h.value, dr(j, e, t));
	}, Te[Xf] = n, Te[Kf] = function(...e) {
		return he((t) => {
			let n, r = t;
			try {
				r.processor = ve, n = Reflect.apply(Cr, null, [r, ...e]);
			} finally {
				r.processor = null;
			}
			return n;
		}, () => Ar(...e), "translate", (t) => t[Kf](...e), (e) => [ap(e)], (e) => x(e));
	}, Te[qf] = function(...e) {
		return he((t) => Reflect.apply(ir, null, [t, ...e]), () => or(...e), "datetime format", (t) => t[qf](...e), lp, (e) => C(e) || x(e));
	}, Te[Jf] = function(...e) {
		return he((t) => Reflect.apply(cr, null, [t, ...e]), () => ur(...e), "number format", (t) => t[Jf](...e), lp, (e) => C(e) || x(e));
	}, Te;
}
var mp = /* @__PURE__ */ new WeakMap();
function hp(e) {
	if (!u(e)) return !e;
	let t = mp.get(e);
	return t || (t = RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), mp.set(e, t), mp.set(t, e)), t;
}
function gp(e) {
	let t = C(e.locale) ? e.locale : jn, n = C(e.fallbackLocale) || x(e.fallbackLocale) || k(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = S(e.missing) ? e.missing : void 0, i = w(e.silentTranslationWarn) || u(e.silentTranslationWarn) ? hp(e.silentTranslationWarn) : !0, a = w(e.silentFallbackWarn) || u(e.silentFallbackWarn) ? hp(e.silentFallbackWarn) : !0, o = !w(e.fallbackRoot) || e.fallbackRoot, s = !!e.formatFallbackMessages, c = k(e.modifiers) ? e.modifiers : {}, l = e.pluralizationRules, d = S(e.postTranslation) ? e.postTranslation : void 0, p = !C(e.warnHtmlInMessage) || e.warnHtmlInMessage !== "off", m = !!e.escapeParameterHtml, h = !w(e.sync) || e.sync, g = e.messages;
	if (k(e.sharedMessages)) {
		let t = e.sharedMessages;
		g = Object.keys(t).reduce((e, n) => (ep(n) || f(y(e, n) || (e[n] = {}), t[n]), e), g || {});
	}
	let { __i18n: _, __root: v, __injectWithOption: b } = e, T = e.datetimeFormats, E = e.numberFormats, D = e.flatJson;
	return {
		locale: t,
		fallbackLocale: n,
		messages: g,
		flatJson: D,
		datetimeFormats: T,
		numberFormats: E,
		missing: r,
		missingWarn: i,
		fallbackWarn: a,
		fallbackRoot: o,
		fallbackFormat: s,
		modifiers: c,
		pluralRules: l,
		postTranslation: d,
		warnHtmlMessage: p,
		escapeParameter: m,
		messageResolver: e.messageResolver,
		inheritLocale: h,
		__i18n: _,
		__root: v,
		__injectWithOption: b
	};
}
function _p(e = {}) {
	let t = pp(gp(e)), { __extender: n } = e, r = {
		id: t.id,
		get locale() {
			return t.locale.value;
		},
		set locale(e) {
			t.locale.value = e;
		},
		get fallbackLocale() {
			return t.fallbackLocale.value;
		},
		set fallbackLocale(e) {
			t.fallbackLocale.value = e;
		},
		get messages() {
			return t.messages.value;
		},
		get datetimeFormats() {
			return t.datetimeFormats.value;
		},
		get numberFormats() {
			return t.numberFormats.value;
		},
		get availableLocales() {
			return t.availableLocales;
		},
		get missing() {
			return t.getMissingHandler();
		},
		set missing(e) {
			t.setMissingHandler(e);
		},
		get silentTranslationWarn() {
			return hp(t.missingWarn);
		},
		set silentTranslationWarn(e) {
			t.missingWarn = hp(e);
		},
		get silentFallbackWarn() {
			return hp(t.fallbackWarn);
		},
		set silentFallbackWarn(e) {
			t.fallbackWarn = hp(e);
		},
		get modifiers() {
			return t.modifiers;
		},
		get formatFallbackMessages() {
			return t.fallbackFormat;
		},
		set formatFallbackMessages(e) {
			t.fallbackFormat = e;
		},
		get postTranslation() {
			return t.getPostTranslationHandler();
		},
		set postTranslation(e) {
			t.setPostTranslationHandler(e);
		},
		get sync() {
			return t.inheritLocale;
		},
		set sync(e) {
			t.inheritLocale = e;
		},
		get warnHtmlInMessage() {
			return t.warnHtmlMessage ? "warn" : "off";
		},
		set warnHtmlInMessage(e) {
			t.warnHtmlMessage = e !== "off";
		},
		get escapeParameterHtml() {
			return t.escapeParameter;
		},
		set escapeParameterHtml(e) {
			t.escapeParameter = e;
		},
		get pluralizationRules() {
			return t.pluralRules || {};
		},
		__composer: t,
		t(...e) {
			return Reflect.apply(t.t, t, [...e]);
		},
		rt(...e) {
			return Reflect.apply(t.rt, t, [...e]);
		},
		te(e, n) {
			return t.te(e, n);
		},
		tm(e) {
			return t.tm(e);
		},
		getLocaleMessage(e) {
			return t.getLocaleMessage(e);
		},
		setLocaleMessage(e, n) {
			t.setLocaleMessage(e, n);
		},
		mergeLocaleMessage(e, n) {
			t.mergeLocaleMessage(e, n);
		},
		d(...e) {
			return Reflect.apply(t.d, t, [...e]);
		},
		getDateTimeFormat(e) {
			return t.getDateTimeFormat(e);
		},
		setDateTimeFormat(e, n) {
			t.setDateTimeFormat(e, n);
		},
		mergeDateTimeFormat(e, n) {
			t.mergeDateTimeFormat(e, n);
		},
		n(...e) {
			return Reflect.apply(t.n, t, [...e]);
		},
		getNumberFormat(e) {
			return t.getNumberFormat(e);
		},
		setNumberFormat(e, n) {
			t.setNumberFormat(e, n);
		},
		mergeNumberFormat(e, n) {
			t.mergeNumberFormat(e, n);
		}
	};
	return r.__extender = n, r;
}
function vp(e, t, n) {
	return {
		beforeCreate() {
			let r = op();
			/* istanbul ignore if */
			if (!r) throw Gf(Wf.UNEXPECTED_ERROR);
			let i = this.$options;
			if (i.i18n) {
				let r = f({}, i.i18n);
				if (i.__i18n && (r.__i18n = i.__i18n), r.__root = t, this === this.$root) this.$i18n = yp(e, r);
				else {
					r.__injectWithOption = !0, r.__extender = n.__vueI18nExtend, this.$i18n = _p(r);
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else if (i.__i18n) {
				if (this === this.$root) this.$i18n = yp(e, i);
				else {
					this.$i18n = _p({
						__i18n: i.__i18n,
						__injectWithOption: !0,
						__extender: n.__vueI18nExtend,
						__root: t
					});
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else this.$i18n = e;
			i.__i18nGlobal && ip(t, i, i), this.$t = (...e) => this.$i18n.t(...e), this.$rt = (...e) => this.$i18n.rt(...e), this.$te = (e, t) => this.$i18n.te(e, t), this.$d = (...e) => this.$i18n.d(...e), this.$n = (...e) => this.$i18n.n(...e), this.$tm = (e) => this.$i18n.tm(e), n.__setInstance(r, this.$i18n);
			let a = this.$i18n;
			cp(r, () => {
				a.__disposer && (a.__disposer(), delete a.__disposer, delete a.__extender), n.__deleteInstance(r);
			});
		},
		mounted() {},
		unmounted() {
			let e = op();
			/* istanbul ignore if */
			if (!e) throw Gf(Wf.UNEXPECTED_ERROR);
			let t = this.$i18n;
			t && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, t?.__disposer && (t.__disposer(), delete t.__disposer, delete t.__extender), n.__deleteInstance(e), delete this.$i18n);
		}
	};
}
function yp(e, t) {
	e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[Yf](t.pluralizationRules || e.pluralizationRules);
	let n = np(e.locale, {
		messages: t.messages,
		__i18n: t.__i18n
	});
	return Object.keys(n).forEach((t) => e.mergeLocaleMessage(t, n[t])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n) => e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n) => e.mergeNumberFormat(n, t.numberFormats[n])), e;
}
var bp = {
	tag: { type: [String, Object] },
	locale: { type: String },
	scope: {
		type: String,
		validator: (e) => e === "parent" || e === "global",
		default: "parent"
	},
	i18n: { type: Object }
};
function xp({ slots: e }, t) {
	return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((e, t) => [...e, ...t.type === Dd ? t.children : [t]], []) : t.reduce((t, n) => {
		let r = e[n];
		return r && (t[n] = r()), t;
	}, m());
}
function Sp() {
	return Dd;
}
var Cp = /* @__PURE__ */ bc({
	name: "i18n-t",
	props: f({
		keypath: {
			type: String,
			required: !0
		},
		plural: {
			type: [Number, String],
			validator: (e) => c(e) || !isNaN(e)
		}
	}, bp),
	setup(e, t) {
		let { slots: n, attrs: r } = t, i = e.i18n || Pp({
			useScope: e.scope,
			__useComponent: !0
		});
		return () => {
			let a = () => {
				let r = Object.keys(n).filter((e) => e[0] !== "_"), a = m();
				e.locale && (a.locale = e.locale), e.plural !== void 0 && (a.plural = C(e.plural) ? +e.plural : e.plural);
				let o = xp(t, r);
				return i[Kf](e.keypath, o, a);
			}, o = f(m(), r), s = C(e.tag) || T(e.tag) ? e.tag : Sp();
			return T(s) ? Mf(s, o, { default: a }) : Mf(s, o, a());
		};
	}
});
function wp(e) {
	return x(e) && !C(e[0]);
}
function Tp(e, t, n, r) {
	let { slots: i, attrs: a } = t;
	return () => {
		let t = () => {
			let t = { part: !0 }, a = m();
			e.locale && (t.locale = e.locale), C(e.format) ? t.key = e.format : T(e.format) && (C(e.format.key) && (t.key = e.format.key), a = Object.keys(e.format).reduce((t, r) => n.includes(r) ? f(m(), t, { [r]: e.format[r] }) : t, m()));
			let o = r(e.value, t, a), s = [t.key];
			return x(o) ? s = o.map((e, t) => {
				let n = i[e.type], r = n ? n({
					[e.type]: e.value,
					index: t,
					parts: o
				}) : [e.value];
				return wp(r) && (r[0].key = `${e.type}-${t}`), r;
			}) : C(o) && (s = [o]), s;
		}, o = f(m(), a), s = C(e.tag) || T(e.tag) ? e.tag : Sp();
		return T(s) ? Mf(s, o, { default: t }) : Mf(s, o, t());
	};
}
var Ep = /* @__PURE__ */ bc({
	name: "i18n-n",
	props: f({
		value: {
			type: Number,
			required: !0
		},
		format: { type: [String, Object] }
	}, bp),
	setup(e, t) {
		let n = e.i18n || Pp({
			useScope: e.scope,
			__useComponent: !0
		});
		return Tp(e, t, lr, (...e) => n[Jf](...e));
	}
});
function Dp(e, t) {
	let n = e;
	if (e.mode === "composition") return n.__getInstance(t) || e.global;
	{
		let r = n.__getInstance(t);
		return r == null ? e.global.__composer : r.__composer;
	}
}
function Op(e) {
	let t = (t) => {
		let { instance: n, value: r } = t;
		/* istanbul ignore if */
		if (!n || !n.$) throw Gf(Wf.UNEXPECTED_ERROR);
		let i = Dp(e, n.$), a = kp(r);
		return [Reflect.apply(i.t, i, [...Ap(a)]), i];
	};
	return {
		created: (e, n) => {
			let [r, a] = t(n);
			if (i) {
				let t = sp(n.instance.$);
				t.active && (e.__i18nWatcher = t.run(() => Vs(a.locale, () => {
					n.instance && n.instance.$forceUpdate();
				})));
			}
			e.__composer = a, e.textContent = r;
		},
		unmounted: (e) => {
			i && e.__i18nWatcher && (e.__i18nWatcher(), e.__i18nWatcher = void 0, delete e.__i18nWatcher), e.__composer && (e.__composer = void 0, delete e.__composer);
		},
		beforeUpdate: (e, { value: t }) => {
			if (e.__composer) {
				let n = e.__composer, r = kp(t);
				e.textContent = Reflect.apply(n.t, n, [...Ap(r)]);
			}
		},
		getSSRProps: (e) => {
			let [n] = t(e);
			return { textContent: n };
		}
	};
}
function kp(e) {
	if (C(e)) return { path: e };
	if (k(e)) {
		if (!("path" in e)) throw Gf(Wf.REQUIRED_VALUE, "path");
		return e;
	}
	throw Gf(Wf.INVALID_VALUE);
}
function Ap(e) {
	let { path: t, locale: n, args: r, choice: i, plural: a } = e, o = {}, s = r || {};
	return C(n) && (o.locale = n), c(i) && (o.plural = i), c(a) && (o.plural = a), [
		t,
		s,
		o
	];
}
function jp(e, t, ...n) {
	let r = k(n[0]) ? n[0] : {};
	(!w(r.globalInstall) || r.globalInstall) && ([Cp.name, "I18nT"].forEach((t) => e.component(t, Cp)), [Ep.name, "I18nN"].forEach((t) => e.component(t, Ep)), [Gp.name, "I18nD"].forEach((t) => e.component(t, Gp))), e.directive("t", Op(t));
}
var Mp = /* #__PURE__*/ a("global-vue-i18n");
function Np(e = {}) {
	let t = __VUE_I18N_LEGACY_API__ && w(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = !w(e.globalInjection) || e.globalInjection, r = /* @__PURE__ */ new Map(), [i, o] = Fp(e, t), s = /* #__PURE__*/ a("");
	function c(e) {
		return r.get(e) || null;
	}
	function l(e, t) {
		r.set(e, t);
	}
	function u(e) {
		r.delete(e);
	}
	let d = {
		get mode() {
			return __VUE_I18N_LEGACY_API__ && t ? "legacy" : "composition";
		},
		install(e, ...r) {
			if (e.__VUE_I18N_SYMBOL__ = s, e.provide(e.__VUE_I18N_SYMBOL__, d), k(r[0])) {
				let e = r[0];
				d.__composerExtend = e.__composerExtend, d.__vueI18nExtend = e.__vueI18nExtend;
			}
			let i = null;
			!t && n && (i = Wp(e, d.global)), __VUE_I18N_FULL_INSTALL__ && jp(e, d, ...r), __VUE_I18N_LEGACY_API__ && t && e.mixin(vp(o, o.__composer, d));
			let a = e.unmount;
			e.unmount = () => {
				i && i(), d.dispose(), a();
			};
		},
		get global() {
			return o;
		},
		dispose() {
			i.stop();
		},
		__instances: r,
		__getInstance: c,
		__setInstance: l,
		__deleteInstance: u
	};
	return d;
}
function Pp(e = {}) {
	let t = op();
	if (t == null) throw Gf(Wf.MUST_BE_CALL_SETUP_TOP);
	if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw Gf(Wf.NOT_INSTALLED);
	let n = Ip(t), r = Rp(n), i = rp(t), a = Lp(e, i);
	if (a === "global") return ip(r, e, i), r;
	if (a === "parent") {
		let i = zp(n, t, e.__useComponent);
		return i ??= r, i;
	}
	if (a === "isolated") {
		if (n.mode !== "composition") throw Gf(Wf.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
		let i = n, a = f({}, e);
		a.__root = zp(n, t) || r;
		let o = pp(a);
		return i.__composerExtend && (o[Zf] = i.__composerExtend(o)), Ui() && Wi(() => {
			let e = o[Zf];
			e && (e(), delete o[Zf]);
		}), o;
	}
	let o = n, s = o.__getInstance(t);
	if (s == null) {
		let n = f({}, e);
		"__i18n" in i && (n.__i18n = i.__i18n), r && (n.__root = r), s = pp(n), o.__composerExtend && (s[Zf] = o.__composerExtend(s)), o.__setInstance(t, s), Vp(o, t, s);
	}
	return s;
}
function Fp(e, t) {
	let n = Hi(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => _p(e)) : n.run(() => pp(e));
	if (r == null) throw Gf(Wf.UNEXPECTED_ERROR);
	return [n, r];
}
function Ip(e) {
	let t = Ps(e.isCE ? Mp : e.appContext.app.__VUE_I18N_SYMBOL__);
	/* istanbul ignore if */
	if (!t) throw Gf(e.isCE ? Wf.NOT_INSTALLED_WITH_PROVIDE : Wf.UNEXPECTED_ERROR);
	return t;
}
function Lp(e, t) {
	return d(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Rp(e) {
	return e.mode === "composition" ? e.global : e.global.__composer;
}
function zp(e, t, n = !1) {
	let r = null, i = t.root, a = Bp(t, n);
	for (; a != null;) {
		let t = e;
		if (e.mode === "composition") r = t.__getInstance(a);
		else if (__VUE_I18N_LEGACY_API__) {
			let e = t.__getInstance(a);
			e != null && (r = e.__composer, n && r && !r[Xf] && (r = null));
		}
		if (r != null || i === a) break;
		a = a.parent;
	}
	return r;
}
function Bp(e, t = !1) {
	return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Vp(e, t, n) {
	pl(() => {}, t), cp(t, () => {
		let r = n;
		e.__deleteInstance(t);
		let i = r[Zf];
		i && (i(), delete r[Zf]);
	});
}
var Hp = [
	"locale",
	"fallbackLocale",
	"availableLocales"
], Up = [
	"t",
	"rt",
	"d",
	"n",
	"tm",
	"te"
];
function Wp(e, t) {
	let n = Object.create(null);
	return Hp.forEach((e) => {
		let r = Object.getOwnPropertyDescriptor(t, e);
		if (!r) throw Gf(Wf.UNEXPECTED_ERROR);
		let i = /* @__PURE__ */ yo(r.value) ? {
			get() {
				return r.value.value;
			},
			set(e) {
				r.value.value = e;
			}
		} : { get() {
			return r.get && r.get();
		} };
		Object.defineProperty(n, e, i);
	}), e.config.globalProperties.$i18n = n, Up.forEach((n) => {
		let r = Object.getOwnPropertyDescriptor(t, n);
		if (!r || !r.value) throw Gf(Wf.UNEXPECTED_ERROR);
		Object.defineProperty(e.config.globalProperties, `$${n}`, r);
	}), () => {
		delete e.config.globalProperties.$i18n, Up.forEach((t) => {
			delete e.config.globalProperties[`$${t}`];
		});
	};
}
var Gp = /* @__PURE__ */ bc({
	name: "i18n-d",
	props: f({
		value: {
			type: [Number, Date],
			required: !0
		},
		format: { type: [String, Object] }
	}, bp),
	setup(e, t) {
		let n = e.i18n || Pp({
			useScope: e.scope,
			__useComponent: !0
		});
		return Tp(e, t, ar, (...e) => n[qf](...e));
	}
});
if (Uf(), Fn(nn), Ln(On), zn(hn), __INTLIFY_PROD_DEVTOOLS__) {
	let e = g();
	e.__INTLIFY__ = !0, an(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
var Kp = {
	baseDialog: {
		cancelButton: "取消",
		confirmButton: "确定",
		closeLabel: "关闭"
	},
	adapter: { validationFailed: "请检查输入内容" },
	fieldRenderer: {
		missingSlot: "字段 \"{fieldName}\" 引用的插槽 \"{slotName}\" 在 SForm 上不存在",
		unregisteredComponent: "组件类型 \"{componentType}\" 未注册，请先调用 registerSFormComponent 完成全局注册（并同步扩展 SFormComponentRegistry 类型）"
	},
	collapseToggle: {
		expandButton: "展开更多",
		collapseButton: "收起"
	},
	registry: {
		invalidModelContract: "组件 \"{componentType}\" 应声明 modelValue prop 和 update:modelValue emit",
		componentOverridden: "组件类型 \"{componentType}\" 已注册并被覆盖；如确需覆盖请传 {'{'} override: true {'}'}",
		layoutOverridden: "布局 \"{layoutType}\" 已注册并被覆盖；如确需覆盖请传 {'{'} override: true {'}'}"
	},
	schema: { duplicateElementId: "元素 id \"{elementId}\" 在 schema 中重复" },
	sForm: { validationBeforeMount: "validate() 调用时表单尚未挂载，本次校验被跳过（请检查表单的渲染条件与调用时序）" },
	useFormLayout: { unregisteredLayout: "布局 \"{layoutType}\" 未注册，请先调用 registerSFormLayout 完成全局注册" }
}, qp = {
	pageExtensions: {
		requiredElement: "此元素是页面模板的必要元素，不能删除、隐藏或更改类型。",
		internalTemplate: "此页面模板由所属元素管理，不能通过普通模板入口删除、应用或继承。",
		invalidDependency: "页面模板「{templateName}」的必要元素 {elementId} 缺失、已隐藏或类型不匹配。",
		elementFailed: "元素「{elementName}」处理失败：{message}。其他元素继续渲染。"
	},
	followBlock: {
		invalidMembers: "跟随区块必须引用同一页面上的有效元素。",
		memberConflict: "元素不能同时属于循环区块或多个跟随区块。",
		invalidTarget: "跟随目标不存在、跨页面或属于其他区块，请重新选择目标。",
		cycle: "跟随关系不能形成循环。"
	},
	dataContext: {
		unknownFormatter: "不支持格式「{formatterName}」，字段「{bindingPath}」已按原值输出。",
		invalidExcelPattern: "字段「{bindingPath}」的 Excel 格式码无效，已按原值输出。",
		scopedWarning: "{source}：{message}",
		namedElementDescription: "元素「{elementName}」({elementType})",
		unnamedElementDescription: "元素 {elementType}#{elementId}",
		bindingPathMissing: "未找到字段「{bindingPath}」，已输出为空。"
	},
	dataSource: { sampleValue: "示例{fieldName}" },
	documentExpand: {
		repeatCollectionMissing: "循环区块「{groupName}」未找到数组「{collection}」，已隐藏区块内容。",
		repeatColumnsAdjusted: "循环区块「{groupName}」按页宽自动调整为 {columnCount} 列"
	},
	pageLayout: {
		invalidMargins: "页边距必须为大于或等于 0 的有限数值。",
		emptyContent: "页边距必须为页面保留正数宽度和高度的正文区域。"
	},
	hiprint: {
		barcodeRendering: "条形码的尺寸和编码制式可能与 hiprint 不同，请复核。",
		importedName: "hiprint 导入",
		invalidFieldPath: "字段 {field} 无法声明为数据源，请在设计器中手动检查绑定。",
		invalidJson: "hiprint JSON 格式无效",
		invalidPanel: "面板尺寸无效：{path}",
		invalidTemplate: "hiprint 模板至少需要一个面板",
		lineRotation: "线条旋转需要手动调整。",
		longTextPagination: "长文本的自动高度和分页需要手动复核。",
		missingElements: "面板缺少 printElements 数组。",
		missingType: "（缺失）",
		pageNumberFormat: "页码格式中的 {variable} 未转换，请手动检查；源表达式不会执行。",
		pageNumberName: "页码",
		pageNumberPagination: "页码已放入页面模板并在续页重复显示；页码与总页数按整个文档计算，请复核。",
		pageTemplateName: "{name} · 页面模板",
		panelFont: "未保留面板的字体继承，请检查元素字体。",
		panelName: "面板 {number}",
		panelPagination: "面板页眉、页脚和分页规则需要手动复核。",
		qrCodeLabel: "二维码下方的内容文字未转换，请手动添加。",
		skippedConfig: "已跳过循环引用或嵌套过深的 hiprint 配置。",
		tableInvalidHeader: "表头合并无效或超出转换范围，已尝试仅使用末行生成列。",
		tableLayout: "表格的分页、列宽、边框和表尾行为可能不同，请复核输出结果。",
		tableMultilevelHeader: "包含隐藏列的多行表头需要手动重建。",
		tableNoColumns: "无法识别表格列，请手动检查列配置。",
		unsupportedBehavior: "hiprint 属性 {property} 未完全转换，请手动复核。",
		unsupportedElement: "无法识别或转换元素类型 {type}，该元素已跳过。",
		unsupportedTextType: "不支持的文本类型 {type}，已按普通文本转换。"
	},
	documentModel: {
		defaultPageName: "页面",
		unregisteredElementType: "未注册的元素类型: {elementType}",
		initialPageName: "页面 1",
		sampleOrderInfoName: "单据信息",
		sampleOrderInfoContent: "单号：{'{'}{'{'} data.orderNo {'}'}{'}'}\n日期：{'{'}{'{'} data.date {'|'} date:yyyy-MM-dd {'}'}{'}'}\n客户：{'{'}{'{'} customer.name {'}'}{'}'}（{'{'}{'{'} customer.phone {'}'}{'}'}）",
		sampleProductColumn: "货品名称",
		sampleQuantityColumn: "数量",
		samplePaperProduct: "热敏打印纸 80×80",
		sampleRibbonProduct: "碳带",
		sampleScannerProduct: "扫码枪 HD-200",
		defaultDocumentName: "未命名模板",
		orderSourceDescription: "单号、日期、金额等单据信息",
		sampleOrderDescription: "采购订单",
		orderNumberField: "单号",
		orderDescriptionField: "摘要",
		orderAmountField: "合计金额",
		orderDateField: "单据日期",
		customerSourceDescription: "客户联系信息",
		customerSourceName: "客户信息",
		sampleCustomerName: "某某科技有限公司",
		customerNameField: "客户名称",
		customerPhoneField: "联系电话",
		itemsSourceDescription: "用于表格行数据和循环区块的明细数组",
		itemsSourceName: "明细列表",
		itemAmountField: "金额",
		invalidDocument: "无法打开文件，请选择有效的文档 JSON 文件。",
		missingPages: "无法打开文档：缺少页面数据。",
		numberedPageName: "页面 {pageNumber}",
		defaultRepeatGroupName: "循环区块",
		blankTemplateName: "空白模板",
		defaultTemplateName: "未命名模板"
	},
	elementRegistry: { duplicateElementType: "元素类型 \"{elementType}\" 已注册" },
	font: { loadFailed: "字体加载失败：{font}" },
	frame: { loadTimeout: "打印资源加载超时，请检查网络后重试。" },
	output: {
		previewTitle: "打印预览",
		loadingPreview: "正在准备预览…",
		closePreview: "关闭打印预览",
		windowUnavailable: "无法访问打印窗口"
	},
	image: {
		loadFailedHint: "图片加载失败",
		loadFailed: "图片加载失败：{imageUrl}"
	},
	textLayout: {
		microsoftYahei: "微软雅黑",
		simSun: "宋体",
		simHei: "黑体",
		kaiTi: "楷体",
		arial: "Arial",
		timesNewRoman: "Times New Roman",
		courierNew: "Courier New",
		sansSerif: "sans-serif",
		serif: "serif",
		monospace: "monospace"
	},
	types: {
		a4Portrait: "A4 纵向",
		a4Landscape: "A4 横向",
		a5Portrait: "A5",
		receipt80mm: "热敏小票 80mm",
		receipt58mm: "热敏小票 58mm",
		letter: "Letter"
	},
	overflow: {
		invalidLayout: "明细附页的页面模板不存在，请关闭后重新启用明细附页。",
		invalidTarget: "附页布局中的明细表格不存在、已隐藏或类型不匹配，请检查附页布局。"
	},
	elementGroup: {
		partialOverlap: "图层组与排版组的成员部分重叠。请整组操作，或先调整成员关系。",
		defaultName: "图层组",
		numberedName: "图层组 {groupNumber}"
	}
}, Jp = {
	theme: {
		groupLabel: "主题",
		light: "浅色",
		dark: "深色",
		system: "系统"
	},
	tutorialPlayback: {
		demonstrate: "知道了，下一步",
		previous: "上一步",
		transportLabel: "教程播放控制",
		progress: "{current} / {total}",
		play: "自动演示",
		pause: "暂停演示",
		jumpToStep: "跳转到步骤",
		stepOption: "{number}. {title}：{description}",
		speed: "演示速度",
		slow: "慢速",
		normal: "正常",
		fast: "快速",
		clickGesture: "左键单击",
		contextmenuGesture: "右键单击",
		inputGesture: "输入设置内容",
		drawGesture: "演示拖动绘制",
		commandGesture: "选择目标",
		inspectGesture: "展示当前设置",
		clickTitle: "演示控件操作",
		clickHint: "打开此处的设置，继续完成单据。",
		rightClickTitle: "右键打开菜单",
		inspectTitle: "认识当前界面",
		inputTitle: "设置{field}",
		inputHint: "填写「{field}」。{purpose}",
		defaultInputPurpose: "此设置会影响单据的内容或布局。",
		nameInputPurpose: "名称用于在页面面板和管理界面中区分不同的内容。",
		labelInputPurpose: "显示名称用于在数据源列表和绑定选择器中识别业务数据。",
		widthInputPurpose: "页面宽度决定打印纸张的横向尺寸和内容可用宽度。",
		heightInputPurpose: "页面高度决定打印纸张的纵向尺寸，并影响自动分页。",
		marginTopInputPurpose: "上页边距为页眉预留空间，并确定正文的起始位置。",
		marginBottomInputPurpose: "下页边距为页脚预留空间，并确定正文的下边界；超出可用区域的内容会自动分页。",
		marginLeftInputPurpose: "左页边距确定正文的左边界，也可为装订预留空间。",
		marginRightInputPurpose: "右页边距确定正文的右边界，与左页边距共同决定内容可用宽度。",
		startPageInputPurpose: "起始页指定页面模板应用范围的第一页。",
		endPageInputPurpose: "结束页指定页面模板应用范围的最后一页。",
		keyInputPurpose: "数据源标识是绑定路径的起点，打印数据通过相同标识关联到模板。",
		gapInputPurpose: "间距决定跟随元素与目标之间的距离，使合计与签字和明细保持间隔。",
		selectTitle: "选择画布中的元素",
		drawTitle: "在页面上拖出文本区域",
		drawTableTitle: "在页面上拖出表格区域",
		switchPageTitle: "切换到双页模板",
		welcomeHint: "教程将自动演示制作单据，可随时暂停、返回或跳转步骤。",
		pageMenuHint: "「页面」菜单集中提供页面设置等命令，是调整纸张和页边距的入口。",
		confirmHint: "应用或确认会将当前设置写入设计，使后续布局使用这些参数。",
		closeHint: "关闭当前界面，返回设计位置。",
		templatesTabHint: "在「页面」面板中切换到「模板」标签，可查看和管理页面模板。",
		newTemplateHint: "点击「新建模板」创建可复用的页面模板。",
		templateMenuHint: "自定义页面模板的右键菜单提供编辑、应用范围和模板管理功能。",
		toolHint: "文本工具用于创建文本元素，绘制范围决定它在页面上的位置和尺寸。",
		drawHint: "在页面上绘制文本区域，用于放置固定内容或数据表达式。",
		elementMenuHint: "元素的右键菜单提供元素设置、叠放、对齐、循环区块和跟随等操作入口。",
		tabHint: "打开「{tab}」，调整这组相关设置。",
		selectHint: "选择器列出可用设置，本次演示使用「{setting}」。",
		optionHint: "「{setting}」将作为当前设置的取值，供后续布局使用。",
		inferSchemaHint: "从示例 JSON 推断数据源类型和字段结构。本例会将 bill 设为对象，将 items 设为数组字段。",
		collectionHint: "bill.items 数组是表格数据行的来源，数组中的每条记录对应一行明细。",
		tableToolHint: "表格工具用于创建明细表格，绘制范围确定表格在页面上的初始位置和尺寸。",
		tableDrawHint: "绘制明细表格，后续绑定数组后即可按数据生成表格行。",
		tableDataTabHint: "绑定明细数组，打印时每条记录生成一行。",
		followSelectHint: "合计和签字作为一个选区建立跟随关系后，可以共同随明细移动。",
		followMenuHint: "选区的右键菜单提供跟随设置入口，用于让合计与签字排布在明细之后。",
		printPreviewHint: "检查明细分页、合计跟随及附件的打印效果。",
		completeHint: "完整单据已完成。最后选择恢复教程前的设计，或保留当前单据继续编辑。",
		targetUnavailable: "「{action}」的演示目标暂时不可用，请重试或退出教程。",
		retry: "重试",
		inputUnavailable: "当前设置暂时无法演示，可通过上一步或步骤列表重新加载演示。",
		pageSizeTitle: "设置纸张尺寸",
		pageSizeHint: "纸张宽高决定打印区域；可按实际纸张设置。",
		marginsTitle: "设置四边页边距",
		marginsHint: "上、右、下、左分别设为 30、12、18、18 mm。页边距辅助设计定位，并为表格、循环区块等分页排布限定区域。",
		pageRangeTitle: "设置应用范围",
		pageRangeHint: "指定起始页和结束页，让页面复用同一模板布局。",
		columnsTitle: "设置表头与字段",
		columnsHint: "设置三列表头及对应字段，让每行明细显示名称、数量和金额。",
		textInputPurpose: "支持固定文字和数据表达式，打印时表达式会替换为实际数据。",
		sampleInputPurpose: "示例数据用于推断数据源类型和字段结构，也用于设计时预览。"
	},
	tutorial: {
		menuItem: "学习使用 Print Studio",
		practiceName: "教程练习",
		intro: "教程将以销售送货单为例，自动演示页面设置、数据绑定和分页。开始后可暂停或跳转；结束时可选择保留练习内容或恢复原设计。",
		start: "开始教程",
		next: "下一步 · 创建设计",
		exit: "退出教程",
		finish: "完成并选择保留方式",
		resultTitle: "如何处理教程中的设计？",
		resultBody: "保留设计内容：将当前教程单据作为可继续编辑的模板，并可通过撤销返回原文档。恢复原状：恢复教程开始前的文档、撤销记录和编辑视图。中途退出也可以保留已完成的部分。",
		keep: "保留设计内容",
		restore: "恢复原状",
		waitForSave: "请等待保存完成后再开始教程。",
		documentNumber: "单据编号：{number}    日期：{date}",
		documentFooter: "Print Studio · 业务单据 · 请核对并签字留存",
		documentTotal: "金额合计：{amount}",
		documentSummary: "合计与签字",
		coursesDeliveryTitle: "销售送货单",
		coursesDeliveryTemplateName: "送货单 · 单双页页眉页脚",
		coursesDeliveryPartnerLabel: "收货单位",
		coursesDeliverySamplePartner: "星河商贸有限公司",
		coursesDeliveryColumnName: "商品名称",
		coursesDeliveryColumnQuantity: "数量",
		coursesDeliveryColumnAmount: "金额（元）",
		coursesDeliveryItemName: "办公用品",
		coursesDeliveryDetailsName: "送货明细",
		coursesDeliverySignature: "发货人：____________    收货人：____________",
		coursesDeliveryAttachmentTitle: "客户签收回执",
		coursesDeliveryAttachmentBody: "收货确认：\n本单所列商品已验收，数量及外观核对无误。\n异常备注：________________________________\n签收日期：________________________________",
		coursesDeliveryDescription: "A4 送货明细、动态合计与客户签收附件，学习多页业务单据。"
	},
	toastHost: { errorTitle: "操作未完成" },
	followBlock: {
		defaultName: "跟随区块",
		createTitle: "新建跟随",
		joinTitle: "加入跟随组",
		joinGroupLabel: "跟随组",
		joinGroupRequired: "请选择可加入的跟随组。",
		settingsTitle: "编辑跟随关系",
		groupSettingsTitle: "跟随组设置",
		overflowCount: "{target}：{count} 个跟随组超出设计页",
		overflowLabel: "超出设计页",
		overflowSelect: "{name}超出设计页，点击选中",
		selectTitle: "选中跟随组",
		cancelGroupTitle: "取消跟随组",
		removeTitle: "解除跟随",
		removeGroupTitle: "整组解除跟随",
		membersLabel: "跟随元素",
		membersCount: "{count} 个元素",
		selectedMembersCount: "已选 {count} 个元素",
		memberSearchPlaceholder: "搜索元素名称",
		showSelectedMembers: "仅看已选",
		noMembers: "没有跟随元素",
		noMatchingMembers: "没有匹配的元素",
		membersRequired: "请选择跟随元素。",
		targetBadge: "跟随：{name}",
		groupBadge: "{group} · 跟随：{target}",
		selectGroupTitle: "选择并拖动整个跟随组",
		missingTarget: "目标不存在",
		nameLabel: "名称",
		targetLabel: "跟随目标",
		gapLabel: "跟随间距",
		targetRequired: "请选择有效的跟随目标。",
		repeatTarget: "循环区块"
	},
	followManager: {
		dialogTitle: "跟随管理",
		searchLabel: "搜索跟随关系",
		searchPlaceholder: "搜索名称、成员或跟随目标",
		gapSummary: "间距 {gap} mm",
		elementTarget: "元素",
		emptyMessage: "文档中没有跟随关系",
		noResultsMessage: "没有匹配的跟随关系",
		countLabel: "共 {count} 个跟随关系"
	},
	types: {
		help: "帮助",
		layout: "排版",
		data: "数据",
		edit: "编辑",
		export: "导出",
		file: "文件",
		page: "页面",
		view: "视图"
	},
	newDocumentDialog: {
		confirmButton: "确认新建",
		confirmMessage: "当前文档包含设计内容。新建文档将替换当前内容，是否继续？"
	},
	builtins: {
		newDocumentTitle: "新建文档",
		openDocumentTitle: "打开 JSON…",
		saveAsJsonTitle: "另存为 JSON",
		saveTemplateTitle: "保存模板",
		pageSettingsTitle: "页面设置…",
		undoTitle: "撤销",
		redoTitle: "重做",
		copyTitle: "复制",
		cutTitle: "剪切",
		pasteTitle: "粘贴",
		pasteInPlaceTitle: "原位粘贴",
		pasteAtCursorTitle: "粘贴到光标位置",
		pasteSamePagePositionTitle: "粘贴到页面相同位置",
		deleteTitle: "删除",
		selectAllTitle: "全选",
		cancelTitle: "取消操作",
		clearPageTitle: "清空当前页面",
		duplicateSelectionTitle: "为 {count} 个元素创建副本",
		duplicateTitle: "创建副本",
		zoomInTitle: "放大",
		zoomOutTitle: "缩小",
		fitToWindowTitle: "适应窗口",
		actualSizeTitle: "实际大小",
		locatePageHelp: "将页面移至画布中央，保持当前缩放比例",
		locatePageTitle: "定位页面",
		showRulersTitle: "显示标尺",
		showGridTitle: "显示网格",
		showGuidesTitle: "显示参考线",
		showMarginsTitle: "显示页边距",
		lockGuidesTitle: "锁定参考线",
		addGuideTitle: "新建参考线…",
		verticalPageLayoutTitle: "页面排列：纵向",
		horizontalPageLayoutTitle: "页面排列：横向",
		gridPageLayoutTitle: "页面排列：网格",
		clearGuidesTitle: "清除参考线",
		canvasBackgroundHelp: "设置页面外区域的背景颜色",
		customCanvasColorHelp: "设置自定义画布背景颜色",
		customCanvasColorTitle: "自定义颜色…",
		deleteGuideTitle: "删除参考线",
		editGuideTitle: "编辑参考线位置…",
		addPageTitle: "添加页面…",
		duplicatePageTitle: "复制当前页",
		deletePageTitle: "删除当前页",
		dataSourcesTitle: "数据源管理…",
		createRepeatGroupHelp: "将选中元素组合为循环区块，打印时按绑定数组的各项数据重复生成元素",
		selectRepeatMembersHint: "请先选中要组合为循环区块的元素",
		createRepeatGroupTitle: "组合为循环区块…",
		repeatGroupSettingsTitle: "循环区块设置…",
		ungroupRepeatGroupTitle: "解除循环区块",
		noRepeatGroupsHint: "当前页没有循环区块",
		deletePageRepeatGroupsTitle: "删除当前页所有循环区块",
		printPreviewTitle: "打印预览…",
		printTitle: "打印",
		exportHtmlTitle: "导出 HTML",
		exportPdfTitle: "导出 PDF",
		pauseExportTitle: "暂停导出",
		resumeExportTitle: "继续导出",
		cancelExportTitle: "取消导出",
		elementSettingsHelp: "在独立弹窗中集中调整元素属性与样式",
		elementSettingsTitle: "元素设置…",
		resetPreviewSizeTitle: "按预览结构重置自动高度",
		bringForwardTitle: "上移一层",
		sendBackwardTitle: "下移一层",
		bringToFrontTitle: "置于顶层",
		sendToBackTitle: "置于底层",
		renameTitle: "重命名",
		unlockTitle: "解锁",
		lockTitle: "锁定",
		toggleLockTitle: "锁定 / 解锁",
		hideTitle: "隐藏",
		alignLeftTitle: "左对齐",
		alignCenterTitle: "水平居中",
		alignRightTitle: "右对齐",
		alignTopTitle: "顶对齐",
		alignMiddleTitle: "垂直居中",
		alignBottomTitle: "底对齐",
		alignElementsTitle: "对齐：{alignment}",
		distributeLeftTitle: "水平分布：按左边缘",
		distributeCenterTitle: "水平分布：按中心点",
		distributeRightTitle: "水平分布：按右边缘",
		distributeTopTitle: "垂直分布：按顶端",
		distributeMiddleTitle: "垂直分布：按中心点",
		distributeBottomTitle: "垂直分布：按底端",
		distributeSpacingHorizontallyTitle: "水平分布间距",
		distributeSpacingVerticallyTitle: "垂直分布间距",
		nudgeSelectionTitle: "微移选中元素",
		useToolTitle: "使用工具：{toolName}",
		eventsPluginDescription: "根据编辑器状态与动作派发全局事件（selection:changed / element:* / history:* 等）",
		commandsPluginDescription: "注册全部内置命令（file.* / edit.* / view.* / page.* / data.* / export.* / element.* / tool.use.*）",
		applyTemplateTitle: "应用模板…",
		setKeyObjectTitle: "设为关键对象",
		clearKeyObjectTitle: "清除关键对象",
		groupTitle: "编组",
		ungroupTitle: "取消编组"
	},
	commandRegistry: { unregisteredCommand: "[command] 未注册的命令: {commandId}" },
	menuBar: {
		alignSubmenu: "对齐",
		distributeSubmenu: "分布与间距",
		groupSubmenu: "图层组",
		layerSubmenu: "图层",
		brandName: "Print Studio",
		checkedIndicator: "✓"
	},
	optionsBar: {
		selectionContext: "{name} · 编辑选区（{count}）",
		creationContext: "{name} · 创建默认值",
		morePropertiesLabel: "更多属性",
		assistLabel: "吸附与辅助",
		zoomLabel: "缩放",
		moreAlignLabel: "更多对齐选项",
		snapToGridLabel: "吸附网格",
		snapToGuidesLabel: "吸附参考线",
		snapToMarginsLabel: "吸附页边距",
		snapToElementsLabel: "吸附元素",
		lockGuidesLabel: "锁定参考线",
		dataPreviewLabel: "数据预览",
		dataPreviewHint: "使用示例数据预览绑定效果",
		gridLabel: "网格",
		distanceUnit: "mm",
		panHint: "拖动以平移画布；按住 Ctrl 并滚动滚轮以缩放；按 Ctrl + 0 适应窗口。",
		drawingHint: "拖动绘制{toolName}。按 Esc 取消。",
		continuousPlacementLabel: "连续放置",
		continuousPlacementHint: "单击连续放置默认尺寸的{toolName}，也可拖动绘制。按 Esc 退出。",
		undoTitle: "撤销（Ctrl+Z）",
		redoTitle: "重做（Ctrl+Shift+Z）"
	},
	statusHints: {
		selection: "拖动元素移动，拖动手柄调整尺寸，拖动旋转手柄旋转。",
		pointSelection: "拖动元素移动，拖动端点调整形状。",
		inlineEdit: "双击元素编辑内容。",
		multipleSelection: "拖动选区移动，拖动角手柄调整尺寸。",
		lockedSelection: "元素已锁定，可在图层面板中解锁。"
	},
	bindingPicker: {
		missingItemSchemaHint: "「{collection}」尚未定义子字段，请在数据源管理中补充数据结构。",
		selectFieldHint: "请选择要绑定的字段",
		arrayRequiredMessage: "「{fieldName}」不是数组，不能作为行数据或循环数据。请选择数组数据源或数组字段。",
		collectionSelectionHint: "选择数组数据源，或在对象中选择数组字段。",
		selectNestedArrayHint: "可在中间的字段列表中选择数组字段。",
		noChildFieldsHint: "此数据源没有子字段。点击数据源名称即可选择该数组。",
		arrayType: "数组",
		objectType: "对象",
		scalarRequiredMessage: "「{fieldName}」是{fieldType}，请展开并选择文本、数值、布尔或日期字段。",
		expressionRequiredMessage: "请选择有效字段和格式预设",
		dialogTitle: "数据绑定",
		noSourcesMessage: "暂无数据源，请在「数据源管理」中创建。",
		selectFieldLabel: "选择字段",
		expressionStepLabel: "绑定表达式",
		bindingSettings: "绑定设置",
		dataSourcesLabel: "数据源",
		selectedField: "当前字段",
		notSelected: "尚未选择字段",
		formatLabel: "格式预设",
		searchPlaceholder: "搜索字段名称",
		searchSourcesPlaceholder: "搜索数据源",
		noSourceSearchResults: "没有匹配的数据源",
		fieldCount: "字段数量：{count}",
		selectionReady: "已选择有效绑定，可应用。",
		noSearchResults: "没有匹配的字段",
		samplePreview: "示例数据预览",
		unsupportedFormat: "现有格式不在预设中，请重新选择格式预设。",
		presetOriginal: "原始值",
		presetInteger: "整数 · 1235",
		presetDecimal: "两位小数 · 1234.50",
		presetThousand: "千分位 · 1,234.50",
		presetCny: "人民币 · ¥1,234.5",
		presetUsd: "美元 · $1,234.5",
		presetDate: "日期 · 2026-11-07",
		presetSlashDate: "日期 · 2026/11/07",
		presetDateTime: "日期时间 · 2026-11-07 14:30:00",
		presetTime: "时间 · 14:30:00",
		presetUpper: "英文大写 · ABC",
		presetLower: "英文小写 · abc",
		appendTitle: "将表达式插入光标处",
		appendButton: "追加",
		replaceTitle: "使用表达式替换现有内容",
		replaceButton: "替换",
		applyButton: "应用",
		replaceWarning: "替换将覆盖现有内容：{content}",
		confirmReplaceButton: "确认替换",
		cancelButton: "取消",
		relativeFieldsLabel: "「{collection}」的子字段"
	},
	fieldTree: {
		array: "数组",
		boolean: "布尔",
		date: "日期",
		number: "数值",
		object: "对象",
		string: "文本"
	},
	schemaTreeEditor: {
		fieldNamePlaceholder: "字段名",
		displayNamePlaceholder: "显示名称（可选）",
		fieldTypeTitle: "字段类型",
		stringType: "文本",
		numberType: "数值",
		booleanType: "布尔",
		dateType: "日期",
		objectType: "对象",
		arrayType: "数组",
		addItemFieldTitle: "添加数组项字段",
		addChildFieldTitle: "添加子字段",
		deleteFieldTitle: "删除字段",
		addFieldButton: "+ 添加字段"
	},
	designerShell: {
		canvasRenderFailed: "画布渲染失败",
		panelRenderFailed: "面板渲染失败",
		resizePanelTitle: "拖动调整面板宽度，双击恢复默认宽度"
	},
	canvasColorDialog: {
		dialogTitle: "自定义画布颜色",
		colorLabel: "颜色",
		backgroundHint: "仅影响页面外区域，不参与打印。确认后自动保存。"
	},
	dataSourceDialog: {
		sourceCount: "数据源 · {count}",
		searchPlaceholder: "搜索名称、键名或说明",
		noSearchResults: "没有匹配的已保存数据源，请调整搜索条件",
		editSourceTitle: "编辑数据源",
		untitledSource: "未命名数据源",
		resetButton: "重置草稿",
		resetMessage: "确定放弃当前修改？已有数据源将恢复为上次保存的内容；新建数据源将恢复为空白草稿。",
		duplicateButton: "创建副本",
		copyName: "{sourceName} 副本",
		basicInfoHint: "键名对应打印数据的顶层键；修改后请检查已有的数据绑定。",
		editSchemaButton: "编辑数据结构",
		pasteSampleButton: "粘贴示例 JSON",
		sampleEntryTitle: "用示例数据快速生成结构",
		sampleDataPurpose: "示例 JSON 用于识别数据类型和字段结构，也用于设计时预览。没有真实数据时，可粘贴一份脱敏样例。",
		validateButton: "校验 JSON",
		formatButton: "格式化",
		generateSampleButton: "生成示例数据",
		sampleValidHint: "JSON 格式正确，可以保存或生成数据结构",
		sampleGeneratedHint: "已生成示例数据，请按需修改",
		previewTab: "绑定预览",
		previewHint: "未提供示例数据时，预览使用按数据类型和字段生成的占位值。",
		bindingPathsLabel: "可用绑定路径",
		inputPreviewLabel: "打印输入预览",
		previewInvalidHint: "示例 JSON 格式有误，请在示例数据中修正后预览。",
		noFieldsHint: "暂无字段，请先编辑数据结构或根据示例 JSON 生成。",
		welcomeTitle: "让模板连接数据",
		welcomeHint: "为模板配置数据来源，让内容能够与真实数据自然联动。",
		unsavedTitle: "保存当前修改？",
		unsavedMessage: "当前草稿有未保存的修改。请选择保存后继续、放弃修改，或返回继续编辑。",
		keepEditingButton: "继续编辑",
		discardButton: "放弃修改",
		saveContinueButton: "保存并继续",
		replaceTitle: "替换现有内容？",
		replaceMessage: "生成操作会替换当前草稿中的对应内容。确认继续？保存前可以通过重置草稿恢复已保存的内容。",
		keyRequiredError: "键名不能为空",
		invalidKeyError: "键名只能包含字母、数字、下划线，且以字母或下划线开头",
		duplicateKeyError: "键名「{sourceKey}」已存在",
		emptySampleMessage: "示例数据为空",
		schemaGeneratedMessage: "已从示例数据推断类型和字段",
		invalidFormatMessage: "格式不正确",
		jsonParseFailedMessage: "JSON 解析失败：{errorMessage}",
		invalidSampleMessage: "示例数据不是合法 JSON，无法保存",
		sourceSavedMessage: "数据源「{sourceName}」已保存",
		sourceCreatedMessage: "数据源「{sourceName}」已创建",
		newDraftHint: "正在新建数据源，保存后生效",
		draftBadge: "草稿",
		unsavedHint: "有未保存的修改",
		savedHint: "数据源已保存",
		dismissStatusButton: "关闭状态提示",
		createButton: "创建",
		deleteConfirmTitle: "删除数据源",
		deleteConfirmMessage: "确定删除数据源「{sourceName}」吗？删除后，引用此数据源的数据绑定可能失效。",
		sourceDeletedMessage: "数据源已删除",
		dialogTitle: "数据源管理",
		basicInfoTab: "基础信息",
		schemaTab: "数据结构",
		sampleTab: "示例数据",
		containsArrayBadge: "含数组",
		noSourcesMessage: "暂无数据源",
		createSourceTitle: "新建数据源",
		createSourceButton: "新建",
		keyLabel: "键名",
		keyPlaceholder: "例如：data 或 items",
		nameLabel: "名称",
		namePlaceholder: "显示名称",
		descriptionLabel: "说明",
		descriptionPlaceholder: "数据用途说明（可选）",
		typeLabel: "数据类型",
		schemaLabel: "数据结构",
		sampleDataLabel: "示例数据（JSON）",
		generateSchemaButton: "从示例推断",
		sampleDataPlaceholder: "粘贴示例 JSON，如 {'{'}\"orderNo\": \"SO2026...\", \"amount\": 1280.5{'}'}",
		deleteButton: "删除",
		deleteSourceLabel: "删除数据源「{sourceName}」",
		closeButton: "关闭",
		saveButton: "保存"
	},
	elementDialog: {
		confirmButton: "确认",
		resetButton: "复位",
		defaultTitle: "元素设置",
		basicTab: "元素属性",
		nameSection: "基本信息",
		nameLabel: "名称",
		namePlaceholder: "在图层面板中显示的名称",
		transformSection: "变换"
	},
	guideDialog: {
		editTitle: "参考线位置",
		createTitle: "新建参考线",
		applyButton: "应用",
		addButton: "添加",
		orientationLabel: "方向",
		horizontalOption: "水平参考线",
		verticalOption: "垂直参考线",
		positionLabel: "位置",
		distanceUnit: "mm",
		positionHint: "距页面{edge}边缘的距离（0 - {maxExtent} mm）",
		topEdge: "上",
		leftEdge: "左"
	},
	pageDialog: {
		noTemplateOption: "不使用模板",
		inheritedLayoutMessage: "页面尺寸、背景色和页边距由模板「{templateName}」控制，请在模板中修改。",
		editTemplateButton: "修改模板设置",
		marginTopLabel: "上页边距",
		marginRightLabel: "右页边距",
		marginBottomLabel: "下页边距",
		marginLeftLabel: "左页边距",
		nameLabel: "名称",
		presetLabel: "预设",
		customPresetOption: "自定义",
		orientationLabel: "方向",
		portraitOption: "纵向",
		landscapeOption: "横向",
		widthLabel: "宽度",
		distanceUnit: "mm",
		heightLabel: "高度",
		backgroundLabel: "背景",
		numberedPageName: "页面 {pageNumber}",
		cancelButton: "取消",
		applyButton: "应用",
		addButton: "添加",
		defaultPageName: "页面",
		editTitle: "页面设置",
		createTitle: "添加页面"
	},
	previewDialog: {
		pagesLabel: "页面",
		pageCountSuffix: "/ {count}",
		pageDimensions: "{width} × {height} mm",
		pageLabel: "第 {number} 页",
		previousPage: "上一页",
		nextPage: "下一页",
		goToPage: "跳转到页面",
		zoomLabel: "预览缩放",
		fitPage: "适应整页",
		fitWidth: "适应宽度",
		layoutLabel: "浏览方式",
		singlePage: "单页浏览",
		continuousPages: "连续浏览",
		refreshPreview: "刷新预览",
		closeData: "收起打印数据",
		formatJson: "格式化",
		warningCount: "{count} 条预览告警",
		totalPages: "共 {count} 页",
		readyStatus: "预览已就绪",
		errorStatus: "预览未就绪",
		objectRequiredMessage: "请输入 JSON 对象，顶层键名需与数据源键名一致。",
		invalidFormatMessage: "格式不正确",
		jsonParseFailedMessage: "JSON 解析失败：{errorMessage}",
		unknownErrorMessage: "未知错误",
		htmlParseFailedMessage: "HTML 解析失败：{errorMessage}",
		dialogTitle: "打印预览",
		printDataButton: "打印数据",
		printButton: "打印",
		generatingHtmlMessage: "正在生成预览…",
		loadingResourcesMessage: "正在加载图片与字体…",
		imageProgressMessage: "图片已加载 {loaded}/{total}",
		printDataLabel: "打印数据（JSON）",
		printDataHint: "顶层键名需与数据源键名一致，修改后自动更新预览。",
		restoreSampleButton: "恢复示例数据"
	},
	repeatDialog: {
		positionModeLabel: "续页位置",
		fixedPositionOption: "保持原位置",
		flowPositionOption: "从上页边距续排",
		verticalLayoutOption: "纵向排列",
		gridLayoutOption: "网格排列",
		pageLayoutOption: "按页循环（每条数据一页）",
		nameLabel: "名称",
		collectionLabel: "绑定数组",
		layoutLabel: "排布方式",
		verticalGapLabel: "垂直间距",
		distanceUnit: "mm",
		columnsLabel: "列数",
		columnUnit: "列",
		columnsHint: "超出页面宽度时自动减少列数",
		columnGapLabel: "水平间距",
		numberedGroupName: "循环区块 {groupNumber}",
		selectMembersMessage: "请先选中要组合的元素",
		ungroupedMessage: "已解除循环区块，元素已保留",
		collectionRequiredMessage: "请先绑定数组字段",
		defaultGroupName: "循环区块",
		groupSavedMessage: "循环区块「{groupName}」已保存",
		ungroupButton: "解除循环区块",
		cancelButton: "取消",
		confirmButton: "确定",
		batchTitle: "设置选中元素的循环区块",
		mergeHint: "保存后将合并循环区块「{groupNames}」和其他选中元素，使用当前表单设置替换原有设置；相关跟随关系也会解除。",
		expandedHint: "选中 {selectedCount} 个元素，已自动包含相关循环区块的全部成员，实际影响 {count} 个元素。",
		createTitle: "组合为循环区块",
		editTitle: "循环区块设置",
		memberCount: "成员元素：{count} 个",
		collectionPickerTitle: "选择数组字段"
	},
	repeatManager: {
		removePageMessage: "确定删除当前页「{pageName}」的全部 {count} 个循环区块吗？成员元素将保留，相关跟随关系也会解除。",
		dialogTitle: "循环区块管理",
		searchPlaceholder: "搜索名称或绑定数组",
		allPagesLabel: "全部页面",
		nameLabel: "名称 / 绑定数组",
		pageLabel: "所属页面",
		membersLabel: "成员数",
		actionsLabel: "操作",
		emptyMessage: "文档中没有循环区块",
		noResultsMessage: "没有匹配的循环区块",
		unboundLabel: "未绑定数组",
		countLabel: "共 {count} 个循环区块",
		locateLabel: "定位到画布",
		editLabel: "设置",
		ungroupLabel: "解除循环区块",
		ungroupTitle: "解除循环区块",
		ungroupMessage: "确定解除循环区块「{groupName}」吗？成员元素将保留。",
		closeButton: "关闭"
	},
	fieldBoolean: {
		enabledLabel: "开",
		disabledLabel: "关"
	},
	fieldNumber: { presetsLabel: "预设值" },
	fieldColor: {
		copyTitle: "复制颜色",
		copiedTitle: "已复制颜色",
		copyFailedMessage: "颜色复制失败，请检查剪贴板权限"
	},
	fieldImage: {
		uploadButton: "上传图片",
		clearButton: "清除",
		sourcePlaceholder: "粘贴图片链接或 Data URL"
	},
	tableStructure: {
		headerSection: "表头结构",
		gridSection: "表格网格",
		columnActions: "第 {column} 列操作",
		headerActions: "表头第 {row} 行操作",
		bodyRowActions: "第 {row} 数据行操作",
		dragBodyRow: "拖动第 {row} 数据行",
		headerRowMarker: "头 {row}",
		selectHint: "选择单元格以编辑",
		headerArea: "表头",
		bodyArea: "数据行",
		selectionLabel: "{area} · {range}",
		crossRegionSelection: "选区跨越表头和数据行",
		crossRegionHint: "表头和数据行不能一起合并或拆分。",
		dragSelectionHint: "拖动或按住 Shift 选择多个单元格",
		splitReadyHint: "所选区域包含已合并的单元格，可拆分。",
		mergeHint: "请选择同一区域内尚未合并为整体的多个单元格。",
		splitHint: "请选择包含已合并单元格的区域。",
		emptyBodyHint: "暂无数据行，点击「添加数据行」开始编辑。",
		sampleHint: "动态数据 · 仅显示两行只读示例",
		addBodyRow: "添加数据行",
		removeBodyRow: "删除数据行",
		mediaSummary: "{name} · {size} mm",
		columnData: "数据与绑定",
		columnLayout: "列宽与布局",
		contentDisplay: "单元格显示",
		mediaSettings: "{type}设置",
		mediaSize: "尺寸与适配",
		appearance: "外观设置",
		pasteBounds: "粘贴区域超出列数或包含合并单元格，未修改数据。",
		columnSection: "列设置",
		addColumn: "添加列",
		advancedColumn: "更多列设置",
		previousColumn: "上一列",
		nextColumn: "下一列",
		insertRowAbove: "在上方插入行",
		insertRowBelow: "在下方插入行",
		moveRowUp: "向上移动行",
		moveRowDown: "向下移动行",
		removeHeaderRow: "删除表头行",
		mergeSelection: "合并选区",
		splitSelection: "拆分单元格",
		resizeColumn: "调整相邻列宽（mm）",
		resizeLimit: "无法继续缩小，请在列设置中手动调整列宽。",
		moveLeft: "向左移动列",
		moveRight: "向右移动列",
		mergeProtected: "此操作与现有单元格合并范围冲突，请先拆分相关单元格。",
		columnLabel: "第 {number} 列",
		headerCell: "表头第 {row} 行，第 {column} 列"
	},
	fieldTable: {
		dataSourceLabel: "数据来源",
		staticDataLabel: "静态数据",
		dynamicDataLabel: "动态数据",
		replaceStaticDataWarning: "静态数据行、表体合并和单元格样式将保存在模板中，切回静态数据时恢复。确认使用动态数据？",
		changeSourceButton: "更换",
		pickSourceTitle: "选择行数据源",
		headerStyleLabel: "表头样式",
		columnStylePriorityHint: "列的独立设置优先于表头或表体样式。",
		inheritHeaderStyleLabel: "跟随表头样式",
		bodyStyleLabel: "表体样式",
		inheritBodyStyleLabel: "跟随表体样式",
		cellStyleLabel: "单元格样式 · {address}",
		inheritCellStyleLabel: "跟随列样式",
		cellContent: "单元格内容",
		defaultColumnTitle: "列 {columnNumber}",
		columnTitleLabel: "列标题",
		columnTitlePlaceholder: "列标题",
		bindingPlaceholder: "绑定字段",
		pickBindingTitle: "为列选取绑定字段",
		pickFieldButtonTitle: "从数据源选取字段",
		bindRowsFirstTitle: "请先绑定行数据源，再选择列字段",
		rowNumberLabel: "序号列",
		alignTitle: "对齐",
		leftAlignOption: "左",
		centerAlignOption: "中",
		rightAlignOption: "右",
		deleteColumnTitle: "删除列",
		addColumnButton: "+ 添加列",
		dragColumnTitle: "拖动调整列顺序",
		widthModeTitle: "宽度模式",
		widthWeightOption: "权重",
		widthPercentOption: "百分比",
		widthFixedOption: "固定宽度",
		widthUnit: "%",
		minWidthTitle: "最小宽度",
		maxWidthTitle: "最大宽度",
		vAlignTitle: "垂直对齐",
		topAlignOption: "上",
		middleAlignOption: "中",
		bottomAlignOption: "下",
		backgroundTitle: "背景颜色",
		displayMode: "显示方式",
		minModuleWidth: "最小码元宽度",
		imageWidth: "图片宽度",
		autoMediaWidth: "自动（随列宽）",
		imageHeight: "图片高度",
		barcodeHeight: "条形码高度",
		qrSide: "二维码边长",
		formatTitle: "单元格格式",
		formatNoneOption: "无",
		formatNumberOption: "数字",
		formatThousandOption: "千分位",
		formatCurrencyOption: "金额",
		formatDateOption: "日期",
		formatUpperOption: "大写",
		formatLowerOption: "小写",
		formatPatternPlaceholder: "yyyy-MM-dd",
		nullTextTitle: "空值文本",
		mergeSameTitle: "相同值合并",
		mergeSameHelp: "按本列的值合并相邻的非空数据行。需要按其他字段分组或同时配置多列时，请使用动态合并规则。",
		summaryDigitsTitle: "小数位数",
		summaryDigitsAutoOption: "自动",
		summaryDigitsAutoHint: "沿用列的数值格式；未设置时最多保留 {digits} 位小数。",
		summaryRoundingTitle: "舍入方式",
		summaryRoundingExample: "保留 {digits} 位小数：{positiveInput} 舍入后为 {positive}；{negativeInput} 舍入后为 {negative}",
		summaryRoundingUpOption: "远离零",
		summaryRoundingDownOption: "截断（向零）",
		summaryRoundingCeilOption: "向正无穷舍入",
		summaryRoundingFloorOption: "向负无穷舍入",
		summaryRoundingHalfUpOption: "四舍五入",
		summaryRoundingHalfDownOption: "取最近值，中点向零",
		summaryRoundingHalfEvenOption: "取最近值，中点取偶数",
		summaryRoundingHalfCeilOption: "取最近值，中点向正无穷",
		summaryRoundingHalfFloorOption: "取最近值，中点向负无穷",
		summaryTypeTitle: "汇总方式",
		summarySumAll: "一键求和",
		summaryClearAll: "清空",
		summaryColumnName: "列名称",
		summaryColumnField: "绑定字段",
		summaryParameters: "规则参数",
		summaryConfiguredCount: "已配置 {configured} / {total} 列",
		summaryFilterAll: "全部 ({count})",
		summaryFilterConfigured: "已配置 ({count})",
		summaryFilterUnconfigured: "未配置 ({count})",
		summaryConfiguredOnly: "仅看已配置",
		summarySearchColumns: "搜索列名或字段",
		summaryNoMatches: "暂无匹配列",
		summaryLocateColumn: "定位第 {number} 列：{name}",
		summaryTypeNoneOption: "无",
		summaryTypeSumOption: "求和",
		summaryTypeTextOption: "自定义文本",
		summaryTextTitle: "文本内容"
	},
	fieldBorders: {
		modeTitle: "边框模式",
		modeAllOption: "全边框",
		modeOuterOption: "仅外框",
		modeHorizontalOption: "仅横线",
		modeVerticalOption: "仅竖线",
		modeNoneOption: "无边框",
		outerSection: "外边框",
		innerSection: "内部边框",
		colorTitle: "颜色",
		widthTitle: "粗细",
		styleTitle: "线型",
		solidOption: "实线",
		dashedOption: "虚线",
		dottedOption: "点线"
	},
	fieldDataPreview: {
		unboundTitle: "请先绑定数组字段",
		emptyTitle: "暂无示例数据，请在数据源管理中添加。",
		rowsLabel: "共 {rowCount} 行（预览前 {previewCount} 行）",
		unboundColumnHint: "未绑定字段"
	},
	samplePreview: {
		array: "数组 · {count} 项",
		emptyArray: "空数组",
		object: "对象",
		missing: "无示例数据",
		null: "null",
		emptyString: "空字符串",
		unsupported: "不支持预览的数据类型",
		truncated: "仅显示部分内容，完整内容共 {length} 个字符",
		formattingSkipped: "数据过大或类型不适用，已跳过预览格式化",
		typeMismatch: "示例数据的实际类型与字段声明不匹配",
		firstItem: "第 1 项示例数据"
	},
	collectionPickerField: {
		unboundPlaceholder: "选择数组字段",
		relativeBindingHint: "循环区块按数组的各项数据重复生成元素，成员元素可使用 name 等相对路径读取当前项的字段值。"
	},
	controlPanel: {
		groupHeight: "高：",
		groupPositionX: "X：",
		groupPositionY: "Y：",
		groupWidth: "宽：",
		documentInfo: "文档信息",
		documentSection: "文档",
		nameLabel: "名称",
		pagesLabel: "页面",
		pageCount: "{count} 页",
		currentPageLabel: "当前页",
		pageSummary: "{pageName}（{width} × {height} mm）",
		pageDimensions: "{width} × {height} mm",
		repeatGroupSection: "循环区块",
		groupBinding: "绑定数组：{collection}",
		unboundCollection: "未绑定数组",
		groupSummary: "绑定数组：{collection}（{count} 个成员元素）",
		groupSettingsLabel: "循环区块设置",
		ungroupLabel: "解除循环区块",
		multiSelectionSection: "多选",
		selectionSummary: "已选择 {count} 个元素",
		alignObjectsSection: "对齐对象",
		distributeObjectsSection: "分布对象",
		distributeSpacingSection: "分布间距",
		alignToSection: "对齐到",
		transformSection: "位置与变换",
		emptySelection: "未选中元素",
		emptySelectionHint: "在画布或图层中选中元素以查看属性",
		textContent: "文本内容",
		typography: "文字样式",
		bold: "加粗",
		clearSelection: "取消选择",
		elementSettingsTitle: "编辑元素属性与样式",
		elementSettingsButton: "元素设置",
		pageAlignSection: "对齐（相对页面）",
		groupMemberHint: "当前元素属于此循环区块",
		panelTitle: "属性"
	},
	infoBar: {
		lineLength: "L {length}",
		dimensions: "{width} × {height}",
		selectionDimensions: "({count}) {width} × {height}",
		xLabel: "X",
		unavailableValue: "—",
		yLabel: "Y",
		distanceUnit: "mm",
		selectionDimensionsTitle: "选区宽 × 高",
		pageProgress: "页面 {pageNumber} / {pageCount}",
		pageLayoutTitle: "多页面的排列方式",
		pageLayoutLabel: "排列",
		verticalLayoutOption: "纵向",
		horizontalLayoutOption: "横向",
		gridLayoutOption: "网格",
		zoomOutTitle: "缩小（Ctrl+-）",
		resetZoomTitle: "重置为 100%",
		zoomPercentage: "{percent}%",
		zoomInTitle: "放大（Ctrl+=）",
		fitToWindowTitle: "适应窗口（Ctrl+0）",
		fitToWindowButton: "适应",
		actualSizeTitle: "实际大小（Ctrl+1）",
		actualSizeButton: "1:1",
		templateEditing: "正在编辑模板：{templateName}"
	},
	inspectorField: {
		invalidNumber: "请输入有效数字",
		integerNumber: "请输入整数",
		minimumNumber: "请输入大于或等于 {min} 的数值",
		maximumNumber: "请输入小于或等于 {max} 的数值",
		exclusiveMaximumNumber: "请输入小于 {max} 的数值",
		rowBindingHint: "行数据绑定：{bindingPath}",
		bindFieldTitle: "绑定数据字段",
		boundFieldTitle: "已绑定字段：{bindingPath}，单击修改绑定",
		bindingPickerTitle: "绑定{fieldLabel}",
		bindingHint: "打印时使用字段「{bindingPath}」的值"
	},
	layerGroupColors: {
		red: "红色",
		orange: "橙色",
		yellow: "黄色",
		green: "绿色",
		blue: "蓝色",
		purple: "紫色"
	},
	layerGroupKinds: {
		elementGroup: "图层组",
		followBlock: "跟随块",
		repeatGroup: "循环区块"
	},
	layersPanel: {
		clearColor: "清除颜色标签",
		groupColor: "颜色标签",
		duplicateGroup: "复制组",
		isolateTarget: "隔离",
		isolatedStatus: "隔离中",
		elementSettingsTitle: "元素设置",
		unlockLabel: "解锁",
		lockLabel: "锁定",
		hideLabel: "隐藏",
		showLabel: "显示",
		hiddenByGroup: "由「{group}」隐藏",
		lockedByGroup: "由「{group}」锁定",
		showOwnWhileInherited: "显示本项（仍{status}）",
		unlockOwnWhileInherited: "解锁本项（仍{status}）",
		panelTitle: "图层",
		opacityLabel: "不透明度",
		unboundCollection: "未绑定数组",
		noElementsMessage: "当前页面没有元素",
		repeatGroupTitle: "循环区块「{groupName}」，绑定数组：{collection}",
		groupLabel: "图层组",
		groupDeleteLabel: "删除图层组及其内容",
		ungroupLabel: "取消编组",
		expandGroupLabel: "展开图层组",
		collapseGroupLabel: "折叠图层组",
		expandAll: "展开全部图层组",
		collapseAll: "折叠全部图层组",
		searchPlaceholder: "搜索图层…",
		filterTitle: "筛选图层",
		filterAll: "不限状态",
		filterType: "按类型筛选",
		filterAnyType: "全部类型",
		backToStatusFilters: "返回状态筛选",
		filterVisible: "可见图层",
		filterHidden: "隐藏图层",
		filterLocked: "锁定图层",
		filterUnlocked: "未锁定图层",
		noMatches: "没有匹配的图层",
		clearFilters: "清除搜索和筛选",
		opacityPercentLabel: "不透明度（百分比）",
		opacitySliderLabel: "调节不透明度",
		opacityUnavailable: "—",
		moreActionsTitle: "更多操作：{name}"
	},
	transformFields: {
		positionX: "X",
		positionY: "Y",
		distanceUnit: "mm",
		widthLabel: "宽",
		heightLabel: "高",
		rotationLabel: "旋转",
		opacityLabel: "不透明度",
		lengthLabel: "长度"
	},
	canvasStage: {
		exitIsolation: "退出隔离",
		locateCurrentPageTitle: "定位到当前页",
		selectPageTitle: "选择定位页面",
		pageSummary: "{pageName}（{width} × {height} mm）",
		currentPageIndicator: "✓",
		numberedPageName: "页面 {pageNumber}"
	},
	elementRenderer: {
		repeatGroupSettingsLabel: "循环区块设置…（{groupName}）",
		memberGroupSettingsLabel: "所属循环区块设置…（{groupName}）"
	},
	guidesLayer: {
		lockedHint: "参考线已锁定，可在「视图」菜单中解锁。",
		interactionHint: "拖动调整参考线位置，双击输入精确位置，将参考线拖至页面外可删除。"
	},
	pageView: {
		pageSettingsLabel: "页面设置…",
		imageReadFailed: "无法读取图片「{fileName}」",
		pageSummary: "{pageName} · {width} × {height} mm",
		templateEditingBadge: "模板编辑中"
	},
	repeatOverlay: {
		moveMembersTitle: "拖动标题整体移动循环区块",
		unboundCollection: "未绑定数组"
	},
	selectionOverlay: {
		dragEndpointTitle: "拖动调整端点，按住 Shift 将方向限制为 45° 的整数倍",
		rotateTitle: "拖动旋转元素，按住 Shift 以 15° 为步长旋转"
	},
	fallbackBlock: {
		retryButton: "重试",
		warningSymbol: "⚠"
	},
	contextMenuGuard: { pluginDescription: "整体屏蔽浏览器原生右键菜单（自定义菜单入口不受影响）" },
	errorHandling: {
		unexpectedErrorMessage: "操作失败，详情请查看控制台",
		pluginDescription: "统一处理全局异常：展示领域异常信息，限制意外错误的提示频率，并将 command:error 汇入 ErrorRuntime"
	},
	tdesignForms: { pluginDescription: "向 s-form 注册设计器扩展控件（行内颜色选择 / 循环区块数组选择）" },
	documentActions: {
		bindingWarningsMessage: "{actionName}已完成，存在 {count} 条数据绑定警告，详情请查看控制台",
		bindingWarningsDetail: "[{actionName}] 绑定告警:\n{warnings}",
		defaultFilename: "未命名模板",
		documentSavedMessage: "已保存 JSON 文档",
		fileReadFailed: "文件「{fileName}」读取失败",
		exportHtmlAction: "导出 HTML",
		htmlExportedMessage: "已导出 HTML",
		generatingPdfMessage: "正在生成 PDF…",
		exportPdfAction: "导出 PDF",
		pdfExportedMessage: "已导出 PDF",
		printAction: "打印"
	},
	clipboardStore: {
		followTargetNotCopied: "部分跟随目标不在目标页面，已粘贴成员但没有复制对应的跟随关系。",
		selectionCopiedMessage: "已复制 {count} 个元素",
		selectionPastedMessage: "已粘贴 {count} 个元素"
	},
	documentStore: {
		saveAfterTemporarySession: "请先结束临时编辑并保留设计内容，再保存模板。",
		skippedElementTypesDetail: "[editor] 以下元素类型未注册，已跳过: {elementTypes}",
		autoSaveRestoreFailed: "无法恢复自动保存的文档，已打开空白文档",
		autoSaveRestoreFailedDetail: "[editor] 自动保存的文档无法恢复，已重置",
		autoSaveFailed: "自动保存失败，请及时导出 JSON 保存文档",
		initialPageName: "页面 1",
		documentCreatedMessage: "已新建空白文档",
		invalidDocumentMessage: "无法打开文件，请选择有效的文档 JSON 文件。",
		skippedElementTypesMessage: "已跳过不支持的元素类型：{elementTypes}",
		documentOpenedMessage: "已打开文档「{documentName}」"
	},
	elementStore: {
		duplicateName: "{elementName} 副本",
		insufficientDistributionSelection: "分布操作需要至少选择 3 个元素",
		insufficientSpacingSelection: "指定间距的分布需要至少选择 2 个元素"
	},
	pageStore: {
		numberedPageName: "页面 {pageNumber}",
		duplicatePageName: "{pageName} 副本",
		lastPageMessage: "至少保留一个页面"
	},
	repeatGroupStore: {
		membersAlreadyGroupedMessage: "选中的元素已属于循环区块「{groupNames}」，请先解除原循环区块。",
		numberedGroupName: "循环区块 {groupNumber}"
	},
	tools: {
		toolShortcutLabel: "{toolName}（{shortcut}）",
		selectToolLabel: "选择（V）",
		handToolLabel: "抓手（H）"
	},
	alignGrid: {
		alignLeftLabel: "左对齐",
		alignCenterLabel: "水平居中",
		alignRightLabel: "右对齐",
		alignTopLabel: "顶对齐",
		alignMiddleLabel: "垂直居中",
		alignBottomLabel: "底对齐",
		distributeLeftLabel: "水平分布：按左边缘",
		distributeCenterLabel: "水平分布：按中心点",
		distributeRightLabel: "水平分布：按右边缘",
		distributeTopLabel: "垂直分布：按顶端",
		distributeMiddleLabel: "垂直分布：按中心点",
		distributeBottomLabel: "垂直分布：按底端",
		distributeSpacingHorizontallyLabel: "水平分布间距",
		distributeSpacingVerticallyLabel: "垂直分布间距",
		spacingValueLabel: "固定间距（留空自动计算）",
		spacingAutoPlaceholder: "自动",
		targetLabel: "对齐到",
		targetSelectionLabel: "选区",
		targetPageLabel: "页面",
		targetKeyLabel: "关键对象",
		keyObjectLabel: "关键对象（保持不动）",
		keyObjectEmptyLabel: "在画布上单击选区内的元素",
		clearKeyObjectLabel: "清除关键对象",
		keyObjectHint: "多选时，单击画布上已选中的独立元素，或从图层面板右键菜单指定关键对象。对齐时它保持不动。"
	},
	canvasBackground: {
		defaultLabel: "默认",
		blackLabel: "黑色",
		darkGrayLabel: "深灰色",
		mediumGrayLabel: "中灰色",
		lightGrayLabel: "浅灰色"
	},
	pagesPanel: {
		panelTitle: "页面",
		templatesSection: "模板",
		pagesSection: "页面列表",
		moreActionsTitle: "更多操作",
		addTemplateTitle: "新建模板",
		addTemplateFromPageTitle: "从当前页新建模板",
		editTemplateTitle: "编辑模板",
		applyRangeTitle: "应用范围…",
		removeTemplateTitle: "删除模板",
		confirmRemoveLabel: "确认删除",
		removeConfirmTitle: "删除模板",
		removeConfirmMessage: "确定删除模板「{templateName}」吗？删除后，使用此模板的页面将恢复为默认模板。",
		builtinBadge: "默认",
		usageCount: "{count} 页使用",
		appliedTemplateTitle: "模板：{templateName}"
	},
	templateLibrary: /* @__PURE__ */ JSON.parse("{\"createTemplate\":\"保存当前文档\",\"uploadTemplate\":\"上传模板\",\"updateTemplate\":\"更新选中模板\",\"deleteTemplate\":\"删除选中模板\",\"confirmDelete\":\"确定删除所选模板吗？\",\"menuItem\":\"模板库\",\"applyCommand\":\"应用模板库模板\",\"dialogTitle\":\"模板库\",\"empty\":\"暂无可用模板\",\"dirtyWarning\":\"应用模板将替换当前文档，请确认继续。未保存的修改会丢失。\",\"providerFailed\":\"「{title}」加载失败\",\"retryLabel\":\"重试\",\"refreshTitle\":\"重新加载模板列表\",\"searchPlaceholder\":\"搜索模板名称、描述或分类\",\"filtersTitle\":\"筛选模板\",\"sourcesTitle\":\"来源\",\"categoriesTitle\":\"分类\",\"allCategories\":\"全部分类\",\"resultsCount\":\"找到 {count} 个模板\",\"viewLabel\":\"浏览方式\",\"gridView\":\"卡片\",\"listView\":\"列表\",\"selected\":\"已选中\",\"loading\":\"正在加载模板列表…\",\"emptyFilters\":\"没有符合筛选条件的模板\",\"previewTitle\":\"模板预览\",\"previewLoading\":\"正在生成预览…\",\"backToResults\":\"返回模板列表\",\"previousPage\":\"上一页\",\"nextPage\":\"下一页\",\"zoomOut\":\"缩小预览\",\"zoomIn\":\"放大预览\",\"fitPage\":\"适合页面\",\"filterAll\":\"全部\",\"summary\":\"共 {count} 个模板 · {sources} 个来源\",\"emptyFiltered\":\"没有匹配「{query}」的模板\",\"clearFilter\":\"清除筛选\",\"applyButton\":\"使用模板\",\"applyConfirmButton\":\"确认替换文档\",\"applyArmedHint\":\"将替换当前未保存的文档，请再次确认。\",\"appliedMessage\":\"已应用模板「{name}」\",\"previewEmptyHint\":\"选择模板查看预览\",\"previewFailed\":\"预览生成失败\",\"previewRetry\":\"重新生成预览\",\"pageCount\":\"{count} 页\",\"pageSize\":\"{width} × {height} mm\",\"categoryBasic\":\"基础\",\"builtinFailed\":\"无法加载内置模板：{id}\",\"remoteFailed\":\"无法从远程加载模板：{url}\",\"builtinTitle\":\"内置模板\",\"welcomeName\":\"欢迎模板（横向 A4）\",\"welcomePageName\":\"横向 A4\",\"welcomeElementName\":\"欢迎语\",\"welcomeDescription\":\"横向 A4 基础模板，包含一句带当前时间的欢迎语\",\"welcomeText\":\"欢迎使用 Print Studio，当前时间 {now}\",\"categoryBusiness\":\"业务单据\",\"sampleSummaryLabel\":\"合计\",\"sampleUnitBox\":\"盒\",\"sampleUnitCarton\":\"箱\",\"sampleUnitPack\":\"包\",\"sampleUnitPiece\":\"个\",\"sampleUnitRoll\":\"卷\",\"sampleUnitSet\":\"台\",\"sampleUnitBatch\":\"批\",\"sampleUnitWorkHour\":\"工时\",\"sampleUnitMonth\":\"月\",\"sampleUnitSheet\":\"只\",\"purchaseOrderName\":\"采购订单\",\"purchaseOrderDescription\":\"A4 纵向采购订单：页面模板提供跨页页眉页脚，明细两级表头、类别合并列、每页自动行数跨页续表与末页合计，附订单条码、分批交货计划循环区块与追溯二维码\",\"purchaseOrderPageName\":\"采购订单页\",\"purchaseOrderLayoutName\":\"订单页\",\"purchaseOrderTitleName\":\"订单标题\",\"purchaseOrderDividerName\":\"页眉分隔线\",\"purchaseOrderPrintTimeName\":\"打印时间\",\"purchaseOrderPrintTimeText\":\"打印时间：{now}\",\"purchaseOrderPageNumberName\":\"页码\",\"purchaseOrderPageText\":\"第 {pageNumber} 页 / 共 {pageCount} 页\",\"purchaseOrderSupplierInfoName\":\"供应商信息\",\"purchaseOrderSupplierInfoText\":\"供 应 商：{name}\\n联 系 人：{contact}\\n联系电话：{phone}\",\"purchaseOrderOrderInfoName\":\"订单信息\",\"purchaseOrderOrderInfoText\":\"订单编号：{orderNo}\\n签订日期：{orderDate}\\n交货地点：{place}\",\"purchaseOrderTableName\":\"采购明细\",\"purchaseOrderColumnProduct\":\"名称\",\"purchaseOrderColumnSpec\":\"规格型号\",\"purchaseOrderColumnCategory\":\"类别\",\"purchaseOrderColumnUnit\":\"单位\",\"purchaseOrderColumnQuantity\":\"数量\",\"purchaseOrderColumnUnitPrice\":\"单价（元）\",\"purchaseOrderColumnAmount\":\"金额（元）\",\"purchaseOrderColumnDeliveryDate\":\"交货日期\",\"purchaseOrderGroupProduct\":\"物料信息\",\"purchaseOrderGroupCategory\":\"分类\",\"purchaseOrderGroupPrice\":\"价格信息\",\"purchaseOrderGroupDelivery\":\"交货信息\",\"purchaseOrderSupplierLabel\":\"供应商信息\",\"purchaseOrderSupplierDescription\":\"采购订单的供应商联系信息\",\"purchaseOrderSampleSupplier\":\"宁波华固五金制品有限公司\",\"purchaseOrderSampleContact\":\"陈晓敏\",\"purchaseOrderOrderLabel\":\"订单信息\",\"purchaseOrderOrderDescription\":\"采购订单的编号、签订与交货信息\",\"purchaseOrderSamplePlace\":\"上海市青浦区华新镇物流园区8号库\",\"purchaseOrderItemsLabel\":\"采购明细\",\"purchaseOrderItemsDescription\":\"采购订单的物料明细行\",\"purchaseOrderItemsField\":\"物料字段\",\"purchaseOrderCategoryHardware\":\"紧固件\",\"purchaseOrderCategoryPackaging\":\"包装材料\",\"purchaseOrderCategoryOffice\":\"办公用品\",\"purchaseOrderItem1Name\":\"内六角螺栓\",\"purchaseOrderItem2Name\":\"六角螺母\",\"purchaseOrderItem3Name\":\"平垫圈\",\"purchaseOrderItem4Name\":\"弹簧垫圈\",\"purchaseOrderItem5Name\":\"十字盘头螺钉\",\"purchaseOrderItem6Name\":\"PP打包带\",\"purchaseOrderItem7Name\":\"缠绕膜\",\"purchaseOrderItem8Name\":\"封箱胶带\",\"purchaseOrderItem9Name\":\"气泡膜\",\"purchaseOrderItem10Name\":\"珍珠棉护角\",\"purchaseOrderItem11Name\":\"A4复印纸\",\"purchaseOrderItem12Name\":\"签字笔\",\"purchaseOrderItem13Name\":\"档案盒\",\"purchaseOrderItem14Name\":\"计算器\",\"purchaseOrderItem15Name\":\"订书机\",\"purchaseOrderSpec12Digit\":\"12位\",\"purchaseOrderSpec12No\":\"12号\",\"purchaseOrderBarcodeName\":\"订单条码\",\"purchaseOrderBatchesPageName\":\"交货计划页\",\"purchaseOrderBatchesTitleName\":\"分批交货计划标题\",\"purchaseOrderBatchesTitle\":\"分批交货计划\",\"purchaseOrderQrcodeName\":\"追溯二维码\",\"purchaseOrderTraceText\":\"签收追溯：{orderNo}\",\"purchaseOrderBatchesGroupName\":\"交货批次循环区块\",\"purchaseOrderBatchCardName\":\"交货批次卡片\",\"purchaseOrderBatchLine1Name\":\"批次信息行\",\"purchaseOrderBatchLine2Name\":\"批次内容行\",\"purchaseOrderBatchLine1Text\":\"批次：{batchNo}　交货日期：{deliveryDate}　数量：{quantity} 件\",\"purchaseOrderBatchLine2Text\":\"{content}（{transport}）\",\"purchaseOrderBatchesLabel\":\"交货批次\",\"purchaseOrderBatchesDescription\":\"分批交货计划：循环区块按批次生成卡片，超出页高自动分页\",\"purchaseOrderBatchNoField\":\"交货批次号\",\"purchaseOrderBatchDateField\":\"批次交货日期\",\"purchaseOrderBatchContentField\":\"批次内容说明\",\"purchaseOrderBatchQuantityField\":\"批次数量\",\"purchaseOrderBatchTransportField\":\"运输方式\",\"purchaseOrderBatchContent1\":\"紧固件类物料首批整箱发运\",\"purchaseOrderBatchContent2\":\"包装材料随首批发运，随车附送货清单\",\"purchaseOrderBatchContent3\":\"办公用品与剩余包装材料合批发运\",\"purchaseOrderBatchContent4\":\"定制规格物料第二批发运\",\"purchaseOrderBatchContent5\":\"尾批补货，航空快运直达\",\"purchaseOrderTransportRoad\":\"公路运输\",\"purchaseOrderTransportRail\":\"铁路运输\",\"purchaseOrderTransportAir\":\"航空运输\",\"sampleDatePatternCn\":\"yyyy年MM月dd日\",\"orderNoField\":\"订单编号\",\"orderDateField\":\"签订日期\",\"deliveryPlaceField\":\"交货地点\",\"supplierNameField\":\"供应商名称\",\"supplierContactField\":\"联系人\",\"supplierPhoneField\":\"联系电话\",\"costSheetName\":\"成本核算单\",\"costSheetDescription\":\"A4 纵向成本核算单：页面模板提供页眉页脚与单号条码，明细跨页自动行数、成本项目合并、汇总区跟随末块底部、静态汇总表单元格合并\",\"costSheetPageName\":\"成本核算单页\",\"costSheetLayoutName\":\"核算单页\",\"costSheetBarcodeName\":\"单号条码\",\"costSheetPrintTimeName\":\"打印时间\",\"costSheetPrintTimeText\":\"打印时间：{now}\",\"costSheetPageNumberName\":\"页码\",\"costSheetPageText\":\"第 {pageNumber} 页 / 共 {pageCount} 页\",\"costSheetTitleName\":\"核算单标题\",\"costSheetCompanyInfoName\":\"核算单位信息\",\"costSheetCompanyInfoText\":\"核算单位：{name}\",\"costSheetPeriodInfoName\":\"核算期间信息\",\"costSheetPeriodInfoText\":\"核算期间：{period}　　单位：元\",\"costSheetDeptInfoName\":\"编制部门信息\",\"costSheetDeptInfoText\":\"编制部门：{department}\",\"costSheetSheetNoName\":\"单据编号信息\",\"costSheetSheetNoText\":\"单据编号：{sheetNo}　　编制日期：{date}\",\"costSheetTableName\":\"成本明细表\",\"costSheetColumnCategory\":\"成本项目\",\"costSheetColumnDetail\":\"明细说明\",\"costSheetColumnUnit\":\"计量单位\",\"costSheetColumnQuantity\":\"数量\",\"costSheetColumnPrice\":\"单价（元）\",\"costSheetColumnAmount\":\"金额（元）\",\"costSheetColumnRatio\":\"占比\",\"costSheetColumnNote\":\"备注\",\"costSheetGroupComposition\":\"成本构成\",\"costSheetGroupConsumption\":\"耗用情况\",\"costSheetGroupAmount\":\"金额信息（元）\",\"costSheetSummaryLabelName\":\"成本汇总标签\",\"costSheetSummarySectionLabel\":\"成本汇总\",\"costSheetSummaryTableName\":\"成本汇总表\",\"costSheetSummaryLabel\":\"成本汇总\",\"costSheetSummaryDescription\":\"成本核算单的分类汇总行\",\"costSheetSummaryNoteMaterial\":\"以领料单汇总\",\"costSheetSummaryNoteLabor\":\"以工资单汇总\",\"costSheetSummaryNoteMerged\":\"制造费用与其他费用合并列示\",\"costSheetNotesName\":\"编制说明\",\"costSheetNotesText\":\"说明：{notes}\",\"costSheetSignatureName\":\"签署行\",\"costSheetSignatureText\":\"制表人：{preparer}　　审核人：{reviewer}　　审批人：{approver}\",\"costSheetFollowBlockName\":\"成本汇总区\",\"costSheetCompanyLabel\":\"核算单位\",\"costSheetCompanyDescription\":\"成本核算单的核算单位名称\",\"costSheetSampleCompany\":\"苏州普印精密制造有限公司\",\"costSheetCostLabel\":\"核算信息\",\"costSheetCostDescription\":\"成本核算单的编制与审批信息\",\"costSheetSamplePeriod\":\"2026年10月\",\"costSheetSampleDepartment\":\"财务部\",\"costSheetSampleNotes\":\"本月成本数据截至当月月末，材料价格按当月加权平均价核算。\",\"costSheetSamplePreparer\":\"李慧\",\"costSheetSampleReviewer\":\"王建国\",\"costSheetSampleApprover\":\"张伟明\",\"costSheetItemsLabel\":\"成本明细\",\"costSheetItemsDescription\":\"成本核算单的费用明细行\",\"costSheetItemsField\":\"成本字段\",\"costSheetCategoryMaterial\":\"直接材料\",\"costSheetCategoryLabor\":\"直接人工\",\"costSheetCategoryOverhead\":\"制造费用\",\"costSheetCategoryOther\":\"其他费用\",\"costSheetItem1Detail\":\"铝合金板材2mm\",\"costSheetItem2Detail\":\"ABS工程塑料\",\"costSheetItem3Detail\":\"包装纸箱5号\",\"costSheetItem4Detail\":\"冲压工序\",\"costSheetItem5Detail\":\"装配工序\",\"costSheetItem6Detail\":\"车间水电费\",\"costSheetItem7Detail\":\"设备折旧\",\"costSheetItem8Detail\":\"模具摊销\",\"costSheetItem9Detail\":\"质检费用\",\"costPeriodField\":\"核算期间\",\"costSheetNoField\":\"单据编号\",\"costDepartmentField\":\"编制部门\",\"costNotesField\":\"编制说明\",\"costPreparerField\":\"制表人\",\"costReviewerField\":\"审核人\",\"costApproverField\":\"审批人\",\"companyNameField\":\"单位名称\",\"invoiceName\":\"增值税电子普通发票\",\"invoiceDescription\":\"经典数电票面（横版 240 × 140 mm）：购买方与密码区分栏，明细超限自动生成 A4 销货清单页，清单每页满版网格、页眉重复与末页价税合计\",\"invoicePageName\":\"发票页\",\"invoiceTicketLayoutName\":\"发票票面\",\"invoiceOverflowMessage\":\"（详见销货清单）\",\"invoiceFollowBlockName\":\"发票底部信息\",\"invoiceTitleName\":\"发票标题\",\"invoiceCodeName\":\"发票代码栏\",\"invoiceCodeText\":\"发票代码：{code}\",\"invoiceIssueDateName\":\"开票日期栏\",\"invoiceDateText\":\"开票日期：{date}\",\"invoiceNoName\":\"发票号码栏\",\"invoiceNoText\":\"发票号码：{no}\",\"invoiceBuyerFrameName\":\"购买方栏框线\",\"invoiceBuyerDividerName\":\"购买方栏分隔线\",\"invoiceBuyerInfoName\":\"购买方信息\",\"invoiceBuyerInfoText\":\"购买方信息\\n名　　称：{name}\\n统一社会信用代码/纳税人识别号：{taxId}\\n地址、电话：{address}\\n开户行及账号：{bank}\",\"invoiceCipherZoneName\":\"密码区\",\"invoiceCipherText\":\"密 码 区\\n＊＊＊＊＊＊＊＊＊＊\\n＊＊＊＊＊＊＊＊＊＊\\n＊＊＊＊＊＊＊＊＊＊\",\"invoiceItemsTableName\":\"发票明细表\",\"invoiceColumnProduct\":\"货物或应税劳务、服务名称\",\"invoiceColumnSpec\":\"规格型号\",\"invoiceColumnUnit\":\"单位\",\"invoiceColumnQuantity\":\"数量\",\"invoiceColumnUnitPrice\":\"单价\",\"invoiceColumnAmount\":\"金额\",\"invoiceColumnTaxRate\":\"税率/征收率\",\"invoiceColumnTaxAmount\":\"税额\",\"invoiceTotalFrameName\":\"价税合计栏框线\",\"invoiceTotalDividerName\":\"价税合计分隔线\",\"invoiceTotalLabelName\":\"价税合计标签\",\"invoiceTotalUpperLabel\":\"价税合计（大写）\",\"invoiceTotalWordsName\":\"价税合计大写金额\",\"invoiceTotalFigureName\":\"价税合计小写金额\",\"invoiceTotalLowerText\":\"（小写）{amount}\",\"invoiceSellerFrameName\":\"销售方栏框线\",\"invoiceSellerDividerName\":\"销售方栏分隔线\",\"invoiceSellerInfoName\":\"销售方信息\",\"invoiceSellerInfoText\":\"销售方信息\\n名　　称：{name}\\n统一社会信用代码/纳税人识别号：{taxId}\\n地址、电话：{address}\\n开户行及账号：{bank}\",\"invoiceRemarkName\":\"备注\",\"invoiceRemarkText\":\"备　注\\n{remark}\",\"invoiceSignatureName\":\"收款人签章行\",\"invoiceSignatureText\":\"收款人：{payee}　　复核人：{reviewer}　　开票人：{drawer}　　销售方：（章）\",\"invoiceListLayoutName\":\"销货清单\",\"invoiceListTitle\":\"销货清单\",\"invoiceListTitleName\":\"清单标题\",\"invoiceListBuyerInfoName\":\"清单购销单位行\",\"invoiceListBuyerText\":\"购货单位：{buyer}　　结算单位：{seller}\",\"invoiceListNoInfoName\":\"清单票据信息行\",\"invoiceListNoText\":\"发票代码：{code}　　发票号码：{no}\",\"invoiceListPagesText\":\"共 {pageCount} 页　第 {pageNumber} 页\",\"invoiceListTableName\":\"清单明细表\",\"invoiceListFooterName\":\"清单页脚\",\"invoiceListFooterText\":\"发货人：{shipper}　　制单人：{preparer}　　收货人：{receiver}\",\"invoiceSourceLabel\":\"发票信息\",\"invoiceSourceDescription\":\"发票的票据号码、购销方与价税合计等信息\",\"invoiceItemsField\":\"发票明细字段\",\"invoiceFieldInvoiceCode\":\"发票代码\",\"invoiceFieldInvoiceNo\":\"发票号码\",\"invoiceFieldIssueDate\":\"开票日期\",\"invoiceFieldBuyerName\":\"购买方名称\",\"invoiceFieldBuyerTaxId\":\"购买方识别号\",\"invoiceFieldBuyerAddress\":\"购买方地址电话\",\"invoiceFieldBuyerBank\":\"购买方开户行账号\",\"invoiceFieldSellerName\":\"销售方名称\",\"invoiceFieldSellerTaxId\":\"销售方识别号\",\"invoiceFieldSellerAddress\":\"销售方地址电话\",\"invoiceFieldSellerBank\":\"销售方开户行账号\",\"invoiceFieldRemark\":\"备注\",\"invoiceFieldTotalAmount\":\"价税合计（小写）\",\"invoiceFieldTotalInWords\":\"价税合计（大写）\",\"invoiceFieldPayee\":\"收款人\",\"invoiceFieldReviewer\":\"复核人\",\"invoiceFieldDrawer\":\"开票人\",\"invoiceFieldShipper\":\"发货人\",\"invoiceFieldPreparer\":\"制单人\",\"invoiceFieldReceiver\":\"收货人\",\"invoiceSampleBuyerName\":\"北京华创商贸有限公司\",\"invoiceSampleBuyerAddress\":\"北京市海淀区中关村大街27号14层1801室 010-62556666\",\"invoiceSampleBuyerBank\":\"中国工商银行北京中关村支行 0200004509201765321\",\"invoiceSampleSellerName\":\"上海普印科技有限公司\",\"invoiceSampleSellerAddress\":\"上海市浦东新区张江科苑路88号3幢201室 021-58886666\",\"invoiceSampleSellerBank\":\"招商银行上海张江支行 121909571810502\",\"invoiceSampleRemark\":\"订单号 SO20261108001，货款已结清。\",\"invoiceSampleTotalInWords\":\"贰万捌仟玖佰壹拾肆元肆角肆分\",\"invoiceSamplePayee\":\"李红\",\"invoiceSampleReviewer\":\"王芳\",\"invoiceSampleDrawer\":\"陈建国\",\"invoiceSampleShipper\":\"周建军\",\"invoiceSamplePreparer\":\"吴敏\",\"invoiceSampleReceiver\":\"赵磊\",\"invoiceItem1Name\":\"热敏收银纸\",\"invoiceItem2Name\":\"热敏收银纸\",\"invoiceItem3Name\":\"A4复印纸\",\"invoiceItem4Name\":\"A3复印纸\",\"invoiceItem5Name\":\"针式打印纸（三联）\",\"invoiceItem6Name\":\"针式打印纸（两联）\",\"invoiceItem7Name\":\"不干胶标签纸\",\"invoiceItem8Name\":\"铜版不干胶标签\",\"invoiceItem9Name\":\"蜡基碳带\",\"invoiceItem10Name\":\"混合基碳带\",\"invoiceItem11Name\":\"树脂基碳带\",\"invoiceItem12Name\":\"打印机硒鼓\",\"invoiceItem13Name\":\"打印机粉盒\",\"invoiceItem14Name\":\"打印机墨盒\",\"invoiceItem15Name\":\"条码打印机\",\"invoiceItem16Name\":\"标签打印机\",\"invoiceItem17Name\":\"针式打印机\",\"invoiceItem18Name\":\"无线扫描枪\",\"invoiceItem19Name\":\"收银钱箱\",\"invoiceItem20Name\":\"纸币鉴别仪\"}"),
	applyTemplateDialog: {
		emptySelectionHint: "当前范围没有符合奇偶页条件的页面。",
		dialogTitle: "应用模板",
		startPageLabel: "起始页",
		endPageLabel: "结束页",
		templateLabel: "模板",
		cancelButton: "取消",
		applyButton: "应用",
		confirmOverwriteButton: "确认覆盖 {count} 页",
		overwriteWarning: "范围内 {count} 页已使用非默认模板，应用后将改用新模板。",
		appliedMessage: "已为 {count} 页应用模板",
		overwriteArmedHint: "请确认替换所选范围内页面使用的模板。"
	},
	documentVariables: {
		sectionTitle: "文档变量",
		pageNumber: "当前页码",
		pageCount: "总页数",
		now: "输出时间",
		documentName: "文档名称",
		pageName: "页面名称"
	},
	templateBanner: {
		baseTemplateLabel: "基于模板",
		noTemplateLabel: "无模板",
		detachTitle: "分离模板内容",
		oddPages: "单数页",
		facingPages: "单双页控制",
		evenPages: "双数页",
		editingLabel: "正在编辑模板",
		nameLabel: "模板名称",
		backgroundLabel: "背景",
		backgroundHint: "背景修改实时应用于使用此模板的页面；未设置时沿用模板页面背景。",
		doneButton: "完成"
	},
	panelDock: {
		resetTitle: "重置面板布局",
		closeTitle: "收起悬浮面板",
		collapseColumnTitle: "折叠面板栏",
		expandColumnTitle: "展开面板栏",
		moveColumnTitle: "拖动面板栏",
		moveGroupTitle: "拖动面板组",
		resizeGroupTitle: "调整面板组高度",
		resizeFloatingTitle: "调整悬浮面板尺寸"
	},
	panelFrame: {
		dockTitle: "停靠到面板栏",
		collapseTitle: "折叠面板",
		expandTitle: "展开面板"
	},
	templateStore: {
		circularInheritance: "模板不能循环继承，请选择其他基础模板。",
		newTemplateName: "模板 {templateNumber}",
		fromPageTemplateName: "{pageName} 模板",
		createdFromPageMessage: "已从当前页创建模板",
		builtinRemoveDenied: "内置空白模板不可删除"
	},
	variableText: {
		done: "完成",
		fieldLabel: "字段",
		fieldPathLabel: "字段路径",
		formatterLabel: "格式化",
		incompatibleFormatter: "当前格式不适用于该字段类型，请重新选择。",
		insertVariable: "插入变量",
		originalFormat: "原始值",
		pickerTitle: "插入变量",
		removeVariable: "移除变量",
		reselectFormatter: "请选择格式",
		source: "来源",
		unresolvedSource: "未解析"
	},
	decimalMode: {
		fixed: "固定",
		maximum: "最多",
		range: "范围",
		unlimited: "不限制"
	},
	formatters: {
		accounting: "会计专用",
		chineseLower: "小写（一、二、三）",
		chineseNumber: "中文数字",
		chineseStyleParam: "汉字形式",
		chineseUpper: "大写（壹、贰、叁）",
		currency: "金额",
		currencyStandard: "普通金额",
		currencyStyleParam: "金额形式",
		date: "日期时间",
		denominatorDigits: "分母最多 {digits} 位",
		denominatorParam: "分母",
		digitsParam: "小数位数",
		fractionDigits: "小数位",
		fractionDigitsMode: "小数位模式",
		maxFractionDigits: "最多",
		minFractionDigits: "最少",
		samplePreview: "示例预览",
		useGrouping: "千分位",
		excel: "自定义（Excel）",
		excelPatternParam: "Excel 格式码",
		fixedDenominator: "固定分母 {denominator}",
		fraction: "分数",
		invalidExcelPattern: "格式码无效，修正后再保存。",
		letterCase: "英文大小写",
		letterCaseParam: "字母形式",
		lower: "英文小写",
		number: "小数位与分组",
		patternParam: "格式",
		percentage: "百分比",
		rmbUppercase: "人民币大写",
		scientific: "科学记数",
		symbolParam: "货币符号",
		thousand: "千分位",
		upper: "英文大写",
		datePatternDate: "日期 · 2026-11-07",
		datePatternDateTime: "日期时间 · 2026-11-07 14:30:00",
		datePatternShortDateTime: "日期时间 · 2026-11-07 14:30",
		datePatternShortTime: "时间 · 14:30",
		datePatternSlashDate: "日期 · 2026/11/07",
		datePatternTime: "时间 · 14:30:00"
	},
	continuationLayout: {
		missingLayout: "附页布局不存在，请关闭后重新启用明细附页。",
		defaultName: "明细附页",
		edit: "编辑"
	},
	elementWorkspace: {
		path: "设置路径",
		root: "{name}设置",
		home: "设置概览",
		back: "返回上一级",
		openSection: "打开{name}",
		returnTo: "返回{name}",
		categories: "配置分类",
		search: "搜索设置名称",
		empty: "没有匹配的设置",
		preview: "实时效果",
		previewHint: "使用静态数据或数据源示例数据。分页与续页效果请查看打印预览。",
		applied: "正在实时预览，确认后保存修改",
		undo: "撤销",
		redo: "重做",
		inherit: "跟随汇总行样式",
		customize: "独立设置",
		info: "基本信息",
		transform: "位置与变换",
		defaults: "恢复默认设置",
		save: "确认保存",
		fitPreview: "适应窗口",
		fitWidth: "适应画布宽度（{width} mm）",
		fitWidthHint: "左侧对齐页面内容区，并适应该区域的宽度。",
		sample: "示例数据",
		wireframe: "结构线框",
		previewMode: "预览模式",
		zoom: "预览缩放",
		highlightHint: "悬停或聚焦设置卡片，预览将标出受影响的区域。",
		cardsPreviewHint: "使用静态或示例数据；分页效果请查看打印预览。",
		transformKeywords: "位置 坐标 宽度 高度 旋转 透明度 适应画布",
		dimensions: "{width} × {height} mm",
		inheritBorders: "跟随表格"
	},
	tableWorkspace: {
		basic: "基础与布局",
		structure: "结构与尺寸",
		appearance: "外观样式",
		borderKeywords: "边框 外框 内线 网格线 全框线 仅横线 三线表 无边框",
		stripeKeywords: "斑马纹 隔行底色",
		keepRows: "跨页续排以整行为单位；放不下的行优先移到下一页。",
		emptyWord: "无",
		showPlaceholder: "显示“{placeholder}”",
		keepEmpty: "保持留空",
		borderPresets: "快捷边框预设",
		allEdges: "全部生效边线",
		outerEdges: "仅外框",
		innerEdges: "仅内部线",
		noInnerEdges: "无内部线",
		headerEdge: "表头分隔线",
		threeLine: "三线表",
		firstColumnRatio: "首列宽度占比",
		borderMode: "更多线条模式",
		borderTarget: "边线范围",
		header: "表头",
		summaryRow: "汇总行",
		size: "行与单元格尺寸"
	},
	exportProgressDialog: {
		exportTitle: "正在导出 {format}",
		completed: "文件已生成",
		minimize: "最小化",
		expand: "恢复窗口",
		pause: "暂停",
		resume: "继续",
		cancel: "取消导出",
		paused: "已暂停",
		prepare: "正在展开文档…",
		resources: "正在准备字体与图片…",
		render: "正在渲染页面",
		serialize: "正在生成文件…",
		pageProgress: "页面 {completed} / {total}",
		hint: "可最小化窗口继续编辑，任务结束后自动收起。"
	}
}, Yp = {
	penElement: {
		tool: "钢笔",
		path: "钢笔路径",
		stroke: "描边颜色",
		strokeWidth: "描边宽度",
		closed: "闭合路径",
		fill: "填充颜色",
		finish: "完成路径",
		cancel: "取消路径",
		removeAnchor: "删除最后一个锚点",
		finishEdit: "完成锚点拖动",
		cancelEdit: "取消锚点拖动",
		deleteAnchor: "删除选中锚点",
		openAnchorMinimum: "开放路径至少保留两个锚点。",
		closedAnchorMinimum: "闭合路径至少保留三个锚点。",
		editHelp: "单击路径添加锚点，选中锚点后按 Delete 或 Backspace 删除；拖动方形锚点或圆形控制柄调整曲线，Alt 拖动锚点拉出控制柄，Alt 拖动控制柄独立调整，双击锚点收回两侧控制柄，Esc 取消当前拖动或锚点选择。",
		help: "单击添加锚点，按住拖动创建曲线；点击起点闭合，双击或 Enter 完成，Backspace 回退，Esc 取消。"
	},
	barcodeElement: {
		code128Format: "CODE128（通用）",
		ean13Format: "EAN-13（商品码）",
		itf14Format: "ITF-14（物流码）",
		contentLabel: "编码内容",
		contentPlaceholder: "如 6901234567892，可绑定数据字段",
		formatLabel: "码制",
		displayValueLabel: "显示数值",
		valueFontSizeLabel: "数值字号",
		fontSizeUnit: "pt",
		quietZoneLabel: "静默区",
		distanceUnit: "mm",
		barcodeSection: "条形码",
		barColorLabel: "条形码颜色",
		transparentBackgroundHint: "清除颜色后背景透明",
		backgroundColorLabel: "背景色",
		colorSection: "颜色",
		invalidBarcode: "条形码内容无效",
		code39Format: "CODE39",
		ean8Format: "EAN-8",
		upcFormat: "UPC",
		itfFormat: "ITF",
		msiFormat: "MSI",
		pharmacodeFormat: "Pharmacode",
		codabarFormat: "Codabar"
	},
	ellipseElement: { displayName: "圆形" },
	imageElement: {
		sourceLabel: "图片来源",
		fitLabel: "填充方式",
		containOption: "完整显示",
		coverOption: "等比填满",
		stretchOption: "拉伸填满",
		imageSection: "图片"
	},
	lineElement: {
		colorLabel: "颜色",
		strokeWidthLabel: "线宽",
		distanceUnit: "mm",
		strokeStyleLabel: "线型",
		solidOption: "实线",
		dashedOption: "虚线",
		dottedOption: "点线",
		lineSection: "线条"
	},
	qrcodeElement: {
		lowCorrectionOption: "L（7%，容量大）",
		mediumCorrectionOption: "M（15%，常用）",
		highCorrectionOption: "H（30%，高容错）",
		contentLabel: "编码内容",
		contentPlaceholder: "URL 或任意文本，可绑定数据字段",
		correctionLevelLabel: "纠错级别",
		quietZoneLabel: "静默区",
		moduleUnit: "模块",
		qrCodeSection: "二维码",
		dotColorLabel: "码点颜色",
		backgroundColorLabel: "背景色",
		colorSection: "颜色",
		invalidContent: "二维码内容无效",
		quartileCorrectionOption: "Q（25%）",
		versionLabel: "码版本",
		versionHelp: "设为 0 时自动选择版本，也可指定 1 至 40。版本越高，可容纳的内容越多。",
		capacityHelp: "建议使用自动版本。指定版本容量不足时会自动提升，中文通常占用更多容量。",
		minimumVersionHelp: "当前内容在 {level} 纠错级别下至少需要版本 {version}。建议设为 0 自动选择，也可指定 {version} 至 40。容量不足时会自动提升版本。",
		boundCapacityHelp: "内容包含数据绑定，容量取决于实际数据。推荐码版本设为 0（自动）；固定版本需容纳绑定后的完整内容。",
		invalidVersion: "请输入整数版本：0 表示自动，1 至 40 表示指定版本。",
		emptyContent: "请输入编码内容。",
		capacityExceeded: "内容已超出当前纠错级别下版本 40 的容量，请缩短内容或降低纠错级别。",
		versionTooSmall: "当前码版本容量不足，请改为 0（自动）或至少 {version}。",
		versionAdjusted: "码版本 {previousVersion} 的容量不足，已自动调整为支持当前内容的最低版本 {version}。",
		logoHelp: "添加标志后，建议使用 H 纠错级别并保留足够的静默区。",
		logoSizeLabel: "标志大小",
		versionUnit: "版本",
		logoLabel: "标志图片",
		borderColorLabel: "外部边框颜色",
		borderWidthLabel: "外部边框宽度",
		borderUnit: "mm"
	},
	rectElement: {
		borderRadiusLabel: "圆角半径",
		distanceUnit: "mm",
		displayName: "矩形"
	},
	tableElement: {
		fixedRowsHelp: "开启后按指定行数分页；关闭后根据页面可用高度自动计算。",
		fixedRowsLabel: "固定每页行数",
		backgroundLabel: "表格背景",
		headerRowsLabel: "多级表头",
		positionModeLabel: "分页定位",
		positionFixedOption: "每页固定位置",
		positionFlowOption: "续页从顶部排列",
		mergeRulesLabel: "动态合并规则",
		mergeRuleTitle: "规则 {number}",
		mergeRuleColumns: "第 {columns} 列",
		mergeRuleNoColumns: "未选择列",
		mergeRuleSameValue: "按各列自身值",
		mergeGroupMode: "按指定分组字段",
		mergeGroupedBadge: "按分组：{fields}",
		mergeMode: "合并依据",
		mergeHelpLabel: "规则说明",
		mergeEmpty: "暂无动态合并规则",
		mergeAddFirst: "添加第一条规则",
		mergePickColumns: "选择要合并的列（可多选）",
		mergeNamedColumn: "第 {number} 列 · {name}",
		mergeMoveUp: "上移优先级",
		mergeMoveDown: "下移优先级",
		mergeSelfHelp: "各列分别判断是否合并：相邻行的值相同且非空时，纵向合并。",
		mergeRulesHint: "仅纵向合并相邻数据行，不影响表头。可为多列指定共同的分组字段；相邻行的分组字段均相同且非空时，分别合并所选列。未指定字段时，每列按自身值合并。列设置中的相同值合并只针对该列。",
		mergeFieldsLabel: "分组字段",
		mergeFieldsHelp: "相邻行的所有分组字段值均相同且非空时合并；未设置分组字段时，各列按自身相同且非空的值分别合并。",
		mergeFieldsWarning: "相邻行的所有分组字段值均相同且非空时，所选列将合并。合并后仅显示首行的值，不保留其他行的不同内容，也不计算合计值。",
		mergeFieldsPlaceholder: "字段路径，多个字段用逗号分隔",
		mergeColumnsLabel: "要合并的列",
		mergeFieldsOption: "字段组合",
		mergeAddLabel: "添加合并规则",
		mergeRemoveLabel: "删除合并规则",
		columnsLabel: "行与列",
		columnsBindingHint: "绑定数组后，表格按打印数据生成，各列从绑定字段取值。",
		tableSection: "表格",
		settingsBasicTab: "基本设置",
		dataPreviewLabel: "数据预览",
		dataPreviewUnbound: "请先绑定数组字段",
		dataPreviewEmpty: "暂无示例数据，请在数据源管理中添加。",
		nullTextLabel: "空值文本",
		nullTextPlaceholder: "单元格取值为空时显示",
		basicTab: "表体样式",
		tableStyleTab: "表格样式",
		followTableOption: "跟随表格",
		effectiveValue: "当前：{styleValue} {unit}",
		basicSection: "高度与行高",
		headerHeightSection: "表头高度",
		headerTextStyleSection: "背景与文字",
		headerLayoutSection: "对齐与间距",
		headerBordersSection: "表头边框",
		emptyValueSection: "空值处理",
		heightModeLabel: "高度模式",
		minRowHeightLabel: "最小行高",
		columnsTab: "表格结构",
		showHeaderLabel: "显示表头",
		headerTab: "表头样式",
		headerBackgroundLabel: "表头背景",
		headerTextColorLabel: "表头文字颜色",
		headerHeightModeLabel: "表头高度",
		autoOption: "自动",
		fixedOption: "固定",
		headerHeightLabel: "固定高度",
		headerBoldLabel: "加粗",
		headerNormalOption: "常规",
		headerAlignLabel: "水平对齐",
		headerFollowColumnOption: "跟随列",
		headerVAlignLabel: "垂直对齐",
		topAlignOption: "顶部",
		middleAlignOption: "居中",
		bottomAlignOption: "底部",
		headerPaddingLabel: "内边距",
		headerWrapLabel: "自动换行",
		bodyStyleSection: "表体文字样式",
		bodyAlignLabel: "水平对齐",
		bodyVAlignLabel: "垂直对齐",
		bodyBoldLabel: "加粗",
		bodyWrapLabel: "自动换行",
		followBodyAlignmentOption: "跟随表体",
		headerBottomBorderLabel: "表头底部边框",
		bordersLabel: "边框",
		fontFamilyLabel: "字体",
		fontSizeLabel: "字号",
		fontSizeUnit: "pt",
		textColorLabel: "文字颜色",
		borderColorLabel: "边框颜色",
		borderWidthLabel: "边框宽度",
		distanceUnit: "mm",
		cellPaddingLabel: "单元格内边距",
		stripedLabel: "隔行变色",
		stripeColorLabel: "隔行背景颜色",
		styleTab: "表格样式",
		styleSection: "样式",
		appearanceSection: "背景与边框",
		textStyleSection: "默认文字样式",
		cellStyleSection: "单元格样式",
		summaryStyleSection: "汇总行样式",
		summaryLayoutSection: "汇总行排版",
		summaryTab: "汇总行",
		headerPaginationSection: "表头分页",
		printTab: "打印与分页",
		crossPageLabel: "允许跨页",
		crossPageHelp: "仅在自动高度模式下生效。固定高度模式不跨页。",
		repeatHeaderLabel: "跨页重复表头",
		rowsPerPageLabel: "每页行数",
		rowsPerPageHint: "仅在固定行数模式下生效，取值为 1–500。",
		fillEmptyRowsLabel: "空白补行",
		fillEmptyRowsHelp: "数据行数少于每页设定行数时，自动添加空白行，使各页表格高度一致、底部对齐。",
		summaryEnabledLabel: "显示汇总行",
		summaryPositionLabel: "汇总位置",
		summaryTopOption: "表格顶部",
		summaryBottomOption: "表格底部",
		summaryScopeLabel: "显示页",
		summaryScopeEachPageOption: "每页",
		summaryScopeLastPageOption: "仅最后一页",
		summaryBoldLabel: "汇总行加粗",
		summaryColorLabel: "汇总文字颜色",
		summaryBackgroundLabel: "汇总背景颜色",
		summaryColumnsLabel: "汇总列配置",
		summaryDefaultLabel: "合计",
		defaultNameColumn: "名称",
		defaultQuantityColumn: "数量",
		defaultNotesColumn: "备注",
		sampleFirstRow: "示例数据 1",
		sampleSecondRow: "示例数据 2",
		rowsBindingFailed: "未找到表格绑定的数组「{bindingPath}」，已显示空数据。",
		rowsUnboundWarning: "表格未绑定数组，将使用静态数据打印。可在「表格结构」的「数据来源」中设置绑定。",
		fixedHeightWarning: "数据行较多，将压缩至固定高度。如需跨页或限制每页行数，请改用自动高度模式。",
		columnBindingFailed: "表格第 {rowNumber} 行未找到字段「{bindingPath}.{columnPath}」，已输出为空。",
		overflowSection: "明细超限附页",
		overflowEnabled: "启用附页",
		overflowIntroHint: "明细超过指定行数时，转到独立附页打印。",
		overflowHomeHint: "未超限时，原表格按当前设置输出。",
		overflowAllHint: "超限时，原页提示行撑满原明细区域，附页打印全部明细。",
		overflowRemainingHint: "超限时，原页保留前 {count} 行及提示，附页打印剩余明细。",
		overflowLayoutHint: "清单默认按布局自动分页，可在清单表格设置中调整样式、表头及分页。",
		overflowPaginationHint: "注意：已允许跨页，未超限也可能分页。",
		overflowFixedHeightHint: "注意：固定高度可能压缩行高；超限后保留原高度，内容过高时自动增高。",
		overflowRecommendedHint: "推荐：原单据需保持一页时，选自动高度、关闭允许跨页，并留足明细及提示行空间。",
		overflowThreshold: "行数上限",
		overflowMessage: "提示文字",
		overflowMessageAlign: "提示水平对齐",
		overflowMessageVAlign: "提示垂直对齐",
		overflowMessageDefault: "以明细为准",
		overflowScope: "附页内容",
		overflowAll: "全部明细",
		overflowRemaining: "仅超出部分",
		overflowLayout: "附页布局",
		overflowCapacityWarning: "原页面明细及提示行超出预留空间，请调整表格位置或行高，或关闭相关列的自动换行。",
		headerBordersLabel: "表头独立边框",
		summaryBordersSection: "汇总行边框",
		cellRenderFailed: "单元格 {cell} 已留空：{message}",
		moduleTooSmall: "实际码元宽度不足 {min} mm，请增大输出尺寸或缩短码值",
		mediaDoesNotFit: "单元格空间不足，请增大列宽或行高",
		cellTooTall: "内容高度超出单页可用空间",
		paginationFailed: "表格在单元格留空后仍无法安全分页，已跳过渲染。"
	},
	textWrap: {
		wrapModeLabel: "换行规则",
		overflowOption: "超宽时拆分（默认）",
		normalOption: "仅在自然断点换行",
		characterOption: "逐字符换行"
	},
	textElement: {
		lightWeightOption: "细体 300",
		normalWeightOption: "常规 400",
		mediumWeightOption: "中等 500",
		semiboldWeightOption: "半粗 600",
		boldWeightOption: "粗体 700",
		blackWeightOption: "特粗 900",
		contentLabel: "内容",
		contentPlaceholder: "输入文本，支持换行和 {'{'}{'{'} 数据字段 {'}'}{'}'} 绑定表达式",
		textSection: "文本",
		fontFamilyLabel: "字体",
		fontSizeLabel: "字号",
		fontSizeUnit: "pt",
		fontWeightLabel: "字重",
		italicLabel: "斜体",
		normalStyleOption: "常规",
		letterSpacingLabel: "字间距",
		lineHeightLabel: "行高倍数",
		horizontalAlignLabel: "水平对齐",
		leftAlignOption: "左",
		centerAlignOption: "居中",
		rightAlignOption: "右",
		justifyAlignOption: "两端对齐",
		verticalAlignLabel: "垂直对齐",
		topAlignOption: "顶部",
		bottomAlignOption: "底部",
		textColorLabel: "文字颜色",
		backgroundColorLabel: "背景色",
		decorationLabel: "装饰线",
		noDecorationOption: "无",
		underlineOption: "下划线",
		strikethroughOption: "删除线",
		alignmentAndColorSection: "对齐与颜色",
		paddingLabel: "内边距",
		distanceUnit: "mm",
		autoHeightHint: "编辑文本后，元素高度自动调整至适应内容",
		autoHeightLabel: "自动调整高度",
		layoutSection: "布局",
		defaultContent: "文本内容"
	},
	barcodePreview: { invalidBarcode: "条形码内容无效" },
	imagePreview: {
		loadFailed: "图片加载失败",
		missingSourceHint: "请在属性面板中添加图片"
	},
	shapeProps: {
		noFillHint: "清除颜色后不填充",
		fillLabel: "填充",
		borderColorLabel: "边框",
		borderWidthLabel: "边框宽度",
		distanceUnit: "mm",
		borderStyleLabel: "边框线型",
		solidOption: "实线",
		dashedOption: "虚线",
		dottedOption: "点线",
		styleSection: "样式"
	}
}, Xp = {
	htmlParser: {
		displayName: "网页打印（HTML）",
		emptyDocument: "导出失败：文档没有任何页面",
		emptyDocumentDetail: "文档没有任何页面，无法生成 HTML"
	},
	index: {
		htmlParserNotRegistered: "HTML 解析器未注册",
		pdfParserNotRegistered: "PDF 解析器未注册"
	},
	pdfParser: {
		displayName: "PDF 文档",
		emptyDocument: "导出失败：文档没有任何页面",
		emptyDocumentDetail: "文档没有任何页面，无法生成 PDF"
	},
	runtime: { cancelled: "渲染已取消" },
	types: { duplicateParser: "解析器 \"{parserId}\" 已注册" }
}, Zp = "zh-CN", Qp = /* @__PURE__ */ t({
	DEFAULT_LOCALE: () => Zp,
	defaultMessages: () => $p,
	i18n: () => em,
	trans: () => R
}), $p = {
	app: r,
	components: Kp,
	core: qp,
	designer: Jp,
	elements: Yp,
	parser: Xp
}, em = Np({
	fallbackLocale: Zp,
	fallbackWarn: !1,
	legacy: !1,
	locale: Zp,
	messages: { [Zp]: $p },
	missingWarn: !1
});
function R(e, t = {}, n) {
	return n === void 0 ? em.global.t(e, t) : em.global.t(e, t, n);
}
var tm = 96 / 25.4, nm = 25.4 / 72;
function rm(e, t = 1) {
	return e * tm * t;
}
function im(e, t = 1) {
	return e / (tm * t);
}
function am(e) {
	return e * nm;
}
function z(e) {
	return e / nm;
}
function om(e, t = 1) {
	return 96 / 72 * e * t;
}
function sm(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
function B(e, t = 2) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
var cm = [
	"nw",
	"n",
	"ne",
	"e",
	"se",
	"s",
	"sw",
	"w"
], lm = {
	e: {
		u: 1,
		v: 0
	},
	n: {
		u: 0,
		v: -1
	},
	ne: {
		u: 1,
		v: -1
	},
	nw: {
		u: -1,
		v: -1
	},
	s: {
		u: 0,
		v: 1
	},
	se: {
		u: 1,
		v: 1
	},
	sw: {
		u: -1,
		v: 1
	},
	w: {
		u: -1,
		v: 0
	}
};
function um(e, t) {
	return e.x < t.x + t.width && e.x + e.width > t.x && e.y < t.y + t.height && e.y + e.height > t.y;
}
function dm(e, t) {
	return t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height;
}
function fm(e) {
	return (e % 360 + 540) % 360 - 180;
}
function pm(e, t) {
	let n = t * Math.PI / 180, r = Math.abs(Math.cos(n)), i = Math.abs(Math.sin(n)), a = e.x + e.width / 2, o = e.y + e.height / 2, s = e.width / 2 * r + e.height / 2 * i, c = e.width / 2 * i + e.height / 2 * r;
	return {
		height: c * 2,
		width: s * 2,
		x: a - s,
		y: o - c
	};
}
function mm(e) {
	if (e.length === 0) return null;
	let t = 1e400, n = 1e400, r = -1e400, i = -1e400;
	for (let a of e) t = Math.min(t, a.x), n = Math.min(n, a.y), r = Math.max(r, a.x + a.width), i = Math.max(i, a.y + a.height);
	return {
		height: i - n,
		width: r - t,
		x: t,
		y: n
	};
}
function hm(e, t, n, r, i, a = {}) {
	let o = a.minWidth ?? a.minSize ?? 1, s = a.minHeight ?? a.minSize ?? 1, c = a.keepRatio ?? !1, l = t * Math.PI / 180, u = Math.cos(l), d = Math.sin(l), f = lm[n], p = r.x - i.x, m = r.y - i.y, h = p * u + m * d, g = -p * d + m * u, _ = e.width, v = e.height;
	if (f.u !== 0 && (_ = Math.max(o, e.width + f.u * h)), f.v !== 0 && (v = Math.max(s, e.height + f.v * g)), a.aspectRatio || c) {
		let t = a.aspectRatio ?? e.width / e.height, n = _ / e.width, r = v / e.height;
		f.v === 0 || f.u !== 0 && n >= r ? v = Math.max(s, _ / t) : _ = Math.max(o, v * t);
	}
	let y = -f.u * (e.width / 2), b = -f.v * (e.height / 2), x = e.x + e.width / 2, S = e.y + e.height / 2, C = x + y * u - b * d, w = S + y * d + b * u, T = f.u === 0 ? 0 : f.u * _ / 2, E = f.v === 0 ? 0 : f.v * v / 2, D = C + T * u - E * d, O = w + T * d + E * u;
	return {
		height: B(v),
		width: B(_),
		x: B(D - _ / 2),
		y: B(O - v / 2)
	};
}
function gm(e, t, n, r) {
	return {
		height: B(Math.max(1, e.height * r)),
		width: B(Math.max(1, e.width * n)),
		x: B(t.x + (e.x - t.x) * n),
		y: B(t.y + (e.y - t.y) * r)
	};
}
function _m(e) {
	if (e.length === 0) return {
		height: 1,
		width: 1,
		x: 0,
		y: 0
	};
	let t = 1e400, n = 1e400, r = -1e400, i = -1e400;
	for (let a of e) t = Math.min(t, a.x), n = Math.min(n, a.y), r = Math.max(r, a.x), i = Math.max(i, a.y);
	return {
		height: i - n,
		width: r - t,
		x: t,
		y: n
	};
}
function vm(e, t, n) {
	return e.map((e) => ({
		x: B(e.x + t),
		y: B(e.y + n)
	}));
}
function ym(e, t, n, r) {
	return e.map((e) => ({
		x: B(t.x + (e.x - t.x) * n),
		y: B(t.y + (e.y - t.y) * r)
	}));
}
function bm(e) {
	return {
		x: e.x + e.width / 2,
		y: e.y + e.height / 2
	};
}
function xm(e, t) {
	let n = t * Math.PI / 180, r = Math.cos(n), i = Math.sin(n);
	return {
		x: e.x * r - e.y * i,
		y: e.x * i + e.y * r
	};
}
function Sm(e) {
	if (e.length < 2) return 0;
	let t = e[0], n = e[e.length - 1];
	return fm(Math.atan2(n.y - t.y, n.x - t.x) * 180 / Math.PI);
}
function Cm(e) {
	if (e.length < 2) return 0;
	let t = e[0], n = e[e.length - 1];
	return Math.hypot(n.x - t.x, n.y - t.y);
}
var wm = .01;
function Tm(e, t, n, r) {
	let i = t, a = n(t), o = r && r(t) ? t : null, s = o ? a : 1e400;
	for (let e = -1; e <= 1; e += 1) for (let c = -1; c <= 1; c += 1) {
		let l = {
			x: B(t.x + e * wm),
			y: B(t.y + c * wm)
		}, u = n(l);
		u < a && (i = l, a = u), r && r(l) && u < s && (o = l, s = u);
	}
	return o ?? i;
}
function Em(e, t, n, r) {
	let i = fm(n);
	return Tm(e, t, (t) => {
		let n = Sm([e, t]);
		return Math.abs(fm(n - i));
	}, r);
}
function Dm(e, t, n, r) {
	return Tm(e, t, (t) => Math.abs(Math.hypot(t.x - e.x, t.y - e.y) - n), r);
}
function Om(e, t, n) {
	let r = t * Math.PI / 180;
	return {
		x: B(e.x + Math.cos(r) * n),
		y: B(e.y + Math.sin(r) * n)
	};
}
function km(e, t, n) {
	let r = B(Sm([e, t]));
	return Dm(e, Om(e, r, n), n, (t) => B(fm(Sm([e, t])), 2) === B(fm(r), 2));
}
function Am(e, t, n) {
	let r = B(Cm([e, t]));
	return Em(e, Om(e, n, r), n, (t) => B(Math.hypot(t.x - e.x, t.y - e.y), 2) === r);
}
function jm(e, t, n = 45) {
	let r = t.x - e.x, i = t.y - e.y;
	if (r === 0 && i === 0) return {
		x: t.x,
		y: t.y
	};
	let a = Math.hypot(r, i), o = n * Math.PI / 180, s = Math.round(Math.atan2(i, r) / o) * o;
	return {
		x: B(e.x + Math.cos(s) * a),
		y: B(e.y + Math.sin(s) * a)
	};
}
function Mm(e, t, n) {
	let r = Math.abs(t.x - e.x);
	return Math.abs(t.y - e.y) <= n ? {
		x: t.x,
		y: e.y
	} : r <= n ? {
		x: e.x,
		y: t.y
	} : t;
}
function Nm(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i;
	if (a === 0) return Math.hypot(e.x - t.x, e.y - t.y);
	let o = sm(((e.x - t.x) * r + (e.y - t.y) * i) / a, 0, 1);
	return Math.hypot(e.x - (t.x + o * r), e.y - (t.y + o * i));
}
function Pm(e, t, n) {
	let r = (e) => dm(n, e);
	if (r(e) || r(t)) return !0;
	let i = [
		[{
			x: n.x,
			y: n.y
		}, {
			x: n.x + n.width,
			y: n.y
		}],
		[{
			x: n.x + n.width,
			y: n.y
		}, {
			x: n.x + n.width,
			y: n.y + n.height
		}],
		[{
			x: n.x + n.width,
			y: n.y + n.height
		}, {
			x: n.x,
			y: n.y + n.height
		}],
		[{
			x: n.x,
			y: n.y + n.height
		}, {
			x: n.x,
			y: n.y
		}]
	];
	for (let [n, r] of i) if (Fm(e, t, n, r)) return !0;
	return !1;
}
function Fm(e, t, n, r) {
	let i = Im(n, r, e), a = Im(n, r, t), o = Im(e, t, n), s = Im(e, t, r);
	return (i > 0 && a < 0 || i < 0 && a > 0) && (o > 0 && s < 0 || o < 0 && s > 0);
}
function Im(e, t, n) {
	return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
}
function Lm(e, t) {
	if (e.length === 0) return !1;
	if (e.length === 1) return dm(t, e[0]);
	for (let n = 0; n < e.length - 1; n += 1) if (Pm(e[n], e[n + 1], t)) return !0;
	return !1;
}
function Rm(e) {
	return {
		height: e.height,
		rotation: e.rotation,
		width: e.width,
		x: e.x,
		y: e.y,
		...e.points ? { points: e.points.map((e) => ({
			x: e.x,
			y: e.y
		})) } : {}
	};
}
function zm(e) {
	return Array.isArray(e.points) && e.points.length > 0;
}
function Bm(e, t) {
	let n = _m(t);
	return {
		height: B(Math.max(n.height, 0)),
		points: t.map((e) => ({
			x: B(e.x),
			y: B(e.y)
		})),
		rotation: 0,
		width: B(Math.max(n.width, 0)),
		x: B(n.x),
		y: B(n.y)
	};
}
function Vm(e, t, n) {
	return zm(e) ? Bm(e, vm(e.points, t, n)) : {
		x: B(e.x + t),
		y: B(e.y + n)
	};
}
function Hm(e, t, n, r, i = 1) {
	if (zm(e)) return Bm(e, ym(e.points, t, n, r));
	let a = gm({
		height: e.height,
		width: e.width,
		x: e.x,
		y: e.y
	}, t, n, r);
	return {
		height: Math.max(i, a.height),
		width: Math.max(i, a.width),
		x: a.x,
		y: a.y
	};
}
var Um = /* @__PURE__ */ t({
	DesignerException: () => Wm,
	describeError: () => Km,
	isDesignerException: () => Gm
}), Wm = class extends Error {
	code;
	userMessage;
	constructor(e, t = {}) {
		super(t.detail ?? e, { cause: t.cause }), this.name = "DesignerException", this.userMessage = e, t.code !== void 0 && (this.code = t.code);
	}
};
function Gm(e) {
	return e instanceof Wm;
}
function Km(e) {
	return e instanceof Error ? e.message : String(e);
}
function qm(e, t) {
	return R("core.pageExtensions.elementFailed", {
		elementName: e.name || e.id,
		message: t instanceof Error && t.cause ? Km(t) + " · " + Km(t.cause) : Km(t)
	});
}
function Jm(e, t, n) {
	let r = qm(e, t);
	n ? n(r) : console.warn(r);
}
async function Ym(e) {
	await e?.();
}
async function Xm(e) {
	e?.throwIfAborted();
	let t = globalThis.scheduler;
	t?.yield ? await t.yield() : await new Promise((e) => setTimeout(e, 0)), e?.throwIfAborted();
}
function Zm(e) {
	let t = e.next();
	for (; !t.done;) t = e.next();
	return t.value;
}
async function Qm(e) {
	let t = globalThis.scheduler, n = () => e?.throwIfAborted();
	t?.postTask ? await t.postTask(n, {
		priority: "background",
		signal: e
	}) : (await new Promise((e) => setTimeout(e, 0)), n());
}
async function $m(e, t) {
	let n = performance.now() + 8;
	try {
		for (;;) {
			t?.throwIfAborted();
			let r = e.next();
			if (r.done) return r.value;
			performance.now() >= n && (await Qm(t), n = performance.now() + 8);
		}
	} finally {
		e.return(void 0);
	}
}
function eh(e, t) {
	return t?.throwIfAborted(), new Promise((n, r) => {
		let i = e.requestAnimationFrame(() => {
			i = e.requestAnimationFrame(s);
		}), a = e.setTimeout(s, 100);
		function o() {
			e.cancelAnimationFrame(i), e.clearTimeout(a), t?.removeEventListener("abort", c);
		}
		function s() {
			o(), n();
		}
		function c() {
			o(), r(t?.reason);
		}
		t?.addEventListener("abort", c, { once: !0 });
	});
}
function th(e, t, n) {
	try {
		return e();
	} catch (e) {
		return t(e), n(e);
	}
}
var nh = Symbol("skip-element");
function rh(e, t = {}) {
	let n = {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t)
	};
	for (let e of Object.values(n)) e.configurable = !0, "value" in e && (e.writable = !0);
	return Object.defineProperties({}, n);
}
var ih = class {
	listeners = /* @__PURE__ */ new Set();
	registrations = /* @__PURE__ */ new Map();
	toolEnablers = /* @__PURE__ */ new Map();
	enableTool(e) {
		if (!this.get(e)) return () => {};
		let t = this.toolEnablers.get(e) ?? 0;
		this.toolEnablers.set(e, t + 1), t === 0 && this.get(e)?.toolEnabled === !1 && this.notify();
		let n = !1;
		return () => {
			if (n) return;
			n = !0;
			let t = this.toolEnablers.get(e) ?? 0;
			t > 1 ? this.toolEnablers.set(e, t - 1) : (this.toolEnablers.delete(e), this.get(e)?.toolEnabled === !1 && this.notify());
		};
	}
	get(e) {
		return this.registrations.get(e)?.definition;
	}
	getCreatable(e) {
		let t = this.get(e);
		if (t && this.isCreatable(t)) return t;
	}
	list() {
		return [...this.registrations.values()].map((e) => e.definition).sort((e, t) => e.order === t.order ? e.type.localeCompare(t.type) : e.order - t.order);
	}
	listCreatable() {
		return this.list().filter((e) => this.isCreatable(e));
	}
	register(e) {
		this.addRegistration(e, !1);
	}
	registerScoped(e, t = !1) {
		let { type: n } = e, r = this.addRegistration(e, t);
		return () => {
			let e = this.registrations.get(n);
			if (e === r) r.previous ? this.registrations.set(n, r.previous) : this.registrations.delete(n), this.notify();
			else {
				for (; e?.previous && e.previous !== r;) e = e.previous;
				e?.previous === r && (e.previous = r.previous);
			}
		};
	}
	subscribe(e) {
		return this.listeners.add(e), () => {
			this.listeners.delete(e);
		};
	}
	toolItems() {
		return this.listCreatable().map((e) => ({
			icon: e.icon,
			get label() {
				return e.label;
			},
			shortcut: e.shortcut,
			type: e.type
		}));
	}
	unregister(e) {
		let t = this.registrations.delete(e);
		return t && this.notify(), t;
	}
	addRegistration(e, t) {
		let n = this.registrations.get(e.type);
		if (n && !t) throw Error(R("core.elementRegistry.duplicateElementType", { elementType: e.type }));
		let r = {
			definition: e,
			previous: n
		};
		return this.registrations.set(e.type, r), this.notify(), r;
	}
	isCreatable(e) {
		return e.toolEnabled !== !1 || this.toolEnablers.has(e.type);
	}
	notify() {
		for (let e of this.listeners) e();
	}
}, ah = new ih();
function oh(e) {
	return e;
}
function sh(e) {
	return e?.elements ?? ah;
}
function ch(e, t, n = ah) {
	let r = n.get(e.type)?.pointBased;
	return r?.hitTest && Array.isArray(e.points) ? r.hitTest({
		node: e,
		point: t,
		points: e.points
	}) : dm(pm({
		height: e.height,
		width: e.width,
		x: e.x,
		y: e.y
	}, e.rotation), t);
}
function lh(e, t) {
	return Zm(uh(e, t, !1));
}
function* uh(e, t, n) {
	let r = e.get(t.node.type);
	if (!t.node.visible || !r?.paginate) return null;
	let i = (e) => {
		t.warnings.add(qm(t.node, e));
	};
	try {
		return r.canPaginate?.(t.node) === !1 ? null : n && r.paginatePreview ? yield* r.paginatePreview(t) : r.paginate(t);
	} catch (e) {
		return i(e), r.recoverPagination ? th(() => r.recoverPagination?.(t, e), i, () => nh) : nh;
	}
}
var dh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	function t(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	e.default = function e(n, r) {
		t(this, e), this.data = n, this.text = r.text || n, this.options = r;
	};
})), fh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.CODE39 = void 0;
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(dh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var s = function(e) {
		o(n, e);
		function n(e, t) {
			return i(this, n), e = e.toUpperCase(), t.mod43 && (e += f(m(e))), a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e, t));
		}
		return t(n, [{
			key: "encode",
			value: function() {
				for (var e = u("*"), t = 0; t < this.data.length; t++) e += u(this.data[t]) + "0";
				return e += u("*"), {
					data: e,
					text: this.text
				};
			}
		}, {
			key: "valid",
			value: function() {
				return this.data.search(/^[0-9A-Z\-\.\ \$\/\+\%]+$/) !== -1;
			}
		}]), n;
	}(n.default), c = /* @__PURE__ */ "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%*".split(""), l = [
		20957,
		29783,
		23639,
		30485,
		20951,
		29813,
		23669,
		20855,
		29789,
		23645,
		29975,
		23831,
		30533,
		22295,
		30149,
		24005,
		21623,
		29981,
		23837,
		22301,
		30023,
		23879,
		30545,
		22343,
		30161,
		24017,
		21959,
		30065,
		23921,
		22385,
		29015,
		18263,
		29141,
		17879,
		29045,
		18293,
		17783,
		29021,
		18269,
		17477,
		17489,
		17681,
		20753,
		35770
	];
	function u(e) {
		return d(p(e));
	}
	function d(e) {
		return l[e].toString(2);
	}
	function f(e) {
		return c[e];
	}
	function p(e) {
		return c.indexOf(e);
	}
	function m(e) {
		for (var t = 0, n = 0; n < e.length; n++) t += p(e[n]);
		return t %= 43, t;
	}
	e.CODE39 = s;
})), ph = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t;
	function n(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}
	var r = e.SET_A = 0, i = e.SET_B = 1, a = e.SET_C = 2;
	e.SHIFT = 98;
	var o = e.START_A = 103, s = e.START_B = 104, c = e.START_C = 105;
	e.MODULO = 103, e.STOP = 106, e.FNC1 = 207, e.SET_BY_CODE = (t = {}, n(t, o, r), n(t, s, i), n(t, c, a), t), e.SWAP = {
		101: r,
		100: i,
		99: a
	}, e.A_START_CHAR = "Ð", e.B_START_CHAR = "Ñ", e.C_START_CHAR = "Ò", e.A_CHARS = "[\0-_È-Ï]", e.B_CHARS = "[ -È-Ï]", e.C_CHARS = "(Ï*[0-9]{2}Ï*)", e.BARS = [
		0x2904e8b0c,
		0x28fb77b2c,
		0x28fb7774e,
		10010011e3,
		0x254a47ecc,
		0x2541b2a8c,
		10011001e3,
		0x254b3bd24,
		0x2541cad44,
		11001001e3,
		0x28fb5f0a4,
		0x28fa83504,
		0x25a9a86dc,
		0x254b3e81c,
		0x254b3c116,
		0x25aa9a20c,
		0x254b547ac,
		0x254b543ce,
		0x28fb79dfa,
		0x28fb61b9c,
		0x28fb5f496,
		0x290500dc4,
		0x28fb79e54,
		0x295ad5c36,
		0x295abd58c,
		0x2959e19ec,
		0x2959e160e,
		0x295ad5844,
		0x2959e3d14,
		0x2959e3cba,
		11011011e3,
		0x2904e872e,
		0x28fa85c1e,
		10100011e3,
		10001011e3,
		0x2541b26ae,
		10110001e3,
		10001101e3,
		0x2541cacea,
		11010001e3,
		11000101e3,
		0x28fa834aa,
		10110111e3,
		0x25a9a5fd6,
		0x2541cb136,
		10111011e3,
		0x25aa99e2e,
		0x2541cd45e,
		0x295ad7f5e,
		0x2903f48d6,
		0x28fa838f6,
		11011101e3,
		0x290500d6a,
		0x2905011b6,
		11101011e3,
		0x295abd1ae,
		0x2959cb67e,
		11101101e3,
		0x295ad57ea,
		0x2959cba02,
		0x295ad82e2,
		0x28fb5f04a,
		0x296352972,
		1010011e4,
		0x25a01c94c,
		1001011e4,
		0x254a47aee,
		0x2540d6eec,
		0x2540d6b0e,
		1011001e4,
		0x25a9a5be4,
		1001101e4,
		0x254b3bcca,
		0x2540d9214,
		0x2540d91ba,
		0x28fa6d51a,
		1100101e4,
		0x29636d722,
		0x28fa6d574,
		0x2541cd7e2,
		0x25a0376fc,
		0x254a62c7c,
		0x254a4a5e6,
		0x25aab24c4,
		0x254b56ad4,
		0x254b56a7a,
		0x29636ac84,
		0x296354cf4,
		0x296354c9a,
		0x2904eb226,
		0x2905034de,
		0x29636d39e,
		10101111e3,
		0x25a01f066,
		0x2541b51a6,
		10111101e3,
		0x25aab246a,
		11110101e3,
		0x29636ac2a,
		0x25aa9c926,
		0x25aab28b6,
		0x295abfca6,
		0x29636b076,
		0x2903f44e4,
		1101001e4,
		0x2903f6fdc,
		0x1001dc55b53
	];
})), mh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = i(dh()), r = ph();
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		s(n, e);
		function n(e, t) {
			a(this, n);
			var r = o(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e.substring(1), t));
			return r.bytes = e.split("").map(function(e) {
				return e.charCodeAt(0);
			}), r;
		}
		return t(n, [
			{
				key: "valid",
				value: function() {
					return /^[\x00-\x7F\xC8-\xD3]+$/.test(this.data);
				}
			},
			{
				key: "encode",
				value: function() {
					var e = this.bytes, t = e.shift() - 105, i = r.SET_BY_CODE[t];
					if (i === void 0) throw RangeError("The encoding does not start with a start character.");
					this.shouldEncodeAsEan128() === !0 && e.unshift(r.FNC1);
					var a = n.next(e, 1, i);
					return {
						text: this.text === this.data ? this.text.replace(/[^\x20-\x7E]/g, "") : this.text,
						data: n.getBar(t) + a.result + n.getBar((a.checksum + t) % r.MODULO) + n.getBar(r.STOP)
					};
				}
			},
			{
				key: "shouldEncodeAsEan128",
				value: function() {
					var e = this.options.ean128 || !1;
					return typeof e == "string" && (e = e.toLowerCase() === "true"), e;
				}
			}
		], [
			{
				key: "getBar",
				value: function(e) {
					return r.BARS[e] ? r.BARS[e].toString() : "";
				}
			},
			{
				key: "correctIndex",
				value: function(e, t) {
					if (t === r.SET_A) {
						var n = e.shift();
						return n < 32 ? n + 64 : n - 32;
					}
					return t === r.SET_B ? e.shift() - 32 : (e.shift() - 48) * 10 + e.shift() - 48;
				}
			},
			{
				key: "next",
				value: function(e, t, i) {
					if (!e.length) return {
						result: "",
						checksum: 0
					};
					var a = void 0, o = void 0;
					if (e[0] >= 200) {
						o = e.shift() - 105;
						var s = r.SWAP[o];
						s === void 0 ? ((i === r.SET_A || i === r.SET_B) && o === r.SHIFT && (e[0] = i === r.SET_A ? e[0] > 95 ? e[0] - 96 : e[0] : e[0] < 32 ? e[0] + 96 : e[0]), a = n.next(e, t + 1, i)) : a = n.next(e, t + 1, s);
					} else o = n.correctIndex(e, i), a = n.next(e, t + 1, i);
					var c = n.getBar(o), l = o * t;
					return {
						result: c + a.result,
						checksum: l + a.checksum
					};
				}
			}
		]), n;
	}(n.default);
})), hh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = ph(), n = function(e) {
		return e.match(RegExp("^" + t.A_CHARS + "*"))[0].length;
	}, r = function(e) {
		return e.match(RegExp("^" + t.B_CHARS + "*"))[0].length;
	}, i = function(e) {
		return e.match(RegExp("^" + t.C_CHARS + "*"))[0];
	};
	function a(e, n) {
		var r = n ? t.A_CHARS : t.B_CHARS, i = e.match(RegExp("^(" + r + "+?)(([0-9]{2}){2,})([^0-9]|$)"));
		if (i) return i[1] + "Ì" + o(e.substring(i[1].length));
		var s = e.match(RegExp("^" + r + "+"))[0];
		return s.length === e.length ? e : s + String.fromCharCode(n ? 205 : 206) + a(e.substring(s.length), !n);
	}
	function o(e) {
		var t = i(e), o = t.length;
		if (o === e.length) return e;
		e = e.substring(o);
		var s = n(e) >= r(e);
		return t + String.fromCharCode(s ? 206 : 205) + a(e, s);
	}
	e.default = function(e) {
		var s = void 0;
		if (i(e).length >= 2) s = t.C_START_CHAR + o(e);
		else {
			var c = n(e) > r(e);
			s = (c ? t.A_START_CHAR : t.B_START_CHAR) + a(e, c);
		}
		return s.replace(/[\xCD\xCE]([^])[\xCD\xCE]/, function(e, t) {
			return "Ë" + t;
		});
	};
})), gh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = r(mh()), n = r(hh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		o(t, e);
		function t(e, r) {
			if (i(this, t), /^[\x00-\x7F\xC8-\xD3]+$/.test(e)) var o = a(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, (0, n.default)(e), r));
			else var o = a(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e, r));
			return a(o);
		}
		return t;
	}(t.default);
})), _h = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = i(mh()), r = ph();
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		s(n, e);
		function n(e, t) {
			return a(this, n), o(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, r.A_START_CHAR + e, t));
		}
		return t(n, [{
			key: "valid",
			value: function() {
				return RegExp("^" + r.A_CHARS + "+$").test(this.data);
			}
		}]), n;
	}(n.default);
})), vh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = i(mh()), r = ph();
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		s(n, e);
		function n(e, t) {
			return a(this, n), o(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, r.B_START_CHAR + e, t));
		}
		return t(n, [{
			key: "valid",
			value: function() {
				return RegExp("^" + r.B_CHARS + "+$").test(this.data);
			}
		}]), n;
	}(n.default);
})), yh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = i(mh()), r = ph();
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		s(n, e);
		function n(e, t) {
			return a(this, n), o(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, r.C_START_CHAR + e, t));
		}
		return t(n, [{
			key: "valid",
			value: function() {
				return RegExp("^" + r.C_CHARS + "+$").test(this.data);
			}
		}]), n;
	}(n.default);
})), bh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.CODE128C = e.CODE128B = e.CODE128A = e.CODE128 = void 0;
	var t = a(gh()), n = a(_h()), r = a(vh()), i = a(yh());
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.CODE128 = t.default, e.CODE128A = n.default, e.CODE128B = r.default, e.CODE128C = i.default;
})), xh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.SIDE_BIN = "101", e.MIDDLE_BIN = "01010", e.BINARIES = {
		L: [
			"0001101",
			"0011001",
			"0010011",
			"0111101",
			"0100011",
			"0110001",
			"0101111",
			"0111011",
			"0110111",
			"0001011"
		],
		G: [
			"0100111",
			"0110011",
			"0011011",
			"0100001",
			"0011101",
			"0111001",
			"0000101",
			"0010001",
			"0001001",
			"0010111"
		],
		R: [
			"1110010",
			"1100110",
			"1101100",
			"1000010",
			"1011100",
			"1001110",
			"1010000",
			"1000100",
			"1001000",
			"1110100"
		],
		O: [
			"0001101",
			"0011001",
			"0010011",
			"0111101",
			"0100011",
			"0110001",
			"0101111",
			"0111011",
			"0110111",
			"0001011"
		],
		E: [
			"0100111",
			"0110011",
			"0011011",
			"0100001",
			"0011101",
			"0111001",
			"0000101",
			"0010001",
			"0001001",
			"0010111"
		]
	}, e.EAN2_STRUCTURE = [
		"LL",
		"LG",
		"GL",
		"GG"
	], e.EAN5_STRUCTURE = [
		"GGLLL",
		"GLGLL",
		"GLLGL",
		"GLLLG",
		"LGGLL",
		"LLGGL",
		"LLLGG",
		"LGLGL",
		"LGLLG",
		"LLGLG"
	], e.EAN13_STRUCTURE = [
		"LLLLLL",
		"LLGLGG",
		"LLGGLG",
		"LLGGGL",
		"LGLLGG",
		"LGGLLG",
		"LGGGLL",
		"LGLGLG",
		"LGLGGL",
		"LGGLGL"
	];
})), Sh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = xh();
	e.default = function(e, n, r) {
		var i = e.split("").map(function(e, r) {
			return t.BINARIES[n[r]];
		}).map(function(t, n) {
			return t ? t[e[n]] : "";
		});
		if (r) {
			var a = e.length - 1;
			i = i.map(function(e, t) {
				return t < a ? e + r : e;
			});
		}
		return i.join("");
	};
})), Ch = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = xh(), r = a(Sh()), i = a(dh());
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function o(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function s(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function c(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		c(i, e);
		function i(e, t) {
			o(this, i);
			var n = s(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this, e, t));
			return n.fontSize = !t.flat && t.fontSize > t.width * 10 ? t.width * 10 : t.fontSize, n.guardHeight = t.height + n.fontSize / 2 + t.textMargin, n;
		}
		return t(i, [
			{
				key: "encode",
				value: function() {
					return this.options.flat ? this.encodeFlat() : this.encodeGuarded();
				}
			},
			{
				key: "leftText",
				value: function(e, t) {
					return this.text.substr(e, t);
				}
			},
			{
				key: "leftEncode",
				value: function(e, t) {
					return (0, r.default)(e, t);
				}
			},
			{
				key: "rightText",
				value: function(e, t) {
					return this.text.substr(e, t);
				}
			},
			{
				key: "rightEncode",
				value: function(e, t) {
					return (0, r.default)(e, t);
				}
			},
			{
				key: "encodeGuarded",
				value: function() {
					var e = { fontSize: this.fontSize }, t = { height: this.guardHeight };
					return [
						{
							data: n.SIDE_BIN,
							options: t
						},
						{
							data: this.leftEncode(),
							text: this.leftText(),
							options: e
						},
						{
							data: n.MIDDLE_BIN,
							options: t
						},
						{
							data: this.rightEncode(),
							text: this.rightText(),
							options: e
						},
						{
							data: n.SIDE_BIN,
							options: t
						}
					];
				}
			},
			{
				key: "encodeFlat",
				value: function() {
					return {
						data: [
							n.SIDE_BIN,
							this.leftEncode(),
							n.MIDDLE_BIN,
							this.rightEncode(),
							n.SIDE_BIN
						].join(""),
						text: this.text
					};
				}
			}
		]), i;
	}(i.default);
})), wh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = function e(t, n, r) {
		t === null && (t = Function.prototype);
		var i = Object.getOwnPropertyDescriptor(t, n);
		if (i === void 0) {
			var a = Object.getPrototypeOf(t);
			return a === null ? void 0 : e(a, n, r);
		}
		if ("value" in i) return i.value;
		var o = i.get;
		return o === void 0 ? void 0 : o.call(r);
	}, r = xh(), i = a(Ch());
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function o(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function s(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function c(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var l = function(e) {
		return (10 - e.substr(0, 12).split("").map(function(e) {
			return +e;
		}).reduce(function(e, t, n) {
			return n % 2 ? e + t * 3 : e + t;
		}, 0) % 10) % 10;
	};
	e.default = function(e) {
		c(i, e);
		function i(e, t) {
			o(this, i), e.search(/^[0-9]{12}$/) !== -1 && (e += l(e));
			var n = s(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this, e, t));
			return n.lastChar = t.lastChar, n;
		}
		return t(i, [
			{
				key: "valid",
				value: function() {
					return this.data.search(/^[0-9]{13}$/) !== -1 && +this.data[12] === l(this.data);
				}
			},
			{
				key: "leftText",
				value: function() {
					return n(i.prototype.__proto__ || Object.getPrototypeOf(i.prototype), "leftText", this).call(this, 1, 6);
				}
			},
			{
				key: "leftEncode",
				value: function() {
					var e = this.data.substr(1, 6), t = r.EAN13_STRUCTURE[this.data[0]];
					return n(i.prototype.__proto__ || Object.getPrototypeOf(i.prototype), "leftEncode", this).call(this, e, t);
				}
			},
			{
				key: "rightText",
				value: function() {
					return n(i.prototype.__proto__ || Object.getPrototypeOf(i.prototype), "rightText", this).call(this, 7, 6);
				}
			},
			{
				key: "rightEncode",
				value: function() {
					var e = this.data.substr(7, 6);
					return n(i.prototype.__proto__ || Object.getPrototypeOf(i.prototype), "rightEncode", this).call(this, e, "RRRRRR");
				}
			},
			{
				key: "encodeGuarded",
				value: function() {
					var e = n(i.prototype.__proto__ || Object.getPrototypeOf(i.prototype), "encodeGuarded", this).call(this);
					return this.options.displayValue && (e.unshift({
						data: "000000000000",
						text: this.text.substr(0, 1),
						options: {
							textAlign: "left",
							fontSize: this.fontSize
						}
					}), this.options.lastChar && (e.push({ data: "00" }), e.push({
						data: "00000",
						text: this.options.lastChar,
						options: { fontSize: this.fontSize }
					}))), e;
				}
			}
		]), i;
	}(i.default);
})), Th = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = function e(t, n, r) {
		t === null && (t = Function.prototype);
		var i = Object.getOwnPropertyDescriptor(t, n);
		if (i === void 0) {
			var a = Object.getPrototypeOf(t);
			return a === null ? void 0 : e(a, n, r);
		}
		if ("value" in i) return i.value;
		var o = i.get;
		return o === void 0 ? void 0 : o.call(r);
	}, r = i(Ch());
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var c = function(e) {
		return (10 - e.substr(0, 7).split("").map(function(e) {
			return +e;
		}).reduce(function(e, t, n) {
			return n % 2 ? e + t : e + t * 3;
		}, 0) % 10) % 10;
	};
	e.default = function(e) {
		s(r, e);
		function r(e, t) {
			return a(this, r), e.search(/^[0-9]{7}$/) !== -1 && (e += c(e)), o(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this, e, t));
		}
		return t(r, [
			{
				key: "valid",
				value: function() {
					return this.data.search(/^[0-9]{8}$/) !== -1 && +this.data[7] === c(this.data);
				}
			},
			{
				key: "leftText",
				value: function() {
					return n(r.prototype.__proto__ || Object.getPrototypeOf(r.prototype), "leftText", this).call(this, 0, 4);
				}
			},
			{
				key: "leftEncode",
				value: function() {
					var e = this.data.substr(0, 4);
					return n(r.prototype.__proto__ || Object.getPrototypeOf(r.prototype), "leftEncode", this).call(this, e, "LLLL");
				}
			},
			{
				key: "rightText",
				value: function() {
					return n(r.prototype.__proto__ || Object.getPrototypeOf(r.prototype), "rightText", this).call(this, 4, 4);
				}
			},
			{
				key: "rightEncode",
				value: function() {
					var e = this.data.substr(4, 4);
					return n(r.prototype.__proto__ || Object.getPrototypeOf(r.prototype), "rightEncode", this).call(this, e, "RRRR");
				}
			}
		]), r;
	}(r.default);
})), Eh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = xh(), r = a(Sh()), i = a(dh());
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function o(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function s(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function c(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var l = function(e) {
		return e.split("").map(function(e) {
			return +e;
		}).reduce(function(e, t, n) {
			return n % 2 ? e + t * 9 : e + t * 3;
		}, 0) % 10;
	};
	e.default = function(e) {
		c(i, e);
		function i(e, t) {
			return o(this, i), s(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this, e, t));
		}
		return t(i, [{
			key: "valid",
			value: function() {
				return this.data.search(/^[0-9]{5}$/) !== -1;
			}
		}, {
			key: "encode",
			value: function() {
				var e = n.EAN5_STRUCTURE[l(this.data)];
				return {
					data: "1011" + (0, r.default)(this.data, e, "01"),
					text: this.text
				};
			}
		}]), i;
	}(i.default);
})), Dh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = xh(), r = a(Sh()), i = a(dh());
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function o(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function s(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function c(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		c(i, e);
		function i(e, t) {
			return o(this, i), s(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this, e, t));
		}
		return t(i, [{
			key: "valid",
			value: function() {
				return this.data.search(/^[0-9]{2}$/) !== -1;
			}
		}, {
			key: "encode",
			value: function() {
				var e = n.EAN2_STRUCTURE[parseInt(this.data) % 4];
				return {
					data: "1011" + (0, r.default)(this.data, e, "01"),
					text: this.text
				};
			}
		}]), i;
	}(i.default);
})), Oh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}();
	e.checksum = l;
	var n = i(Sh()), r = i(dh());
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var c = function(e) {
		s(r, e);
		function r(e, t) {
			a(this, r), e.search(/^[0-9]{11}$/) !== -1 && (e += l(e));
			var n = o(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this, e, t));
			return n.displayValue = t.displayValue, n.fontSize = t.fontSize > t.width * 10 ? t.width * 10 : t.fontSize, n.guardHeight = t.height + n.fontSize / 2 + t.textMargin, n;
		}
		return t(r, [
			{
				key: "valid",
				value: function() {
					return this.data.search(/^[0-9]{12}$/) !== -1 && this.data[11] == l(this.data);
				}
			},
			{
				key: "encode",
				value: function() {
					return this.options.flat ? this.flatEncoding() : this.guardedEncoding();
				}
			},
			{
				key: "flatEncoding",
				value: function() {
					var e = "";
					return e += "101", e += (0, n.default)(this.data.substr(0, 6), "LLLLLL"), e += "01010", e += (0, n.default)(this.data.substr(6, 6), "RRRRRR"), e += "101", {
						data: e,
						text: this.text
					};
				}
			},
			{
				key: "guardedEncoding",
				value: function() {
					var e = [];
					return this.displayValue && e.push({
						data: "00000000",
						text: this.text.substr(0, 1),
						options: {
							textAlign: "left",
							fontSize: this.fontSize
						}
					}), e.push({
						data: "101" + (0, n.default)(this.data[0], "L"),
						options: { height: this.guardHeight }
					}), e.push({
						data: (0, n.default)(this.data.substr(1, 5), "LLLLL"),
						text: this.text.substr(1, 5),
						options: { fontSize: this.fontSize }
					}), e.push({
						data: "01010",
						options: { height: this.guardHeight }
					}), e.push({
						data: (0, n.default)(this.data.substr(6, 5), "RRRRR"),
						text: this.text.substr(6, 5),
						options: { fontSize: this.fontSize }
					}), e.push({
						data: (0, n.default)(this.data[11], "R") + "101",
						options: { height: this.guardHeight }
					}), this.displayValue && e.push({
						data: "00000000",
						text: this.text.substr(11, 1),
						options: {
							textAlign: "right",
							fontSize: this.fontSize
						}
					}), e;
				}
			}
		]), r;
	}(r.default);
	function l(e) {
		for (var t = 0, n = 1; n < 11; n += 2) t += parseInt(e[n]);
		for (n = 0; n < 11; n += 2) t += parseInt(e[n]) * 3;
		return (10 - t % 10) % 10;
	}
	e.default = c;
})), kh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = a(Sh()), r = a(dh()), i = Oh();
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function o(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function s(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function c(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var l = [
		"XX00000XXX",
		"XX10000XXX",
		"XX20000XXX",
		"XXX00000XX",
		"XXXX00000X",
		"XXXXX00005",
		"XXXXX00006",
		"XXXXX00007",
		"XXXXX00008",
		"XXXXX00009"
	], u = [
		["EEEOOO", "OOOEEE"],
		["EEOEOO", "OOEOEE"],
		["EEOOEO", "OOEEOE"],
		["EEOOOE", "OOEEEO"],
		["EOEEOO", "OEOOEE"],
		["EOOEEO", "OEEOOE"],
		["EOOOEE", "OEEEOO"],
		["EOEOEO", "OEOEOE"],
		["EOEOOE", "OEOEEO"],
		["EOOEOE", "OEEOEO"]
	], d = function(e) {
		c(r, e);
		function r(e, t) {
			o(this, r);
			var n = s(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this, e, t));
			if (n.isValid = !1, e.search(/^[0-9]{6}$/) !== -1) n.middleDigits = e, n.upcA = f(e, "0"), n.text = t.text || "" + n.upcA[0] + e + n.upcA[n.upcA.length - 1], n.isValid = !0;
			else if (e.search(/^[01][0-9]{7}$/) !== -1) {
				if (n.middleDigits = e.substring(1, e.length - 1), n.upcA = f(n.middleDigits, e[0]), n.upcA[n.upcA.length - 1] === e[e.length - 1]) n.isValid = !0;
				else return s(n);
			} else return s(n);
			return n.displayValue = t.displayValue, n.fontSize = t.fontSize > t.width * 10 ? t.width * 10 : t.fontSize, n.guardHeight = t.height + n.fontSize / 2 + t.textMargin, n;
		}
		return t(r, [
			{
				key: "valid",
				value: function() {
					return this.isValid;
				}
			},
			{
				key: "encode",
				value: function() {
					return this.options.flat ? this.flatEncoding() : this.guardedEncoding();
				}
			},
			{
				key: "flatEncoding",
				value: function() {
					var e = "";
					return e += "101", e += this.encodeMiddleDigits(), e += "010101", {
						data: e,
						text: this.text
					};
				}
			},
			{
				key: "guardedEncoding",
				value: function() {
					var e = [];
					return this.displayValue && e.push({
						data: "00000000",
						text: this.text[0],
						options: {
							textAlign: "left",
							fontSize: this.fontSize
						}
					}), e.push({
						data: "101",
						options: { height: this.guardHeight }
					}), e.push({
						data: this.encodeMiddleDigits(),
						text: this.text.substring(1, 7),
						options: { fontSize: this.fontSize }
					}), e.push({
						data: "010101",
						options: { height: this.guardHeight }
					}), this.displayValue && e.push({
						data: "00000000",
						text: this.text[7],
						options: {
							textAlign: "right",
							fontSize: this.fontSize
						}
					}), e;
				}
			},
			{
				key: "encodeMiddleDigits",
				value: function() {
					var e = this.upcA[0], t = this.upcA[this.upcA.length - 1], r = u[parseInt(t)][parseInt(e)];
					return (0, n.default)(this.middleDigits, r);
				}
			}
		]), r;
	}(r.default);
	function f(e, t) {
		for (var n = l[parseInt(e[e.length - 1])], r = "", a = 0, o = 0; o < n.length; o++) {
			var s = n[o];
			r += s === "X" ? e[a++] : s;
		}
		return r = "" + t + r, "" + r + (0, i.checksum)(r);
	}
	e.default = d;
})), Ah = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.UPCE = e.UPC = e.EAN2 = e.EAN5 = e.EAN8 = e.EAN13 = void 0;
	var t = s(wh()), n = s(Th()), r = s(Eh()), i = s(Dh()), a = s(Oh()), o = s(kh());
	function s(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.EAN13 = t.default, e.EAN8 = n.default, e.EAN5 = r.default, e.EAN2 = i.default, e.UPC = a.default, e.UPCE = o.default;
})), jh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.START_BIN = "1010", e.END_BIN = "11101", e.BINARIES = [
		"00110",
		"10001",
		"01001",
		"11000",
		"00101",
		"10100",
		"01100",
		"00011",
		"10010",
		"01010"
	];
})), Mh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = jh(), r = i(dh());
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		s(r, e);
		function r() {
			return a(this, r), o(this, (r.__proto__ || Object.getPrototypeOf(r)).apply(this, arguments));
		}
		return t(r, [
			{
				key: "valid",
				value: function() {
					return this.data.search(/^([0-9]{2})+$/) !== -1;
				}
			},
			{
				key: "encode",
				value: function() {
					var e = this, t = this.data.match(/.{2}/g).map(function(t) {
						return e.encodePair(t);
					}).join("");
					return {
						data: n.START_BIN + t + n.END_BIN,
						text: this.text
					};
				}
			},
			{
				key: "encodePair",
				value: function(e) {
					var t = n.BINARIES[e[1]];
					return n.BINARIES[e[0]].split("").map(function(e, n) {
						return (e === "1" ? "111" : "1") + (t[n] === "1" ? "000" : "0");
					}).join("");
				}
			}
		]), r;
	}(r.default);
})), Nh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(Mh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var s = function(e) {
		var t = e.substr(0, 13).split("").map(function(e) {
			return parseInt(e, 10);
		}).reduce(function(e, t, n) {
			return e + t * (3 - n % 2 * 2);
		}, 0);
		return Math.ceil(t / 10) * 10 - t;
	};
	e.default = function(e) {
		o(n, e);
		function n(e, t) {
			return i(this, n), e.search(/^[0-9]{13}$/) !== -1 && (e += s(e)), a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e, t));
		}
		return t(n, [{
			key: "valid",
			value: function() {
				return this.data.search(/^[0-9]{14}$/) !== -1 && +this.data[13] === s(this.data);
			}
		}]), n;
	}(n.default);
})), Ph = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.ITF14 = e.ITF = void 0;
	var t = r(Mh()), n = r(Nh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.ITF = t.default, e.ITF14 = n.default;
})), Fh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(dh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var s = function(e) {
		o(n, e);
		function n(e, t) {
			return i(this, n), a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e, t));
		}
		return t(n, [{
			key: "encode",
			value: function() {
				for (var e = "110", t = 0; t < this.data.length; t++) {
					var n = parseInt(this.data[t]).toString(2);
					n = c(n, 4 - n.length);
					for (var r = 0; r < n.length; r++) e += n[r] == "0" ? "100" : "110";
				}
				return e += "1001", {
					data: e,
					text: this.text
				};
			}
		}, {
			key: "valid",
			value: function() {
				return this.data.search(/^[0-9]+$/) !== -1;
			}
		}]), n;
	}(n.default);
	function c(e, t) {
		for (var n = 0; n < t; n++) e = "0" + e;
		return e;
	}
	e.default = s;
})), Ih = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.mod10 = t, e.mod11 = n;
	function t(e) {
		for (var t = 0, n = 0; n < e.length; n++) {
			var r = parseInt(e[n]);
			(n + e.length) % 2 == 0 ? t += r : t += r * 2 % 10 + Math.floor(r * 2 / 10);
		}
		return (10 - t % 10) % 10;
	}
	function n(e) {
		for (var t = 0, n = [
			2,
			3,
			4,
			5,
			6,
			7
		], r = 0; r < e.length; r++) {
			var i = parseInt(e[e.length - 1 - r]);
			t += n[r % n.length] * i;
		}
		return (11 - t % 11) % 11;
	}
})), Lh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = r(Fh()), n = Ih();
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		o(t, e);
		function t(e, r) {
			return i(this, t), a(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e + (0, n.mod10)(e), r));
		}
		return t;
	}(t.default);
})), Rh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = r(Fh()), n = Ih();
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		o(t, e);
		function t(e, r) {
			return i(this, t), a(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e + (0, n.mod11)(e), r));
		}
		return t;
	}(t.default);
})), zh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = r(Fh()), n = Ih();
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		o(t, e);
		function t(e, r) {
			return i(this, t), e += (0, n.mod10)(e), e += (0, n.mod10)(e), a(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e, r));
		}
		return t;
	}(t.default);
})), Bh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = r(Fh()), n = Ih();
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		o(t, e);
		function t(e, r) {
			return i(this, t), e += (0, n.mod11)(e), e += (0, n.mod10)(e), a(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e, r));
		}
		return t;
	}(t.default);
})), Vh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.MSI1110 = e.MSI1010 = e.MSI11 = e.MSI10 = e.MSI = void 0;
	var t = o(Fh()), n = o(Lh()), r = o(Rh()), i = o(zh()), a = o(Bh());
	function o(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.MSI = t.default, e.MSI10 = n.default, e.MSI11 = r.default, e.MSI1010 = i.default, e.MSI1110 = a.default;
})), Hh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.pharmacode = void 0;
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(dh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.pharmacode = function(e) {
		o(n, e);
		function n(e, t) {
			i(this, n);
			var r = a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e, t));
			return r.number = parseInt(e, 10), r;
		}
		return t(n, [{
			key: "encode",
			value: function() {
				for (var e = this.number, t = ""; !isNaN(e) && e != 0;) e % 2 == 0 ? (t = "11100" + t, e = (e - 2) / 2) : (t = "100" + t, e = (e - 1) / 2);
				return t = t.slice(0, -2), {
					data: t,
					text: this.text
				};
			}
		}, {
			key: "valid",
			value: function() {
				return this.number >= 3 && this.number <= 131070;
			}
		}]), n;
	}(n.default);
})), Uh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.codabar = void 0;
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(dh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.codabar = function(e) {
		o(n, e);
		function n(e, t) {
			i(this, n), e.search(/^[0-9\-\$\:\.\+\/]+$/) === 0 && (e = "A" + e + "A");
			var r = a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e.toUpperCase(), t));
			return r.text = r.options.text || r.text.replace(/[A-D]/g, ""), r;
		}
		return t(n, [
			{
				key: "valid",
				value: function() {
					return this.data.search(/^[A-D][0-9\-\$\:\.\+\/]+[A-D]$/) !== -1;
				}
			},
			{
				key: "encode",
				value: function() {
					for (var e = [], t = this.getEncodings(), n = 0; n < this.data.length; n++) e.push(t[this.data.charAt(n)]), n !== this.data.length - 1 && e.push("0");
					return {
						text: this.text,
						data: e.join("")
					};
				}
			},
			{
				key: "getEncodings",
				value: function() {
					return {
						0: "101010011",
						1: "101011001",
						2: "101001011",
						3: "110010101",
						4: "101101001",
						5: "110101001",
						6: "100101011",
						7: "100101101",
						8: "100110101",
						9: "110100101",
						"-": "101001101",
						$: "101100101",
						":": "1101011011",
						"/": "1101101011",
						".": "1101101101",
						"+": "1011011011",
						A: "1011001001",
						B: "1001001011",
						C: "1010010011",
						D: "1010011001"
					};
				}
			}
		]), n;
	}(n.default);
})), Wh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.SYMBOLS = /* @__PURE__ */ "0,1,2,3,4,5,6,7,8,9,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,-,., ,$,/,+,%,($),(%),(/),(+),ÿ".split(","), e.BINARIES = /* @__PURE__ */ "100010100.101001000.101000100.101000010.100101000.100100100.100100010.101010000.100010010.100001010.110101000.110100100.110100010.110010100.110010010.110001010.101101000.101100100.101100010.100110100.100011010.101011000.101001100.101000110.100101100.100010110.110110100.110110010.110101100.110100110.110010110.110011010.101101100.101100110.100110110.100111010.100101110.111010100.111010010.111001010.101101110.101110110.110101110.100100110.111011010.111010110.100110010.101011110".split("."), e.MULTI_SYMBOLS = {
		"\0": ["(%)", "U"],
		"": ["($)", "A"],
		"": ["($)", "B"],
		"": ["($)", "C"],
		"": ["($)", "D"],
		"": ["($)", "E"],
		"": ["($)", "F"],
		"\x07": ["($)", "G"],
		"\b": ["($)", "H"],
		"	": ["($)", "I"],
		"\n": ["($)", "J"],
		"\v": ["($)", "K"],
		"\f": ["($)", "L"],
		"\r": ["($)", "M"],
		"": ["($)", "N"],
		"": ["($)", "O"],
		"": ["($)", "P"],
		"": ["($)", "Q"],
		"": ["($)", "R"],
		"": ["($)", "S"],
		"": ["($)", "T"],
		"": ["($)", "U"],
		"": ["($)", "V"],
		"": ["($)", "W"],
		"": ["($)", "X"],
		"": ["($)", "Y"],
		"": ["($)", "Z"],
		"\x1B": ["(%)", "A"],
		"": ["(%)", "B"],
		"": ["(%)", "C"],
		"": ["(%)", "D"],
		"": ["(%)", "E"],
		"!": ["(/)", "A"],
		"\"": ["(/)", "B"],
		"#": ["(/)", "C"],
		"&": ["(/)", "F"],
		"'": ["(/)", "G"],
		"(": ["(/)", "H"],
		")": ["(/)", "I"],
		"*": ["(/)", "J"],
		",": ["(/)", "L"],
		":": ["(/)", "Z"],
		";": ["(%)", "F"],
		"<": ["(%)", "G"],
		"=": ["(%)", "H"],
		">": ["(%)", "I"],
		"?": ["(%)", "J"],
		"@": ["(%)", "V"],
		"[": ["(%)", "K"],
		"\\": ["(%)", "L"],
		"]": ["(%)", "M"],
		"^": ["(%)", "N"],
		_: ["(%)", "O"],
		"`": ["(%)", "W"],
		a: ["(+)", "A"],
		b: ["(+)", "B"],
		c: ["(+)", "C"],
		d: ["(+)", "D"],
		e: ["(+)", "E"],
		f: ["(+)", "F"],
		g: ["(+)", "G"],
		h: ["(+)", "H"],
		i: ["(+)", "I"],
		j: ["(+)", "J"],
		k: ["(+)", "K"],
		l: ["(+)", "L"],
		m: ["(+)", "M"],
		n: ["(+)", "N"],
		o: ["(+)", "O"],
		p: ["(+)", "P"],
		q: ["(+)", "Q"],
		r: ["(+)", "R"],
		s: ["(+)", "S"],
		t: ["(+)", "T"],
		u: ["(+)", "U"],
		v: ["(+)", "V"],
		w: ["(+)", "W"],
		x: ["(+)", "X"],
		y: ["(+)", "Y"],
		z: ["(+)", "Z"],
		"{": ["(%)", "P"],
		"|": ["(%)", "Q"],
		"}": ["(%)", "R"],
		"~": ["(%)", "S"],
		"": ["(%)", "T"]
	};
})), Gh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = Wh(), r = i(dh());
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function o(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function s(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		s(r, e);
		function r(e, t) {
			return a(this, r), o(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this, e, t));
		}
		return t(r, [{
			key: "valid",
			value: function() {
				return /^[0-9A-Z\-. $/+%]+$/.test(this.data);
			}
		}, {
			key: "encode",
			value: function() {
				var e = this.data.split("").flatMap(function(e) {
					return n.MULTI_SYMBOLS[e] || e;
				}), t = e.map(function(e) {
					return r.getEncoding(e);
				}).join(""), i = r.checksum(e, 20), a = r.checksum(e.concat(i), 15);
				return {
					text: this.text,
					data: r.getEncoding("ÿ") + t + r.getEncoding(i) + r.getEncoding(a) + r.getEncoding("ÿ") + "1"
				};
			}
		}], [
			{
				key: "getEncoding",
				value: function(e) {
					return n.BINARIES[r.symbolValue(e)];
				}
			},
			{
				key: "getSymbol",
				value: function(e) {
					return n.SYMBOLS[e];
				}
			},
			{
				key: "symbolValue",
				value: function(e) {
					return n.SYMBOLS.indexOf(e);
				}
			},
			{
				key: "checksum",
				value: function(e, t) {
					var n = e.slice().reverse().reduce(function(e, n, i) {
						var a = i % t + 1;
						return e + r.symbolValue(n) * a;
					}, 0);
					return r.getSymbol(n % 47);
				}
			}
		]), r;
	}(r.default);
})), Kh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(Gh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.default = function(e) {
		o(n, e);
		function n(e, t) {
			return i(this, n), a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e, t));
		}
		return t(n, [{
			key: "valid",
			value: function() {
				return /^[\x00-\x7f]+$/.test(this.data);
			}
		}]), n;
	}(n.default);
})), qh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.CODE93FullASCII = e.CODE93 = void 0;
	var t = r(Gh()), n = r(Kh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.CODE93 = t.default, e.CODE93FullASCII = n.default;
})), Jh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.GenericBarcode = void 0;
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = r(dh());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function o(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	e.GenericBarcode = function(e) {
		o(n, e);
		function n(e, t) {
			return i(this, n), a(this, (n.__proto__ || Object.getPrototypeOf(n)).call(this, e, t));
		}
		return t(n, [{
			key: "encode",
			value: function() {
				return {
					data: "10101010101010101010101010101010101010101",
					text: this.text
				};
			}
		}, {
			key: "valid",
			value: function() {
				return !0;
			}
		}]), n;
	}(n.default);
})), Yh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = fh(), n = bh(), r = Ah(), i = Ph(), a = Vh(), o = Hh(), s = Uh(), c = qh(), l = Jh();
	e.default = {
		CODE39: t.CODE39,
		CODE128: n.CODE128,
		CODE128A: n.CODE128A,
		CODE128B: n.CODE128B,
		CODE128C: n.CODE128C,
		EAN13: r.EAN13,
		EAN8: r.EAN8,
		EAN5: r.EAN5,
		EAN2: r.EAN2,
		UPC: r.UPC,
		UPCE: r.UPCE,
		ITF14: i.ITF14,
		ITF: i.ITF,
		MSI: a.MSI,
		MSI10: a.MSI10,
		MSI11: a.MSI11,
		MSI1010: a.MSI1010,
		MSI1110: a.MSI1110,
		pharmacode: o.pharmacode,
		codabar: s.codabar,
		CODE93: c.CODE93,
		CODE93FullASCII: c.CODE93FullASCII,
		GenericBarcode: l.GenericBarcode
	};
})), Xh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	};
	e.default = function(e, n) {
		return t({}, e, n);
	};
})), Zh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = t;
	function t(e) {
		var t = [];
		function n(e) {
			if (Array.isArray(e)) for (var r = 0; r < e.length; r++) n(e[r]);
			else e.text = e.text || "", e.data = e.data || "", t.push(e);
		}
		return n(e), t;
	}
})), Qh = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = t;
	function t(e) {
		return e.marginTop = e.marginTop || e.margin, e.marginBottom = e.marginBottom || e.margin, e.marginRight = e.marginRight || e.margin, e.marginLeft = e.marginLeft || e.margin, e;
	}
})), $h = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = t;
	function t(e) {
		var t = [
			"width",
			"height",
			"textMargin",
			"fontSize",
			"margin",
			"marginTop",
			"marginBottom",
			"marginLeft",
			"marginRight"
		];
		for (var n in t) t.hasOwnProperty(n) && (n = t[n], typeof e[n] == "string" && (e[n] = parseInt(e[n], 10)));
		return typeof e.displayValue == "string" && (e.displayValue = e.displayValue != "false"), e;
	}
})), eg = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = {
		width: 2,
		height: 100,
		format: "auto",
		displayValue: !0,
		fontOptions: "",
		font: "monospace",
		text: void 0,
		textAlign: "center",
		textPosition: "bottom",
		textMargin: 2,
		fontSize: 20,
		background: "#ffffff",
		lineColor: "#000000",
		margin: 10,
		marginTop: void 0,
		marginBottom: void 0,
		marginLeft: void 0,
		marginRight: void 0,
		valid: function() {}
	};
})), tg = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = r($h()), n = r(eg());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.default = function(e) {
		var r = {};
		for (var i in n.default) n.default.hasOwnProperty(i) && (e.hasAttribute("jsbarcode-" + i.toLowerCase()) && (r[i] = e.getAttribute("jsbarcode-" + i.toLowerCase())), e.hasAttribute("data-" + i.toLowerCase()) && (r[i] = e.getAttribute("data-" + i.toLowerCase())));
		return r.value = e.getAttribute("jsbarcode-value") || e.getAttribute("data-value"), r = (0, t.default)(r), r;
	};
})), ng = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.getTotalWidthOfEncodings = e.calculateEncodingAttributes = e.getBarcodePadding = e.getEncodingHeight = e.getMaximumHeightOfEncodings = void 0;
	var t = n(Xh());
	function n(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function r(e, t) {
		return t.height + (t.displayValue && e.text.length > 0 ? t.fontSize + t.textMargin : 0) + t.marginTop + t.marginBottom;
	}
	function i(e, t, n) {
		if (n.displayValue && t < e) {
			if (n.textAlign == "center") return Math.floor((e - t) / 2);
			if (n.textAlign == "left") return 0;
			if (n.textAlign == "right") return Math.floor(e - t);
		}
		return 0;
	}
	function a(e, t, n) {
		var r;
		if (n) r = n;
		else if (typeof document < "u") r = document.createElement("canvas").getContext("2d");
		else return 0;
		r.font = t.fontOptions + " " + t.fontSize + "px " + t.font;
		var i = r.measureText(e);
		return i ? i.width : 0;
	}
	e.getMaximumHeightOfEncodings = function(e) {
		for (var t = 0, n = 0; n < e.length; n++) e[n].height > t && (t = e[n].height);
		return t;
	}, e.getEncodingHeight = r, e.getBarcodePadding = i, e.calculateEncodingAttributes = function(e, n, o) {
		for (var s = 0; s < e.length; s++) {
			var c = e[s], l = (0, t.default)(n, c.options), u = l.displayValue ? a(c.text, l, o) : 0, d = c.data.length * l.width;
			c.width = Math.ceil(Math.max(u, d)), c.height = r(c, l), c.barcodePadding = i(u, d, l);
		}
	}, e.getTotalWidthOfEncodings = function(e) {
		for (var t = 0, n = 0; n < e.length; n++) t += e[n].width;
		return t;
	};
})), rg = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = i(Xh()), r = ng();
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	e.default = function() {
		function e(t, n, r) {
			a(this, e), this.canvas = t, this.encodings = n, this.options = r;
		}
		return t(e, [
			{
				key: "render",
				value: function() {
					if (!this.canvas.getContext) throw Error("The browser does not support canvas.");
					this.prepareCanvas();
					for (var e = 0; e < this.encodings.length; e++) {
						var t = (0, n.default)(this.options, this.encodings[e].options);
						this.drawCanvasBarcode(t, this.encodings[e]), this.drawCanvasText(t, this.encodings[e]), this.moveCanvasDrawing(this.encodings[e]);
					}
					this.restoreCanvas();
				}
			},
			{
				key: "prepareCanvas",
				value: function() {
					var e = this.canvas.getContext("2d");
					e.save(), (0, r.calculateEncodingAttributes)(this.encodings, this.options, e);
					var t = (0, r.getTotalWidthOfEncodings)(this.encodings), n = (0, r.getMaximumHeightOfEncodings)(this.encodings);
					this.canvas.width = t + this.options.marginLeft + this.options.marginRight, this.canvas.height = n, e.clearRect(0, 0, this.canvas.width, this.canvas.height), this.options.background && (e.fillStyle = this.options.background, e.fillRect(0, 0, this.canvas.width, this.canvas.height)), e.translate(this.options.marginLeft, 0);
				}
			},
			{
				key: "drawCanvasBarcode",
				value: function(e, t) {
					var n = this.canvas.getContext("2d"), r = t.data, i = e.textPosition == "top" ? e.marginTop + e.fontSize + e.textMargin : e.marginTop;
					n.fillStyle = e.lineColor;
					for (var a = 0; a < r.length; a++) {
						var o = a * e.width + t.barcodePadding;
						r[a] === "1" ? n.fillRect(o, i, e.width, e.height) : r[a] && n.fillRect(o, i, e.width, e.height * r[a]);
					}
				}
			},
			{
				key: "drawCanvasText",
				value: function(e, t) {
					var n = this.canvas.getContext("2d"), r = e.fontOptions + " " + e.fontSize + "px " + e.font;
					if (e.displayValue) {
						var i, a = e.textPosition == "top" ? e.marginTop + e.fontSize - e.textMargin : e.height + e.textMargin + e.marginTop + e.fontSize;
						n.font = r, e.textAlign == "left" || t.barcodePadding > 0 ? (i = 0, n.textAlign = "left") : e.textAlign == "right" ? (i = t.width - 1, n.textAlign = "right") : (i = t.width / 2, n.textAlign = "center"), n.fillText(t.text, i, a);
					}
				}
			},
			{
				key: "moveCanvasDrawing",
				value: function(e) {
					this.canvas.getContext("2d").translate(e.width, 0);
				}
			},
			{
				key: "restoreCanvas",
				value: function() {
					this.canvas.getContext("2d").restore();
				}
			}
		]), e;
	}();
})), ig = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}(), n = i(Xh()), r = ng();
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function a(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	var o = "http://www.w3.org/2000/svg";
	e.default = function() {
		function e(t, n, r) {
			a(this, e), this.svg = t, this.encodings = n, this.options = r, this.document = r.xmlDocument || document;
		}
		return t(e, [
			{
				key: "render",
				value: function() {
					var e = this.options.marginLeft;
					this.prepareSVG();
					for (var t = 0; t < this.encodings.length; t++) {
						var r = this.encodings[t], i = (0, n.default)(this.options, r.options), a = this.createGroup(e, i.marginTop, this.svg);
						this.setGroupOptions(a, i), this.drawSvgBarcode(a, i, r), this.drawSVGText(a, i, r), e += r.width;
					}
				}
			},
			{
				key: "prepareSVG",
				value: function() {
					for (; this.svg.firstChild;) this.svg.removeChild(this.svg.firstChild);
					(0, r.calculateEncodingAttributes)(this.encodings, this.options);
					var e = (0, r.getTotalWidthOfEncodings)(this.encodings), t = (0, r.getMaximumHeightOfEncodings)(this.encodings), n = e + this.options.marginLeft + this.options.marginRight;
					this.setSvgAttributes(n, t), this.options.background && this.drawRect(0, 0, n, t, this.svg).setAttribute("fill", this.options.background);
				}
			},
			{
				key: "drawSvgBarcode",
				value: function(e, t, n) {
					for (var r = n.data, i = t.textPosition == "top" ? t.fontSize + t.textMargin : 0, a = 0, o = 0, s = 0; s < r.length; s++) o = s * t.width + n.barcodePadding, r[s] === "1" ? a++ : a > 0 && (this.drawRect(o - t.width * a, i, t.width * a, t.height, e), a = 0);
					a > 0 && this.drawRect(o - t.width * (a - 1), i, t.width * a, t.height, e);
				}
			},
			{
				key: "drawSVGText",
				value: function(e, t, n) {
					var r = this.document.createElementNS(o, "text");
					if (t.displayValue) {
						var i, a;
						r.setAttribute("font-family", t.font), r.setAttribute("font-size", t.fontSize), t.fontOptions.includes("bold") && r.setAttribute("font-weight", "bold"), t.fontOptions.includes("italic") && r.setAttribute("font-style", "italic"), a = t.textPosition == "top" ? t.fontSize - t.textMargin : t.height + t.textMargin + t.fontSize, t.textAlign == "left" || n.barcodePadding > 0 ? (i = 0, r.setAttribute("text-anchor", "start")) : t.textAlign == "right" ? (i = n.width - 1, r.setAttribute("text-anchor", "end")) : (i = n.width / 2, r.setAttribute("text-anchor", "middle")), r.setAttribute("x", i), r.setAttribute("y", a), r.appendChild(this.document.createTextNode(n.text)), e.appendChild(r);
					}
				}
			},
			{
				key: "setSvgAttributes",
				value: function(e, t) {
					var n = this.svg;
					n.setAttribute("width", e + "px"), n.setAttribute("height", t + "px"), n.setAttribute("x", "0px"), n.setAttribute("y", "0px"), n.setAttribute("viewBox", "0 0 " + e + " " + t), n.setAttribute("xmlns", o), n.setAttribute("version", "1.1");
				}
			},
			{
				key: "createGroup",
				value: function(e, t, n) {
					var r = this.document.createElementNS(o, "g");
					return r.setAttribute("transform", "translate(" + e + ", " + t + ")"), n.appendChild(r), r;
				}
			},
			{
				key: "setGroupOptions",
				value: function(e, t) {
					e.setAttribute("fill", t.lineColor);
				}
			},
			{
				key: "drawRect",
				value: function(e, t, n, r, i) {
					var a = this.document.createElementNS(o, "rect");
					return a.setAttribute("x", e), a.setAttribute("y", t), a.setAttribute("width", n), a.setAttribute("height", r), i.appendChild(a), a;
				}
			}
		]), e;
	}();
})), ag = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}();
	function n(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	e.default = function() {
		function e(t, r, i) {
			n(this, e), this.object = t, this.encodings = r, this.options = i;
		}
		return t(e, [{
			key: "render",
			value: function() {
				this.object.encodings = this.encodings;
			}
		}]), e;
	}();
})), og = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = i(rg()), n = i(ig()), r = i(ag());
	function i(e) {
		return e && e.__esModule ? e : { default: e };
	}
	e.default = {
		CanvasRenderer: t.default,
		SVGRenderer: n.default,
		ObjectRenderer: r.default
	};
})), sg = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	function t(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function n(e, t) {
		if (!e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return t && (typeof t == "object" || typeof t == "function") ? t : e;
	}
	function r(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function, not " + typeof t);
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
	}
	var i = function(e) {
		r(i, e);
		function i(e, r) {
			t(this, i);
			var a = n(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this));
			return a.name = "InvalidInputException", a.symbology = e, a.input = r, a.message = "\"" + a.input + "\" is not a valid input for " + a.symbology, a;
		}
		return i;
	}(Error), a = function(e) {
		r(i, e);
		function i() {
			t(this, i);
			var e = n(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this));
			return e.name = "InvalidElementException", e.message = "Not supported type to render on", e;
		}
		return i;
	}(Error), o = function(e) {
		r(i, e);
		function i() {
			t(this, i);
			var e = n(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this));
			return e.name = "NoElementException", e.message = "No element to render on.", e;
		}
		return i;
	}(Error);
	e.InvalidInputException = i, e.InvalidElementException = a, e.NoElementException = o;
})), cg = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, n = a(tg()), r = a(og()), i = sg();
	function a(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function o(e) {
		if (typeof e == "string") return s(e);
		if (Array.isArray(e)) {
			for (var a = [], l = 0; l < e.length; l++) a.push(o(e[l]));
			return a;
		}
		if (typeof HTMLCanvasElement < "u" && e instanceof HTMLImageElement) return c(e);
		if (e && e.nodeName && e.nodeName.toLowerCase() === "svg" || typeof SVGElement < "u" && e instanceof SVGElement) return {
			element: e,
			options: (0, n.default)(e),
			renderer: r.default.SVGRenderer
		};
		if (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) return {
			element: e,
			options: (0, n.default)(e),
			renderer: r.default.CanvasRenderer
		};
		if (e && e.getContext) return {
			element: e,
			renderer: r.default.CanvasRenderer
		};
		if (e && (e === void 0 ? "undefined" : t(e)) === "object" && !e.nodeName) return {
			element: e,
			renderer: r.default.ObjectRenderer
		};
		throw new i.InvalidElementException();
	}
	function s(e) {
		var t = document.querySelectorAll(e);
		if (t.length !== 0) {
			for (var n = [], r = 0; r < t.length; r++) n.push(o(t[r]));
			return n;
		}
	}
	function c(e) {
		var t = document.createElement("canvas");
		return {
			element: t,
			options: (0, n.default)(e),
			renderer: r.default.CanvasRenderer,
			afterRender: function() {
				e.setAttribute("src", t.toDataURL());
			}
		};
	}
	e.default = o;
})), lg = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = function() {
		function e(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
			}
		}
		return function(t, n, r) {
			return n && e(t.prototype, n), r && e(t, r), t;
		};
	}();
	function n(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	e.default = function() {
		function e(t) {
			n(this, e), this.api = t;
		}
		return t(e, [{
			key: "handleCatch",
			value: function(e) {
				if (e.name === "InvalidInputException") {
					if (this.api._options.valid !== this.api._defaults.valid) this.api._options.valid(!1);
					else throw e.message;
				} else throw e;
				this.api.render = function() {};
			}
		}, {
			key: "wrapBarcodeCall",
			value: function(e) {
				try {
					var t = e.apply(void 0, arguments);
					return this.api._options.valid(!0), t;
				} catch (e) {
					return this.handleCatch(e), this.api;
				}
			}
		}]), e;
	}();
})), ug = /* @__PURE__ */ n((/* @__PURE__ */ e(((e, t) => {
	var n = d(Yh()), r = d(Xh()), i = d(Zh()), a = d(Qh()), o = d(cg()), s = d($h()), c = d(lg()), l = sg(), u = d(eg());
	function d(e) {
		return e && e.__esModule ? e : { default: e };
	}
	var f = function() {}, p = function(e, t, n) {
		var r = new f();
		if (e === void 0) throw Error("No element to render on was provided.");
		return r._renderProperties = (0, o.default)(e), r._encodings = [], r._options = u.default, r._errorHandler = new c.default(r), t !== void 0 && (n ||= {}, n.format || (n.format = _()), r.options(n)[n.format](t, n).render()), r;
	};
	for (var m in p.getModule = function(e) {
		return n.default[e];
	}, n.default) n.default.hasOwnProperty(m) && h(n.default, m);
	function h(e, t) {
		f.prototype[t] = f.prototype[t.toUpperCase()] = f.prototype[t.toLowerCase()] = function(n, i) {
			var a = this;
			return a._errorHandler.wrapBarcodeCall(function() {
				i.text = i.text === void 0 ? void 0 : "" + i.text;
				var o = (0, r.default)(a._options, i);
				o = (0, s.default)(o);
				var c = g(n, e[t], o);
				return a._encodings.push(c), a;
			});
		};
	}
	function g(e, t, n) {
		e = "" + e;
		var a = new t(e, n);
		if (!a.valid()) throw new l.InvalidInputException(a.constructor.name, e);
		var o = a.encode();
		o = (0, i.default)(o);
		for (var s = 0; s < o.length; s++) o[s].options = (0, r.default)(n, o[s].options);
		return o;
	}
	function _() {
		return n.default.CODE128 ? "CODE128" : Object.keys(n.default)[0];
	}
	f.prototype.options = function(e) {
		return this._options = (0, r.default)(this._options, e), this;
	}, f.prototype.blank = function(e) {
		var t = Array(e + 1).join("0");
		return this._encodings.push({ data: t }), this;
	}, f.prototype.init = function() {
		if (this._renderProperties) {
			Array.isArray(this._renderProperties) || (this._renderProperties = [this._renderProperties]);
			var e;
			for (var t in this._renderProperties) {
				e = this._renderProperties[t];
				var i = (0, r.default)(this._options, e.options);
				i.format == "auto" && (i.format = _()), this._errorHandler.wrapBarcodeCall(function() {
					var t = g(i.value, n.default[i.format.toUpperCase()], i);
					v(e, t, i);
				});
			}
		}
	}, f.prototype.render = function() {
		if (!this._renderProperties) throw new l.NoElementException();
		if (Array.isArray(this._renderProperties)) for (var e = 0; e < this._renderProperties.length; e++) v(this._renderProperties[e], this._encodings, this._options);
		else v(this._renderProperties, this._encodings, this._options);
		return this;
	}, f.prototype._defaults = u.default;
	function v(e, t, n) {
		t = (0, i.default)(t);
		for (var o = 0; o < t.length; o++) t[o].options = (0, r.default)(n, t[o].options), (0, a.default)(t[o].options);
		(0, a.default)(n), new e.renderer(e.element, t, n).render(), e.afterRender && e.afterRender();
	}
	typeof window < "u" && (window.JsBarcode = p), typeof jQuery < "u" && (jQuery.fn.JsBarcode = function(e, t) {
		var n = [];
		return jQuery(this).each(function() {
			n.push(this);
		}), p(n, e, t);
	}), t.exports = p;
})))(), 1);
function dg(e) {
	return {
		background: e.background,
		displayValue: e.displayValue,
		fontOptions: "bold",
		fontSize: Math.round(e.fontSize * (96 / 72)),
		format: e.format,
		height: 60,
		lineColor: e.lineColor,
		margin: Math.max(2, e.margin * 3.78),
		textMargin: 1,
		width: 2
	};
}
function fg(e, t) {
	let n = pg(e, t);
	return n ? {
		height: Number.parseFloat(n.getAttribute("height") ?? "0"),
		svg: n.outerHTML,
		width: Number.parseFloat(n.getAttribute("width") ?? "0")
	} : null;
}
function pg(e, t) {
	if (!e) return null;
	try {
		let n = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		return (0, ug.default)(n, e, dg(t)), n;
	} catch {
		return null;
	}
}
function mg(e, t) {
	let n = pg(e, t);
	if (!n) return null;
	let r = {
		bars: [],
		height: Number.parseFloat(n.getAttribute("height") ?? "0"),
		labels: [],
		width: Number.parseFloat(n.getAttribute("width") ?? "0")
	};
	for (let e of n.querySelectorAll("g")) {
		let [t, n] = (e.getAttribute("transform") ?? "").slice(10, -1).split(",").map(Number);
		for (let i of e.querySelectorAll("rect")) r.bars.push({
			height: Number(i.getAttribute("height")),
			width: Number(i.getAttribute("width")),
			x: t + Number(i.getAttribute("x")),
			y: n + Number(i.getAttribute("y"))
		});
		for (let i of e.querySelectorAll("text")) {
			let e = i.getAttribute("text-anchor"), a = "center";
			e === "start" ? a = "left" : e === "end" && (a = "right"), r.labels.push({
				align: a,
				fontSize: Number(i.getAttribute("font-size")),
				text: i.textContent ?? "",
				x: t + Number(i.getAttribute("x")),
				y: n + Number(i.getAttribute("y"))
			});
		}
	}
	return r;
}
function hg(e, t, n, r, i = 3) {
	if (!e) return null;
	try {
		let a = document.createElement("canvas");
		(0, ug.default)(a, e, dg(t));
		let o = Math.min(n / a.width, r / a.height), s = document.createElement("canvas");
		s.width = Math.max(1, Math.round(n * i)), s.height = Math.max(1, Math.round(r * i));
		let c = s.getContext("2d");
		if (!c) return null;
		c.imageSmoothingEnabled = !1, c.fillStyle = t.background, c.fillRect(0, 0, s.width, s.height);
		let l = a.width * o * i, u = a.height * o * i;
		return c.drawImage(a, (s.width - l) / 2, (s.height - u) / 2, l, u), s;
	} catch {
		return null;
	}
}
async function gg(e, t, n, r) {
	let i = Math.min(n.width / t.width, n.height / t.height), a = n.x + (n.width - t.width * i) / 2, o = n.y + (n.height - t.height * i) / 2;
	e.rect(n.x, n.y, n.width, n.height, { fill: r.background });
	let s = t.bars.map(({ height: e, width: t, x: n, y: r }) => ({
		height: e * i,
		width: t * i,
		x: a + n * i,
		y: o + r * i
	}));
	e.fillRects(s, r.lineColor);
	for (let n of t.labels) await e.codeLabel({
		align: n.align,
		color: r.lineColor,
		fontSizePt: z(n.fontSize * i),
		text: n.text,
		x: a + n.x * i,
		y: o + n.y * i
	});
}
function _g(e) {
	return (e == null ? "" : String(e)).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
function vg(e) {
	let t = [];
	for (let [n, r] of Object.entries(e)) {
		if (r == null || r === "") continue;
		let e = String(r).replaceAll("\"", "&quot;");
		t.push(`${yg(n)}: ${e}`);
	}
	return t.join("; ");
}
function yg(e) {
	return e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
var bg = [
	{
		get label() {
			return R("elements.barcodeElement.code128Format");
		},
		value: "CODE128"
	},
	{
		get label() {
			return R("elements.barcodeElement.code39Format");
		},
		value: "CODE39"
	},
	{
		get label() {
			return R("elements.barcodeElement.ean13Format");
		},
		value: "EAN13"
	},
	{
		get label() {
			return R("elements.barcodeElement.ean8Format");
		},
		value: "EAN8"
	},
	{
		get label() {
			return R("elements.barcodeElement.upcFormat");
		},
		value: "UPC"
	},
	{
		get label() {
			return R("elements.barcodeElement.itf14Format");
		},
		value: "ITF14"
	},
	{
		get label() {
			return R("elements.barcodeElement.itfFormat");
		},
		value: "ITF"
	},
	{
		get label() {
			return R("elements.barcodeElement.msiFormat");
		},
		value: "MSI"
	},
	{
		get label() {
			return R("elements.barcodeElement.pharmacodeFormat");
		},
		value: "pharmacode"
	},
	{
		get label() {
			return R("elements.barcodeElement.codabarFormat");
		},
		value: "codabar"
	}
], xg = [
	6,
	8,
	9,
	10,
	11,
	12,
	14,
	16,
	18,
	20,
	24,
	28,
	32,
	36,
	48,
	60,
	72,
	96,
	120
], Sg = 15e3;
function Cg(e = {}) {
	let t = { rendering: {
		imageLoadTimeoutMs: Sg,
		...e.rendering
	} };
	if (!Number.isFinite(t.rendering.imageLoadTimeoutMs) || t.rendering.imageLoadTimeoutMs <= 0) throw Error("Invalid rendering configuration");
	if (t.rendering.fonts) {
		for (let e of t.rendering.fonts) if (!e.family?.trim() || !e.url?.trim()) throw Error("Font family and URL are required");
		t.rendering.fonts = t.rendering.fonts.map((e) => ({ ...e }));
	}
	return t;
}
function wg(e, t, n = Sg) {
	return new Promise((r, i) => {
		t?.throwIfAborted();
		let a = new Image(), o;
		function s() {
			a.onload = null, a.onerror = null, t?.removeEventListener("abort", c), o !== void 0 && clearTimeout(o);
		}
		function c() {
			s(), a.removeAttribute("src"), i(t?.reason ?? new DOMException("Image load timed out", "TimeoutError"));
		}
		t?.addEventListener("abort", c, { once: !0 }), /^(https?:)?\/\//i.test(e) && (a.crossOrigin = "anonymous"), a.onload = () => {
			s(), r(a);
		}, a.onerror = () => {
			s(), i(Error(R("core.image.loadFailed", { imageUrl: e })));
		}, n !== null && (o = setTimeout(() => {
			c();
		}, n)), a.src = e;
	});
}
function Tg(e) {
	let t = /^data:image\/(png|jpe?g)/i.exec(e);
	return t ? t[1].toLowerCase() === "png" ? "PNG" : "JPEG" : null;
}
async function Eg(e, t, n = Sg) {
	if (t?.throwIfAborted(), /^data:image\/(png|jpe?g)/i.test(e)) return e;
	try {
		let r = await wg(e, t, n), i = document.createElement("canvas");
		i.width = Math.max(1, r.naturalWidth), i.height = Math.max(1, r.naturalHeight);
		let a = i.getContext("2d");
		if (!a) return null;
		a.drawImage(r, 0, 0);
		let o = Dg(a, i.width, i.height);
		return i.toDataURL(o ? "image/png" : "image/jpeg", .92);
	} catch {
		return t?.throwIfAborted(), null;
	}
}
function Dg(e, t, n) {
	let r = Math.max(1, Math.floor(Math.min(t, n) / 64)), i = e.getImageData(0, 0, t, n).data;
	for (let e = 0; e < n; e += r) for (let n = 0; n < t; n += r) if (i[(e * t + n) * 4 + 3] < 250) return !0;
	return !1;
}
async function Og(e, t, n, r, i) {
	if (i === "fill") {
		await e.image(t, null, r.x, r.y, r.width, r.height);
		return;
	}
	let a = (i === "cover" ? Math.max : Math.min)(r.width / n.width, r.height / n.height), o = n.width * a, s = n.height * a, c = r.x + (r.width - o) / 2, l = r.y + (r.height - s) / 2;
	i === "cover" ? await e.image(t, null, c, l, o, s, r) : await e.image(t, null, c, l, o, s);
}
var kg = /* @__PURE__ */ e(((e, t) => {
	t.exports = function() {
		return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
	};
})), Ag = /* @__PURE__ */ e(((e) => {
	var t, n = [
		0,
		26,
		44,
		70,
		100,
		134,
		172,
		196,
		242,
		292,
		346,
		404,
		466,
		532,
		581,
		655,
		733,
		815,
		901,
		991,
		1085,
		1156,
		1258,
		1364,
		1474,
		1588,
		1706,
		1828,
		1921,
		2051,
		2185,
		2323,
		2465,
		2611,
		2761,
		2876,
		3034,
		3196,
		3362,
		3532,
		3706
	];
	e.getSymbolSize = function(e) {
		if (!e) throw Error("\"version\" cannot be null or undefined");
		if (e < 1 || e > 40) throw Error("\"version\" should be in range from 1 to 40");
		return e * 4 + 17;
	}, e.getSymbolTotalCodewords = function(e) {
		return n[e];
	}, e.getBCHDigit = function(e) {
		let t = 0;
		for (; e !== 0;) t++, e >>>= 1;
		return t;
	}, e.setToSJISFunction = function(e) {
		if (typeof e != "function") throw Error("\"toSJISFunc\" is not a valid function.");
		t = e;
	}, e.isKanjiModeEnabled = function() {
		return t !== void 0;
	}, e.toSJIS = function(e) {
		return t(e);
	};
})), jg = /* @__PURE__ */ e(((e) => {
	e.L = { bit: 1 }, e.M = { bit: 0 }, e.Q = { bit: 3 }, e.H = { bit: 2 };
	function t(t) {
		if (typeof t != "string") throw Error("Param is not a string");
		switch (t.toLowerCase()) {
			case "l":
			case "low": return e.L;
			case "m":
			case "medium": return e.M;
			case "q":
			case "quartile": return e.Q;
			case "h":
			case "high": return e.H;
			default: throw Error("Unknown EC Level: " + t);
		}
	}
	e.isValid = function(e) {
		return e && e.bit !== void 0 && e.bit >= 0 && e.bit < 4;
	}, e.from = function(n, r) {
		if (e.isValid(n)) return n;
		try {
			return t(n);
		} catch {
			return r;
		}
	};
})), Mg = /* @__PURE__ */ e(((e, t) => {
	function n() {
		this.buffer = [], this.length = 0;
	}
	n.prototype = {
		get: function(e) {
			let t = Math.floor(e / 8);
			return (this.buffer[t] >>> 7 - e % 8 & 1) == 1;
		},
		put: function(e, t) {
			for (let n = 0; n < t; n++) this.putBit((e >>> t - n - 1 & 1) == 1);
		},
		getLengthInBits: function() {
			return this.length;
		},
		putBit: function(e) {
			let t = Math.floor(this.length / 8);
			this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
		}
	}, t.exports = n;
})), Ng = /* @__PURE__ */ e(((e, t) => {
	function n(e) {
		if (!e || e < 1) throw Error("BitMatrix size must be defined and greater than 0");
		this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
	}
	n.prototype.set = function(e, t, n, r) {
		let i = e * this.size + t;
		this.data[i] = n, r && (this.reservedBit[i] = !0);
	}, n.prototype.get = function(e, t) {
		return this.data[e * this.size + t];
	}, n.prototype.xor = function(e, t, n) {
		this.data[e * this.size + t] ^= n;
	}, n.prototype.isReserved = function(e, t) {
		return this.reservedBit[e * this.size + t];
	}, t.exports = n;
})), Pg = /* @__PURE__ */ e(((e) => {
	var t = Ag().getSymbolSize;
	e.getRowColCoords = function(e) {
		if (e === 1) return [];
		let n = Math.floor(e / 7) + 2, r = t(e), i = r === 145 ? 26 : Math.ceil((r - 13) / (2 * n - 2)) * 2, a = [r - 7];
		for (let e = 1; e < n - 1; e++) a[e] = a[e - 1] - i;
		return a.push(6), a.reverse();
	}, e.getPositions = function(t) {
		let n = [], r = e.getRowColCoords(t), i = r.length;
		for (let e = 0; e < i; e++) for (let t = 0; t < i; t++) e === 0 && t === 0 || e === 0 && t === i - 1 || e === i - 1 && t === 0 || n.push([r[e], r[t]]);
		return n;
	};
})), Fg = /* @__PURE__ */ e(((e) => {
	var t = Ag().getSymbolSize, n = 7;
	e.getPositions = function(e) {
		let r = t(e);
		return [
			[0, 0],
			[r - n, 0],
			[0, r - n]
		];
	};
})), Ig = /* @__PURE__ */ e(((e) => {
	e.Patterns = {
		PATTERN000: 0,
		PATTERN001: 1,
		PATTERN010: 2,
		PATTERN011: 3,
		PATTERN100: 4,
		PATTERN101: 5,
		PATTERN110: 6,
		PATTERN111: 7
	};
	var t = {
		N1: 3,
		N2: 3,
		N3: 40,
		N4: 10
	};
	e.isValid = function(e) {
		return e != null && e !== "" && !isNaN(e) && e >= 0 && e <= 7;
	}, e.from = function(t) {
		return e.isValid(t) ? parseInt(t, 10) : void 0;
	}, e.getPenaltyN1 = function(e) {
		let n = e.size, r = 0, i = 0, a = 0, o = null, s = null;
		for (let c = 0; c < n; c++) {
			i = a = 0, o = s = null;
			for (let l = 0; l < n; l++) {
				let n = e.get(c, l);
				n === o ? i++ : (i >= 5 && (r += t.N1 + (i - 5)), o = n, i = 1), n = e.get(l, c), n === s ? a++ : (a >= 5 && (r += t.N1 + (a - 5)), s = n, a = 1);
			}
			i >= 5 && (r += t.N1 + (i - 5)), a >= 5 && (r += t.N1 + (a - 5));
		}
		return r;
	}, e.getPenaltyN2 = function(e) {
		let n = e.size, r = 0;
		for (let t = 0; t < n - 1; t++) for (let i = 0; i < n - 1; i++) {
			let n = e.get(t, i) + e.get(t, i + 1) + e.get(t + 1, i) + e.get(t + 1, i + 1);
			(n === 4 || n === 0) && r++;
		}
		return r * t.N2;
	}, e.getPenaltyN3 = function(e) {
		let n = e.size, r = 0, i = 0, a = 0;
		for (let t = 0; t < n; t++) {
			i = a = 0;
			for (let o = 0; o < n; o++) i = i << 1 & 2047 | e.get(t, o), o >= 10 && (i === 1488 || i === 93) && r++, a = a << 1 & 2047 | e.get(o, t), o >= 10 && (a === 1488 || a === 93) && r++;
		}
		return r * t.N3;
	}, e.getPenaltyN4 = function(e) {
		let n = 0, r = e.data.length;
		for (let t = 0; t < r; t++) n += e.data[t];
		return Math.abs(Math.ceil(n * 100 / r / 5) - 10) * t.N4;
	};
	function n(t, n, r) {
		switch (t) {
			case e.Patterns.PATTERN000: return (n + r) % 2 == 0;
			case e.Patterns.PATTERN001: return n % 2 == 0;
			case e.Patterns.PATTERN010: return r % 3 == 0;
			case e.Patterns.PATTERN011: return (n + r) % 3 == 0;
			case e.Patterns.PATTERN100: return (Math.floor(n / 2) + Math.floor(r / 3)) % 2 == 0;
			case e.Patterns.PATTERN101: return n * r % 2 + n * r % 3 == 0;
			case e.Patterns.PATTERN110: return (n * r % 2 + n * r % 3) % 2 == 0;
			case e.Patterns.PATTERN111: return (n * r % 3 + (n + r) % 2) % 2 == 0;
			default: throw Error("bad maskPattern:" + t);
		}
	}
	e.applyMask = function(e, t) {
		let r = t.size;
		for (let i = 0; i < r; i++) for (let a = 0; a < r; a++) t.isReserved(a, i) || t.xor(a, i, n(e, a, i));
	}, e.getBestMask = function(t, n) {
		let r = Object.keys(e.Patterns).length, i = 0, a = 1e400;
		for (let o = 0; o < r; o++) {
			n(o), e.applyMask(o, t);
			let r = e.getPenaltyN1(t) + e.getPenaltyN2(t) + e.getPenaltyN3(t) + e.getPenaltyN4(t);
			e.applyMask(o, t), r < a && (a = r, i = o);
		}
		return i;
	};
})), Lg = /* @__PURE__ */ e(((e) => {
	var t = jg(), n = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		1,
		2,
		2,
		4,
		1,
		2,
		4,
		4,
		2,
		4,
		4,
		4,
		2,
		4,
		6,
		5,
		2,
		4,
		6,
		6,
		2,
		5,
		8,
		8,
		4,
		5,
		8,
		8,
		4,
		5,
		8,
		11,
		4,
		8,
		10,
		11,
		4,
		9,
		12,
		16,
		4,
		9,
		16,
		16,
		6,
		10,
		12,
		18,
		6,
		10,
		17,
		16,
		6,
		11,
		16,
		19,
		6,
		13,
		18,
		21,
		7,
		14,
		21,
		25,
		8,
		16,
		20,
		25,
		8,
		17,
		23,
		25,
		9,
		17,
		23,
		34,
		9,
		18,
		25,
		30,
		10,
		20,
		27,
		32,
		12,
		21,
		29,
		35,
		12,
		23,
		34,
		37,
		12,
		25,
		34,
		40,
		13,
		26,
		35,
		42,
		14,
		28,
		38,
		45,
		15,
		29,
		40,
		48,
		16,
		31,
		43,
		51,
		17,
		33,
		45,
		54,
		18,
		35,
		48,
		57,
		19,
		37,
		51,
		60,
		19,
		38,
		53,
		63,
		20,
		40,
		56,
		66,
		21,
		43,
		59,
		70,
		22,
		45,
		62,
		74,
		24,
		47,
		65,
		77,
		25,
		49,
		68,
		81
	], r = [
		7,
		10,
		13,
		17,
		10,
		16,
		22,
		28,
		15,
		26,
		36,
		44,
		20,
		36,
		52,
		64,
		26,
		48,
		72,
		88,
		36,
		64,
		96,
		112,
		40,
		72,
		108,
		130,
		48,
		88,
		132,
		156,
		60,
		110,
		160,
		192,
		72,
		130,
		192,
		224,
		80,
		150,
		224,
		264,
		96,
		176,
		260,
		308,
		104,
		198,
		288,
		352,
		120,
		216,
		320,
		384,
		132,
		240,
		360,
		432,
		144,
		280,
		408,
		480,
		168,
		308,
		448,
		532,
		180,
		338,
		504,
		588,
		196,
		364,
		546,
		650,
		224,
		416,
		600,
		700,
		224,
		442,
		644,
		750,
		252,
		476,
		690,
		816,
		270,
		504,
		750,
		900,
		300,
		560,
		810,
		960,
		312,
		588,
		870,
		1050,
		336,
		644,
		952,
		1110,
		360,
		700,
		1020,
		1200,
		390,
		728,
		1050,
		1260,
		420,
		784,
		1140,
		1350,
		450,
		812,
		1200,
		1440,
		480,
		868,
		1290,
		1530,
		510,
		924,
		1350,
		1620,
		540,
		980,
		1440,
		1710,
		570,
		1036,
		1530,
		1800,
		570,
		1064,
		1590,
		1890,
		600,
		1120,
		1680,
		1980,
		630,
		1204,
		1770,
		2100,
		660,
		1260,
		1860,
		2220,
		720,
		1316,
		1950,
		2310,
		750,
		1372,
		2040,
		2430
	];
	e.getBlocksCount = function(e, r) {
		switch (r) {
			case t.L: return n[(e - 1) * 4 + 0];
			case t.M: return n[(e - 1) * 4 + 1];
			case t.Q: return n[(e - 1) * 4 + 2];
			case t.H: return n[(e - 1) * 4 + 3];
			default: return;
		}
	}, e.getTotalCodewordsCount = function(e, n) {
		switch (n) {
			case t.L: return r[(e - 1) * 4 + 0];
			case t.M: return r[(e - 1) * 4 + 1];
			case t.Q: return r[(e - 1) * 4 + 2];
			case t.H: return r[(e - 1) * 4 + 3];
			default: return;
		}
	};
})), Rg = /* @__PURE__ */ e(((e) => {
	var t = /* @__PURE__ */ new Uint8Array(512), n = /* @__PURE__ */ new Uint8Array(256);
	(function() {
		let e = 1;
		for (let r = 0; r < 255; r++) t[r] = e, n[e] = r, e <<= 1, e & 256 && (e ^= 285);
		for (let e = 255; e < 512; e++) t[e] = t[e - 255];
	})(), e.log = function(e) {
		if (e < 1) throw Error("log(" + e + ")");
		return n[e];
	}, e.exp = function(e) {
		return t[e];
	}, e.mul = function(e, r) {
		return e === 0 || r === 0 ? 0 : t[n[e] + n[r]];
	};
})), zg = /* @__PURE__ */ e(((e) => {
	var t = Rg();
	e.mul = function(e, n) {
		let r = new Uint8Array(e.length + n.length - 1);
		for (let i = 0; i < e.length; i++) for (let a = 0; a < n.length; a++) r[i + a] ^= t.mul(e[i], n[a]);
		return r;
	}, e.mod = function(e, n) {
		let r = new Uint8Array(e);
		for (; r.length - n.length >= 0;) {
			let e = r[0];
			for (let i = 0; i < n.length; i++) r[i] ^= t.mul(n[i], e);
			let i = 0;
			for (; i < r.length && r[i] === 0;) i++;
			r = r.slice(i);
		}
		return r;
	}, e.generateECPolynomial = function(n) {
		let r = new Uint8Array([1]);
		for (let i = 0; i < n; i++) r = e.mul(r, new Uint8Array([1, t.exp(i)]));
		return r;
	};
})), Bg = /* @__PURE__ */ e(((e, t) => {
	var n = zg();
	function r(e) {
		this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
	}
	r.prototype.initialize = function(e) {
		this.degree = e, this.genPoly = n.generateECPolynomial(this.degree);
	}, r.prototype.encode = function(e) {
		if (!this.genPoly) throw Error("Encoder not initialized");
		let t = new Uint8Array(e.length + this.degree);
		t.set(e);
		let r = n.mod(t, this.genPoly), i = this.degree - r.length;
		if (i > 0) {
			let e = new Uint8Array(this.degree);
			return e.set(r, i), e;
		}
		return r;
	}, t.exports = r;
})), Vg = /* @__PURE__ */ e(((e) => {
	e.isValid = function(e) {
		return !isNaN(e) && e >= 1 && e <= 40;
	};
})), Hg = /* @__PURE__ */ e(((e) => {
	var t = "[0-9]+", n = "[A-Z $%*+\\-./:]+", r = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
	r = r.replace(/u/g, "\\u");
	var i = "(?:(?![A-Z0-9 $%*+\\-./:]|" + r + ")(?:.|[\r\n]))+";
	e.KANJI = new RegExp(r, "g"), e.BYTE_KANJI = /* @__PURE__ */ RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), e.BYTE = new RegExp(i, "g"), e.NUMERIC = new RegExp(t, "g"), e.ALPHANUMERIC = new RegExp(n, "g");
	var a = RegExp("^" + r + "$"), o = /* @__PURE__ */ RegExp("^[0-9]+$"), s = /* @__PURE__ */ RegExp("^[A-Z0-9 $%*+\\-./:]+$");
	e.testKanji = function(e) {
		return a.test(e);
	}, e.testNumeric = function(e) {
		return o.test(e);
	}, e.testAlphanumeric = function(e) {
		return s.test(e);
	};
})), Ug = /* @__PURE__ */ e(((e) => {
	var t = Vg(), n = Hg();
	e.NUMERIC = {
		id: "Numeric",
		bit: 1,
		ccBits: [
			10,
			12,
			14
		]
	}, e.ALPHANUMERIC = {
		id: "Alphanumeric",
		bit: 2,
		ccBits: [
			9,
			11,
			13
		]
	}, e.BYTE = {
		id: "Byte",
		bit: 4,
		ccBits: [
			8,
			16,
			16
		]
	}, e.KANJI = {
		id: "Kanji",
		bit: 8,
		ccBits: [
			8,
			10,
			12
		]
	}, e.MIXED = { bit: -1 }, e.getCharCountIndicator = function(e, n) {
		if (!e.ccBits) throw Error("Invalid mode: " + e);
		if (!t.isValid(n)) throw Error("Invalid version: " + n);
		return n >= 1 && n < 10 ? e.ccBits[0] : n < 27 ? e.ccBits[1] : e.ccBits[2];
	}, e.getBestModeForData = function(t) {
		return n.testNumeric(t) ? e.NUMERIC : n.testAlphanumeric(t) ? e.ALPHANUMERIC : n.testKanji(t) ? e.KANJI : e.BYTE;
	}, e.toString = function(e) {
		if (e && e.id) return e.id;
		throw Error("Invalid mode");
	}, e.isValid = function(e) {
		return e && e.bit && e.ccBits;
	};
	function r(t) {
		if (typeof t != "string") throw Error("Param is not a string");
		switch (t.toLowerCase()) {
			case "numeric": return e.NUMERIC;
			case "alphanumeric": return e.ALPHANUMERIC;
			case "kanji": return e.KANJI;
			case "byte": return e.BYTE;
			default: throw Error("Unknown mode: " + t);
		}
	}
	e.from = function(t, n) {
		if (e.isValid(t)) return t;
		try {
			return r(t);
		} catch {
			return n;
		}
	};
})), Wg = /* @__PURE__ */ e(((e) => {
	var t = Ag(), n = Lg(), r = jg(), i = Ug(), a = Vg(), o = 7973, s = t.getBCHDigit(o);
	function c(t, n, r) {
		for (let i = 1; i <= 40; i++) if (n <= e.getCapacity(i, r, t)) return i;
	}
	function l(e, t) {
		return i.getCharCountIndicator(e, t) + 4;
	}
	function u(e, t) {
		let n = 0;
		return e.forEach(function(e) {
			let r = l(e.mode, t);
			n += r + e.getBitsLength();
		}), n;
	}
	function d(t, n) {
		for (let r = 1; r <= 40; r++) if (u(t, r) <= e.getCapacity(r, n, i.MIXED)) return r;
	}
	e.from = function(e, t) {
		return a.isValid(e) ? parseInt(e, 10) : t;
	}, e.getCapacity = function(e, r, o) {
		if (!a.isValid(e)) throw Error("Invalid QR Code version");
		o === void 0 && (o = i.BYTE);
		let s = (t.getSymbolTotalCodewords(e) - n.getTotalCodewordsCount(e, r)) * 8;
		if (o === i.MIXED) return s;
		let c = s - l(o, e);
		switch (o) {
			case i.NUMERIC: return Math.floor(c / 10 * 3);
			case i.ALPHANUMERIC: return Math.floor(c / 11 * 2);
			case i.KANJI: return Math.floor(c / 13);
			case i.BYTE:
			default: return Math.floor(c / 8);
		}
	}, e.getBestVersionForData = function(e, t) {
		let n, i = r.from(t, r.M);
		if (Array.isArray(e)) {
			if (e.length > 1) return d(e, i);
			if (e.length === 0) return 1;
			n = e[0];
		} else n = e;
		return c(n.mode, n.getLength(), i);
	}, e.getEncodedBits = function(e) {
		if (!a.isValid(e) || e < 7) throw Error("Invalid QR Code version");
		let n = e << 12;
		for (; t.getBCHDigit(n) - s >= 0;) n ^= o << t.getBCHDigit(n) - s;
		return e << 12 | n;
	};
})), Gg = /* @__PURE__ */ e(((e) => {
	var t = Ag(), n = 1335, r = 21522, i = t.getBCHDigit(n);
	e.getEncodedBits = function(e, a) {
		let o = e.bit << 3 | a, s = o << 10;
		for (; t.getBCHDigit(s) - i >= 0;) s ^= n << t.getBCHDigit(s) - i;
		return (o << 10 | s) ^ r;
	};
})), Kg = /* @__PURE__ */ e(((e, t) => {
	var n = Ug();
	function r(e) {
		this.mode = n.NUMERIC, this.data = e.toString();
	}
	r.getBitsLength = function(e) {
		return 10 * Math.floor(e / 3) + (e % 3 ? e % 3 * 3 + 1 : 0);
	}, r.prototype.getLength = function() {
		return this.data.length;
	}, r.prototype.getBitsLength = function() {
		return r.getBitsLength(this.data.length);
	}, r.prototype.write = function(e) {
		let t, n, r;
		for (t = 0; t + 3 <= this.data.length; t += 3) n = this.data.substr(t, 3), r = parseInt(n, 10), e.put(r, 10);
		let i = this.data.length - t;
		i > 0 && (n = this.data.substr(t), r = parseInt(n, 10), e.put(r, i * 3 + 1));
	}, t.exports = r;
})), qg = /* @__PURE__ */ e(((e, t) => {
	var n = Ug(), r = /* @__PURE__ */ "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".split("");
	function i(e) {
		this.mode = n.ALPHANUMERIC, this.data = e;
	}
	i.getBitsLength = function(e) {
		return 11 * Math.floor(e / 2) + e % 2 * 6;
	}, i.prototype.getLength = function() {
		return this.data.length;
	}, i.prototype.getBitsLength = function() {
		return i.getBitsLength(this.data.length);
	}, i.prototype.write = function(e) {
		let t = 0;
		for (; t + 2 <= this.data.length; t += 2) {
			let n = r.indexOf(this.data[t]) * 45;
			n += r.indexOf(this.data[t + 1]), e.put(n, 11);
		}
		this.data.length % 2 && e.put(r.indexOf(this.data[t]), 6);
	}, t.exports = i;
})), Jg = /* @__PURE__ */ e(((e, t) => {
	var n = Ug();
	function r(e) {
		this.mode = n.BYTE, this.data = typeof e == "string" ? new TextEncoder().encode(e) : new Uint8Array(e);
	}
	r.getBitsLength = function(e) {
		return e * 8;
	}, r.prototype.getLength = function() {
		return this.data.length;
	}, r.prototype.getBitsLength = function() {
		return r.getBitsLength(this.data.length);
	}, r.prototype.write = function(e) {
		for (let t = 0, n = this.data.length; t < n; t++) e.put(this.data[t], 8);
	}, t.exports = r;
})), Yg = /* @__PURE__ */ e(((e, t) => {
	var n = Ug(), r = Ag();
	function i(e) {
		this.mode = n.KANJI, this.data = e;
	}
	i.getBitsLength = function(e) {
		return e * 13;
	}, i.prototype.getLength = function() {
		return this.data.length;
	}, i.prototype.getBitsLength = function() {
		return i.getBitsLength(this.data.length);
	}, i.prototype.write = function(e) {
		let t = 0;
		for (; t < this.data.length; t++) {
			let n = r.toSJIS(this.data[t]);
			if (n >= 33088 && n <= 40956) n -= 33088;
			else if (n >= 57408 && n <= 60351) n -= 49472;
			else throw Error("Invalid SJIS character: " + this.data[t] + "\nMake sure your charset is UTF-8");
			n = (n >>> 8 & 255) * 192 + (n & 255), e.put(n, 13);
		}
	}, t.exports = i;
})), Xg = /* @__PURE__ */ e(((e, t) => {
	var n = {
		single_source_shortest_paths: function(e, t, r) {
			var i = {}, a = {};
			a[t] = 0;
			var o = n.PriorityQueue.make();
			o.push(t, 0);
			for (var s, c, l, u, d, f, p, m, h; !o.empty();) for (l in s = o.pop(), c = s.value, u = s.cost, d = e[c] || {}, d) d.hasOwnProperty(l) && (f = d[l], p = u + f, m = a[l], h = a[l] === void 0, (h || m > p) && (a[l] = p, o.push(l, p), i[l] = c));
			if (r !== void 0 && a[r] === void 0) {
				var g = [
					"Could not find a path from ",
					t,
					" to ",
					r,
					"."
				].join("");
				throw Error(g);
			}
			return i;
		},
		extract_shortest_path_from_predecessor_list: function(e, t) {
			for (var n = [], r = t; r;) n.push(r), e[r], r = e[r];
			return n.reverse(), n;
		},
		find_path: function(e, t, r) {
			var i = n.single_source_shortest_paths(e, t, r);
			return n.extract_shortest_path_from_predecessor_list(i, r);
		},
		PriorityQueue: {
			make: function(e) {
				var t = n.PriorityQueue, r = {}, i;
				for (i in e ||= {}, t) t.hasOwnProperty(i) && (r[i] = t[i]);
				return r.queue = [], r.sorter = e.sorter || t.default_sorter, r;
			},
			default_sorter: function(e, t) {
				return e.cost - t.cost;
			},
			push: function(e, t) {
				var n = {
					value: e,
					cost: t
				};
				this.queue.push(n), this.queue.sort(this.sorter);
			},
			pop: function() {
				return this.queue.shift();
			},
			empty: function() {
				return this.queue.length === 0;
			}
		}
	};
	t !== void 0 && (t.exports = n);
})), Zg = /* @__PURE__ */ e(((e) => {
	var t = Ug(), n = Kg(), r = qg(), i = Jg(), a = Yg(), o = Hg(), s = Ag(), c = Xg();
	function l(e) {
		return unescape(encodeURIComponent(e)).length;
	}
	function u(e, t, n) {
		let r = [], i;
		for (; (i = e.exec(n)) !== null;) r.push({
			data: i[0],
			index: i.index,
			mode: t,
			length: i[0].length
		});
		return r;
	}
	function d(e) {
		let n = u(o.NUMERIC, t.NUMERIC, e), r = u(o.ALPHANUMERIC, t.ALPHANUMERIC, e), i, a;
		return s.isKanjiModeEnabled() ? (i = u(o.BYTE, t.BYTE, e), a = u(o.KANJI, t.KANJI, e)) : (i = u(o.BYTE_KANJI, t.BYTE, e), a = []), n.concat(r, i, a).sort(function(e, t) {
			return e.index - t.index;
		}).map(function(e) {
			return {
				data: e.data,
				mode: e.mode,
				length: e.length
			};
		});
	}
	function f(e, o) {
		switch (o) {
			case t.NUMERIC: return n.getBitsLength(e);
			case t.ALPHANUMERIC: return r.getBitsLength(e);
			case t.KANJI: return a.getBitsLength(e);
			case t.BYTE: return i.getBitsLength(e);
		}
	}
	function p(e) {
		return e.reduce(function(e, t) {
			let n = e.length - 1 >= 0 ? e[e.length - 1] : null;
			return n && n.mode === t.mode ? (e[e.length - 1].data += t.data, e) : (e.push(t), e);
		}, []);
	}
	function m(e) {
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			switch (i.mode) {
				case t.NUMERIC:
					n.push([
						i,
						{
							data: i.data,
							mode: t.ALPHANUMERIC,
							length: i.length
						},
						{
							data: i.data,
							mode: t.BYTE,
							length: i.length
						}
					]);
					break;
				case t.ALPHANUMERIC:
					n.push([i, {
						data: i.data,
						mode: t.BYTE,
						length: i.length
					}]);
					break;
				case t.KANJI:
					n.push([i, {
						data: i.data,
						mode: t.BYTE,
						length: l(i.data)
					}]);
					break;
				case t.BYTE: n.push([{
					data: i.data,
					mode: t.BYTE,
					length: l(i.data)
				}]);
			}
		}
		return n;
	}
	function h(e, n) {
		let r = {}, i = { start: {} }, a = ["start"];
		for (let o = 0; o < e.length; o++) {
			let s = e[o], c = [];
			for (let e = 0; e < s.length; e++) {
				let l = s[e], u = "" + o + e;
				c.push(u), r[u] = {
					node: l,
					lastCount: 0
				}, i[u] = {};
				for (let e = 0; e < a.length; e++) {
					let o = a[e];
					r[o] && r[o].node.mode === l.mode ? (i[o][u] = f(r[o].lastCount + l.length, l.mode) - f(r[o].lastCount, l.mode), r[o].lastCount += l.length) : (r[o] && (r[o].lastCount = l.length), i[o][u] = f(l.length, l.mode) + 4 + t.getCharCountIndicator(l.mode, n));
				}
			}
			a = c;
		}
		for (let e = 0; e < a.length; e++) i[a[e]].end = 0;
		return {
			map: i,
			table: r
		};
	}
	function g(e, o) {
		let c, l = t.getBestModeForData(e);
		if (c = t.from(o, l), c !== t.BYTE && c.bit < l.bit) throw Error("\"" + e + "\" cannot be encoded with mode " + t.toString(c) + ".\n Suggested mode is: " + t.toString(l));
		switch (c === t.KANJI && !s.isKanjiModeEnabled() && (c = t.BYTE), c) {
			case t.NUMERIC: return new n(e);
			case t.ALPHANUMERIC: return new r(e);
			case t.KANJI: return new a(e);
			case t.BYTE: return new i(e);
		}
	}
	e.fromArray = function(e) {
		return e.reduce(function(e, t) {
			return typeof t == "string" ? e.push(g(t, null)) : t.data && e.push(g(t.data, t.mode)), e;
		}, []);
	}, e.fromString = function(t, n) {
		let r = h(m(d(t, s.isKanjiModeEnabled())), n), i = c.find_path(r.map, "start", "end"), a = [];
		for (let e = 1; e < i.length - 1; e++) a.push(r.table[i[e]].node);
		return e.fromArray(p(a));
	}, e.rawSplit = function(t) {
		return e.fromArray(d(t, s.isKanjiModeEnabled()));
	};
})), Qg = /* @__PURE__ */ e(((e) => {
	var t = Ag(), n = jg(), r = Mg(), i = Ng(), a = Pg(), o = Fg(), s = Ig(), c = Lg(), l = Bg(), u = Wg(), d = Gg(), f = Ug(), p = Zg();
	function m(e, t) {
		let n = e.size, r = o.getPositions(t);
		for (let t = 0; t < r.length; t++) {
			let i = r[t][0], a = r[t][1];
			for (let t = -1; t <= 7; t++) if (!(i + t <= -1 || n <= i + t)) for (let r = -1; r <= 7; r++) a + r <= -1 || n <= a + r || (t >= 0 && t <= 6 && (r === 0 || r === 6) || r >= 0 && r <= 6 && (t === 0 || t === 6) || t >= 2 && t <= 4 && r >= 2 && r <= 4 ? e.set(i + t, a + r, !0, !0) : e.set(i + t, a + r, !1, !0));
		}
	}
	function h(e) {
		let t = e.size;
		for (let n = 8; n < t - 8; n++) {
			let t = n % 2 == 0;
			e.set(n, 6, t, !0), e.set(6, n, t, !0);
		}
	}
	function g(e, t) {
		let n = a.getPositions(t);
		for (let t = 0; t < n.length; t++) {
			let r = n[t][0], i = n[t][1];
			for (let t = -2; t <= 2; t++) for (let n = -2; n <= 2; n++) t === -2 || t === 2 || n === -2 || n === 2 || t === 0 && n === 0 ? e.set(r + t, i + n, !0, !0) : e.set(r + t, i + n, !1, !0);
		}
	}
	function _(e, t) {
		let n = e.size, r = u.getEncodedBits(t), i, a, o;
		for (let t = 0; t < 18; t++) i = Math.floor(t / 3), a = t % 3 + n - 8 - 3, o = (r >> t & 1) == 1, e.set(i, a, o, !0), e.set(a, i, o, !0);
	}
	function v(e, t, n) {
		let r = e.size, i = d.getEncodedBits(t, n), a, o;
		for (a = 0; a < 15; a++) o = (i >> a & 1) == 1, a < 6 ? e.set(a, 8, o, !0) : a < 8 ? e.set(a + 1, 8, o, !0) : e.set(r - 15 + a, 8, o, !0), a < 8 ? e.set(8, r - a - 1, o, !0) : a < 9 ? e.set(8, 15 - a - 1 + 1, o, !0) : e.set(8, 15 - a - 1, o, !0);
		e.set(r - 8, 8, 1, !0);
	}
	function y(e, t) {
		let n = e.size, r = -1, i = n - 1, a = 7, o = 0;
		for (let s = n - 1; s > 0; s -= 2) for (s === 6 && s--;;) {
			for (let n = 0; n < 2; n++) if (!e.isReserved(i, s - n)) {
				let r = !1;
				o < t.length && (r = (t[o] >>> a & 1) == 1), e.set(i, s - n, r), a--, a === -1 && (o++, a = 7);
			}
			if (i += r, i < 0 || n <= i) {
				i -= r, r = -r;
				break;
			}
		}
	}
	function b(e, n, i) {
		let a = new r();
		i.forEach(function(t) {
			a.put(t.mode.bit, 4), a.put(t.getLength(), f.getCharCountIndicator(t.mode, e)), t.write(a);
		});
		let o = (t.getSymbolTotalCodewords(e) - c.getTotalCodewordsCount(e, n)) * 8;
		for (a.getLengthInBits() + 4 <= o && a.put(0, 4); a.getLengthInBits() % 8 != 0;) a.putBit(0);
		let s = (o - a.getLengthInBits()) / 8;
		for (let e = 0; e < s; e++) a.put(e % 2 ? 17 : 236, 8);
		return x(a, e, n);
	}
	function x(e, n, r) {
		let i = t.getSymbolTotalCodewords(n), a = i - c.getTotalCodewordsCount(n, r), o = c.getBlocksCount(n, r), s = o - i % o, u = Math.floor(i / o), d = Math.floor(a / o), f = d + 1, p = u - d, m = new l(p), h = 0, g = Array(o), _ = Array(o), v = 0, y = new Uint8Array(e.buffer);
		for (let e = 0; e < o; e++) {
			let t = e < s ? d : f;
			g[e] = y.slice(h, h + t), _[e] = m.encode(g[e]), h += t, v = Math.max(v, t);
		}
		let b = new Uint8Array(i), x = 0, S, C;
		for (S = 0; S < v; S++) for (C = 0; C < o; C++) S < g[C].length && (b[x++] = g[C][S]);
		for (S = 0; S < p; S++) for (C = 0; C < o; C++) b[x++] = _[C][S];
		return b;
	}
	function S(e, n, r, a) {
		let o;
		if (Array.isArray(e)) o = p.fromArray(e);
		else if (typeof e == "string") {
			let t = n;
			if (!t) {
				let n = p.rawSplit(e);
				t = u.getBestVersionForData(n, r);
			}
			o = p.fromString(e, t || 40);
		} else throw Error("Invalid data");
		let c = u.getBestVersionForData(o, r);
		if (!c) throw Error("The amount of data is too big to be stored in a QR Code");
		if (!n) n = c;
		else if (n < c) throw Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + c + ".\n");
		let l = b(n, r, o), d = new i(t.getSymbolSize(n));
		return m(d, n), h(d), g(d, n), v(d, r, 0), n >= 7 && _(d, n), y(d, l), isNaN(a) && (a = s.getBestMask(d, v.bind(null, d, r))), s.applyMask(a, d), v(d, r, a), {
			modules: d,
			version: n,
			errorCorrectionLevel: r,
			maskPattern: a,
			segments: o
		};
	}
	e.create = function(e, r) {
		if (e === void 0 || e === "") throw Error("No input text");
		let i = n.M, a, o;
		return r !== void 0 && (i = n.from(r.errorCorrectionLevel, n.M), a = u.from(r.version), o = s.from(r.maskPattern), r.toSJISFunc && t.setToSJISFunction(r.toSJISFunc)), S(e, a, i, o);
	};
})), $g = /* @__PURE__ */ e(((e) => {
	function t(e) {
		if (typeof e == "number" && (e = e.toString()), typeof e != "string") throw Error("Color should be defined as hex string");
		let t = e.slice().replace("#", "").split("");
		if (t.length < 3 || t.length === 5 || t.length > 8) throw Error("Invalid hex color: " + e);
		(t.length === 3 || t.length === 4) && (t = Array.prototype.concat.apply([], t.map(function(e) {
			return [e, e];
		}))), t.length === 6 && t.push("F", "F");
		let n = parseInt(t.join(""), 16);
		return {
			r: n >> 24 & 255,
			g: n >> 16 & 255,
			b: n >> 8 & 255,
			a: n & 255,
			hex: "#" + t.slice(0, 6).join("")
		};
	}
	e.getOptions = function(e) {
		e ||= {}, e.color || (e.color = {});
		let n = e.margin === void 0 || e.margin === null || e.margin < 0 ? 4 : e.margin, r = e.width && e.width >= 21 ? e.width : void 0, i = e.scale || 4;
		return {
			width: r,
			scale: r ? 4 : i,
			margin: n,
			color: {
				dark: t(e.color.dark || "#000000ff"),
				light: t(e.color.light || "#ffffffff")
			},
			type: e.type,
			rendererOpts: e.rendererOpts || {}
		};
	}, e.getScale = function(e, t) {
		return t.width && t.width >= e + t.margin * 2 ? t.width / (e + t.margin * 2) : t.scale;
	}, e.getImageWidth = function(t, n) {
		let r = e.getScale(t, n);
		return Math.floor((t + n.margin * 2) * r);
	}, e.qrToImageData = function(t, n, r) {
		let i = n.modules.size, a = n.modules.data, o = e.getScale(i, r), s = Math.floor((i + r.margin * 2) * o), c = r.margin * o, l = [r.color.light, r.color.dark];
		for (let e = 0; e < s; e++) for (let n = 0; n < s; n++) {
			let u = (e * s + n) * 4, d = r.color.light;
			if (e >= c && n >= c && e < s - c && n < s - c) {
				let t = Math.floor((e - c) / o), r = Math.floor((n - c) / o);
				d = l[+!!a[t * i + r]];
			}
			t[u++] = d.r, t[u++] = d.g, t[u++] = d.b, t[u] = d.a;
		}
	};
})), e_ = /* @__PURE__ */ e(((e) => {
	var t = $g();
	function n(e, t, n) {
		e.clearRect(0, 0, t.width, t.height), t.style ||= {}, t.height = n, t.width = n, t.style.height = n + "px", t.style.width = n + "px";
	}
	function r() {
		try {
			return document.createElement("canvas");
		} catch {
			throw Error("You need to specify a canvas element");
		}
	}
	e.render = function(e, i, a) {
		let o = a, s = i;
		o !== void 0 || i && i.getContext || (o = i, i = void 0), i || (s = r()), o = t.getOptions(o);
		let c = t.getImageWidth(e.modules.size, o), l = s.getContext("2d"), u = l.createImageData(c, c);
		return t.qrToImageData(u.data, e, o), n(l, s, c), l.putImageData(u, 0, 0), s;
	}, e.renderToDataURL = function(t, n, r) {
		let i = r;
		i !== void 0 || n && n.getContext || (i = n, n = void 0), i ||= {};
		let a = e.render(t, n, i), o = i.type || "image/png", s = i.rendererOpts || {};
		return a.toDataURL(o, s.quality);
	};
})), t_ = /* @__PURE__ */ e(((e) => {
	var t = $g();
	function n(e, t) {
		let n = e.a / 255, r = t + "=\"" + e.hex + "\"";
		return n < 1 ? r + " " + t + "-opacity=\"" + n.toFixed(2).slice(1) + "\"" : r;
	}
	function r(e, t, n) {
		let r = e + t;
		return n !== void 0 && (r += " " + n), r;
	}
	function i(e, t, n) {
		let i = "", a = 0, o = !1, s = 0;
		for (let c = 0; c < e.length; c++) {
			let l = Math.floor(c % t), u = Math.floor(c / t);
			!l && !o && (o = !0), e[c] ? (s++, c > 0 && l > 0 && e[c - 1] || (i += o ? r("M", l + n, .5 + u + n) : r("m", a, 0), a = 0, o = !1), l + 1 < t && e[c + 1] || (i += r("h", s), s = 0)) : a++;
		}
		return i;
	}
	e.render = function(e, r, a) {
		let o = t.getOptions(r), s = e.modules.size, c = e.modules.data, l = s + o.margin * 2, u = o.color.light.a ? "<path " + n(o.color.light, "fill") + " d=\"M0 0h" + l + "v" + l + "H0z\"/>" : "", d = "<path " + n(o.color.dark, "stroke") + " d=\"" + i(c, s, o.margin) + "\"/>", f = "viewBox=\"0 0 " + l + " " + l + "\"", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" " + (o.width ? "width=\"" + o.width + "\" height=\"" + o.width + "\" " : "") + f + " shape-rendering=\"crispEdges\">" + u + d + "</svg>\n";
		return typeof a == "function" && a(null, p), p;
	};
})), n_ = /* @__PURE__ */ n((/* @__PURE__ */ e(((e) => {
	var t = kg(), n = Qg(), r = e_(), i = t_();
	function a(e, r, i, a, o) {
		let s = [].slice.call(arguments, 1), c = s.length, l = typeof s[c - 1] == "function";
		if (!l && !t()) throw Error("Callback required as last argument");
		if (l) {
			if (c < 2) throw Error("Too few arguments provided");
			c === 2 ? (o = i, i = r, r = a = void 0) : c === 3 && (r.getContext && o === void 0 ? (o = a, a = void 0) : (o = a, a = i, i = r, r = void 0));
		} else {
			if (c < 1) throw Error("Too few arguments provided");
			return c === 1 ? (i = r, r = a = void 0) : c === 2 && !r.getContext && (a = i, i = r, r = void 0), new Promise(function(t, o) {
				try {
					t(e(n.create(i, a), r, a));
				} catch (e) {
					o(e);
				}
			});
		}
		try {
			let t = n.create(i, a);
			o(null, e(t, r, a));
		} catch (e) {
			o(e);
		}
	}
	e.create = n.create, e.toCanvas = a.bind(null, r.render), e.toDataURL = a.bind(null, r.renderToDataURL), e.toString = a.bind(null, function(e, t, n) {
		return i.render(e, n);
	});
})))(), 1);
function r_(e) {
	if (!e.value) return null;
	try {
		return n_.create(e.value, {
			errorCorrectionLevel: e.level,
			version: e.version && e.version > 0 ? e.version : void 0
		}).modules;
	} catch {
		return null;
	}
}
function i_(e) {
	let t = r_(e);
	if (!t) return null;
	let { data: n, size: r } = t, i = [];
	for (let t = 0; t < r; t++) {
		let a = -1;
		for (let o = 0; o <= r; o++) o < r && n[t * r + o] ? a < 0 && (a = o) : a >= 0 && (i.push({
			height: 1,
			width: o - a,
			x: e.margin + a,
			y: e.margin + t
		}), a = -1);
	}
	return {
		runs: i,
		size: r + e.margin * 2
	};
}
function a_(e, t) {
	let n = i_(e);
	if (!n) return null;
	let r = t.width / n.size;
	return n.runs.map((e) => ({
		height: r,
		width: e.width * r,
		x: t.x + e.x * r,
		y: t.y + e.y * r
	}));
}
function o_(e, t, n = 3) {
	let r = r_(e);
	if (!r) return null;
	try {
		let { data: i, size: a } = r, o = a + e.margin * 2, s = document.createElement("canvas");
		s.width = Math.max(1, Math.round(t * n)), s.height = s.width;
		let c = s.getContext("2d");
		if (!c) return null;
		c.fillStyle = e.background, c.fillRect(0, 0, s.width, s.height);
		let l = s.width / o;
		c.fillStyle = e.color;
		for (let t = 0; t < a; t++) for (let n = 0; n < a; n++) if (i[t * a + n]) {
			let r = (n + e.margin) * l, i = (t + e.margin) * l;
			c.fillRect(r - .25, i - .25, l + .5, l + .5);
		}
		return s;
	} catch {
		return null;
	}
}
function s_(e) {
	return e.toDataURL("image/png");
}
function c_(e) {
	return {
		background: e.background ?? "transparent",
		displayValue: e.displayValue !== !1,
		fontSize: e.fontSize ?? 9,
		format: e.format ?? "CODE128",
		lineColor: e.color ?? "#111111",
		margin: e.margin ?? .5
	};
}
function l_(e, t) {
	return {
		background: e.background ?? "#ffffff",
		color: e.color ?? "#111111",
		level: e.level ?? "M",
		margin: e.margin ?? 4,
		value: t,
		version: e.version || void 0
	};
}
async function u_(e, t, n) {
	let { width: r, x: i, y: a } = n, o = Math.min(r, t.borderWidth ?? 0);
	if (o > 0 && t.borderColor !== "transparent") {
		let n = o / 2;
		e.draw.rect(i + n, a + n, Math.max(0, r - o), Math.max(0, r - o), {
			stroke: t.borderColor,
			strokeWidthMm: o
		});
	}
	if (t.logo) {
		let n = await Eg(t.logo, e.signal, e.imageLoadTimeoutMs);
		if (!n) {
			e.onWarning?.(R("core.image.loadFailedHint"));
			return;
		}
		let o = await wg(n, e.signal, e.imageLoadTimeoutMs), s = r * Math.max(10, Math.min(30, t.logoSize ?? 20)) / 100, c = i + (r - s) / 2, l = a + (r - s) / 2;
		e.draw.rect(c, l, s, s, { fill: t.background ?? "#ffffff" });
		let u = s / Math.max(o.naturalWidth, o.naturalHeight, 1), d = o.naturalWidth * u, f = o.naturalHeight * u;
		await e.draw.image(n, null, c + (s - d) / 2, l + (s - f) / 2, d, f);
	}
}
var d_ = oh({
	createProps: () => ({
		background: "transparent",
		color: "#111111",
		displayValue: !0,
		fontSize: 9,
		format: "CODE128",
		margin: .5,
		value: "1234567890"
	}),
	defaultSize: {
		height: 18,
		width: 50
	},
	icon: "barcode",
	inspectorSections: [{
		fields: [
			{
				binding: { appendable: !0 },
				key: "value",
				get label() {
					return R("elements.barcodeElement.contentLabel");
				},
				get placeholder() {
					return R("elements.barcodeElement.contentPlaceholder");
				},
				type: "string"
			},
			{
				key: "format",
				get label() {
					return R("elements.barcodeElement.formatLabel");
				},
				options: bg,
				type: "select"
			},
			{
				key: "displayValue",
				get label() {
					return R("elements.barcodeElement.displayValueLabel");
				},
				type: "boolean"
			},
			{
				advanced: !0,
				batchEditable: !0,
				key: "fontSize",
				get label() {
					return R("elements.barcodeElement.valueFontSizeLabel");
				},
				max: 40,
				min: 4,
				numberPresets: xg,
				showIf: (e) => e.displayValue !== !1,
				step: .5,
				type: "number",
				get unit() {
					return R("elements.barcodeElement.fontSizeUnit");
				}
			},
			{
				advanced: !0,
				key: "margin",
				get label() {
					return R("elements.barcodeElement.quietZoneLabel");
				},
				max: 5,
				min: 0,
				step: .1,
				type: "number",
				get unit() {
					return R("elements.barcodeElement.distanceUnit");
				}
			}
		],
		panel: { primary: ["value"] },
		get title() {
			return R("elements.barcodeElement.barcodeSection");
		}
	}, {
		fields: [{
			batchEditable: !0,
			key: "color",
			get label() {
				return R("elements.barcodeElement.barColorLabel");
			},
			type: "color"
		}, {
			batchEditable: !0,
			get help() {
				return R("elements.barcodeElement.transparentBackgroundHint");
			},
			key: "background",
			get label() {
				return R("elements.barcodeElement.backgroundColorLabel");
			},
			type: "color"
		}],
		get title() {
			return R("elements.barcodeElement.colorSection");
		}
	}],
	get label() {
		return R("elements.barcodeElement.barcodeSection");
	},
	order: 60,
	shortcut: "b",
	toHtml(e) {
		let t = e.props, n = c_(t), r = fg(t.value ?? "", n);
		if (!r) return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.2mm dashed #cc3333;color:#cc3333;font-size:8pt">${_g(R("elements.barcodeElement.invalidBarcode"))}</div>`;
		let i = Math.min(e.node.width / r.width, e.node.height / r.height), a = r.width * i, o = r.height * i, s = r.svg.replace(/width="[^"]*"/, `width="${a.toFixed(2)}mm"`).replace(/height="[^"]*"/, `height="${o.toFixed(2)}mm"`).replace("<svg", "<svg xmlns=\"http://www.w3.org/2000/svg\"");
		return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;background:${n.background}">${s}</div>`;
	},
	toolOptions: [
		"format",
		"displayValue",
		"fontSize",
		"color",
		"background"
	],
	async toPdf(e) {
		let t = e.props, n = c_(t), r = mg(t.value ?? "", n);
		r ? await gg(e.draw, r, e.node, n) : e.draw.rect(e.node.x, e.node.y, e.node.width, e.node.height, {
			fill: "#fff5f5",
			stroke: "#cc3333",
			strokeWidthMm: .2
		});
	},
	type: "barcode"
}), f_ = {
	dashed: [3, 2],
	dotted: [.4, 1.6],
	solid: []
};
function p_(e) {
	return f_[typeof e == "string" ? e : "solid"] ?? f_.solid;
}
function m_(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	return t.length === 3 && (t = t.split("").map((e) => e + e).join("")), /^[0-9a-fA-F]{6}$/.test(t) ? {
		b: parseInt(t.slice(4, 6), 16),
		g: parseInt(t.slice(2, 4), 16),
		r: parseInt(t.slice(0, 2), 16)
	} : null;
}
function h_(e) {
	if (typeof e != "string") return null;
	let t = e.trim(), n = t.match(/^#([\da-f]{3,8})$/i)?.[1];
	if (n) {
		let e = n.length === 3 || n.length === 4 ? [...n].map((e) => e + e).join("") : n;
		if (e.length !== 6 && e.length !== 8) return null;
		let t = m_(e.slice(0, 6));
		return t ? {
			...t,
			alpha: e.length === 8 ? parseInt(e.slice(6), 16) / 255 : 1
		} : null;
	}
	let r = t.match(/^rgba?\(([^)]+)\)$/i);
	if (!r) return null;
	let i = r[1].trim().split(/[\s,/]+/);
	if (i.length < 3 || i.length > 4 || i.some((e) => !/^[+-]?(?:\d*\.?\d+)%?$/.test(e))) return null;
	let a = i.slice(0, 3).map((e) => {
		let t = e.endsWith("%") ? 2.55 : 1;
		return Math.max(0, Math.min(255, Number.parseFloat(e) * t));
	});
	if (a.some((e) => !Number.isFinite(e))) return null;
	let o = i[3];
	return {
		alpha: o === void 0 ? 1 : Math.max(0, Math.min(1, Number.parseFloat(o) * (o.endsWith("%") ? .01 : 1))),
		b: a[2],
		g: a[1],
		r: a[0]
	};
}
function g_(e) {
	let t = h_(e);
	return t ? `#${[
		t.r,
		t.g,
		t.b
	].map((e) => Math.round(e * t.alpha + 255 * (1 - t.alpha)).toString(16).padStart(2, "0")).join("")}` : null;
}
function __(e) {
	if (typeof e != "string") return !0;
	let t = e.trim().toLowerCase();
	return t === "" || t === "transparent" || t === "none";
}
function v_(e) {
	return e === void 0 || __(e) ? "#ffffff" : g_(e) ?? e.trim();
}
function y_(e, t, n) {
	let r = __(e.stroke) ? 0 : Math.max(0, e.strokeWidth ?? 0), i = Math.max(0, e.radius ?? 0), a = e.dash === "dashed" || e.dash === "dotted" ? e.dash : "solid";
	return {
		background: __(e.fill) ? "transparent" : e.fill,
		borderColor: __(e.stroke) ? "transparent" : e.stroke,
		borderRadius: `${(i > 0 ? i + r / 2 : 0) * t}${n}`,
		borderStyle: a,
		borderWidth: `${r * t}${n}`,
		boxSizing: "border-box",
		height: "100%",
		width: "100%"
	};
}
var b_ = (e = []) => [{
	fields: [
		{
			batchEditable: !0,
			get help() {
				return R("elements.shapeProps.noFillHint");
			},
			key: "fill",
			get label() {
				return R("elements.shapeProps.fillLabel");
			},
			type: "color"
		},
		{
			batchEditable: !0,
			key: "stroke",
			get label() {
				return R("elements.shapeProps.borderColorLabel");
			},
			type: "color"
		},
		{
			batchEditable: !0,
			key: "strokeWidth",
			get label() {
				return R("elements.shapeProps.borderWidthLabel");
			},
			max: 10,
			min: 0,
			showIf: (e) => !__(e.stroke),
			step: .1,
			type: "number",
			get unit() {
				return R("elements.shapeProps.distanceUnit");
			}
		},
		{
			batchEditable: !0,
			key: "dash",
			get label() {
				return R("elements.shapeProps.borderStyleLabel");
			},
			options: [
				{
					get label() {
						return R("elements.shapeProps.solidOption");
					},
					value: "solid"
				},
				{
					get label() {
						return R("elements.shapeProps.dashedOption");
					},
					value: "dashed"
				},
				{
					get label() {
						return R("elements.shapeProps.dottedOption");
					},
					value: "dotted"
				}
			],
			showIf: (e) => !__(e.stroke),
			type: "select"
		},
		...e
	],
	panel: { primary: ["fill", "stroke"] },
	get title() {
		return R("elements.shapeProps.styleSection");
	}
}], x_ = oh({
	createProps: () => ({
		dash: "solid",
		fill: "transparent",
		stroke: "#333333",
		strokeWidth: .4
	}),
	defaultSize: {
		height: 40,
		width: 40
	},
	icon: "ellipse",
	inspectorSections: b_(),
	get label() {
		return R("elements.ellipseElement.displayName");
	},
	order: 30,
	shortcut: "e",
	toHtml(e) {
		return `<div style="${vg({
			...y_(e.props, 1, "mm"),
			borderRadius: "50%"
		})}"></div>`;
	},
	toolOptions: [
		"fill",
		"stroke",
		"strokeWidth",
		"dash"
	],
	toPdf(e) {
		let t = e.props;
		e.draw.ellipse(e.node.x, e.node.y, e.node.width, e.node.height, {
			dashMm: p_(t.dash),
			fill: t.fill,
			stroke: t.stroke,
			strokeWidthMm: t.strokeWidth
		});
	},
	type: "ellipse"
}), S_ = oh({
	createProps: () => ({
		fit: "contain",
		src: ""
	}),
	defaultSize: {
		height: 50,
		width: 50
	},
	fileDrop: {
		accepts(e) {
			return e.type.startsWith("image/");
		},
		async create({ file: e, imageLoadTimeoutMs: t, page: n, point: r }) {
			let i = await new Promise((t, n) => {
				let r = new FileReader();
				r.onload = function() {
					t(String(r.result));
				}, r.onerror = function() {
					n(new Wm(R("designer.pageView.imageReadFailed", { fileName: e.name })));
				}, r.readAsDataURL(e);
			}), a = await wg(i, void 0, t), o = a.naturalHeight > 0 ? a.naturalWidth / a.naturalHeight : 1, s = Math.min(n.width / 2, (n.height - 4) * o), c = s / (o || 1);
			return {
				height: c,
				props: { src: i },
				width: s,
				x: Math.max(0, r.x - s / 2),
				y: Math.max(0, r.y - c / 2)
			};
		}
	},
	icon: "image",
	inspectorSections: [{
		fields: [{
			bindable: !0,
			key: "src",
			get label() {
				return R("elements.imageElement.sourceLabel");
			},
			type: "image"
		}, {
			key: "fit",
			get label() {
				return R("elements.imageElement.fitLabel");
			},
			options: [
				{
					get label() {
						return R("elements.imageElement.containOption");
					},
					value: "contain"
				},
				{
					get label() {
						return R("elements.imageElement.coverOption");
					},
					value: "cover"
				},
				{
					get label() {
						return R("elements.imageElement.stretchOption");
					},
					value: "fill"
				}
			],
			type: "select"
		}],
		panel: { primary: ["src", "fit"] },
		get title() {
			return R("elements.imageElement.imageSection");
		}
	}],
	get label() {
		return R("elements.imageElement.imageSection");
	},
	order: 50,
	shortcut: "i",
	toHtml(e) {
		let t = typeof e.props.src == "string" ? e.props.src : "", n = typeof e.props.fit == "string" ? e.props.fit : "contain";
		return `<img src="${t.replaceAll("&", "&amp;").replaceAll("\"", "&quot;").replaceAll("<", "&lt;")}" style="width:100%;height:100%;display:block;object-fit:${n}" />`;
	},
	toolOptions: ["src", "fit"],
	async toPdf(e) {
		let t = typeof e.props.src == "string" ? e.props.src : "", n = typeof e.props.fit == "string" ? e.props.fit : "contain", r = await Eg(t, e.signal, e.imageLoadTimeoutMs);
		if (!r) {
			e.draw.rect(e.node.x, e.node.y, e.node.width, e.node.height, {
				fill: "#f3f3f3",
				stroke: "#999999",
				strokeWidthMm: .2
			});
			return;
		}
		if (n === "fill") {
			await e.draw.image(r, null, e.node.x, e.node.y, e.node.width, e.node.height);
			return;
		}
		let i = await C_(r, e.signal, e.imageLoadTimeoutMs);
		i ? await Og(e.draw, r, i, e.node, n) : await e.draw.image(r, null, e.node.x, e.node.y, e.node.width, e.node.height);
	},
	type: "image"
});
async function C_(e, t, n) {
	try {
		let r = await wg(e, t, n);
		return {
			height: r.naturalHeight,
			width: r.naturalWidth
		};
	} catch {
		return t?.throwIfAborted(), null;
	}
}
function w_(e, t, n) {
	let r = e.points?.[0] ?? {
		x: e.x,
		y: e.y + e.height / 2
	}, i = e.points?.[1] ?? {
		x: e.x + e.width,
		y: e.y + e.height / 2
	}, a = i.x - r.x, o = i.y - r.y;
	return {
		left: `${(r.x - e.x) * t}${n}`,
		position: "absolute",
		top: `${(r.y - e.y) * t}${n}`,
		transform: `rotate(${Math.atan2(o, a)}rad)`,
		transformOrigin: "0 0",
		width: `${Math.hypot(a, o) * t}${n}`
	};
}
function T_(e, t, n, r) {
	return {
		borderTopColor: e,
		borderTopStyle: t === "dashed" || t === "dotted" ? t : "solid",
		borderTopWidth: `${n}${r}`,
		boxSizing: "border-box",
		height: "0",
		position: "absolute",
		top: `${-n / 2}${r}`,
		width: "100%"
	};
}
var E_ = [{
	fields: [
		{
			batchEditable: !0,
			key: "color",
			get label() {
				return R("elements.lineElement.colorLabel");
			},
			type: "color"
		},
		{
			batchEditable: !0,
			key: "strokeWidth",
			get label() {
				return R("elements.lineElement.strokeWidthLabel");
			},
			max: 10,
			min: .1,
			step: .1,
			type: "number",
			get unit() {
				return R("elements.lineElement.distanceUnit");
			}
		},
		{
			batchEditable: !0,
			key: "dash",
			get label() {
				return R("elements.lineElement.strokeStyleLabel");
			},
			options: [
				{
					get label() {
						return R("elements.lineElement.solidOption");
					},
					value: "solid"
				},
				{
					get label() {
						return R("elements.lineElement.dashedOption");
					},
					value: "dashed"
				},
				{
					get label() {
						return R("elements.lineElement.dottedOption");
					},
					value: "dotted"
				}
			],
			type: "select"
		}
	],
	panel: { primary: ["color", "strokeWidth"] },
	get title() {
		return R("elements.lineElement.lineSection");
	}
}];
function D_(e) {
	let t = e.points ?? [];
	return [t[0] ?? {
		x: e.x,
		y: e.y + e.height / 2
	}, t[1] ?? {
		x: e.x + e.width,
		y: e.y + e.height / 2
	}];
}
var O_ = oh({
	createProps: () => ({
		color: "#333333",
		dash: "solid",
		strokeWidth: .4
	}),
	defaultSize: {
		height: 1,
		width: 80
	},
	icon: "line",
	inspectorSections: E_,
	get label() {
		return R("elements.lineElement.lineSection");
	},
	order: 40,
	pointBased: {
		createPoints: (e, t) => [e, t],
		hitTest({ node: e, point: t, points: n }) {
			let r = n[0] ?? {
				x: e.x,
				y: e.y + e.height / 2
			}, i = n[1] ?? {
				x: e.x + e.width,
				y: e.y + e.height / 2
			}, a = (Number(e.props.strokeWidth) || .4) / 2;
			return Nm(t, r, i) <= Math.max(a, .4);
		}
	},
	shortcut: "l",
	toHtml(e) {
		let t = e.props;
		return `<div style="${vg(w_(e.node, 1, "mm"))}"><div style="${vg(T_(t.color, t.dash, t.strokeWidth, "mm"))}"></div></div>`;
	},
	toolOptions: [
		"color",
		"strokeWidth",
		"dash"
	],
	toPdf(e) {
		let t = e.props, [n, r] = D_(e.node);
		e.draw.line(n.x, n.y, r.x, r.y, {
			color: t.color,
			dashMm: p_(t.dash),
			widthMm: t.strokeWidth
		});
	},
	type: "line"
});
function k_(e) {
	return {
		incoming: { ...e },
		outgoing: { ...e },
		point: { ...e }
	};
}
function A_(e, t = !1) {
	let n = e[0];
	if (!n) return "";
	let r = [`M ${n.point.x} ${n.point.y}`], i = t ? e.length : e.length - 1;
	for (let t = 0; t < i; t += 1) {
		let n = e[t], i = e[(t + 1) % e.length];
		r.push(`C ${n.outgoing.x} ${n.outgoing.y} ${i.incoming.x} ${i.incoming.y} ${i.point.x} ${i.point.y}`);
	}
	return t && r.push("Z"), r.join(" ");
}
function j_(e) {
	return {
		anchors: (Array.isArray(e.anchors) ? e.anchors : []).filter((e) => P_(e)),
		closed: e.closed === !0,
		viewHeight: M_(e.viewHeight, 1),
		viewWidth: M_(e.viewWidth, 1)
	};
}
function M_(e, t) {
	let n = Number(e);
	return Number.isFinite(n) && n > 0 ? n : t;
}
function N_(e) {
	return typeof e == "object" && !!e && "x" in e && "y" in e && Number.isFinite(e.x) && Number.isFinite(e.y);
}
function P_(e) {
	return typeof e == "object" && !!e && "point" in e && "incoming" in e && "outgoing" in e && N_(e.point) && N_(e.incoming) && N_(e.outgoing);
}
function F_(e, t, n, r, i) {
	let a = 1 - i;
	return a ** 3 * e + 3 * a ** 2 * i * t + 3 * a * i ** 2 * n + i ** 3 * r;
}
function I_(e, t, n, r) {
	let i = -e + 3 * t - 3 * n + r, a = 2 * (e - 2 * t + n), o = t - e, s = 2 ** -52 * Math.max(Math.abs(i), Math.abs(a), Math.abs(o)) * 8, c = [];
	if (Math.abs(i) <= s) Math.abs(a) > s && (c = [-o / a]);
	else {
		let e = a * a - 4 * i * o;
		if (e >= 0) {
			let t = -.5 * (a + (a < 0 ? -1 : 1) * Math.sqrt(e));
			c = t === 0 ? [-a / (2 * i)] : [t / i, o / t];
		}
	}
	return c.filter((e) => e > 0 && e < 1).map((i) => F_(e, t, n, r, i));
}
function L_(e, t) {
	let n = e.map((e) => e.point), r = t ? e.length : e.length - 1;
	for (let t = 0; t < r; t += 1) {
		let r = e[t], i = e[(t + 1) % e.length];
		for (let e of ["x", "y"]) for (let t of I_(r.point[e], r.outgoing[e], i.incoming[e], i.point[e])) n.push({
			...r.point,
			[e]: t
		});
	}
	return _m(n);
}
function R_(e, t) {
	let n = e.rotation * Math.PI / 180, r = e.width / t.viewWidth, i = e.height / t.viewHeight, a = Math.cos(n), o = Math.sin(n);
	function s(n) {
		let s = (n.x - t.viewWidth / 2) * r, c = (n.y - t.viewHeight / 2) * i;
		return {
			x: e.x + e.width / 2 + s * a - c * o,
			y: e.y + e.height / 2 + s * o + c * a
		};
	}
	return {
		cos: a,
		scaleX: r,
		scaleY: i,
		sin: o,
		toPage: s
	};
}
function z_(e, t) {
	return R_(e, j_(e.props)).toPage(t);
}
function B_(e) {
	let t = j_(e.props), n = !__(e.props.stroke ?? "#333333"), r = t.closed && !__(e.props.fill);
	if (!n && !r || t.anchors.length < (t.closed ? 1 : 2)) return;
	let { cos: i, scaleX: a, scaleY: o, sin: s, toPage: c } = R_(e, t), l = L_(t.anchors.map(({ incoming: e, outgoing: t, point: n }) => ({
		incoming: c(e),
		outgoing: c(t),
		point: c(n)
	})), t.closed);
	if (!n) return l;
	let u = H_(e.props) / 2, d = u * Math.hypot(a * i, o * s), f = u * Math.hypot(a * s, o * i);
	return {
		height: l.height + 2 * f,
		width: l.width + 2 * d,
		x: l.x - d,
		y: l.y - f
	};
}
function V_(e, t, n = {}) {
	let r = L_(e, t), i = .5, a = r.x - i, o = r.y - i, s = r.width + 2 * i, c = r.height + 2 * i;
	function l(e) {
		return {
			x: e.x - a,
			y: e.y - o
		};
	}
	return {
		height: c,
		props: {
			anchors: e.map((e) => ({
				incoming: l(e.incoming),
				outgoing: l(e.outgoing),
				point: l(e.point)
			})),
			closed: t,
			fill: n.fill ?? "none",
			stroke: n.stroke ?? "#333333",
			strokeWidth: n.strokeWidth ?? .4,
			viewHeight: c,
			viewWidth: s
		},
		rotation: 0,
		width: s,
		x: a,
		y: o
	};
}
function H_(e) {
	return M_(e.strokeWidth, .4);
}
var U_ = "pen-path";
function W_() {
	return {
		createProps() {
			return {
				anchors: [],
				closed: !1,
				fill: "none",
				stroke: "#333333",
				strokeWidth: .4,
				viewHeight: 1,
				viewWidth: 1
			};
		},
		defaultSize: {
			height: 20,
			width: 40
		},
		getLayoutBounds: B_,
		getMinSize: () => ({
			height: .1,
			width: .1
		}),
		icon: "rename",
		inspectorSections: [{
			fields: [
				{
					key: "stroke",
					get label() {
						return R("elements.penElement.stroke");
					},
					type: "color"
				},
				{
					key: "strokeWidth",
					get label() {
						return R("elements.penElement.strokeWidth");
					},
					min: .1,
					step: .1,
					type: "number",
					unit: "mm"
				},
				{
					key: "closed",
					get label() {
						return R("elements.penElement.closed");
					},
					type: "boolean"
				},
				{
					key: "fill",
					get label() {
						return R("elements.penElement.fill");
					},
					showIf: (e) => e.closed === !0,
					type: "color"
				}
			],
			panel: { primary: ["stroke", "strokeWidth"] },
			get title() {
				return R("elements.penElement.path");
			}
		}],
		get label() {
			return R("elements.penElement.tool");
		},
		order: 45,
		shortcut: "p",
		toHtml({ props: e }) {
			let t = j_(e), n = t.closed ? String(e.fill ?? "none") : "none";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${t.viewWidth} ${t.viewHeight}" preserveAspectRatio="none" style="overflow:visible"><path d="${A_(t.anchors, t.closed)}" fill="${_g(n)}" stroke="${_g(e.stroke ?? "#333333")}" stroke-width="${H_(e)}" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
		},
		toolHints: {
			get create() {
				return R("elements.penElement.help");
			},
			get edit() {
				return R("elements.penElement.editHelp");
			}
		},
		toolOptions: ["stroke", "strokeWidth"],
		toPdf({ draw: e, node: t, props: n }) {
			let r = j_(n), i = r.closed && !__(n.fill), a = !__(n.stroke);
			if (!r.anchors.length || !i && !a) return;
			let o = t.width / r.viewWidth, s = t.height / r.viewHeight, c = r.anchors.map((e) => ({
				incoming: {
					x: t.x + e.incoming.x * o,
					y: t.y + e.incoming.y * s
				},
				outgoing: {
					x: t.x + e.outgoing.x * o,
					y: t.y + e.outgoing.y * s
				},
				point: {
					x: t.x + e.point.x * o,
					y: t.y + e.point.y * s
				}
			}));
			e.path(A_(c, r.closed), {
				fill: i ? String(n.fill) : void 0,
				stroke: a ? String(n.stroke) : void 0,
				strokeWidthMm: H_(n) * Math.sqrt(o * s)
			});
		},
		type: U_,
		useLayoutBoundsForSelection: !0
	};
}
var G_ = W_(), K_ = 9e15, q_ = 1e9, J_ = "0123456789abcdef", Y_ = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", X_ = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Z_ = {
	precision: 20,
	rounding: 4,
	modulo: 1,
	toExpNeg: -7,
	toExpPos: 21,
	minE: -K_,
	maxE: K_,
	crypto: !1
}, Q_, $_, V = !0, e1 = "[DecimalError] ", t1 = e1 + "Invalid argument: ", n1 = e1 + "Precision limit exceeded", r1 = e1 + "crypto unavailable", i1 = "[object Decimal]", a1 = Math.floor, o1 = Math.pow, s1 = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, c1 = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, l1 = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, u1 = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, d1 = 1e7, H = 7, f1 = 0x1fffffffffffff, p1 = Y_.length - 1, m1 = X_.length - 1, U = { toStringTag: i1 };
U.absoluteValue = U.abs = function() {
	var e = new this.constructor(this);
	return e.s < 0 && (e.s = 1), W(e);
}, U.ceil = function() {
	return W(new this.constructor(this), this.e + 1, 2);
}, U.clampedTo = U.clamp = function(e, t) {
	var n, r = this, i = r.constructor;
	if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
	if (e.gt(t)) throw Error(t1 + t);
	return n = r.cmp(e), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r);
}, U.comparedTo = U.cmp = function(e) {
	var t, n, r, i, a = this, o = a.d, s = (e = new a.constructor(e)).d, c = a.s, l = e.s;
	if (!o || !s) return !c || !l ? NaN : c === l ? o === s ? 0 : !o ^ c < 0 ? 1 : -1 : c;
	if (!o[0] || !s[0]) return o[0] ? c : s[0] ? -l : 0;
	if (c !== l) return c;
	if (a.e !== e.e) return a.e > e.e ^ c < 0 ? 1 : -1;
	for (r = o.length, i = s.length, t = 0, n = r < i ? r : i; t < n; ++t) if (o[t] !== s[t]) return o[t] > s[t] ^ c < 0 ? 1 : -1;
	return r === i ? 0 : r > i ^ c < 0 ? 1 : -1;
}, U.cosine = U.cos = function() {
	var e, t, n = this, r = n.constructor;
	return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + H, r.rounding = 1, n = y1(r, R1(r, n)), r.precision = e, r.rounding = t, W($_ == 2 || $_ == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN);
}, U.cubeRoot = U.cbrt = function() {
	var e, t, n, r, i, a, o, s, c, l, u = this, d = u.constructor;
	if (!u.isFinite() || u.isZero()) return new d(u);
	for (V = !1, a = u.s * o1(u.s * u, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = h1(u.d), e = u.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = o1(n, 1 / 3), e = a1((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), r = new d(n), r.s = u.s) : r = new d(a.toString()), o = (e = d.precision) + 3;;) if (s = r, c = s.times(s).times(s), l = c.plus(u), r = b1(l.plus(u).times(s), l.plus(c), o + 2, 1), h1(s.d).slice(0, o) === (n = h1(r.d)).slice(0, o)) {
		if (n = n.slice(o - 3, o + 1), n == "9999" || !i && n == "4999") {
			if (!i && (W(s, e + 1, 0), s.times(s).times(s).eq(u))) {
				r = s;
				break;
			}
			o += 4, i = 1;
		} else {
			(!+n || !+n.slice(1) && n.charAt(0) == "5") && (W(r, e + 1, 1), t = !r.times(r).times(r).eq(u));
			break;
		}
	}
	return V = !0, W(r, e, d.rounding, t);
}, U.decimalPlaces = U.dp = function() {
	var e, t = this.d, n = NaN;
	if (t) {
		if (e = t.length - 1, n = (e - a1(this.e / H)) * H, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
		n < 0 && (n = 0);
	}
	return n;
}, U.dividedBy = U.div = function(e) {
	return b1(this, new this.constructor(e));
}, U.dividedToIntegerBy = U.divToInt = function(e) {
	var t = this, n = t.constructor;
	return W(b1(t, new n(e), 0, 1, 1), n.precision, n.rounding);
}, U.equals = U.eq = function(e) {
	return this.cmp(e) === 0;
}, U.floor = function() {
	return W(new this.constructor(this), this.e + 1, 3);
}, U.greaterThan = U.gt = function(e) {
	return this.cmp(e) > 0;
}, U.greaterThanOrEqualTo = U.gte = function(e) {
	var t = this.cmp(e);
	return t == 1 || t === 0;
}, U.hyperbolicCosine = U.cosh = function() {
	var e, t, n, r, i, a = this, o = a.constructor, s = new o(1);
	if (!a.isFinite()) return new o(a.s ? 1 / 0 : NaN);
	if (a.isZero()) return s;
	n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, i = a.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / L1(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = I1(o, 1, a.times(t), new o(1), !0);
	for (var c, l = e, u = new o(8); l--;) c = a.times(a), a = s.minus(c.times(u.minus(c.times(u))));
	return W(a, o.precision = n, o.rounding = r, !0);
}, U.hyperbolicSine = U.sinh = function() {
	var e, t, n, r, i = this, a = i.constructor;
	if (!i.isFinite() || i.isZero()) return new a(i);
	if (t = a.precision, n = a.rounding, a.precision = t + Math.max(i.e, i.sd()) + 4, a.rounding = 1, r = i.d.length, r < 3) i = I1(a, 2, i, i, !0);
	else {
		e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / L1(5, e)), i = I1(a, 2, i, i, !0);
		for (var o, s = new a(5), c = new a(16), l = new a(20); e--;) o = i.times(i), i = i.times(s.plus(o.times(c.times(o).plus(l))));
	}
	return a.precision = t, a.rounding = n, W(i, t, n, !0);
}, U.hyperbolicTangent = U.tanh = function() {
	var e, t, n = this, r = n.constructor;
	return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, b1(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s);
}, U.inverseCosine = U.acos = function() {
	var e = this, t = e.constructor, n = e.abs().cmp(1), r = t.precision, i = t.rounding;
	return n === -1 ? e.isZero() ? w1(t, r + 4, i).times(.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2)) : n === 0 ? e.isNeg() ? w1(t, r, i) : new t(0) : new t(NaN);
}, U.inverseHyperbolicCosine = U.acosh = function() {
	var e, t, n = this, r = n.constructor;
	return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, V = !1, n = n.times(n).minus(1).sqrt().plus(n), V = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n);
}, U.inverseHyperbolicSine = U.asinh = function() {
	var e, t, n = this, r = n.constructor;
	return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, V = !1, n = n.times(n).plus(1).sqrt().plus(n), V = !0, r.precision = e, r.rounding = t, n.ln());
}, U.inverseHyperbolicTangent = U.atanh = function() {
	var e, t, n, r, i = this, a = i.constructor;
	return i.isFinite() ? i.e >= 0 ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = a.precision, t = a.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? W(new a(i), e, t, !0) : (a.precision = n = r - i.e, i = b1(i.plus(1), new a(1).minus(i), n + e, 1), a.precision = e + 4, a.rounding = 1, i = i.ln(), a.precision = e, a.rounding = t, i.times(.5))) : new a(NaN);
}, U.inverseSine = U.asin = function() {
	var e, t, n, r, i = this, a = i.constructor;
	return i.isZero() ? new a(i) : (t = i.abs().cmp(1), n = a.precision, r = a.rounding, t === -1 ? (a.precision = n + 6, a.rounding = 1, i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = r, i.times(2)) : t === 0 ? (e = w1(a, n + 4, r).times(.5), e.s = i.s, e) : new a(NaN));
}, U.inverseTangent = U.atan = function() {
	var e, t, n, r, i, a, o, s, c, l = this, u = l.constructor, d = u.precision, f = u.rounding;
	if (!l.isFinite()) {
		if (!l.s) return new u(NaN);
		if (d + 4 <= m1) return o = w1(u, d + 4, f).times(.5), o.s = l.s, o;
	} else if (l.isZero()) return new u(l);
	else if (l.abs().eq(1) && d + 4 <= m1) return o = w1(u, d + 4, f).times(.25), o.s = l.s, o;
	for (u.precision = s = d + 10, u.rounding = 1, n = Math.min(28, s / H + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
	for (V = !1, t = Math.ceil(s / H), r = 1, c = l.times(l), o = new u(l), i = l; e !== -1;) if (i = i.times(c), a = o.minus(i.div(r += 2)), i = i.times(c), o = a.plus(i.div(r += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === a.d[e] && e--;);
	return n && (o = o.times(2 << n - 1)), V = !0, W(o, u.precision = d, u.rounding = f, !0);
}, U.isFinite = function() {
	return !!this.d;
}, U.isInteger = U.isInt = function() {
	return !!this.d && a1(this.e / H) > this.d.length - 2;
}, U.isNaN = function() {
	return !this.s;
}, U.isNegative = U.isNeg = function() {
	return this.s < 0;
}, U.isPositive = U.isPos = function() {
	return this.s > 0;
}, U.isZero = function() {
	return !!this.d && this.d[0] === 0;
}, U.lessThan = U.lt = function(e) {
	return this.cmp(e) < 0;
}, U.lessThanOrEqualTo = U.lte = function(e) {
	return this.cmp(e) < 1;
}, U.logarithm = U.log = function(e) {
	var t, n, r, i, a, o, s, c, l = this, u = l.constructor, d = u.precision, f = u.rounding, p = 5;
	if (e == null) e = new u(10), t = !0;
	else {
		if (e = new u(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new u(NaN);
		t = e.eq(10);
	}
	if (n = l.d, l.s < 0 || !n || !n[0] || l.eq(1)) return new u(n && !n[0] ? -1 / 0 : l.s == 1 ? n ? 0 : 1 / 0 : NaN);
	if (t) {
		if (n.length > 1) a = !0;
		else {
			for (i = n[0]; i % 10 == 0;) i /= 10;
			a = i !== 1;
		}
	}
	if (V = !1, s = d + p, o = j1(l, s), r = t ? C1(u, s + 10) : j1(e, s), c = b1(o, r, s, 1), _1(c.d, i = d, f)) do
		if (s += 10, o = j1(l, s), r = t ? C1(u, s + 10) : j1(e, s), c = b1(o, r, s, 1), !a) {
			+h1(c.d).slice(i + 1, i + 15) + 1 == 1e14 && (c = W(c, d + 1, 0));
			break;
		}
	while (_1(c.d, i += 10, f));
	return V = !0, W(c, d, f);
}, U.minus = U.sub = function(e) {
	var t, n, r, i, a, o, s, c, l, u, d, f, p = this, m = p.constructor;
	if (e = new m(e), !p.d || !e.d) return !p.s || !e.s ? e = new m(NaN) : p.d ? e.s = -e.s : e = new m(e.d || p.s !== e.s ? p : NaN), e;
	if (p.s != e.s) return e.s = -e.s, p.plus(e);
	if (l = p.d, f = e.d, s = m.precision, c = m.rounding, !l[0] || !f[0]) {
		if (f[0]) e.s = -e.s;
		else if (l[0]) e = new m(p);
		else return new m(c === 3 ? -0 : 0);
		return V ? W(e, s, c) : e;
	}
	if (n = a1(e.e / H), u = a1(p.e / H), l = l.slice(), a = u - n, a) {
		for (d = a < 0, d ? (t = l, a = -a, o = f.length) : (t = f, n = u, o = l.length), r = Math.max(Math.ceil(s / H), o) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--;) t.push(0);
		t.reverse();
	} else {
		for (r = l.length, o = f.length, d = r < o, d && (o = r), r = 0; r < o; r++) if (l[r] != f[r]) {
			d = l[r] < f[r];
			break;
		}
		a = 0;
	}
	for (d && (t = l, l = f, f = t, e.s = -e.s), o = l.length, r = f.length - o; r > 0; --r) l[o++] = 0;
	for (r = f.length; r > a;) {
		if (l[--r] < f[r]) {
			for (i = r; i && l[--i] === 0;) l[i] = d1 - 1;
			--l[i], l[r] += d1;
		}
		l[r] -= f[r];
	}
	for (; l[--o] === 0;) l.pop();
	for (; l[0] === 0; l.shift()) --n;
	return l[0] ? (e.d = l, e.e = S1(l, n), V ? W(e, s, c) : e) : new m(c === 3 ? -0 : 0);
}, U.modulo = U.mod = function(e) {
	var t, n = this, r = n.constructor;
	return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? W(new r(n), r.precision, r.rounding) : (V = !1, r.modulo == 9 ? (t = b1(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = b1(n, e, 0, r.modulo, 1), t = t.times(e), V = !0, n.minus(t));
}, U.naturalExponential = U.exp = function() {
	return A1(this);
}, U.naturalLogarithm = U.ln = function() {
	return j1(this);
}, U.negated = U.neg = function() {
	var e = new this.constructor(this);
	return e.s = -e.s, W(e);
}, U.plus = U.add = function(e) {
	var t, n, r, i, a, o, s, c, l, u, d = this, f = d.constructor;
	if (e = new f(e), !d.d || !e.d) return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
	if (d.s != e.s) return e.s = -e.s, d.minus(e);
	if (l = d.d, u = e.d, s = f.precision, c = f.rounding, !l[0] || !u[0]) return u[0] || (e = new f(d)), V ? W(e, s, c) : e;
	if (a = a1(d.e / H), r = a1(e.e / H), l = l.slice(), i = a - r, i) {
		for (i < 0 ? (n = l, i = -i, o = u.length) : (n = u, r = a, o = l.length), a = Math.ceil(s / H), o = a > o ? a + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--;) n.push(0);
		n.reverse();
	}
	for (o = l.length, i = u.length, o - i < 0 && (i = o, n = u, u = l, l = n), t = 0; i;) t = (l[--i] = l[i] + u[i] + t) / d1 | 0, l[i] %= d1;
	for (t && (l.unshift(t), ++r), o = l.length; l[--o] == 0;) l.pop();
	return e.d = l, e.e = S1(l, r), V ? W(e, s, c) : e;
}, U.precision = U.sd = function(e) {
	var t, n = this;
	if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(t1 + e);
	return n.d ? (t = T1(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
}, U.round = function() {
	var e = this, t = e.constructor;
	return W(new t(e), e.e + 1, t.rounding);
}, U.sine = U.sin = function() {
	var e, t, n = this, r = n.constructor;
	return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + H, r.rounding = 1, n = F1(r, R1(r, n)), r.precision = e, r.rounding = t, W($_ > 2 ? n.neg() : n, e, t, !0)) : new r(NaN);
}, U.squareRoot = U.sqrt = function() {
	var e, t, n, r, i, a, o = this, s = o.d, c = o.e, l = o.s, u = o.constructor;
	if (l !== 1 || !s || !s[0]) return new u(!l || l < 0 && (!s || s[0]) ? NaN : s ? o : 1 / 0);
	for (V = !1, l = Math.sqrt(+o), l == 0 || l == 1 / 0 ? (t = h1(s), (t.length + c) % 2 == 0 && (t += "0"), l = Math.sqrt(t), c = a1((c + 1) / 2) - (c < 0 || c % 2), l == 1 / 0 ? t = "5e" + c : (t = l.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + c), r = new u(t)) : r = new u(l.toString()), n = (c = u.precision) + 3;;) if (a = r, r = a.plus(b1(o, a, n + 2, 1)).times(.5), h1(a.d).slice(0, n) === (t = h1(r.d)).slice(0, n)) {
		if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
			if (!i && (W(a, c + 1, 0), a.times(a).eq(o))) {
				r = a;
				break;
			}
			n += 4, i = 1;
		} else {
			(!+t || !+t.slice(1) && t.charAt(0) == "5") && (W(r, c + 1, 1), e = !r.times(r).eq(o));
			break;
		}
	}
	return V = !0, W(r, c, u.rounding, e);
}, U.tangent = U.tan = function() {
	var e, t, n = this, r = n.constructor;
	return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = b1(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, W($_ == 2 || $_ == 4 ? n.neg() : n, e, t, !0)) : new r(NaN);
}, U.times = U.mul = function(e) {
	var t, n, r, i, a, o, s, c, l, u = this, d = u.constructor, f = u.d, p = (e = new d(e)).d;
	if (e.s *= u.s, !f || !f[0] || !p || !p[0]) return new d(!e.s || f && !f[0] && !p || p && !p[0] && !f ? NaN : !f || !p ? e.s / 0 : e.s * 0);
	for (n = a1(u.e / H) + a1(e.e / H), c = f.length, l = p.length, c < l && (a = f, f = p, p = a, o = c, c = l, l = o), a = [], o = c + l, r = o; r--;) a.push(0);
	for (r = l; --r >= 0;) {
		for (t = 0, i = c + r; i > r;) s = a[i] + p[r] * f[i - r - 1] + t, a[i--] = s % d1 | 0, t = s / d1 | 0;
		a[i] = (a[i] + t) % d1 | 0;
	}
	for (; !a[--o];) a.pop();
	return t ? ++n : a.shift(), e.d = a, e.e = S1(a, n), V ? W(e, d.precision, d.rounding) : e;
}, U.toBinary = function(e, t) {
	return z1(this, 2, e, t);
}, U.toDecimalPlaces = U.toDP = function(e, t) {
	var n = this, r = n.constructor;
	return n = new r(n), e === void 0 ? n : (g1(e, 0, q_), t === void 0 ? t = r.rounding : g1(t, 0, 8), W(n, e + n.e + 1, t));
}, U.toExponential = function(e, t) {
	var n, r = this, i = r.constructor;
	return e === void 0 ? n = x1(r, !0) : (g1(e, 0, q_), t === void 0 ? t = i.rounding : g1(t, 0, 8), r = W(new i(r), e + 1, t), n = x1(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
}, U.toFixed = function(e, t) {
	var n, r, i = this, a = i.constructor;
	return e === void 0 ? n = x1(i) : (g1(e, 0, q_), t === void 0 ? t = a.rounding : g1(t, 0, 8), r = W(new a(i), e + i.e + 1, t), n = x1(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
}, U.toFraction = function(e) {
	var t, n, r, i, a, o, s, c, l, u, d, f, p = this, m = p.d, h = p.constructor;
	if (!m) return new h(p);
	if (l = n = new h(1), r = c = new h(0), t = new h(r), a = t.e = T1(m) - p.e - 1, o = a % H, t.d[0] = o1(10, o < 0 ? H + o : o), e == null) e = a > 0 ? t : l;
	else {
		if (s = new h(e), !s.isInt() || s.lt(l)) throw Error(t1 + s);
		e = s.gt(t) ? a > 0 ? t : l : s;
	}
	for (V = !1, s = new h(h1(m)), u = h.precision, h.precision = a = m.length * H * 2; d = b1(s, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1;) n = r, r = i, i = l, l = c.plus(d.times(i)), c = i, i = t, t = s.minus(d.times(i)), s = i;
	return i = b1(e.minus(n), r, 0, 1, 1), c = c.plus(i.times(l)), n = n.plus(i.times(r)), c.s = l.s = p.s, f = b1(l, r, a, 1).minus(p).abs().cmp(b1(c, n, a, 1).minus(p).abs()) < 1 ? [l, r] : [c, n], h.precision = u, V = !0, f;
}, U.toHexadecimal = U.toHex = function(e, t) {
	return z1(this, 16, e, t);
}, U.toNearest = function(e, t) {
	var n = this, r = n.constructor;
	if (n = new r(n), e == null) {
		if (!n.d) return n;
		e = new r(1), t = r.rounding;
	} else {
		if (e = new r(e), t === void 0 ? t = r.rounding : g1(t, 0, 8), !n.d) return e.s ? n : e;
		if (!e.d) return e.s && (e.s = n.s), e;
	}
	return e.d[0] ? (V = !1, n = b1(n, e, 0, t, 1).times(e), V = !0, W(n)) : (e.s = n.s, n = e), n;
}, U.toNumber = function() {
	return +this;
}, U.toOctal = function(e, t) {
	return z1(this, 8, e, t);
}, U.toPower = U.pow = function(e) {
	var t, n, r, i, a, o, s = this, c = s.constructor, l = +(e = new c(e));
	if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new c(o1(+s, l));
	if (s = new c(s), s.eq(1)) return s;
	if (r = c.precision, a = c.rounding, e.eq(1)) return W(s, r, a);
	if (t = a1(e.e / H), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= f1) return i = D1(c, s, n, r), e.s < 0 ? new c(1).div(i) : W(i, r, a);
	if (o = s.s, o < 0) {
		if (t < e.d.length - 1) return new c(NaN);
		if (e.d[t] & 1 || (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1) return s.s = o, s;
	}
	return n = o1(+s, l), t = n == 0 || !isFinite(n) ? a1(l * (Math.log("0." + h1(s.d)) / Math.LN10 + s.e + 1)) : new c(n + "").e, t > c.maxE + 1 || t < c.minE - 1 ? new c(t > 0 ? o / 0 : 0) : (V = !1, c.rounding = s.s = 1, n = Math.min(12, (t + "").length), i = A1(e.times(j1(s, r + n)), r), i.d && (i = W(i, r + 5, 1), _1(i.d, r, a) && (t = r + 10, i = W(A1(e.times(j1(s, t + n)), t), t + 5, 1), +h1(i.d).slice(r + 1, r + 15) + 1 == 1e14 && (i = W(i, r + 1, 0)))), i.s = o, V = !0, c.rounding = a, W(i, r, a));
}, U.toPrecision = function(e, t) {
	var n, r = this, i = r.constructor;
	return e === void 0 ? n = x1(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (g1(e, 1, q_), t === void 0 ? t = i.rounding : g1(t, 0, 8), r = W(new i(r), e, t), n = x1(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + n : n;
}, U.toSignificantDigits = U.toSD = function(e, t) {
	var n = this, r = n.constructor;
	return e === void 0 ? (e = r.precision, t = r.rounding) : (g1(e, 1, q_), t === void 0 ? t = r.rounding : g1(t, 0, 8)), W(new r(n), e, t);
}, U.toString = function() {
	var e = this, t = e.constructor, n = x1(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
	return e.isNeg() && !e.isZero() ? "-" + n : n;
}, U.truncated = U.trunc = function() {
	return W(new this.constructor(this), this.e + 1, 1);
}, U.valueOf = U.toJSON = function() {
	var e = this, t = e.constructor, n = x1(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
	return e.isNeg() ? "-" + n : n;
};
function h1(e) {
	var t, n, r, i = e.length - 1, a = "", o = e[0];
	if (i > 0) {
		for (a += o, t = 1; t < i; t++) r = e[t] + "", n = H - r.length, n && (a += E1(n)), a += r;
		o = e[t], r = o + "", n = H - r.length, n && (a += E1(n));
	} else if (o === 0) return "0";
	for (; o % 10 == 0;) o /= 10;
	return a + o;
}
function g1(e, t, n) {
	if (e !== ~~e || e < t || e > n) throw Error(t1 + e);
}
function _1(e, t, n, r) {
	for (var i, a = e[0], o, s; a >= 10; a /= 10) --t;
	return --t < 0 ? (t += H, i = 0) : (i = Math.ceil((t + 1) / H), t %= H), a = o1(10, H - t), s = e[i] % a | 0, r == null ? t < 3 ? (t == 0 ? s = s / 100 | 0 : t == 1 && (s = s / 10 | 0), o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 5e4 || s == 0) : o = (n < 4 && s + 1 == a || n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == o1(10, t - 2) - 1 || (s == a / 2 || s == 0) && !(e[i + 1] / a / 100 | 0) : t < 4 ? (t == 0 ? s = s / 1e3 | 0 : t == 1 ? s = s / 100 | 0 : t == 2 && (s = s / 10 | 0), o = (r || n < 4) && s == 9999 || !r && n > 3 && s == 4999) : o = ((r || n < 4) && s + 1 == a || !r && n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 1e3 | 0) == o1(10, t - 3) - 1, o;
}
function v1(e, t, n) {
	for (var r, i = [0], a, o = 0, s = e.length; o < s;) {
		for (a = i.length; a--;) i[a] *= t;
		for (i[0] += J_.indexOf(e.charAt(o++)), r = 0; r < i.length; r++) i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n);
	}
	return i.reverse();
}
function y1(e, t) {
	var n, r, i;
	if (t.isZero()) return t;
	r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / L1(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = I1(e, 1, t.times(i), new e(1));
	for (var a = n; a--;) {
		var o = t.times(t);
		t = o.times(o).minus(o).times(8).plus(1);
	}
	return e.precision -= n, t;
}
var b1 = (function() {
	function e(e, t, n) {
		var r, i = 0, a = e.length;
		for (e = e.slice(); a--;) r = e[a] * t + i, e[a] = r % n | 0, i = r / n | 0;
		return i && e.unshift(i), e;
	}
	function t(e, t, n, r) {
		var i, a;
		if (n != r) a = n > r ? 1 : -1;
		else for (i = a = 0; i < n; i++) if (e[i] != t[i]) {
			a = e[i] > t[i] ? 1 : -1;
			break;
		}
		return a;
	}
	function n(e, t, n, r) {
		for (var i = 0; n--;) e[n] -= i, i = +(e[n] < t[n]), e[n] = i * r + e[n] - t[n];
		for (; !e[0] && e.length > 1;) e.shift();
	}
	return function(r, i, a, o, s, c) {
		var l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k = r.constructor, ee = r.s == i.s ? 1 : -1, A = r.d, te = i.d;
		if (!A || !A[0] || !te || !te[0]) return new k(!r.s || !i.s || (A ? te && A[0] == te[0] : !te) ? NaN : A && A[0] == 0 || !te ? ee * 0 : ee / 0);
		for (c ? (p = 1, u = r.e - i.e) : (c = d1, p = H, u = a1(r.e / p) - a1(i.e / p)), D = te.length, T = A.length, _ = new k(ee), v = _.d = [], d = 0; te[d] == (A[d] || 0); d++);
		if (te[d] > (A[d] || 0) && u--, a == null ? (S = a = k.precision, o = k.rounding) : S = s ? a + (r.e - i.e) + 1 : a, S < 0) v.push(1), m = !0;
		else {
			if (S = S / p + 2 | 0, d = 0, D == 1) {
				for (f = 0, te = te[0], S++; (d < T || f) && S--; d++) C = f * c + (A[d] || 0), v[d] = C / te | 0, f = C % te | 0;
				m = f || d < T;
			} else {
				for (f = c / (te[0] + 1) | 0, f > 1 && (te = e(te, f, c), A = e(A, f, c), D = te.length, T = A.length), w = D, y = A.slice(0, D), b = y.length; b < D;) y[b++] = 0;
				O = te.slice(), O.unshift(0), E = te[0], te[1] >= c / 2 && ++E;
				do
					f = 0, l = t(te, y, D, b), l < 0 ? (x = y[0], D != b && (x = x * c + (y[1] || 0)), f = x / E | 0, f > 1 ? (f >= c && (f = c - 1), h = e(te, f, c), g = h.length, b = y.length, l = t(h, y, g, b), l == 1 && (f--, n(h, D < g ? O : te, g, c))) : (f == 0 && (l = f = 1), h = te.slice()), g = h.length, g < b && h.unshift(0), n(y, h, b, c), l == -1 && (b = y.length, l = t(te, y, D, b), l < 1 && (f++, n(y, D < b ? O : te, b, c))), b = y.length) : l === 0 && (f++, y = [0]), v[d++] = f, l && y[0] ? y[b++] = A[w] || 0 : (y = [A[w]], b = 1);
				while ((w++ < T || y[0] !== void 0) && S--);
				m = y[0] !== void 0;
			}
			v[0] || v.shift();
		}
		if (p == 1) _.e = u, Q_ = m;
		else {
			for (d = 1, f = v[0]; f >= 10; f /= 10) d++;
			_.e = d + u * p - 1, W(_, s ? a + _.e + 1 : a, o, m);
		}
		return _;
	};
})();
function W(e, t, n, r) {
	var i, a, o, s, c, l, u, d, f, p = e.constructor;
	e: if (t != null) {
		if (d = e.d, !d) return e;
		for (i = 1, s = d[0]; s >= 10; s /= 10) i++;
		if (a = t - i, a < 0) a += H, o = t, u = d[f = 0], c = u / o1(10, i - o - 1) % 10 | 0;
		else if (f = Math.ceil((a + 1) / H), s = d.length, f >= s) {
			if (r) {
				for (; s++ <= f;) d.push(0);
				u = c = 0, i = 1, a %= H, o = a - H + 1;
			} else break e;
		} else {
			for (u = s = d[f], i = 1; s >= 10; s /= 10) i++;
			a %= H, o = a - H + i, c = o < 0 ? 0 : u / o1(10, i - o - 1) % 10 | 0;
		}
		if (r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? u : u % o1(10, i - o - 1)), l = n < 4 ? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : c > 5 || c == 5 && (n == 4 || r || n == 6 && (a > 0 ? o > 0 ? u / o1(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0]) return d.length = 0, l ? (t -= e.e + 1, d[0] = o1(10, (H - t % H) % H), e.e = -t || 0) : d[0] = e.e = 0, e;
		if (a == 0 ? (d.length = f, s = 1, f--) : (d.length = f + 1, s = o1(10, H - a), d[f] = o > 0 ? (u / o1(10, i - o) % o1(10, o) | 0) * s : 0), l) for (;;) if (f == 0) {
			for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
			for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
			a != s && (e.e++, d[0] == d1 && (d[0] = 1));
			break;
		} else {
			if (d[f] += s, d[f] != d1) break;
			d[f--] = 0, s = 1;
		}
		for (a = d.length; d[--a] === 0;) d.pop();
	}
	return V && (e.e > p.maxE ? (e.d = null, e.e = NaN) : e.e < p.minE && (e.e = 0, e.d = [0])), e;
}
function x1(e, t, n) {
	if (!e.isFinite()) return M1(e);
	var r, i = e.e, a = h1(e.d), o = a.length;
	return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + E1(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (a = "0." + E1(-i - 1) + a, n && (r = n - o) > 0 && (a += E1(r))) : i >= o ? (a += E1(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + E1(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += E1(r))), a;
}
function S1(e, t) {
	var n = e[0];
	for (t *= H; n >= 10; n /= 10) t++;
	return t;
}
function C1(e, t, n) {
	if (t > p1) throw V = !0, n && (e.precision = n), Error(n1);
	return W(new e(Y_), t, 1, !0);
}
function w1(e, t, n) {
	if (t > m1) throw Error(n1);
	return W(new e(X_), t, n, !0);
}
function T1(e) {
	var t = e.length - 1, n = t * H + 1;
	if (t = e[t], t) {
		for (; t % 10 == 0; t /= 10) n--;
		for (t = e[0]; t >= 10; t /= 10) n++;
	}
	return n;
}
function E1(e) {
	for (var t = ""; e--;) t += "0";
	return t;
}
function D1(e, t, n, r) {
	var i, a = new e(1), o = Math.ceil(r / H + 4);
	for (V = !1;;) {
		if (n % 2 && (a = a.times(t), B1(a.d, o) && (i = !0)), n = a1(n / 2), n === 0) {
			n = a.d.length - 1, i && a.d[n] === 0 && ++a.d[n];
			break;
		}
		t = t.times(t), B1(t.d, o);
	}
	return V = !0, a;
}
function O1(e) {
	return e.d[e.d.length - 1] & 1;
}
function k1(e, t, n) {
	for (var r, i, a = new e(t[0]), o = 0; ++o < t.length;) {
		if (i = new e(t[o]), !i.s) {
			a = i;
			break;
		}
		r = a.cmp(i), (r === n || r === 0 && a.s === n) && (a = i);
	}
	return a;
}
function A1(e, t) {
	var n, r, i, a, o, s, c, l = 0, u = 0, d = 0, f = e.constructor, p = f.rounding, m = f.precision;
	if (!e.d || !e.d[0] || e.e > 17) return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
	for (t == null ? (V = !1, c = m) : c = t, s = new f(.03125); e.e > -2;) e = e.times(s), d += 5;
	for (r = Math.log(o1(2, d)) / Math.LN10 * 2 + 5 | 0, c += r, n = a = o = new f(1), f.precision = c;;) {
		if (a = W(a.times(e), c, 1), n = n.times(++u), s = o.plus(b1(a, n, c, 1)), h1(s.d).slice(0, c) === h1(o.d).slice(0, c)) {
			for (i = d; i--;) o = W(o.times(o), c, 1);
			if (t == null) {
				if (l < 3 && _1(o.d, c - r, p, l)) f.precision = c += 10, n = a = s = new f(1), u = 0, l++;
				else return W(o, f.precision = m, p, V = !0);
			} else return f.precision = m, o;
		}
		o = s;
	}
}
function j1(e, t) {
	var n, r, i, a, o, s, c, l, u, d, f, p = 1, m = 10, h = e, g = h.d, _ = h.constructor, v = _.rounding, y = _.precision;
	if (h.s < 0 || !g || !g[0] || !h.e && g[0] == 1 && g.length == 1) return new _(g && !g[0] ? -1 / 0 : h.s == 1 ? g ? 0 : h : NaN);
	if (t == null ? (V = !1, u = y) : u = t, _.precision = u += m, n = h1(g), r = n.charAt(0), Math.abs(a = h.e) < 15e14) {
		for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3;) h = h.times(e), n = h1(h.d), r = n.charAt(0), p++;
		a = h.e, r > 1 ? (h = new _("0." + n), a++) : h = new _(r + "." + n.slice(1));
	} else return l = C1(_, u + 2, y).times(a + ""), h = j1(new _(r + "." + n.slice(1)), u - m).plus(l), _.precision = y, t == null ? W(h, y, v, V = !0) : h;
	for (d = h, c = o = h = b1(h.minus(1), h.plus(1), u, 1), f = W(h.times(h), u, 1), i = 3;;) {
		if (o = W(o.times(f), u, 1), l = c.plus(b1(o, new _(i), u, 1)), h1(l.d).slice(0, u) === h1(c.d).slice(0, u)) {
			if (c = c.times(2), a !== 0 && (c = c.plus(C1(_, u + 2, y).times(a + ""))), c = b1(c, new _(p), u, 1), t == null) {
				if (_1(c.d, u - m, v, s)) _.precision = u += m, l = o = h = b1(d.minus(1), d.plus(1), u, 1), f = W(h.times(h), u, 1), i = s = 1;
				else return W(c, _.precision = y, v, V = !0);
			} else return _.precision = y, c;
		}
		c = l, i += 2;
	}
}
function M1(e) {
	return String(e.s * e.s / 0);
}
function N1(e, t) {
	var n, r, i;
	for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++);
	for (i = t.length; t.charCodeAt(i - 1) === 48; --i);
	if (t = t.slice(r, i), t) {
		if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % H, n < 0 && (r += H), r < i) {
			for (r && e.d.push(+t.slice(0, r)), i -= H; r < i;) e.d.push(+t.slice(r, r += H));
			t = t.slice(r), r = H - t.length;
		} else r -= i;
		for (; r--;) t += "0";
		e.d.push(+t), V && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
	} else e.e = 0, e.d = [0];
	return e;
}
function P1(e, t) {
	var n, r, i, a, o, s, c, l, u;
	if (t.indexOf("_") > -1) {
		if (t = t.replace(/(\d)_(?=\d)/g, "$1"), u1.test(t)) return N1(e, t);
	} else if (t === "Infinity" || t === "NaN") return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
	if (c1.test(t)) n = 16, t = t.toLowerCase();
	else if (s1.test(t)) n = 2;
	else if (l1.test(t)) n = 8;
	else throw Error(t1 + t);
	for (a = t.search(/p/i), a > 0 ? (c = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), o = a >= 0, r = e.constructor, o && (t = t.replace(".", ""), s = t.length, a = s - a, i = D1(r, new r(n), a, a * 2)), l = v1(t, n, d1), u = l.length - 1, a = u; l[a] === 0; --a) l.pop();
	return a < 0 ? new r(e.s * 0) : (e.e = S1(l, u), e.d = l, V = !1, o && (e = b1(e, i, s * 4)), c && (e = e.times(Math.abs(c) < 54 ? o1(2, c) : O0.pow(2, c))), V = !0, e);
}
function F1(e, t) {
	var n, r = t.d.length;
	if (r < 3) return t.isZero() ? t : I1(e, 2, t, t);
	n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / L1(5, n)), t = I1(e, 2, t, t);
	for (var i, a = new e(5), o = new e(16), s = new e(20); n--;) i = t.times(t), t = t.times(a.plus(i.times(o.times(i).minus(s))));
	return t;
}
function I1(e, t, n, r, i) {
	var a, o, s, c, l = 1, u = e.precision, d = Math.ceil(u / H);
	for (V = !1, c = n.times(n), s = new e(r);;) {
		if (o = b1(s.times(c), new e(t++ * t++), u, 1), s = i ? r.plus(o) : r.minus(o), r = b1(o.times(c), new e(t++ * t++), u, 1), o = s.plus(r), o.d[d] !== void 0) {
			for (a = d; o.d[a] === s.d[a] && a--;);
			if (a == -1) break;
		}
		a = s, s = r, r = o, o = a, l++;
	}
	return V = !0, o.d.length = d + 1, o;
}
function L1(e, t) {
	for (var n = e; --t;) n *= e;
	return n;
}
function R1(e, t) {
	var n, r = t.s < 0, i = w1(e, e.precision, 1), a = i.times(.5);
	if (t = t.abs(), t.lte(a)) return $_ = r ? 4 : 1, t;
	if (n = t.divToInt(i), n.isZero()) $_ = r ? 3 : 2;
	else {
		if (t = t.minus(n.times(i)), t.lte(a)) return $_ = O1(n) ? r ? 2 : 3 : r ? 4 : 1, t;
		$_ = O1(n) ? r ? 1 : 4 : r ? 3 : 2;
	}
	return t.minus(i).abs();
}
function z1(e, t, n, r) {
	var i, a, o, s, c, l, u, d, f, p = e.constructor, m = n !== void 0;
	if (m ? (g1(n, 1, q_), r === void 0 ? r = p.rounding : g1(r, 0, 8)) : (n = p.precision, r = p.rounding), !e.isFinite()) u = M1(e);
	else {
		for (u = x1(e), o = u.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (u = u.replace(".", ""), f = new p(1), f.e = u.length - o, f.d = v1(x1(f), 10, i), f.e = f.d.length), d = v1(u, 10, i), a = c = d.length; d[--c] == 0;) d.pop();
		if (!d[0]) u = m ? "0p+0" : "0";
		else {
			if (o < 0 ? a-- : (e = new p(e), e.d = d, e.e = a, e = b1(e, f, n, r, 0, i), d = e.d, a = e.e, l = Q_), o = d[n], s = i / 2, l ||= d[n + 1] !== void 0, l = r < 4 ? (o !== void 0 || l) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > s || o === s && (r === 4 || l || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), d.length = n, l) for (; ++d[--n] > i - 1;) d[n] = 0, n || (++a, d.unshift(1));
			for (c = d.length; !d[c - 1]; --c);
			for (o = 0, u = ""; o < c; o++) u += J_.charAt(d[o]);
			if (m) {
				if (c > 1) {
					if (t == 16 || t == 8) {
						for (o = t == 16 ? 4 : 3, --c; c % o; c++) u += "0";
						for (d = v1(u, i, t), c = d.length; !d[c - 1]; --c);
						for (o = 1, u = "1."; o < c; o++) u += J_.charAt(d[o]);
					} else u = u.charAt(0) + "." + u.slice(1);
				}
				u = u + (a < 0 ? "p" : "p+") + a;
			} else if (a < 0) {
				for (; ++a;) u = "0" + u;
				u = "0." + u;
			} else if (++a > c) for (a -= c; a--;) u += "0";
			else a < c && (u = u.slice(0, a) + "." + u.slice(a));
		}
		u = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + u;
	}
	return e.s < 0 ? "-" + u : u;
}
function B1(e, t) {
	if (e.length > t) return e.length = t, !0;
}
function V1(e) {
	return new this(e).abs();
}
function H1(e) {
	return new this(e).acos();
}
function U1(e) {
	return new this(e).acosh();
}
function W1(e, t) {
	return new this(e).plus(t);
}
function G1(e) {
	return new this(e).asin();
}
function K1(e) {
	return new this(e).asinh();
}
function q1(e) {
	return new this(e).atan();
}
function J1(e) {
	return new this(e).atanh();
}
function Y1(e, t) {
	e = new this(e), t = new this(t);
	var n, r = this.precision, i = this.rounding, a = r + 4;
	return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = w1(this, a, 1).times(t.s > 0 ? .25 : .75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? w1(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = w1(this, a, 1).times(.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(b1(e, t, a, 1)), t = w1(this, a, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(b1(e, t, a, 1)), n;
}
function X1(e) {
	return new this(e).cbrt();
}
function Z1(e) {
	return W(e = new this(e), e.e + 1, 2);
}
function Q1(e, t, n) {
	return new this(e).clamp(t, n);
}
function $1(e) {
	if (!e || typeof e != "object") throw Error(e1 + "Object expected");
	var t, n, r, i = e.defaults === !0, a = [
		"precision",
		1,
		q_,
		"rounding",
		0,
		8,
		"toExpNeg",
		-K_,
		0,
		"toExpPos",
		0,
		K_,
		"maxE",
		0,
		K_,
		"minE",
		-K_,
		0,
		"modulo",
		0,
		9
	];
	for (t = 0; t < a.length; t += 3) if (n = a[t], i && (this[n] = Z_[n]), (r = e[n]) !== void 0) {
		if (a1(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
		else throw Error(t1 + n + ": " + r);
	}
	if (n = "crypto", i && (this[n] = Z_[n]), (r = e[n]) !== void 0) {
		if (r === !0 || r === !1 || r === 0 || r === 1) {
			if (r) {
				if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[n] = !0;
				else throw Error(r1);
			} else this[n] = !1;
		} else throw Error(t1 + n + ": " + r);
	}
	return this;
}
function e0(e) {
	return new this(e).cos();
}
function t0(e) {
	return new this(e).cosh();
}
function n0(e) {
	var t, n, r;
	function i(e) {
		var t, n, r, a = this;
		if (!(a instanceof i)) return new i(e);
		if (a.constructor = i, s0(e)) a.s = e.s, V ? !e.d || e.e > i.maxE ? (a.e = NaN, a.d = null) : e.e < i.minE ? (a.e = 0, a.d = [0]) : (a.e = e.e, a.d = e.d.slice()) : (a.e = e.e, a.d = e.d ? e.d.slice() : e.d);
		else {
			if (r = typeof e, r === "number") {
				if (e === 0) {
					a.s = 1 / e < 0 ? -1 : 1, a.e = 0, a.d = [0];
					return;
				}
				if (e < 0 ? (e = -e, a.s = -1) : a.s = 1, e === ~~e && e < 1e7) {
					for (t = 0, n = e; n >= 10; n /= 10) t++;
					V ? t > i.maxE ? (a.e = NaN, a.d = null) : t < i.minE ? (a.e = 0, a.d = [0]) : (a.e = t, a.d = [e]) : (a.e = t, a.d = [e]);
					return;
				}
				if (e * 0 != 0) {
					e || (a.s = NaN), a.e = NaN, a.d = null;
					return;
				}
				return N1(a, e.toString());
			}
			if (r === "string") return (n = e.charCodeAt(0)) === 45 ? (e = e.slice(1), a.s = -1) : (n === 43 && (e = e.slice(1)), a.s = 1), u1.test(e) ? N1(a, e) : P1(a, e);
			if (r === "bigint") return e < 0 ? (e = -e, a.s = -1) : a.s = 1, N1(a, e.toString());
			throw Error(t1 + e);
		}
	}
	if (i.prototype = U, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = $1, i.clone = n0, i.isDecimal = s0, i.abs = V1, i.acos = H1, i.acosh = U1, i.add = W1, i.asin = G1, i.asinh = K1, i.atan = q1, i.atanh = J1, i.atan2 = Y1, i.cbrt = X1, i.ceil = Z1, i.clamp = Q1, i.cos = e0, i.cosh = t0, i.div = r0, i.exp = i0, i.floor = a0, i.hypot = o0, i.ln = c0, i.log = l0, i.log10 = d0, i.log2 = u0, i.max = f0, i.min = p0, i.mod = m0, i.mul = h0, i.pow = g0, i.random = _0, i.round = v0, i.sign = y0, i.sin = b0, i.sinh = x0, i.sqrt = S0, i.sub = C0, i.sum = w0, i.tan = T0, i.tanh = E0, i.trunc = D0, e === void 0 && (e = {}), e && e.defaults !== !0) for (r = [
		"precision",
		"rounding",
		"toExpNeg",
		"toExpPos",
		"maxE",
		"minE",
		"modulo",
		"crypto"
	], t = 0; t < r.length;) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
	return i.config(e), i;
}
function r0(e, t) {
	return new this(e).div(t);
}
function i0(e) {
	return new this(e).exp();
}
function a0(e) {
	return W(e = new this(e), e.e + 1, 3);
}
function o0() {
	var e, t, n = new this(0);
	for (V = !1, e = 0; e < arguments.length;) if (t = new this(arguments[e++]), t.d) n.d && (n = n.plus(t.times(t)));
	else {
		if (t.s) return V = !0, new this(1 / 0);
		n = t;
	}
	return V = !0, n.sqrt();
}
function s0(e) {
	return e instanceof O0 || e && e.toStringTag === i1 || !1;
}
function c0(e) {
	return new this(e).ln();
}
function l0(e, t) {
	return new this(e).log(t);
}
function u0(e) {
	return new this(e).log(2);
}
function d0(e) {
	return new this(e).log(10);
}
function f0() {
	return k1(this, arguments, -1);
}
function p0() {
	return k1(this, arguments, 1);
}
function m0(e, t) {
	return new this(e).mod(t);
}
function h0(e, t) {
	return new this(e).mul(t);
}
function g0(e, t) {
	return new this(e).pow(t);
}
function _0(e) {
	var t, n, r, i, a = 0, o = new this(1), s = [];
	if (e === void 0 ? e = this.precision : g1(e, 1, q_), r = Math.ceil(e / H), !this.crypto) for (; a < r;) s[a++] = Math.random() * 1e7 | 0;
	else if (crypto.getRandomValues) for (t = crypto.getRandomValues(new Uint32Array(r)); a < r;) i = t[a], i >= 429e7 ? t[a] = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] : s[a++] = i % 1e7;
	else if (crypto.randomBytes) {
		for (t = crypto.randomBytes(r *= 4); a < r;) i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (s.push(i % 1e7), a += 4);
		a = r / 4;
	} else throw Error(r1);
	for (r = s[--a], e %= H, r && e && (i = o1(10, H - e), s[a] = (r / i | 0) * i); s[a] === 0; a--) s.pop();
	if (a < 0) n = 0, s = [0];
	else {
		for (n = -1; s[0] === 0; n -= H) s.shift();
		for (r = 1, i = s[0]; i >= 10; i /= 10) r++;
		r < H && (n -= H - r);
	}
	return o.e = n, o.d = s, o;
}
function v0(e) {
	return W(e = new this(e), e.e + 1, this.rounding);
}
function y0(e) {
	return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function b0(e) {
	return new this(e).sin();
}
function x0(e) {
	return new this(e).sinh();
}
function S0(e) {
	return new this(e).sqrt();
}
function C0(e, t) {
	return new this(e).sub(t);
}
function w0() {
	var e = 0, t = arguments, n = new this(t[e]);
	for (V = !1; n.s && ++e < t.length;) n = n.plus(t[e]);
	return V = !0, W(n, this.precision, this.rounding);
}
function T0(e) {
	return new this(e).tan();
}
function E0(e) {
	return new this(e).tanh();
}
function D0(e) {
	return W(e = new this(e), e.e + 1, 1);
}
U[Symbol.for("nodejs.util.inspect.custom")] = U.toString, U[Symbol.toStringTag] = "Decimal";
var O0 = U.constructor = n0(Z_);
Y_ = new O0(Y_), X_ = new O0(X_);
var k0 = Object.freeze({
	1078: "af",
	1052: "sq",
	1118: "am",
	5121: "ar-DZ",
	15361: "ar-BH",
	3073: "ar-EG",
	2049: "ar-IQ",
	11265: "ar-JO",
	13313: "ar-KW",
	12289: "ar-LB",
	4097: "ar-LY",
	6145: "ar-MA",
	8193: "ar-OM",
	16385: "ar-QA",
	1025: "ar-SA",
	10241: "ar-SY",
	7169: "ar-TN",
	14337: "ar-AE",
	9217: "ar-YE",
	1067: "hy",
	1101: "as",
	2092: "az-AZ",
	1068: "az-AZ",
	1069: "eu",
	1059: "be",
	2117: "bn",
	1093: "bn-IN",
	5146: "bs",
	1026: "bg",
	1109: "my",
	1027: "ca",
	2052: "zh-CN",
	3076: "zh-HK",
	5124: "zh-MO",
	4100: "zh-SG",
	1028: "zh-TW",
	1050: "hr",
	1029: "cs",
	1030: "da",
	1125: "dv",
	2067: "nl-BE",
	1043: "nl-NL",
	1126: "bin",
	3081: "en-AU",
	10249: "en-BZ",
	4105: "en-CA",
	9225: "en-CB",
	2057: "en-GB",
	16393: "en-IN",
	6153: "en-IE",
	8201: "en-JM",
	5129: "en-NZ",
	13321: "en-PH",
	7177: "en-ZA",
	11273: "en-TT",
	1033: "en-US",
	12297: "en-ZW",
	1061: "et",
	1071: "mk",
	1080: "fo",
	1065: "fa",
	1124: "fil",
	1035: "fi",
	2060: "fr-BE",
	11276: "fr-CM",
	3084: "fr-CA",
	9228: "fr-CG",
	12300: "fr-CI",
	1036: "fr-FR",
	5132: "fr-LU",
	13324: "fr-ML",
	6156: "fr-MC",
	14348: "fr-MA",
	10252: "fr-SN",
	4108: "fr-CH",
	7180: "fr",
	1122: "fy-NL",
	2108: "gd-IE",
	1084: "gd",
	1110: "gl",
	1079: "ka",
	3079: "de-AT",
	1031: "de-DE",
	5127: "de-LI",
	4103: "de-LU",
	2055: "de-CH",
	1032: "el",
	1140: "gn",
	1095: "gu",
	1279: "en",
	1037: "he",
	1081: "hi",
	1038: "hu",
	1039: "is",
	1136: "ig-NG",
	1057: "id",
	1040: "it-IT",
	2064: "it-CH",
	1041: "ja",
	1099: "kn",
	1120: "ks",
	1087: "kk",
	1107: "km",
	1111: "kok",
	1042: "ko",
	1088: "ky",
	1108: "lo",
	1142: "la",
	1062: "lv",
	1063: "lt",
	2110: "ms-BN",
	1086: "ms-MY",
	1100: "ml",
	1082: "mt",
	1112: "mni",
	1153: "mi",
	1102: "mr",
	1104: "mn",
	2128: "mn",
	1121: "ne",
	1044: "no-NO",
	2068: "no-NO",
	1096: "or",
	1045: "pl",
	1046: "pt-BR",
	2070: "pt-PT",
	1094: "pa",
	1047: "rm",
	2072: "ro-MO",
	1048: "ro-RO",
	1049: "ru",
	2073: "ru-MO",
	1083: "se",
	1103: "sa",
	3098: "sr-SP",
	2074: "sr-SP",
	1072: "st",
	1074: "tn",
	1113: "sd",
	1115: "si",
	1051: "sk",
	1060: "sl",
	1143: "so",
	1070: "sb",
	11274: "es-AR",
	16394: "es-BO",
	13322: "es-CL",
	9226: "es-CO",
	5130: "es-CR",
	7178: "es-DO",
	12298: "es-EC",
	17418: "es-SV",
	4106: "es-GT",
	18442: "es-HN",
	2058: "es-MX",
	19466: "es-NI",
	6154: "es-PA",
	15370: "es-PY",
	10250: "es-PE",
	20490: "es-PR",
	1034: "es-ES",
	14346: "es-UY",
	8202: "es-VE",
	1089: "sw",
	2077: "sv-FI",
	1053: "sv-SE",
	1114: "syc",
	1064: "tg",
	1097: "ta",
	1092: "tt",
	1098: "te",
	1054: "th",
	1105: "bo",
	1073: "ts",
	1055: "tr",
	1090: "tk",
	1058: "uk",
	1056: "ur",
	2115: "uz-UZ",
	1091: "uz-UZ",
	1075: "ve",
	1066: "vi",
	1106: "cy",
	1076: "xh",
	1085: "yi",
	1077: "zu"
}), A0 = "GENERAL", j0 = "HASH", M0 = "ZERO", N0 = "QMARK", P0 = "SLASH", F0 = "GROUP", I0 = "SCALE", L0 = "COMMA", R0 = "BREAK", z0 = "TEXT", B0 = "PLUS", V0 = "MINUS", H0 = "POINT", U0 = "SPACE", W0 = "PERCENT", G0 = "DIGIT", K0 = "CALENDAR", q0 = "ERROR", J0 = "DATETIME", Y0 = "DURATION", X0 = "CONDITION", Z0 = "DBNUM", Q0 = "NATNUM", $0 = "LOCALE", ev = "COLOR", tv = "MODIFIER", nv = "AMPM", rv = "ESCAPED", iv = "STRING", av = "SKIP", ov = "FILL", sv = "PAREN", cv = "CHAR", lv = "CURRENCY", uv = "FRAC", dv = "YEAR", fv = "YEAR-SHORT", pv = "MONTH", mv = "MONTHNAME-SINGLE", hv = "MONTHNAME-SHORT", gv = "MONTHNAME", _v = "WEEKDAY-SHORT", vv = "WEEKDAY", yv = "HOUR", bv = "SUBSEC", xv = "HOUR-ELAP", Sv = "MIN-ELAP", Cv = "SEC-ELAP", wv = "B-YEAR", Tv = "B-YEAR-SHORT", Ev = 1e3, Dv = /* @__PURE__ */ "¤.$.£.¥.֏.؋.৳.฿.៛.₡.₦.₩.₪.₫.€.₭.₮.₱.₲.₴.₸.₹.₺.₼.₽.₾.₿".split("."), G = (e, t = "") => e.replaceAll("~", t).split(";"), K = (e, t = "") => G(e, t), q = (e, t = "") => G(e, t), Ov = (e, t = 0, n = 0) => (e.mmm ||= t < 1 ? e.mmmm.concat() : e.mmmm.map((e) => {
	let n = e.slice(0, t % 10);
	return n + (t < 10 || e === n ? "" : ".");
}), e.ddd ||= n < 1 ? e.dddd.concat() : e.dddd.map((e) => {
	let t = e.slice(0, n % 10);
	return t + (n < 10 || e === t ? "" : ".");
}), !e.mmm6 && e.mmmm6 && (e.mmm6 = e.mmmm6), e), J = (e) => ({
	minus: !e.p,
	sign: !!e.s,
	dateOrder: e.o ?? 1,
	currencyPos: e.f ?? 3,
	padMm: e.m == null || !!e.m,
	padDd: e.d == null || !!e.d,
	padHh: e.h == null || !!e.h,
	padHhAlt: !!e.i,
	dateSep: e.k ?? "/",
	shortDateSep: e.l ?? "-",
	timeSep: e.b ?? ":",
	shortYear: !!e.y,
	spacePercent: !!e.c
}), kv = "Black", Av = "White", jv = "Red", Mv = "Green", Nv = "Blue", Pv = "Yellow", Fv = "Magenta", Iv = "Cyan", Lv = {
	k: ".",
	l: "."
}, Rv = {
	d: 0,
	h: 0,
	m: 0,
	k: ".",
	l: "."
}, zv = {
	d: 1,
	y: 1,
	f: 0,
	o: 1,
	k: "-",
	b: ":",
	s: 1
}, Bv = {
	...zv,
	y: 0
}, Vv = {
	h: 0,
	d: 0,
	f: 0,
	m: 0,
	s: 1
};
function Hv() {
	let e = q("一月;二月;三月;四月;五月;六月;七月;八月;九月;十月;十一月;十二月"), t = {
		黑色: kv,
		白色: Av,
		紅色: jv,
		綠色: Mv,
		藍色: Nv,
		黃色: Pv,
		洋紅: Fv,
		青色: Iv
	};
	Y({
		group: ",",
		ampm: G("上午;下午"),
		mmmm: e,
		mmm: q("1月;2月;3月;4月;5月;6月;7月;8月;9月;10月;11月;12月"),
		dddd: K("~日;~一;~二;~三;~四;~五;~六", "星期"),
		ddd: K("周日;周一;周二;周三;周四;周五;周六"),
		color: "颜色",
		colors: {
			黑色: kv,
			白色: Av,
			红色: jv,
			绿色: Mv,
			蓝色: Nv,
			黄色: Pv,
			洋红: Fv,
			蓝绿色: Iv
		},
		general: "G/通用格式",
		currency: "¥",
		format: J({
			h: 0,
			d: 0,
			f: 0,
			m: 0,
			o: 2,
			s: 1
		}),
		sysdate: "yyyy年m月d日",
		systime: "h:mm:ss"
	}, "zh-CN"), Y({
		group: ",",
		ampm: G("上午;下午"),
		mmmm: e,
		mmm: e,
		dddd: K("~日;~一;~二;~三;~四;~五;~六", "星期"),
		ddd: K("週日;週一;週二;週三;週四;週五;週六"),
		nan: "非數值",
		color: "色彩",
		colors: t,
		general: "G/通用格式",
		currency: "NT$",
		format: J({
			d: 0,
			f: 0,
			o: 2,
			m: 0,
			i: 1
		}),
		sysdate: "yyyy年m月d日",
		systime: "AM/PM hh:mm:ss"
	}, "zh-TW"), Y({
		group: ",",
		ampm: G("上午;下午"),
		mmmm: e,
		mmm: e,
		dddd: K("~日;~一;~二;~三;~四;~五;~六", "星期"),
		ddd: K("週日;週一;週二;週三;週四;週五;週六"),
		color: "色彩",
		colors: t,
		currency: "HK$",
		format: J({
			h: 0,
			d: 0,
			f: 0,
			m: 0,
			p: 1
		}),
		sysdate: "yyyy年m月d日",
		systime: "h:mm:ss"
	}, "zh-HK"), Y({
		group: ",",
		mmmm: q("1月;2月;3月;4月;5月;6月;7月;8月;9月;10月;11月;12月"),
		mmm: q("1;2;3;4;5;6;7;8;9;10;11;12"),
		dddd: K("日曜日;月曜日;火曜日;水曜日;木曜日;金曜日;土曜日"),
		ddd: K("日;月;火;水;木;金;土"),
		ampm: G("午前;午後"),
		general: "G/標準",
		currency: "¥",
		color: "色",
		colors: {
			黒: kv,
			白: Av,
			赤: jv,
			緑: Mv,
			青: Nv,
			黄: Pv,
			紫: Fv,
			水: Iv
		},
		format: J({
			h: 0,
			f: 0,
			o: 2,
			d: 1
		}),
		sysdate: "yyyy年m月d日",
		systime: "h:mm:ss"
	}, "ja"), Y({
		group: ",",
		ampm: G("오전;오후"),
		mmmm: q("1월;2월;3월;4월;5월;6월;7월;8월;9월;10월;11월;12월"),
		mmm: q("1;2;3;4;5;6;7;8;9;10;11;12"),
		dddd: K("일요일;월요일;화요일;수요일;목요일;금요일;토요일"),
		ddd: K("일;월;화;수;목;금;토"),
		color: "색",
		colors: {
			검정: kv,
			흰색: Av,
			빨강: jv,
			녹색: Mv,
			파랑: Nv,
			노랑: Pv,
			자홍: Fv,
			녹청: Iv
		},
		general: "G/표준",
		currency: "₩",
		format: J({
			h: 0,
			f: 0,
			o: 2,
			k: "-"
		}),
		sysdate: "yyyy년 mmmm d일 dddd",
		systime: "AM/PM h:mm:ss"
	}, "ko"), Y({
		group: ",",
		mmmm: q("มกร~;กุมภาพันธ์;มีน~;เมษายน;พฤษภ~;มิถุนายน;กรกฎ~;สิงห~;กันยายน;ตุล~;พฤศจิกายน;ธันว~", "าคม"),
		mmm: q("ม.ค.;ก.พ.;มี.ค.;เม.ย.;พ.ค.;มิ.ย.;ก.ค.;ส.ค.;ก.ย.;ต.ค.;พ.ย.;ธ.ค."),
		dddd: K("อาทิตย์;จันทร์;อังคาร;พุธ;พฤหัสบดี;ศุกร์;เสาร์"),
		ddd: K("อา.;จ.;อ.;พ.;พฤ.;ศ.;ส."),
		color: "สี",
		colors: {
			ดำ: kv,
			ขาว: Av,
			แดง: jv,
			เขียว: Mv,
			น้ำเงิน: Nv,
			เหลือง: Pv,
			ม่วงมาเจนต้า: Fv,
			ฟ้า: Iv
		},
		currency: "฿",
		format: J({
			h: 0,
			d: 0,
			f: 0,
			m: 0,
			o: 1
		}),
		sysdate: "d mmmm yyyy",
		systime: "h:mm:ss"
	}, "th"), Y(Ov({
		decimal: ",",
		ampm: G("dop.;odp."),
		mmmm: q("leden;únor;březen;duben;květen;červen;červenec;srpen;září;říjen;listopad;prosinec"),
		mmm: q("I;II;III;IV;V;VI;VII;VIII;IX;X;XI;XII"),
		dddd: K("neděle;pondělí;úterý;středa;čtvrtek;pátek;sobota"),
		bool: G("PRAVDA;NEPRAVDA"),
		color: "Barva",
		colors: {
			černá: kv,
			bílá: Av,
			červená: jv,
			zelená: Mv,
			modrá: Nv,
			žlutá: Pv,
			purpurová: Fv,
			azurová: Iv
		},
		general: "Všeobecný",
		opcodes: { dy: "r" },
		currency: "Kč",
		format: J({
			h: 0,
			k: ".",
			l: "."
		}),
		sysdate: "dddd d. mmmm yyyy",
		systime: "h:mm:ss"
	}, -1, 2), "cs"), Y(Ov({
		group: ".",
		decimal: ",",
		mmmm: q("januar;februar;marts;april;maj;juni;juli;august;september;oktober;november;december"),
		dddd: K("søn~;man~;tirs~;ons~;tors~;fre~;lør~", "dag"),
		bool: G("SAND;FALSK"),
		color: "Farve",
		colors: {
			sort: kv,
			hvid: Av,
			rød: jv,
			lysegrøn: Mv,
			blå: Nv,
			gul: Pv,
			lyslilla: Fv,
			akvamarin: Iv
		},
		general: "Standard",
		opcodes: {
			dy: "å",
			th: "t"
		},
		currency: "kr.",
		format: J({ k: "-" }),
		sysdate: "d. mmmm yyyy",
		systime: "hh:mm:ss"
	}, 3, 2), "da"), Y(Ov({
		group: ".",
		decimal: ",",
		mmmm: q("januari;februari;maart;april;mei;juni;juli;augustus;september;oktober;november;december"),
		mmm: q("jan;feb;mrt;apr;mei;jun;jul;aug;sep;okt;nov;dec"),
		dddd: K("zondag;maandag;dinsdag;woensdag;donderdag;vrijdag;zaterdag"),
		bool: G("WAAR;ONWAAR"),
		color: "Kleur",
		colors: {
			zwart: kv,
			wit: Av,
			rood: jv,
			root: jv,
			groen: Mv,
			blauw: Nv,
			geel: Pv,
			magenta: Fv,
			cyaan: Iv
		},
		general: "Standaard",
		opcodes: {
			dy: "j",
			th: "u"
		},
		currency: "€",
		format: J({
			d: 0,
			f: 2,
			m: 0,
			k: "-",
			s: 1
		}),
		sysdate: "dddd d mmmm yyyy",
		systime: "hh:mm:ss"
	}, -1, 2), "nl"), Y({
		group: ",",
		format: J({
			h: 0,
			d: 0,
			f: 0,
			m: 0,
			o: 0,
			p: 1
		}),
		sysdate: "dddd, mmmm d, yyyy",
		systime: "h:mm:ss AM/PM"
	}, "en"), Y({
		group: ",",
		format: J({
			h: 0,
			d: 0,
			f: 0,
			m: 0,
			o: 0,
			p: 1
		}),
		sysdate: "dddd, mmmm d, yyyy",
		systime: "h:mm:ss AM/PM"
	}, "en-US"), Y({
		group: ",",
		format: J({
			h: 0,
			f: 0,
			o: 2,
			p: 0,
			k: "-"
		}),
		sysdate: "mmmm d, yyyy",
		systime: "h:mm:ss AM/PM"
	}, "en-CA"), Y({
		group: ",",
		color: "Colour",
		ampm: ["AM", "PM"],
		format: J({
			h: 0,
			d: 0,
			f: 0,
			p: 0
		}),
		sysdate: "dddd, d mmmm yyyy",
		systime: "h:mm:ss AM/PM"
	}, "en-AU"), Y({
		group: ",",
		color: "Colour",
		ampm: ["AM", "PM"],
		currency: "£",
		format: J({
			f: 0,
			p: 0
		}),
		sysdate: "dd mmmm yyyy",
		systime: "hh:mm:ss"
	}, "en-GB"), Y({
		group: ",",
		mmm: q("Jan;Feb;Mar;Apr;May;Jun;Jul;Aug;Sept;Oct;Nov;Dec"),
		color: "Colour",
		ampm: ["am", "pm"],
		currency: "€",
		format: J({
			f: 0,
			p: 0
		}),
		sysdate: "dddd d mmmm yyyy",
		systime: "hh:mm:ss"
	}, "en-IE"), Y(Ov({
		decimal: ",",
		nan: "epäluku",
		ampm: G("ap.;ip."),
		mmmm: q("tammi~;helmi~;maalis~;huhti~;touko~;kesä~;heinä~;elo~;syys~;loka~;marras~;joulu~", "kuu"),
		mmm: q("tammi;helmi;maalis;huhti;touko;kesä;heinä;elo;syys;loka;marras;joulu"),
		dddd: K("sunnun~;maanan~;tiis~;keskiviikko;tors~;perjan~;lauan~", "tai"),
		bool: G("TOSI;EPÄTOSI"),
		color: "Väri",
		colors: {
			musta: kv,
			valkoinen: Av,
			punainen: jv,
			vihreä: Mv,
			sininen: Nv,
			keltainen: Pv,
			magenta: Fv,
			syaani: Iv
		},
		general: "Yleinen",
		currency: "€",
		opcodes: {
			dy: "v",
			dm: "k",
			dd: "p",
			th: "t"
		},
		format: J({
			h: 0,
			d: 0,
			p: 0,
			k: ".",
			l: ".",
			m: 0,
			c: 1
		}),
		sysdate: "dddd d. mmmm yyyy",
		systime: "h.mm.ss"
	}, -1, 2), "fi");
	let n = Ov({
		group: " ",
		decimal: ",",
		mmmm: q("janvier;février;mars;avril;mai;juin;juillet;août;septembre;octobre;novembre;décembre"),
		mmm: q("janv;févr;mars;avr;mai;juin;juil;août;sept;oct;nov;déc"),
		dddd: K("~manche;lun~;mar~;mercre~;jeu~;vendre~;same~", "di"),
		ddd: [
			"dim",
			"lun",
			"mar",
			"mer",
			"jeu",
			"ven",
			"sam"
		],
		bool: G("VRAI;FAUX"),
		color: "Couleur",
		colors: {
			noir: kv,
			blanc: Av,
			rouge: jv,
			vert: Mv,
			bleu: Nv,
			jaune: Pv,
			magenta: Fv,
			cyan: Iv
		},
		opcodes: {
			dy: "a",
			dd: "j",
			wd: "o"
		},
		general: "Standard",
		systime: "hh:mm:ss"
	}, -1, -13);
	Y({
		...n,
		currency: "€",
		format: J({}),
		sysdate: "dddd d mmmm yyyy"
	}, "fr"), Y({
		...n,
		ampm: G("AM;PM"),
		format: J({
			p: 1,
			o: 2,
			d: 1,
			k: "-",
			l: "-",
			s: 1
		}),
		sysdate: "d mmmm yyyy"
	}, "fr-CA"), Y({
		group: "'",
		decimal: ".",
		...n,
		currency: "CHF",
		format: J({
			o: 1,
			d: 1,
			k: ".",
			l: "."
		}),
		sysdate: "dddd, d mmmm yyyy"
	}, "fr-CH");
	let r = Ov({
		mmmm: q("Januar;Februar;März;April;Mai;Juni;Juli;August;September;Oktober;November;Dezember"),
		mmm: q("Jan;Feb;Mrz;Apr;Mai;Jun;Jul;Aug;Sep;Okt;Nov;Dez"),
		dddd: K("Sonn~;Mon~;Diens~;Mittwoch;Donners~;Frei~;Sams~", "tag"),
		bool: G("WAHR;FALSCH"),
		color: "Farbe",
		colors: {
			schwarz: kv,
			weiß: Av,
			rot: jv,
			grün: Mv,
			blau: Nv,
			gelb: Pv,
			magenta: Fv,
			zyan: Iv
		},
		opcodes: {
			dy: "j",
			dd: "t"
		},
		general: "Standard",
		sysdate: "dddd, d. mmmm yyyy",
		systime: "hh:mm:ss"
	}, -1, 2);
	Y({
		group: ".",
		decimal: ",",
		...r,
		currency: "€",
		format: J({
			k: ".",
			l: ". "
		})
	}, "de"), Y({
		group: "’",
		decimal: ".",
		...r,
		currency: "CHF",
		mmm: q("Jan;Feb;Mär;Apr;Mai;Jun;Jul;Aug;Sep;Okt;Nov;Dez"),
		format: J({
			o: 1,
			d: 1,
			k: ".",
			f: 2,
			s: 1,
			l: ". "
		})
	}, "de-CH"), Y(Ov({
		group: ".",
		decimal: ",",
		ampm: G("πμ;μμ"),
		mmmm: q("Ιανουαρ~;Φεβρουαρ~;Μαρτ~;Απριλ~;Μαΐου;Ιουν~;Ιουλ~;Αυγούστου;Σεπτεμβρ~;Οκτωβρ~;Νοεμβρ~;Δεκεμβρ~", "ίου"),
		mmm: q("Ιαν;Φεβ;Μαρ;Απρ;Μαϊ;Ιουν;Ιουλ;Αυγ;Σεπ;Οκτ;Νοε;Δεκ"),
		dddd: K("Κυριακή;Δευτέρα;Τρίτη;Τετάρτη;Πέμπτη;Παρασκευή;Σάββατο"),
		ddd: [
			"Κυρ",
			"Δευ",
			"Τρι",
			"Τετ",
			"Πεμ",
			"Παρ",
			"Σαβ"
		],
		colors: {
			μαύρο: kv,
			λευκό: Av,
			κόκκινο: jv,
			πράσινο: Mv,
			μπλε: Nv,
			κίτρινο: Pv,
			ματζέντα: Fv,
			γαλάζιο: Iv
		},
		general: "Γενικός τύπος",
		color: "Χρώμα",
		opcodes: {
			dy: "ε",
			dm: "μ",
			dd: "η",
			th: "ω",
			tm: "λ",
			ts: "δ"
		},
		currency: "€",
		format: J({
			h: 0,
			d: 0,
			m: 0
		}),
		sysdate: "dddd, d mmmm yyyy",
		systime: "h:mm:ss AM/PM"
	}, -1, 3), "el"), Y({
		decimal: ",",
		ampm: G("de.;du."),
		mmmm: q("január;február;március;április;május;június;július;augusztus;szeptember;október;november;december"),
		mmm: q("jan;febr;márc;ápr;máj;jún;júl;aug;szept;okt;nov;dec"),
		dddd: K("vasárnap;hétfő;kedd;szerda;csütörtök;péntek;szombat"),
		ddd: K("V;H;K;Sze;Cs;P;Szo"),
		bool: G("IGAZ;HAMIS"),
		currency: "Ft",
		general: "Normál",
		opcodes: {
			dy: "é",
			dm: "h",
			dd: "n",
			th: "ó",
			tm: "p",
			ts: "m"
		},
		colors: {
			fekete: kv,
			fehér: Av,
			piros: jv,
			zöld: Mv,
			kék: Nv,
			sárga: Pv,
			bíbor: Fv,
			ciánkék: Iv
		},
		color: "Szín",
		format: J({
			h: 0,
			o: 2,
			k: ".",
			l: ".",
			d: 1
		}),
		sysdate: "yyyy. mmmm d\".\", dddd",
		systime: "h:mm:ss"
	}, "hu"), Y(Ov({
		group: ".",
		decimal: ",",
		ampm: G("f.h.;e.h."),
		mmmm: q("janúar;febrúar;mars;apríl;maí;júní;júlí;ágúst;september;október;nóvember;desember"),
		dddd: K("sunnu~;mánu~;þriðju~;miðviku~;fimmtu~;föstu~;laugar~", "dagur"),
		currency: "kr.",
		format: J({
			d: 0,
			m: 0,
			k: ".",
			l: "."
		}),
		sysdate: "dddd, d. mmmm yyyy",
		systime: "hh:mm:ss"
	}, 3, 3), "is"), Y(Ov({
		group: ".",
		decimal: ",",
		ampm: G("AM;PM"),
		mmmm: q("Januari;Februari;Maret;April;Mei;Juni;Juli;Agustus;September;Oktober;November;Desember"),
		dddd: K("Minggu;Senin;Selasa;Rabu;Kamis;Jumat;Sabtu"),
		ddd: K("Mgg;Sen;Sel;Rab;Kam;Jum;Sab"),
		color: "Warna",
		colors: {
			hitam: kv,
			putih: Av,
			merah: jv,
			hijau: Mv,
			biru: Nv,
			kuning: Pv,
			magenta: Fv,
			sian: Iv
		},
		currency: "Rp",
		format: J({
			f: 0,
			b: "."
		}),
		sysdate: "dddd, dd mmmm yyyy",
		systime: "hh.mm.ss"
	}, 3, 3), "id");
	let i = Ov({
		mmmm: q("gennaio;febbraio;marzo;aprile;maggio;giugno;luglio;agosto;settembre;ottobre;novembre;dicembre"),
		dddd: K("domenica;lunedì;martedì;mercoledì;giovedì;venerdì;sabato"),
		bool: G("VERO;FALSO"),
		general: "Standard",
		color: "Colore",
		colors: {
			nero: kv,
			bianco: Av,
			rosso: jv,
			verde: Mv,
			blu: Nv,
			giallo: Pv,
			fucsia: Fv,
			celeste: Iv,
			ciano: Iv
		},
		opcodes: {
			dy: "a",
			dd: "g",
			wd: "o",
			en: "x"
		},
		systime: "hh:mm:ss"
	}, 3, 3);
	Y({
		group: ".",
		decimal: ",",
		...i,
		currency: "€",
		format: J({}),
		sysdate: "dddd d mmmm yyyy"
	}, "it"), Y({
		group: "’",
		decimal: ".",
		...i,
		currency: "CHF",
		format: J({
			o: 1,
			d: 1,
			k: ".",
			l: ".",
			f: 2,
			s: 1
		}),
		sysdate: "dddd, d mmmm yyyy"
	}, "it-CH");
	let a = {
		decimal: ",",
		ampm: G("a.m.;p.m."),
		mmmm: q("januar;februar;mars;april;mai;juni;juli;august;september;oktober;november;desember"),
		mmm: q("jan;feb;mar;apr;mai;jun;jul;aug;sep;okt;nov;des"),
		dddd: K("søn~;man~;tirs~;ons~;tors~;fre~;lør~", "dag"),
		bool: G("SANN;USANN"),
		color: "Farge",
		colors: {
			svart: kv,
			hvit: Av,
			rød: jv,
			grønn: Mv,
			blå: Nv,
			gul: Pv,
			magenta: Fv,
			cyan: Iv
		},
		general: "Standard",
		opcodes: {
			dy: "å",
			th: "t"
		},
		currency: "kr",
		sysdate: "dddd d. mmmm yyyy",
		systime: "hh:mm:ss"
	};
	Y(Ov({
		...a,
		format: J({
			f: 2,
			c: 1,
			k: ".",
			l: ".",
			s: 1
		})
	}, -1, 3), "nb"), Y(Ov({
		...a,
		format: J({
			f: 2,
			c: 1,
			k: ".",
			l: ".",
			s: 1
		})
	}, -1, 3), "no"), Y(Ov({
		decimal: ",",
		mmmm: q("styczeń;luty;marzec;kwiecień;maj;czerwiec;lipiec;sierpień;wrzesień;październik;listopad;grudzień"),
		dddd: K("niedziela;poniedziałek;wtorek;środa;czwartek;piątek;sobota"),
		ddd: K("niedz;pon;wt;śr;czw;pt;sob"),
		bool: G("PRAWDA;FAŁSZ"),
		color: "Kolor",
		colors: {
			czarny: kv,
			biały: Av,
			czerwony: jv,
			zielony: Mv,
			niebieski: Nv,
			żółty: Pv,
			amarantowy: Fv,
			błękitny: Iv
		},
		general: "Standardowy",
		opcodes: {
			dy: "r",
			th: "g"
		},
		currency: "zł",
		format: J({
			d: 0,
			k: ".",
			l: "."
		}),
		sysdate: "dddd, d mmmm yyyy",
		systime: "hh:mm:ss"
	}, 3, -1), "pl");
	let o = {
		decimal: ",",
		mmmm: q("janeiro;fevereiro;março;abril;maio;junho;julho;agosto;setembro;outubro;novembro;dezembro"),
		dddd: K("domingo;segunda-feira;terça-feira;quarta-feira;quinta-feira;sexta-feira;sábado"),
		bool: G("VERDADEIRO;FALSO"),
		opcodes: {
			dy: "a",
			wd: "o"
		},
		color: "Cor"
	};
	Y({
		...Ov(o, 3, 3),
		group: " ",
		general: "Estandar",
		colors: {
			preto: kv,
			branco: Av,
			vermelho: jv,
			verde: Mv,
			azul: Nv,
			amarelo: Pv,
			magenta: Fv,
			turquesa: Iv,
			ciano: Iv
		},
		currency: "€",
		format: J({ l: "/" }),
		sysdate: "d \"de\" mmmm \"de\" yyyy",
		systime: "hh:mm:ss"
	}, "pt"), Y({
		...Ov(o, 3, 3),
		group: ".",
		general: "Geral",
		colors: {
			preto: kv,
			branco: Av,
			vermelho: jv,
			verde: Mv,
			azul: Nv,
			amarelo: Pv,
			magenta: Fv,
			ciano: Iv
		},
		currency: "R$",
		format: J({
			f: 2,
			l: "/"
		}),
		sysdate: "dddd, d \"de\" mmmm \"de\" yyyy",
		systime: "hh:mm:ss"
	}, "pt-BR"), Y({
		decimal: ",",
		nan: "не\xA0число",
		mmmm: q("Январь;Февраль;Март;Апрель;Май;Июнь;Июль;Август;Сентябрь;Октябрь;Ноябрь;Декабрь"),
		mmm: q("янв;фев;мар;апр;май;июн;июл;авг;сен;окт;ноя;дек"),
		dddd: K("воскресенье;понедельник;вторник;среда;четверг;пятница;суббота"),
		ddd: K("Вс;Пн;Вт;Ср;Чт;Пт;Сб"),
		mmmm6: q("рамадан;шавваль;зуль-каада;зуль-хиджжа;мухаррам;раби-уль-авваль;раби-уль-ахир;джумад-уль-авваль;джумад-уль-ахир;раджаб;шаабан;рамадан"),
		mmm6: q("рам.;шав.;зуль-к.;зуль-х.;мух.;раб. I;раб. II;джум. I;джум. II;радж.;шааб.;рам."),
		bool: G("ИСТИНА;ЛОЖЬ"),
		general: "Основной",
		opcodes: {
			dy: "г",
			dm: "м",
			dd: "д",
			th: "ч",
			tm: "м",
			ts: "с"
		},
		color: "Цвет",
		colors: {
			черный: kv,
			белый: Av,
			красный: jv,
			зеленый: Mv,
			синий: Nv,
			желтый: Pv,
			фиолетовый: Fv,
			пурпурный: Fv,
			голубой: Iv
		},
		currency: "₽",
		format: J({
			h: 0,
			k: ".",
			l: "."
		}),
		sysdate: "d mmmm yyyy \"г.\"",
		systime: "h:mm:ss"
	}, "ru"), Y(Ov({
		decimal: ",",
		mmmm: q("január;február;marec;apríl;máj;jún;júl;august;september;október;november;december"),
		mmm: q("1;2;3;4;5;6;7;8;9;10;11;12"),
		dddd: K("nedeľa;pondelok;utorok;streda;štvrtok;piatok;sobota"),
		color: "Farba",
		colors: {
			čierna: kv,
			biela: Av,
			červená: jv,
			zelená: Mv,
			modrá: Nv,
			žltá: Pv,
			purpurová: Fv,
			azúrová: Iv
		},
		currency: "€",
		format: J(Rv),
		sysdate: "dddd d. mmmm yyyy",
		systime: "h:mm:ss"
	}, 3, 2), "sk");
	let s = {
		group: ".",
		decimal: ",",
		ampm: G("a.\xA0m.;p.\xA0m."),
		mmmm: q("enero;febrero;marzo;abril;mayo;junio;julio;agosto;septiem~;octu~;noviem~;diciem~", "bre"),
		mmm: q("ene;feb;mar;abr;may;jun;jul;ago;sep;oct;nov;dic"),
		dddd: K("domingo;lunes;martes;miércoles;jueves;viernes;sábado"),
		ddd: K("dom;lun;mar;mié;jue;vie;sáb"),
		bool: G("VERDADERO;FALSO"),
		colors: {
			negro: kv,
			blanco: Av,
			rojo: jv,
			verde: Mv,
			azul: Nv,
			amarillo: Pv,
			magenta: Fv,
			cian: Iv,
			ciano: Iv
		},
		systime: "h:mm:ss",
		sysdate: "dddd, d \"de\" mmmm \"de\" yyyy"
	}, c = q("ene;feb;mar;abr;may;jun;jul;ago;sep;oct;nov;dic"), l = q("ene;feb;mar;abr;may;jun;jul;ago;sept;oct;nov;dic");
	Y({
		...s,
		ampm: G("AM;PM"),
		ddd: K("do;lu;ma;mi;ju;vi;sá"),
		general: "Estándar",
		opcodes: {
			dy: "a",
			wd: "o"
		},
		currency: "€",
		format: J({
			h: 0,
			d: 1
		})
	}, "es"), Y({
		...s,
		mmm: l,
		format: J({
			d: 0,
			f: 2,
			m: 0
		}),
		systime: "hh:mm:ss"
	}, "es-AR"), Y({
		...s,
		mmm: l,
		currency: "Bs",
		format: J({
			d: 0,
			f: 0,
			m: 0
		}),
		systime: "hh:mm:ss"
	}, "es-BO"), Y({
		...s,
		mmm: l,
		format: J({
			h: 0,
			f: 0,
			s: 1,
			k: "-"
		})
	}, "es-CL"), Y({
		...s,
		mmm: c,
		format: J({
			h: 0,
			d: 0,
			f: 2
		}),
		systime: "h:mm:ss AM/PM"
	}, "es-CO"), Y({
		...s,
		mmm: l,
		format: J(Vv)
	}, "es-EC"), Y({
		...s,
		mmm: l,
		currency: "₲",
		format: J({
			d: 0,
			f: 2,
			s: 1,
			m: 0
		}),
		systime: "hh:mm:ss"
	}, "es-PY"), Y({
		...s,
		group: ",",
		decimal: ".",
		mmm: c,
		ampm: G("a. m.;p. m."),
		opcodes: {
			dy: "a",
			wd: "o"
		},
		general: "Estándar",
		format: J({
			f: 0,
			i: 1
		}),
		systime: "hh:mm:ss AM/PM"
	}, "es-MX"), Y({
		...s,
		mmmm: q("Enero;Febrero;Marzo;Abril;Mayo;Junio;Julio;Agosto;Setiembre;Octubre;Noviembre;Diciembre"),
		mmm: q("Ene;Feb;Mar;Abr;May;Jun;Jul;Ago;set;Oct;Nov;Dic"),
		format: J({
			d: 0,
			f: 2,
			h: 0,
			m: 0
		})
	}, "es-UY"), Y({
		...s,
		mmm: l,
		currency: "Bs.S",
		format: J(Vv),
		systime: "h:mm:ss AM/PM"
	}, "es-VE"), Y(Ov({
		decimal: ",",
		ampm: G("fm;em"),
		mmmm: q("januari;februari;mars;april;maj;juni;juli;augusti;september;oktober;november;december"),
		dddd: K("sön~;mån~;tis~;ons~;tors~;fre~;lör~", "dag"),
		opcodes: {
			dy: "å",
			th: "t"
		},
		bool: ["SANT", "FALSKT"],
		general: "Standard",
		color: "Färg",
		colors: {
			svart: kv,
			vit: Av,
			röd: jv,
			grön: Mv,
			blå: Nv,
			gul: Pv,
			magenta: Fv,
			cyanblå: Iv
		},
		currency: "kr",
		format: J({
			o: 2,
			k: "-"
		}),
		sysdate: "\"den\" d mmmm yyyy",
		systime: "hh:mm:ss"
	}, 3, 3), "sv"), Y(Ov({
		group: ".",
		decimal: ",",
		ampm: G("ÖÖ;ÖS"),
		mmmm: q("Ocak;Şubat;Mart;Nisan;Mayıs;Haziran;Temmuz;Ağustos;Eylül;Ekim;Kasım;Aralık"),
		mmm: q("Oca;Şub;Mar;Nis;May;Haz;Tem;Ağu;Eyl;Eki;Kas;Ara"),
		dddd: K("Pazar;Pazartesi;Salı;Çarşamba;Perşembe;Cuma;Cumartesi"),
		ddd: K("Paz;Pzt;Sal;Çar;Per;Cum;Cmt"),
		bool: G("DOĞRU;YANLIŞ"),
		color: "Renk",
		colors: {
			siyah: kv,
			beyaz: Av,
			kırmızı: jv,
			yeşil: Mv,
			mavi: Nv,
			sarı: Pv,
			pembe: Fv,
			camgöbeği: Iv
		},
		opcodes: {
			dm: "a",
			dd: "g",
			th: "s",
			tm: "d",
			ts: "n"
		},
		general: "Genel",
		currency: "₺",
		format: J({
			d: 0,
			f: 0,
			k: ".",
			l: "."
		}),
		sysdate: "d mmmm yyyy dddd",
		systime: "hh:mm:ss"
	}, 3, -1), "tr"), Y({
		group: ",",
		ampm: G("AM;PM"),
		mmmm: q("Ionawr;Chwefror;Mawrth;Ebrill;Mai;Mehefin;Gorffennaf;Awst;Medi;Hydref;Tachwedd;Rhagfyr"),
		mmm: q("Ion;Chwef;Maw;Ebr;Mai;Meh;Gorff;Awst;Medi;Hyd;Tach;Rhag"),
		dddd: K("Dydd Sul;Dydd Llun;Dydd Mawrth;Dydd Mercher;Dydd Iau;Dydd Gwener;Dydd Sadwrn"),
		ddd: K("Sul;Llun;Maw;Mer;Iau;Gwe;Sad"),
		currency: "£",
		format: J({
			f: 0,
			p: 0
		}),
		sysdate: "dddd, d mmmm yyyy",
		systime: "hh:mm:ss"
	}, "cy"), Y({
		group: ".",
		decimal: ",",
		mmmm: q("yanvar;fevral;mart;aprel;may;iyun;iyul;avqust;sentyabr;oktyabr;noyabr;dekabr"),
		mmm: q("yan;fev;mar;apr;may;iyn;iyl;avq;sen;okt;noy;dek"),
		dddd: K("bazar;bazar ertəsi;çərşənbə axşamı;çərşənbə;cümə axşamı;cümə;şənbə"),
		ddd: K("B;B.E;Ç.A;Ç;C.A;C;Ş"),
		currency: "₼",
		format: J(Lv),
		sysdate: "d mmmm yyyy, dddd",
		systime: "hh:mm:ss"
	}, "az"), Y(Ov({
		decimal: ",",
		mmmm: q("студзень;люты;сакавік;красавік;май;чэрвень;ліпень;жнівень;верасень;кастрычнік;лістапад;снежань"),
		mmm: q("студз;лют;сак;крас;май;чэрв;ліп;жн;вер;кастр;ліст;снеж"),
		dddd: K("нядзеля;панядзелак;аўторак;серада;чацвер;пятніца;субота"),
		ddd: K("нд;пн;аўт;ср;чц;пт;сб"),
		currency: "Br",
		format: J({
			y: 1,
			k: ".",
			l: "."
		}),
		sysdate: "d mmmm yyyy",
		systime: "hh:mm:ss"
	}, 3, -1), "be"), Y({
		decimal: ",",
		mmmm: q("януари;февруари;март;април;май;юни;юли;август;септември;октомври;ноември;декември"),
		mmm: q("яну;фев;мар;апр;май;юни;юли;авг;сеп;окт;ное;дек"),
		dddd: K("неделя;понеделник;вторник;сряда;четвъртък;петък;събота"),
		ddd: K("нед;пон;вт;ср;четв;пет;съб"),
		currency: "лв.",
		format: J(Rv),
		sysdate: "dd mmmm yyyy \"г.\"",
		systime: "h:mm:ss"
	}, "bg"), Y({
		group: ".",
		decimal: ",",
		mmmm: q("gener;febrer;març;abril;maig;juny;juliol;agost;setembre;octubre;novembre;desembre"),
		mmm: q("gen;febr;març;abr;maig;juny;jul;ag;set;oct;nov;des"),
		dddd: K("diumenge;dilluns;dimarts;dimecres;dijous;divendres;dissabte"),
		ddd: K("dg;dl;dt;dc;dj;dv;ds"),
		general: "Estándar",
		opcodes: {
			dy: "a",
			wd: "o"
		},
		ampm: G("a.\xA0m.;p.\xA0m."),
		currency: "€",
		format: J({
			d: 0,
			o: 1,
			h: 0,
			m: 0
		}),
		sysdate: "dddd, d mmmm \"de\" yyyy",
		systime: "h:mm:ss"
	}, "ca"), Y(Ov({
		group: ",",
		decimal: ".",
		mmmm: q("Enero;Pebrero;Marso;Abril;Mayo;Hunyo;Hulyo;Agosto;Setyembre;Oktubre;Nobyembre;Disyembre"),
		dddd: K("Linggo;Lunes;Martes;Miyerkules;Huwebes;Biyernes;Sabado"),
		currency: "₱",
		format: J({
			h: 0,
			d: 0,
			f: 0,
			m: 0,
			o: 0
		}),
		sysdate: "dddd, mmmm d, yyyy",
		systime: "h:mm:ss AM/PM"
	}, 3, 3), "fil"), Y({
		group: ",",
		decimal: ".",
		ampm: ["પૂર્વ\xA0મધ્યાહ્ન", "ઉત્તર\xA0મધ્યાહ્ન"],
		mmmm: q("જાન્યુઆરી;ફેબ્રુઆરી;માર્ચ;એપ્રિલ;મે;જૂન;જુલાઈ;ઑગસ્ટ;સપ્ટેમ્બર;ઑક્ટોબર;નવેમ્બર;ડિસેમ્બર"),
		mmm: q("જાન્યુ;ફેબ્રુ;માર્ચ;એપ્રિલ;મે;જૂન;જુલાઈ;ઑગ;સપ્ટે;ઑક્ટો;નવે;ડિસે"),
		dddd: K("રવિ~;સોમ~;મંગળ~;બુધ~;ગુરુ~;શુક્ર~;શનિ~", "વાર"),
		ddd: K("રવિ;સોમ;મંગળ;બુધ;ગુરુ;શુક્ર;શનિ"),
		currency: "₹",
		format: J(zv),
		sysdate: "dd mmmm yyyy",
		systime: "hh:mm:ss"
	}, "gu"), Y({
		group: ",",
		decimal: ".",
		ampm: G("לפ׳;אח׳"),
		dddd: [
			"יום\xA0ראשון",
			"יום\xA0שני",
			"יום\xA0שלישי",
			"יום\xA0רביעי",
			"יום\xA0חמישי",
			"יום\xA0שישי",
			"שבת"
		],
		ddd: [
			"יום\xA0א",
			"יום\xA0ב",
			"יום\xA0ג",
			"יום\xA0ד",
			"יום\xA0ה",
			"יום\xA0ו",
			"שבת"
		],
		mmmm: q("ינואר;פברואר;מרץ;אפריל;מאי;יוני;יולי;אוגוסט;ספטמבר;אוקטובר;נובמבר;דצמבר"),
		mmm: q("ינו;פבר;מרץ;אפר;מאי;יונ;יול;אוג;ספט;אוק;נוב;דצמ"),
		mmmm6: q("רמדאן;שוואל;ד׳ו אל־קעדה;ד׳ו אל־חיג׳ה;מוחרם;רביע אל־אוול;רביע א־ת׳אני;ג׳ומאדא אל־אולא;ג׳ומאדא א־ת׳אניה;רג׳ב;שעבאן;רמדאן"),
		mmm6: q("רמדאן;שוואל;ד׳ו אל־קעדה;ד׳ו אל־חיג׳ה;מוחרם;רביע א׳;רביע ב׳;ג׳ומאדא א׳;ג׳ומאדא ב׳;רג׳ב;שעבאן;רמדאן"),
		color: "צבע",
		colors: {
			שחור: kv,
			לבן: Av,
			אדום: jv,
			ירוק: Mv,
			כחול: Nv,
			צהוב: Pv,
			"אדום ארגמן": Fv,
			תכלת: Iv
		},
		currency: "₪",
		format: J({
			f: 2,
			s: 1
		}),
		sysdate: "dddd dd mmmm yyyy",
		systime: "hh:mm:ss"
	}, "he"), Y(Ov({
		group: ".",
		decimal: ",",
		mmmm: q("siječanj;veljača;ožujak;travanj;svibanj;lipanj;srpanj;kolovoz;rujan;listopad;studeni;prosinac"),
		mmm: q("sij;vlj;ožu;tra;svi;lip;srp;kol;ruj;lis;stu;pro"),
		dddd: K("nedjelja;ponedjeljak;utorak;srijeda;četvrtak;petak;subota"),
		currency: "€",
		format: J(Rv),
		sysdate: "d. mmmm yyyy.",
		systime: "h:mm:ss"
	}, -1, 3), "hr"), Y({
		decimal: ",",
		mmmm: q("Հունվար;Փետրվար;Մարտ;Ապրիլ;Մայիս;Հունիս;Հուլիս;Օգոստոս;Սեպտեմբեր;Հոկտեմբեր;Նոյեմբեր;Դեկտեմբեր"),
		mmm: q("Հնվ;Փտվ;Մրտ;Ապր;Մյս;Հնս;Հլս;Օգս;Սպտ;Հկտ;Նյմ;Դկտ"),
		dddd: K("Կիրակի;Երկուշաբթի;Երեքշաբթի;Չորեքշաբթի;Հինգշաբթի;Ուրբաթ;Շաբաթ"),
		ddd: K("Կիր;Երկ;Երք;Չրք;Հնգ;Ուր;Շբթ"),
		currency: "֏",
		format: J(Lv),
		sysdate: "d mmmm, yyyy",
		systime: "hh:mm:ss"
	}, "hy"), Y(Ov({
		decimal: ",",
		mmmm: q("იანვარი;თებერვალი;მარტი;აპრილი;მაისი;ივნისი;ივლისი;აგვისტო;სექტემბერი;ოქტომბერი;ნოემბერი;დეკემბერი"),
		dddd: K("კვირა;ორშაბათი;სამშაბათი;ოთხშაბათი;ხუთშაბათი;პარასკევი;შაბათი"),
		ddd: K("კვ;ორშ;სამშ;ოთხშ;ხუთშ;პარ;შაბ"),
		currency: "₾",
		format: J(Lv),
		sysdate: "dddd, dd mmmm, yyyy",
		systime: "hh:mm:ss"
	}, 3, -1), "ka"), Y(Ov({
		decimal: ",",
		mmmm: q("Қаңтар;Ақпан;Наурыз;Сәуір;Мамыр;Маусым;Шілде;Тамыз;Қыркүйек;Қазан;Қараша;Желтоқсан"),
		mmm: q("қаң;ақп;нау;сәу;мам;мау;шіл;там;қыр;қаз;қар;жел"),
		dddd: K("жексенбі;дүйсенбі;сейсенбі;сәрсенбі;бейсенбі;жұма;сенбі"),
		ddd: K("жек;дүй;сей;сәр;бей;жұм;сен"),
		opcodes: {
			dy: "г",
			dm: "м",
			dd: "д",
			th: "ч",
			tm: "м",
			ts: "с"
		},
		currency: "₸",
		general: "Основной",
		format: J(Lv),
		sysdate: "yyyy ж. d mmmm, dddd",
		systime: "hh:mm:ss"
	}, -1, -1), "kk"), Y({
		group: ",",
		mmmm: q("ಜನವರಿ;ಫೆಬ್ರವರಿ;ಮಾರ್ಚ್;ಏಏಪ್ರಿಲ್;ಮೇ;ಜೂನ್;ಜುಲೈ;ಆಗಸ್ಟ್;ಸೆಪ್ಟಂಬರ್;ಅಕ್ಟೋಬರ್;ನವೆಂಬರ್;ಡಿಸೆಂಬರ್"),
		mmm: q("ಜನವರಿ;ಫೆಬ್ರವರಿ;ಮಾರ್ಚ್;ಎಪ್ರಿಲ್;ಮೇ;ಜೂನ್;ಜುಲೈ;ಆಗಸ್ಟ್;ಸೆಪ್ಟಂಬರ್;ಅಕ್ಟೋಬರ್;ನವೆಂಬರ್;ಡಿಸೆಂಬರ್"),
		dddd: K("ಭಾನು~;ಸೋಮ~;ಮಂಗಳ~;ಬುಧ~;ಗುರು~;ಶುಕ್ರ~;ಶನಿ~", "ವಾರ"),
		ddd: K("ಭಾನು;ಸೋಮ;ಮಂಗಳ;ಬುಧ;ಗುರು;ಶುಕ್ರ;ಶನಿ"),
		ampm: G("ಪೂರ್ವಾಹ್ನ;ಅಪರಾಹ್ನ"),
		currency: "₹",
		format: J(zv),
		sysdate: "dd mmmm yyyy",
		systime: "hh:mm:ss"
	}, "kn"), Y({
		decimal: ",",
		mmmm: q("sausis;vasaris;kovas;balandis;gegužė;birželis;liepa;rugpjūtis;rugsėjis;spalis;lapkritis;gruodis"),
		mmm: q("saus;vas;kov;bal;geg;birž;liep;rugp;rugs;spal;lapkr;gruod"),
		dddd: K("sekmadienis;pirmadienis;antradienis;trečiadienis;ketvirtadienis;penktadienis;šeštadienis"),
		ddd: K("sk;pr;an;tr;kt;pn;št"),
		ampm: G("priešpiet;popiet"),
		currency: "€",
		format: J({
			o: 2,
			k: "-"
		}),
		sysdate: "yyyy \"m.\" mmmm d \"d.,\" dddd",
		systime: "hh:mm:ss"
	}, "lt"), Y({
		decimal: ",",
		mmmm: q("janvāris;februāris;marts;aprīlis;maijs;jūnijs;jūlijs;augusts;septembris;oktobris;novembris;decembris"),
		mmm: q("janv;febr;marts;apr;maijs;jūn;jūl;aug;sept;okt;nov;dec"),
		dddd: K("svētdiena;pirmdiena;otrdiena;trešdiena;ceturtdiena;piektdiena;sestdiena"),
		ddd: K("Svētd;Pirmd;Otrd;Trešd;Ceturtd;Piektd;Sestd"),
		ampm: G("priekšp.;pēcp."),
		currency: "€",
		format: J(Lv),
		sysdate: "dddd, yyyy. \"gada\" d. mmmm",
		systime: "hh:mm:ss"
	}, "lv"), Y({
		group: ",",
		decimal: ".",
		mmmm: q("ജനുവരി;ഫെബ്രുവരി;മാര്‍‌ച്ച്;ഏപ്രില്‍;മേയ്;ജൂൺ;ജൂലൈ;ആഗസ്റ്റ്;സെപ്‌റ്റംബര്‍;ഒക്‌ടോബര്‍;നവംബര്‍;ഡിസംബര്‍"),
		mmm: q("ജനു;ഫെബ്രു;മാർ;ഏപ്രി;മേയ്;ജൂൺ;ജൂലൈ;ഓഗ;സെപ്റ്റം;ഒക്ടോ;നവം;ഡിസം"),
		dddd: K("ഞായറാഴ്‌ച;തിങ്കളാഴ്‌ച;ചൊവ്വാഴ്ച;ബുധനാഴ്‌ച;വ്യാഴാഴ്‌ച;വെള്ളിയാഴ്‌ച;ശനിയാഴ്‌ച"),
		ddd: K("ഞായർ;തിങ്കൾ;ചൊവ്വ;ബുധൻ;വ്യാഴം;വെള്ളി;ശനി"),
		currency: "₹",
		format: J({
			d: 0,
			m: 0,
			h: 0,
			y: 0,
			f: 0,
			o: 1,
			k: "/",
			b: ":",
			s: 0
		}),
		sysdate: "yyyy, mmmm d, dddd",
		systime: "h:mm:ss AM/PM"
	}, "ml"), Y({
		group: ",",
		decimal: ".",
		mmmm: q("Нэгдүгээ~;Хоёрдугаа~;Гуравдугаа~;Дөрөвдүгээ~;Тавдугаа~;Зургаадугаа~;Долоодугаа~;Наймдугаа~;Есдүгээ~;Аравдугаа~;Арван нэгдүгээ~;Арван хоёрдугаар са", "р сар"),
		mmm: q("1~;2~;3~;4~;5~;6~;7~;8~;9~;10~;11~;12~", "-р сар"),
		dddd: K("ням;даваа;мягмар;лхагва;пүрэв;баасан;бямба"),
		ddd: K("Ня;Да;Мя;Лха;Пү;Ба;Бя"),
		ampm: G("ү.ө.;ү.х."),
		currency: "₮",
		format: J({
			o: 2,
			f: 2,
			k: ".",
			l: "."
		}),
		sysdate: "yyyy оны mmmmын d, dddd гараг",
		systime: "hh:mm:ss"
	}, "mn"), Y({
		group: ",",
		decimal: ".",
		ampm: ["म.पू.", "म.नं."],
		mmmm: q("जानेवारी;फेब्रुवारी;मार्च;एप्रिल;मे;जून;जुलै;ऑगस्ट;सप्टेंबर;ऑक्टोबर;नोव्हेंबर;डिसेंबर"),
		mmm: q("जाने;फेब्रु;मार्च;एप्रि;मे;जून;जुलै;ऑग;सप्टें;ऑक्टो;नोव्हें;डिसें"),
		dddd: K("रविवार;सोमवार;मंगळवार;बुधवार;गुरुवार;शुक्रवार;शनिवार"),
		ddd: K("रवि;सोम;मंगळ;बुध;गुरु;शुक्र;शनि"),
		currency: "₹",
		format: J(Bv),
		sysdate: "dd mmmm yyyy",
		systime: "hh:mm:ss"
	}, "mr"), Y(Ov({
		group: ",",
		decimal: ".",
		mmmm: q("ဇန်နဝါရီ;ဖေဖော်ဝါရီ;မတ်;ဧပြီ;မေ;ဇွန်;ဇူလိုင်;ဩဂုတ်;စက်တင်ဘာ;အောက်တိုဘာ;နိုဝင်ဘာ;ဒီဇင်ဘာ"),
		mmm: q("ဇန်;ဖေ;မတ်;ဧ;မေ;ဇွန်;ဇူ;ဩ;စက်;အောက်;နို;ဒီ"),
		dddd: K("တနင်္ဂနွေ;တနင်္လာ;အင်္ဂါ;ဗုဒ္ဓဟူး;ကြာသပတေး;သောကြာ;စနေ"),
		ampm: G("နံနက်;ညနေ"),
		currency: "K",
		format: J({
			h: 0,
			d: 0,
			m: 0
		}),
		sysdate: "yyyy၊ mmmm d၊ dddd",
		systime: "h:mm:ss"
	}, -1, 0), "my"), Y(Ov({
		group: ",",
		decimal: ".",
		mmmm: q("ਜਨਵਰੀ;ਫ਼ਰਵਰੀ;ਮਾਰਚ;ਅਪ੍ਰੈਲ;ਮਈ;ਜੂਨ;ਜੁਲਾਈ;ਅਗਸਤ;ਸਤੰਬਰ;ਅਕਤੂਬਰ;ਨਵੰਬਰ;ਦਸੰਬਰ"),
		dddd: K("ਐਤਵਾਰ;ਸੋਮਵਾਰ;ਮੰਗਲਵਾਰ;ਬੁੱਧਵਾਰ;ਵੀਰਵਾਰ;ਸ਼ੁੱਕਰਵਾਰ;ਸ਼ਨਿੱਚਰਵਾਰ"),
		ddd: K("ਐਤ;ਸੋਮ;ਮੰਗਲ;ਬੁੱਧ;ਵੀਰ;ਸ਼ੁਕਰ;ਸ਼ਨਿੱਚਰ"),
		ampm: ["ਸਵੇਰ", "ਸ਼ਾਮ"],
		currency: "₹",
		format: J({
			d: 1,
			i: 1,
			y: 1,
			f: 2,
			o: 1,
			k: "-",
			b: ":",
			s: 1
		}),
		sysdate: "dd mmmm yyyy dddd",
		systime: "AM/PM hh:mm:ss"
	}), "pa"), Y({
		group: ".",
		decimal: ",",
		mmmm: q("ianuarie;februarie;martie;aprilie;mai;iunie;iulie;august;septem~;octom~;noiem~;decem~", "brie"),
		mmm: q("ian;feb;mar;apr;mai;iun;iul;aug;sept;oct;nov;dec"),
		dddd: K("duminică;luni;marți;miercuri;joi;vineri;sâmbătă"),
		ddd: K("dum;lun;mar;mie;joi;vin;sâm"),
		ampm: G("a.m.;p.m."),
		currency: "lei",
		format: J(Lv),
		sysdate: "dddd, d mmmm yyyy",
		systime: "hh:mm:ss"
	}, "ro"), Y(Ov({
		group: ".",
		decimal: ",",
		mmmm: q("januar;februar;marec;april;maj;junij;julij;avgust;september;oktober;november;december"),
		dddd: K("nedelja;ponedeljek;torek;sreda;četrtek;petek;sobota"),
		ampm: G("dop.;pop."),
		currency: "€",
		format: J({
			d: 0,
			k: ".",
			l: "."
		}),
		sysdate: "dddd, d. mmmm yyyy",
		systime: "hh:mm:ss"
	}, 3, 3), "sl"), Y(Ov({
		group: ".",
		decimal: ",",
		mmmm: q("januar;februar;mart;april;maj;jun;jul;avgust;septembar;oktobar;novembar;decembar"),
		dddd: K("nedelja;ponedeljak;utorak;sreda;četvrtak;petak;subota"),
		currency: "RSD",
		format: J({
			d: 0,
			m: 0,
			k: ".",
			l: "."
		}),
		sysdate: "dddd, d. mmmm yyyy.",
		systime: "hh:mm:ss"
	}, 3, 3), "sr"), Y(Ov({
		group: ",",
		decimal: ".",
		ampm: ["காலை", "மாலை"],
		mmmm: q("ஜனவரி;பிப்ரவரி;மார்ச்;ஏப்ரல்;மே;ஜூன்;ஜூலை;ஆகஸ்ட்;செப்டம்பர்;அக்டோபர்;நவம்பர்;டிசம்பர்"),
		dddd: K("ஞாயிறு;திங்கள்;செவ்வாய்;புதன்;வியாழன்;வெள்ளி;சனி"),
		currency: "₹",
		format: J({
			d: 1,
			y: 0,
			f: 2,
			o: 1,
			k: "-",
			b: ":",
			s: 1
		}),
		sysdate: "dd mmmm yyyy",
		systime: "hh:mm:ss"
	}), "ta"), Y({
		group: ",",
		decimal: ".",
		mmmm: q("జనవరి;ఫిబ్రవరి;మార్చి;ఏప్రిల్;మే;జూన్;జులై;ఆగస్టు;సెప్టెంబర్;అక్టోబర్;నవంబర్;డిసెంబర్"),
		mmm: q("జన;ఫిబ్ర;మార్చి;ఏప్రి;మే;జూన్;జులై;ఆగ;సెప్టెం;అక్టో;నవం;డిసెం"),
		dddd: K("ఆదివారం;సోమవారం;మంగళవారం;బుధవారం;గురువారం;శుక్రవారం;శనివారం"),
		ddd: K("ఆది;సోమ;మంగళ;బుధ;గురు;శుక్ర;శని"),
		currency: "₹",
		format: J({
			d: 1,
			h: 0,
			y: 0,
			f: 0,
			o: 1,
			k: "-",
			b: ":",
			s: 0
		}),
		sysdate: "d, mmmm yyyy, dddd",
		systime: "h:mm:ss AM/PM"
	}, "te"), Y({
		decimal: ",",
		mmmm: q("січень;лютий;березень;квітень;травень;червень;липень;серпень;вересень;жовтень;листопад;грудень"),
		mmm: q("Січ;Лют;Бер;Кві;Тра;Чер;Лип;Сер;Вер;Жов;Лис;Гру"),
		dddd: K("неділя;понеділок;вівторок;середа;четвер;п'ятниця;субота"),
		ddd: K("Нд;Пн;Вт;Ср;Чт;Пт;Сб"),
		ampm: G("дп;пп"),
		currency: "₴",
		format: J({
			h: 0,
			k: ".",
			l: "."
		}),
		sysdate: "d mmmm yyyy \"р.\"",
		systime: "h:mm:ss"
	}, "uk"), Y({
		group: ".",
		decimal: ",",
		mmmm: q("~Giêng;~Hai;~Ba;~Tư;~Năm;~Sáu;~Bảy;~Tám;~Chín;~Mười;~Mười Một;~Mười Hai", "Tháng "),
		mmm: q("~1;~2;~3;~4;~5;~6;~7;~8;~9;~10;~11;~12", "Thg"),
		dddd: K("Chủ Nhật;~Hai;~Ba;~Tư;~Năm;~Sáu;~Bảy", "Thứ "),
		ddd: K("CN;T2;T3;T4;T5;T6;T7"),
		ampm: G("SA;CH"),
		currency: "₫",
		format: J({
			h: 0,
			d: 1
		}),
		sysdate: "dd mmmm yyyy",
		systime: "h:mm:ss AM/PM"
	}, "vi"), Y(Ov({
		group: "٬",
		decimal: "٫",
		ampm: G("ص;م"),
		percent: "٪",
		mmmm: q("يناير;فبراير;مارس;أبريل;مايو;يونيو;يوليو;أغسطس;سبتمبر;أكتوبر;نوفمبر;ديسمبر"),
		dddd: K("الأحد;الإثنين;الثلاثاء;الأربعاء;الخميس;الجمعة;السبت"),
		mmmm6: q("رمضان;شوال;ذو القعدة;ذو الحجة;محرم;ربيع الأول;ربيع الآخرة;جمادى الأولى;جمادى الآخرة;رجب;شعبان;رمضان"),
		color: "اللون",
		colors: {
			أسود: kv,
			أبيض: Av,
			أحمر: jv,
			أخضر: Mv,
			أزرق: Nv,
			أصفر: Pv,
			ماجنتا: Fv,
			سماوي: Iv
		},
		currency: "⃁",
		format: J({
			f: 2,
			i: 1,
			y: 1,
			s: 1
		}),
		sysdate: "dd/mmmm/yyyy",
		systime: "hh:mm:ss AM/PM"
	}, 0, 0), "ar"), Y({
		group: ",",
		decimal: ".",
		ampm: ["AM", "PM"],
		mmmm: q("জানুয়ারী;ফেব্রুয়ারী;মার্চ;এপ্রিল;মে;জুন;জুলাই;আগস্ট;সেপ্টেম্বর;অক্টোবর;নভেম্বর;ডিসেম্বর"),
		mmm: q("জানু;ফেব্রু;মার্চ;এপ্রিল;মে;জুন;জুলাই;আগ;সেপ্টে;অক্টো;নভে;ডিসে"),
		dddd: K("রবিবার;সোমবার;মঙ্গলবার;বুধবার;বৃহস্পতিবার;শুক্রবার;শনিবার"),
		ddd: K("রবি.;সোম.;মঙ্গল.;বুধ.;বৃহস্পতি.;শুক্র.;শনি."),
		currency: "₹",
		format: J({
			f: 2,
			y: 1,
			k: "-",
			b: ".",
			s: 1
		}),
		sysdate: "dd mmmm yyyy",
		systime: "hh.mm.ss"
	}, "bn"), Y({
		group: ",",
		decimal: ".",
		mmmm: q("जनवरी;फरवरी;मार्च;अप्रैल;मई;जून;जुलाई;अगस्त;सितम्बर;अक्तूबर;नवम्बर;दिसम्बर"),
		mmm: q("जनवरी;फरवरी;मार्च;अप्रैल;मई;जून;जुलाई;अगस्त;सितम्बर;अक्तूबर;नवम्बर;दिसम्बर"),
		dddd: K("रविवार;सोमवार;मंगलवार;बुधवार;गुरुवार;शुक्रवार;शनिवार"),
		ddd: K("रवि.;सोम.;मंगल.;बुध.;गुरु.;शुक्र.;शनि."),
		ampm: ["पूर्वाह्न", "अपराह्न"],
		currency: "₹",
		format: J(Bv),
		sysdate: "dd mmmm yyyy",
		systime: "hh:mm:ss"
	}, "hi");
}
var Uv = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Wv = RegExp("^[" + Uv(Dv.join("")) + "]");
function Gv(e) {
	let t = [];
	t.push([
		A0,
		/^General/i,
		0
	]), e.general && e.general !== "General" && t.push([
		A0,
		RegExp(`^${Uv(e.general)}`, "i"),
		0
	]), e.colors && t.push([
		ev,
		RegExp(`^\\[(${Object.keys(e.colors).map(Uv).join("|")})\\]`, "i"),
		1
	]), e.color && t.push([
		ev,
		RegExp(`^\\[(${Uv(e.color)}\\s*\\d+)\\]`, "i"),
		1
	]);
	let n, r;
	if (e.opcodes) {
		let t = Uv(e.opcodes.dy ?? "y"), i = Uv(e.opcodes.dm ?? "m"), a = Uv(e.opcodes.dd ?? "d"), o = Uv(e.opcodes.th ?? "h"), s = Uv(e.opcodes.tm ?? "m"), c = Uv(e.opcodes.ts ?? "s"), l = Uv(e.opcodes.wd ?? "a"), u = Uv(e.opcodes.en ?? "g"), d = `[${t + t.toUpperCase()}]+|[${i + i.toUpperCase()}]+|[${a + a.toUpperCase()}]+|[${o + o.toUpperCase()}]+|[${s + s.toUpperCase()}]+|[${c + c.toUpperCase()}]+|[${l + l.toUpperCase()}]{3,}|[${u + u.toUpperCase()}]+|[bB]+|e+`;
		n = RegExp(`^(?:${d})`), r = RegExp(`^(?:\\[(${Uv(o)}+|${Uv(s)}+|${Uv(c)}+)\\]+)`, "i");
	} else n = /^(?:[hH]+|[mM]+|[sS]+|[yY]+|[bB]+|[dD]+|[gG]+|[aA]{3,}|e+)/, r = /^(?:\[(h+|m+|s+)\])/i;
	return (e.currency.length > 1 || !Dv.includes(e.currency)) && t.push([
		lv,
		RegExp(`^(?:${Uv(e.currency)})`),
		0
	]), t.push([
		j0,
		/^#/,
		0
	], [
		M0,
		/^0/,
		0
	], [
		N0,
		/^\?/,
		0
	], [
		P0,
		/^\//,
		0
	], [
		R0,
		/^;/,
		0
	], [
		z0,
		/^@/,
		0
	], [
		B0,
		/^\+/,
		0
	], [
		V0,
		/^-/,
		0
	], [
		H0,
		/^\./,
		0
	], [
		U0,
		/^ /,
		0
	], [
		W0,
		/^%/,
		0
	], [
		nv,
		/^(?:AM\/PM|am\/pm|A\/P)/,
		0
	], [
		lv,
		Wv,
		0
	], [
		G0,
		/^[1-9]/,
		0
	], [
		K0,
		/^(?:B[12])/i,
		0
	], [
		q0,
		/^B$/,
		0
	], [
		J0,
		n,
		0
	], [
		Y0,
		r,
		1
	], [
		X0,
		/^\[((?:<[=>]?|>=?|=)\s*(?:-?[.\d]+))\]/,
		1
	], [
		Z0,
		/^\[(DBNum[0-4]?\d)\]/i,
		1
	], [
		Q0,
		/^\[(NatNum[0-4]?\d)\]/i,
		1
	], [
		$0,
		/^\[\$([^\]]*)\]/,
		1
	], [
		ev,
		/^\[(black|blue|cyan|green|magenta|red|white|yellow|color\s*\d+)\]/i,
		1
	], [
		tv,
		/^\[([^\]])\]/,
		1
	], [
		rv,
		/^\\(.)/,
		1
	], [
		iv,
		/^"([^"]*?)"/,
		1
	], [
		av,
		/^_(\\.|.)/,
		1
	], [
		"EXP",
		/^[Ee]([+-])/,
		1
	], [
		ov,
		/^\*(\\.|.)/,
		1
	], [
		sv,
		/^[()]/,
		0
	], [
		q0,
		/^[EÈÉÊËèéêëĒēĔĕĖėĘęĚěȄȅȆȇȨȩNnÑñŃńŅņŇňǸǹ["*/\\_]/,
		0
	], [
		cv,
		/^./,
		0
	]), t;
}
var Kv = 63, qv = 35, Jv = 48, Yv = 57, Xv = (e) => {
	let t = (e || "\0").charCodeAt(0);
	return t === Kv || t === qv || t >= Jv && t <= Yv;
};
function Zv(e, t) {
	let n = 0, r = [], i = [];
	for (; n < e.length;) {
		let a = e.slice(n), o = 0, s = /^(,+)(.)?/.exec(a);
		if (s) {
			let t = s[1];
			o = t.length;
			let a = e[n - 1] || "", c = !1, l = !1;
			Xv(a) ? (c = !0, l = !0) : a === "." && (l = !0);
			let u = s[2] || "";
			if (c && (!u || u === ";") && (c = !1), l && Xv(u) && (l = !1), c && !l) r.push({
				type: F0,
				value: ",",
				raw: t
			});
			else if (!c && l) r.push({
				type: I0,
				value: ",",
				raw: t
			});
			else if (c && l) {
				let e = {
					type: I0,
					value: ",",
					raw: t
				};
				r.push(e), i.push(e);
			} else r.push({
				type: L0,
				value: ",",
				raw: t
			});
		} else {
			let e;
			for (let [n, i, s] of t) {
				let t = i.exec(a);
				if (t) {
					e = {
						type: n,
						value: t[s || 0],
						raw: t[0]
					}, r.push(e), o = t[0].length;
					break;
				}
			}
			i.length && e?.raw === ";" && (i.length = 0), e && i.length && Xv(e.raw) && (i.forEach((e) => e.type = F0), i.length = 0);
		}
		if (!o) {
			let e = a[0];
			o = 1, r.push({
				type: cv,
				value: e,
				raw: e
			});
		}
		n += o;
	}
	return r;
}
function Qv(e) {
	return Zv(e, Gv(sy));
}
var $v = /^([a-z\d]+)(?:[_-]([a-z\d]+))?(?:\.([a-z\d]+))?(?:@([a-z\d]+))?$/i, ey = {}, ty = {
	group: "\xA0",
	decimal: ".",
	positive: "+",
	negative: "-",
	percent: "%",
	exponent: "E",
	nan: "NaN",
	infinity: "∞",
	ampm: ["AM", "PM"],
	mmmm6: [
		"Muharram",
		"Safar",
		"Rabiʻ I",
		"Rabiʻ II",
		"Jumada I",
		"Jumada II",
		"Rajab",
		"Shaʻban",
		"Ramadan",
		"Shawwal",
		"Dhuʻl-Qiʻdah",
		"Dhuʻl-Hijjah"
	],
	mmm6: [
		"Muh.",
		"Saf.",
		"Rab. I",
		"Rab. II",
		"Jum. I",
		"Jum. II",
		"Raj.",
		"Sha.",
		"Ram.",
		"Shaw.",
		"Dhuʻl-Q.",
		"Dhuʻl-H."
	],
	mmmm: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	],
	mmm: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	],
	dddd: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	],
	ddd: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	],
	bool: ["TRUE", "FALSE"],
	general: "General",
	currency: "$",
	sysdate: "dddd, mmmm d, yyyy",
	systime: "h:mm:ss AM/PM",
	color: "Color",
	colors: {
		black: "Black",
		white: "White",
		red: "Red",
		green: "Green",
		blue: "Blue",
		yellow: "Yellow",
		magenta: "Magenta",
		cyan: "Cyan"
	},
	format: {
		minus: !0,
		dateOrder: 1,
		currencyPos: 2,
		monthFirst: !0,
		padMm: !0,
		padDd: !0,
		padHh: !0
	}
};
function ny(e) {
	let t = $v.exec(e);
	if (!t) throw SyntaxError(`Invalid locale: ${e}`);
	return {
		lang: t[1] + (t[2] ? "-" + t[2] : ""),
		language: t[1],
		territory: t[2] || ""
	};
}
function ry(e) {
	if (typeof e == "number") return k0[e & 65535] || void 0;
	let t = parseInt(e, 16);
	if (isFinite(t) && k0[t & 65535]) return k0[t & 65535] || void 0;
	if ($v.test(e)) return e;
}
function iy(e) {
	let t;
	if (e) {
		let n = ry(e);
		if (n) {
			let e = ny(n);
			t = ey[e.lang] || ey[e.language] || void 0;
		}
	}
	return t;
}
function ay(e) {
	let t = Zv(e || "", Gv(ty)), n = t.findIndex((e) => e.type === "DATETIME" && /^m/i.test(e.value)), r = t.findIndex((e) => e.type === "DATETIME" && /^dd?$/i.test(e.value));
	return n >= 0 && r >= 0 && n < r;
}
function oy(e) {
	let t = e.sysdate ?? ty.sysdate;
	return {
		...ty,
		...e,
		opcodes: {
			...ty.opcodes,
			...e.opcodes
		},
		format: {
			...ty.format,
			...e.format,
			monthFirst: e.format?.monthFirst ?? ay(t)
		}
	};
}
function Y(e, t) {
	let n = typeof t == "object" ? t : ny(t);
	return ey[n.lang] = oy(e), n.language !== n.lang && !ey[n.language] && (ey[n.language] = oy(e)), ey[n.lang];
}
Hv();
var sy = iy("en");
if (!sy) throw Error("numfmt default locale is missing!");
var cy = {
	overflow: "######",
	dateErrorThrows: !1,
	dateErrorNumber: !0,
	bigintErrorNumber: !1,
	dateSpanLarge: !0,
	leap1900: !0,
	nbsp: !1,
	throws: !0,
	invalid: "######",
	locale: "",
	ignoreTimezone: !1,
	grouping: [3, 3],
	indexColors: !0,
	skipChar: "",
	fillChar: ""
}, ly = [];
for (let e = 0; e <= 22; e++) ly[e] = 10 ** e;
var uy = 48, dy = 0x8000001;
function fy(e) {
	return e >= 0 && e <= 22 ? ly[e] : 10 ** e;
}
function py(e, t) {
	let n = 14 - t;
	if (n >= 0 && n <= 22) {
		let t = ly[n], r = e * t, i = dy * e, a = i - (i - e), o = e - a;
		i = dy * t;
		let s = i - (i - t), c = t - s, l = a * s - r + a * c + o * s + o * c, u = Math.floor(r);
		return r - u - .5 > -l ? u + 1 : u;
	}
	if (n < 0 && n >= -22) {
		let t = ly[-n], r = e % t, i = Math.round((e - r) / t);
		return r > t / 2 ? i + 1 : i;
	}
	return NaN;
}
function my(e) {
	let t = e.indexOf("e"), n = +e.slice(t + 1), r = e.charAt(0) + e.slice(2, t);
	if (r.length <= 15) return [+r * ly[15 - r.length], n];
	let i = +r.slice(0, 15), a = r.charCodeAt(15);
	return (a > 53 || a === 53 && /[1-9]/.test(r.slice(16))) && i++, i >= 1e15 ? [i / 10, n + 1] : [i, n];
}
function hy(e) {
	if (e < 22250738585072014e-324) return my(e.toExponential());
	let t = Math.floor(Math.log10(e));
	e < fy(t) ? t-- : e >= fy(t + 1) && t++;
	let n = py(e, t);
	return n >= 1e15 ? (t++, n = py(e, t)) : n < 1e14 && (t--, n = py(e, t)), n === n ? n >= 1e15 ? [n / 10, t + 1] : [n, t] : my(e.toExponential(14));
}
function gy(e, t) {
	return t >= 0 && t <= 22 ? e * ly[t] : t < 0 && t >= -22 ? e / ly[-t] : +(e + "e" + t);
}
function _y(e, t) {
	if (t >= 15) return e;
	let n = fy(15 - t), r = Math.floor(e / n);
	return (e - r * n) * 2 >= n ? r + 1 : r;
}
function vy(e, t) {
	if (!e) return [0, 0];
	if (t >= 0 && e < 1e15 && Number.isInteger(e)) return [e, 0];
	let [n, r] = hy(e), i = r + 1 + t;
	return i >= 15 ? [n, r - 14] : [_y(n, i), -t];
}
function yy(e, t, n, r) {
	if (!e) return [
		0,
		0,
		0
	];
	let [i, a] = hy(e);
	for (;;) {
		let e = n > 1 ? Math.floor(a / n) * n : a;
		r || e++;
		let o = a - e + 1 + t;
		if (o >= 15) return [
			i,
			a - 14 - e,
			e
		];
		let s = _y(i, o);
		if (o < 0 || s < fy(o)) return [
			s,
			-t,
			e
		];
		i = 1e14, a++;
	}
}
function by(e, t) {
	if (!e) return ["", ""];
	let n = String(e);
	if (t >= 0) return [t ? n + "0".repeat(t) : n, ""];
	let r = n.length + t, i = n.length;
	for (; i > 0 && n.charCodeAt(i - 1) === uy;) i--;
	return [r > 0 ? n.slice(0, r) : "", i > r ? (r >= 0 ? "" : "0".repeat(-r)) + n.slice(Math.max(r, 0), i) : ""];
}
function xy(e, t = 0) {
	if (e < 0) return -xy(-e, t);
	if (t) {
		let n = 10 ** t || 1;
		return Math.round(e * n) / n;
	}
	return Math.round(e);
}
function Sy(e, t = 0) {
	return typeof e == "number" ? e < 0 ? -Sy(-e, t) : !e || !isFinite(e) ? e : gy(...vy(e, t)) : NaN;
}
var Cy = 1e-13;
function wy(e, t = 2, n = 2) {
	let r = e < 0 ? -1 : 1, i = 10 ** (t || 2), a = 10 ** (n || 2), o = Math.abs(e), s = 0, c = 0, l = 0, u = 1, d, f;
	if (e = o, e % 1 == 0) f = [e * r, 1];
	else if (e < 1e-19) f = [r, 1e19];
	else if (e > 1e19) f = [1e19 * r, 1];
	else {
		l = Math.floor(e);
		do
			if (o = 1 / (o - Math.floor(o)), d = u, u = u * Math.floor(o) + s, s = d, c = l, l = Math.floor(e * u + .5), l >= i || u >= a) return [r * c, s];
		while (Math.abs(e - l / u) >= Cy && o !== Math.floor(o));
		f = [r * l, u];
	}
	return f;
}
var Ty = Math.floor;
function Ey(e, t = !0) {
	if (t && e >= 0) {
		if (e === 0) return [
			1900,
			1,
			0
		];
		if (e === 60) return [
			1900,
			2,
			29
		];
		if (e < 60) return [
			1900,
			e < 32 ? 1 : 2,
			(e - 1) % 31 + 1
		];
	}
	let n = e + 68569 + 2415019, r = Ty(4 * n / 146097);
	n -= Ty((146097 * r + 3) / 4);
	let i = Ty(4e3 * (n + 1) / 1461001);
	n = n - Ty(1461 * i / 4) + 31;
	let a = Ty(80 * n / 2447), o = n - Ty(2447 * a / 80);
	n = Ty(a / 11);
	let s = a + 2 - 12 * n;
	return [
		100 * (r - 49) + i + n | 0,
		s | 0,
		o | 0
	];
}
function Dy(e) {
	return Ey(e + 1462);
}
function Oy(e) {
	if (e === 60) throw Error("#VALUE!");
	if (e <= 1) return [
		1317,
		8,
		29
	];
	if (e < 60) return [
		1317,
		e < 32 ? 9 : 10,
		1 + (e - 2) % 30
	];
	let t = 10631 / 30, n = .1335, r = e + 466935, i = Ty(r / 10631);
	r -= 10631 * i;
	let a = Ty((r - n) / t);
	r -= Ty(a * t + n);
	let o = Ty((r + 28.5001) / 29.5);
	return o === 13 ? [
		30 * i + a,
		12,
		30
	] : [
		30 * i + a,
		o,
		r - Ty(29.5001 * o - 29)
	];
}
function ky(e, t = 0, n = !0) {
	let r = Ty(e);
	return t === 6 ? Oy(r) : t === -1 ? Dy(r) : Ey(r, n);
}
var Ay = Math.floor;
function jy(e, t) {
	let n;
	if (Array.isArray(e)) {
		let [t, r, i, a, o, s] = e;
		n = Date.UTC(t, r == null ? 0 : r - 1, i ?? 1, a || 0, o || 0, s || 0);
	} else if (e instanceof Date && (n = e.valueOf(), !t?.ignoreTimezone)) {
		let t = /* @__PURE__ */ new Date();
		t.setUTCFullYear(e.getFullYear(), e.getMonth(), e.getDate()), t.setUTCHours(e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()), n = t.valueOf();
	}
	if (n != null && isFinite(n)) {
		let e = Ay(n / 864e5), t = n - e * 864e5;
		return e - (e <= -25509 ? -25568 : -25569) + t / 864e5;
	}
}
var My = class {
	maxSize;
	entries = /* @__PURE__ */ new Map();
	constructor(e) {
		this.maxSize = e;
	}
	get(e) {
		let t = this.entries.get(e);
		return t !== void 0 && (this.entries.delete(e), this.entries.set(e, t)), t;
	}
	set(e, t) {
		this.entries.delete(e), this.entries.set(e, t), this.entries.size > this.maxSize && this.entries.delete(this.entries.keys().next().value);
	}
	getOrSet(e, t) {
		let n = this.entries.has(e) ? this.entries.get(e) : t(e);
		return this.set(e, n), n;
	}
}, Ny = /* @__PURE__ */ "!d-m-y.!d-m-Y.!j-m-y.!j-m-Y.!d-n-y.!d-n-Y.!j-n-y.!j-n-Y.?m-d-y.?m-d-Y.?m-j-y.?m-j-Y.?n-d-y.?n-d-Y.?n-j-y.?n-j-Y.d-M-y.d-M-Y.j-M-y.j-M-Y.M-d-y.M-d-Y.M-j-y.M-j-Y.d-F-y.d-F-Y.F-d-y.F-d-Y.F-j-y.F-j-Y.j-F-y.j-F-Y.y-F-d.y-F-j.y-M-d.y-M-j.Y-F-d.Y-F-j.Y-M-d.Y-m-d.Y-M-j.Y-m-j.Y-n-d.Y-n-j.j-F.j-M.d-F.d-M.n-d.n-j.n-Y.m-d.m-j.m-Y.M-Y.M-y.F-y.F-Y.Y-M.Y-n.Y-m.Y-F.Y-M".split("."), Py = {}, Fy = {};
function Iy(e, t, n = 1) {
	if (e) {
		let r = e[0], i = e.slice(1);
		r === "!" ? Iy(i, t, 4) : r === "?" ? Iy(i, t, 2) : (t[r] = t[r] || {}, Iy(i, t[r], n));
	} else t.$ = n;
}
function Ly(e, t) {
	Iy(e, t), Iy(e + " x", t), Iy(e + " l", t), Iy(e + " l x", t), Iy("l " + e, t), Iy("l " + e + " x", t), Iy(e + " D", t), Iy(e + " D x", t), Iy("D " + e, t), Iy("D " + e + " x", t);
}
Ny.forEach((e) => {
	e.startsWith("?") || Ly(e, Py), e.startsWith("!") || Ly(e, Fy);
}), (/* @__PURE__ */ new Date()).getUTCFullYear(), new My(10), (/* @__PURE__ */ new Date()).getUTCFullYear(), new My(10);
function Ry(e) {
	return {
		scale: 1,
		percent: !1,
		text: !1,
		parens: !1,
		fractions: !1,
		grouping: !1,
		exponential: !1,
		integer: !1,
		locale: "",
		pattern: "",
		int_max: 0,
		frac_max: 0,
		frac_min: 0,
		man_p: "",
		num_p: "",
		num_min: 0,
		den_min: 0,
		den_max: 0,
		date: 0,
		tokensUsed: 0,
		date_eval: !1,
		date_system: 1,
		sec_decimals: 0,
		general: !1,
		clock: 24,
		int_min: 0,
		int_pattern: [],
		frac_pattern: [],
		man_pattern: [],
		den_pattern: [],
		num_pattern: [],
		tokens: e ?? [],
		den_p: "",
		int_p: "",
		denominator: 0,
		sysdate: !1,
		systime: !1
	};
}
function zy(e) {
	let t, n = 0, r, i = "", a = /^([^-]*)-([0-9a-fA-F]{3,8})$/.exec(e);
	if (a) {
		a[1] && (i = a[1]);
		let e = parseInt(a[2], 16), o = e >> 24 & 255;
		o && (n = o);
		let s = e >> 16 & 255;
		s && (t = s);
		let c = e & 65535;
		if (c === 63488) return { sysdate: !0 };
		if (c === 62464) return { systime: !0 };
		c && k0[c] && (r = k0[c]);
	} else {
		let a = /^([^-]*)-([a-z\d][a-z\d_.@-]*)?(?:,([a-f\d]{1,4}))?$/i.exec(e);
		if (a) {
			let e = a[2];
			if (/^x-sysdate$/.test(e)) return { sysdate: !0 };
			if (/^x-systime$/.test(e)) return { systime: !0 };
			if (a[1] && (i = a[1]), e && (/-x-gannen$/i.test(e) && (e = e.slice(0, -9)), r = ry(e)), a[3]) {
				let e = parseInt(a[3], 16), r = e >> 8 & 255;
				r && (n = r);
				let i = e & 255;
				i && (t = i);
			}
		} else if (e.includes("-")) return { currency: e };
		else return { currency: e };
	}
	let o = {};
	return t && (o.calendar = t), n && (o.numberStyle = n), r && (o.locale = r), i && (o.currency = i), o;
}
function By(e, t) {
	typeof e == "string" ? t.push({
		type: iv,
		value: e
	}) : t.push(e);
}
var Vy = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n++) e.charCodeAt(n) !== 35 && t++;
	return t;
};
function Hy(e, t) {
	let n = e?.type;
	return n === "HASH" || n === "ZERO" || n === "QMARK" || n === "DIGIT" && t === "DEN";
}
function Uy(e) {
	let t = [], n = Ry(t), r = "INT", i, a = [], o, s = !1, c = -1, l = !1, u = "", d = !1, f = 0, p = (e) => e === "DEN" ? n.den_pattern : e === "INT" ? n.int_pattern : e === "FRAC" ? n.frac_pattern : e === "MAN" ? n.man_pattern : [];
	for (; ++c < e.length && !l;) {
		let m = e[c], h = m.type || "ERROR";
		if (u += m.raw, h === "GENERAL") n.general = !0, By({ type: h }, t);
		else if (Hy(m, r)) {
			let e = p(r);
			o && (Hy(o, r) || o.type === "GROUP") ? (e.push((e.pop() || "") + m.value), i && "num" in i && (i.num += m.value)) : (e.push(m.value), i = {
				type: r,
				num: m.value
			}, By(i, t));
		} else if (h === "PAREN") m.value === "(" && (n.parens = !0), By(m.value, t);
		else if (h === "DIGIT") By(m.value, t);
		else if (h === "SLASH") {
			d = !0;
			let e = p(r);
			if (e.length) {
				if (!i) throw SyntaxError("Format pattern is missing a numerator");
				n.fractions = !0;
				let a = e.pop();
				n.num_pattern.push(a), i.type = "NUM", r = "DEN", By({ type: "DIV" }, t);
			} else By(m.value, t);
		} else if (h === "COMMA") By(",", t);
		else if (h === "SCALE") f = m.raw.length, n.scale = n.percent ? 100 / 1e3 ** f : .001 ** f;
		else if (h === "GROUP") {
			if (r === "INT" && (n.grouping = !0), r === "DEN") throw SyntaxError("Cannot group denominator digits");
		} else if (h === "SPACE") By({ type: h }, t);
		else if (h === "BREAK") {
			l = !0;
			break;
		} else if (h === "TEXT") n.text = !0, By({
			type: h,
			value: m.value
		}, t);
		else if (h === "PLUS" || h === "MINUS") By({ type: h }, t);
		else if (h === "DURATION") {
			let e = m.value.toLowerCase(), r = e[0], i;
			i = r === "h" ? {
				type: xv,
				size: 16,
				pad: e.length
			} : r === "m" ? {
				type: Sv,
				size: 32,
				pad: e.length
			} : {
				type: Cv,
				size: 64,
				pad: e.length
			}, n.date |= i.size, a.push(i), By(i, t);
		} else if (n.date && h === "POINT" && e[c + 1]?.type === "ZERO") {
			let r = 1;
			c++;
			let i = "0";
			e[c + 1]?.type === "ZERO" && (i += "0", r = 2, c++), e[c + 1]?.type === "ZERO" && (i += "0", r = 3, c++), u += i;
			let a = [
				64,
				128,
				256,
				512
			][r];
			n.date |= a, n.date_eval = !0, n.sec_decimals = Math.max(n.sec_decimals, r), By({
				type: bv,
				size: a,
				decimals: r
			}, t);
		} else if (h === "CALENDAR") s || (n.date_system = m.value === "B2" || m.value === "b2" ? 6 : 1);
		else if (h === "DATETIME") {
			let e, r = m.value.toLowerCase(), i = r[0];
			if (r === "y" || r === "yy") e = {
				type: fv,
				size: 2
			};
			else if (i === "y" || i === "e") e = {
				type: dv,
				size: 2
			};
			else if (r === "b" || r === "bb") e = {
				type: Tv,
				size: 2
			};
			else if (i === "b") e = {
				type: wv,
				size: 2
			};
			else if (r === "d" || r === "dd") e = {
				type: "DAY",
				size: 8,
				pad: r === "dd"
			};
			else if (r === "ddd" || r === "aaa") e = {
				type: _v,
				size: 8
			};
			else if (i === "d" || i === "a") e = {
				type: vv,
				size: 8
			};
			else if (i === "h") e = {
				type: yv,
				size: 16,
				pad: r.length > 1
			};
			else if (i === "m") {
				r.length === 3 ? e = {
					type: hv,
					size: 4
				} : r.length === 5 ? e = {
					type: mv,
					size: 4
				} : r.length >= 4 && (e = {
					type: gv,
					size: 4
				});
				let t = a[a.length - 1];
				!e && t && !t.used && t.size & 80 && (t.used = !0, e = {
					type: "MIN",
					size: 32,
					pad: r.length > 1
				}), e ||= {
					type: pv,
					size: 4,
					pad: r.length > 1,
					indeterminate: !0
				};
			} else if (i === "s") {
				e = {
					type: "SEC",
					size: 64,
					pad: r.length > 1
				};
				let t = a[a.length - 1];
				t && t.size & 32 ? e.used = !0 : t && "indeterminate" in t && (delete t.indeterminate, t.size = 32, t.type = "MIN", e.used = !0);
			}
			e && (n.date |= e.size, n.date_eval = !0, a.push(e), By(e, t));
		} else if (h === "AMPM") n.clock = 12, n.date |= 16, n.date_eval = !0, By({
			type: h,
			short: m.value === "A/P"
		}, t);
		else if (h === "ESCAPED") By({
			type: iv,
			value: m.value,
			escaped: !0
		}, t);
		else if (h === "STRING" || h === "CHAR") By(m.value, t);
		else if (h === "CONDITION") {
			let e = /^(<[=>]?|>=?|=)\s*(-?[.\d]+)$/.exec(m.value);
			if (e) n.condition = [e[1], parseFloat(e[2])];
			else throw Error("Invalid condition: " + m.value);
		} else if (h === "LOCALE") {
			let e = zy(m.value);
			e.currency && By({
				type: iv,
				value: e.currency,
				escaped: !0
			}, t), e.sysdate && (n.sysdate = !0), e.systime && (n.systime = !0), e.locale && (n.locale = e.locale), (e.calendar === 1 || e.calendar === 6) && (n.date_system = e.calendar), s = !0;
		} else if (h === "COLOR") {
			let e, t = m.value.toLowerCase();
			n.color = (e = /^color\s*(\d+)$/i.exec(t)) ? parseInt(e[1], 10) : t;
		} else if (h === "PERCENT") n.scale = 100 / 1e3 ** f, n.percent = !0, By("%", t);
		else if (h === "POINT") By({
			type: h,
			value: m.value
		}, t), n.date || (n.dec_fractions = !0, r = uv);
		else if (h === "EXP") {
			n.exponential = !0;
			let e = m.value.includes("+");
			n.exp_plus = e, r = "MAN", By({
				type: "EXP",
				plus: e
			}, t);
		} else if (h === "SKIP") By({
			type: h,
			value: m.value
		}, t);
		else if (h === "FILL") By({
			type: h,
			value: m.value
		}, t);
		else if (h === "CURRENCY") By({
			type: h,
			value: m.value
		}, t);
		else if (h === "DBNUM") {
			let e = parseInt(m.value.slice(5));
			if (e < 1 || e > 4) throw SyntaxError("Unknown modifier: " + m.value);
		} else if (h === "NATNUM") throw SyntaxError("Unknown modifier: " + m.value);
		else if (h === "MODIFIER") throw SyntaxError("Unknown modifier: " + m.value);
		else if (h === "ERROR") throw SyntaxError(`Illegal character: ${u}`);
		else throw SyntaxError(`Unknown token ${h} in ${u}`);
		o = m;
	}
	if (n.tokensUsed = c, n.pattern = u, n.fractions && n.dec_fractions || n.grouping && !n.int_pattern.length || n.fractions && n.exponential || n.fractions && n.den_pattern.length * n.num_pattern.length === 0 || d && !n.fractions && !n.date || n.exponential && (n.int_pattern.length || n.frac_pattern.length) * n.man_pattern.length === 0) throw SyntaxError(`Invalid pattern: ${u}`);
	let m = n.int_pattern.join(""), h = n.man_pattern.join(""), g = n.frac_pattern.join("");
	n.int_max = m.length, n.int_min = Vy(m);
	let _ = 0;
	for (let e = 0; e < m.length; e++) {
		let t = m[m.length - 1 - e];
		/^[0-9?]/.test(t) && (_ = e + 1);
	}
	n.int_min = _, n.frac_max = g.length, n.frac_min = Vy(g);
	let v = n.num_pattern.join(""), y = n.den_pattern[0] || "";
	if (y.includes("?") || v.includes("?") ? (y = y.replace(/\d/g, "?"), y = y.replace(/#$/g, "?"), n.num_min = Vy(v), n.den_max = y.length, n.den_min = Vy(y), v = v.replace(/#$/g, "?")) : (n.num_min = Vy(v), n.den_max = y.length, n.den_min = Vy(y)), n.int_p = m, n.man_p = h, n.num_p = v, n.den_p = y, n.den_pattern.length && (n.denominator = parseInt(n.den_pattern.join("").replace(/\D/g, ""), 10)), n.integer = !!m.length, !n.integer && !n.exponential && g.length) {
		let e = n.tokens.findIndex((e) => e.type === H0);
		n.tokens.splice(e, 0, {
			type: "INT",
			num: "#"
		}), n.integer = !0, n.int_pattern = ["#"], n.int_p = "#";
	}
	if (!n.tokens.length && /^\[(?!\$)/.test(n.pattern) && (n.general = !0, By({ type: A0 }, t)), n.fractions) for (let e = 0; e < t.length - 1; e++) {
		let n = t[e];
		if (n.type !== "STRING" && n.type !== "SPACE") continue;
		let r = t[e + 1].type;
		r === "NUM" ? n.rule = "num+int" : r === "DIV" ? n.rule = "num" : r === "DEN" && (n.rule = "den");
	}
	return n.grouping && n.int_pattern.length > 1 && (n.grouping = !1), n;
}
var Wy = (e) => {
	let [t, n] = e.condition ?? ["", 0];
	n < 0 && (t === "<" || t === "<=" || t === "=") || n === 0 && t === "<" || e.tokens.unshift({
		type: V0,
		volatile: !0
	});
}, Gy = (e, t) => {
	let n = {};
	for (let t in e) {
		let r = e[t];
		n[t] = Array.isArray(r) ? [...r] : r;
	}
	return t && n.tokens && n.tokens.unshift(t), n.generated = !0, n;
};
function Ky(e) {
	let t = [], n = !1, r, i = null, a = 0, o, s = 0, c = 0, l = Qv(e);
	do {
		if (o = Uy(l), (o.date || o.general) && (o.int_pattern.length || o.frac_pattern.length || o.scale !== 1 || o.text)) throw Error("Illegal format");
		if (o.condition && (c++, n = !0), o.text) {
			if (i) throw Error("Unexpected partition");
			i = o;
		}
		o.locale && (r = ry(o.locale)), t.push(o), a = +(l[o.tokensUsed]?.type === "BREAK"), l = l.slice(o.tokensUsed + a), s++;
	} while (a && s < 4 && c < 3);
	if (a) throw Error("Unexpected partition");
	if (c > 2) throw Error("Unexpected condition");
	let u = t[3];
	if (u && (u.int_pattern.length || u.frac_pattern.length || u.date)) throw Error("Unexpected partition");
	if (n) {
		t[0].condition || (t[0].condition = [">", 0]);
		let e = t.length;
		if (e === 1 && (t[1] = Uy(Qv("General")), t[1].generated = !0), e < 3) {
			let e = t[0], n = t[1];
			if (Wy(e), n.condition) Wy(n);
			else {
				let t = e.condition;
				t && (t[0] === "=" || t[1] >= 0 && (t[0] === ">" || t[0] === ">=")) && n.tokens.unshift({
					type: V0,
					volatile: !0
				});
			}
		} else t.forEach(Wy);
	} else {
		if (t.length < 4 && i) for (let e = 0, n = t.length; e < n; e++) t[e] === i && t.splice(e, 1);
		if (t.length < 1 && i && (t[0] = Uy(Qv("General")), t[0].generated = !0), t.length < 2) {
			let e = {
				type: V0,
				volatile: !0
			};
			t.push(Gy(t[0], e));
		}
		if (t.length < 3 && t.push(Gy(t[0])), t.length < 4) {
			if (i) t.push(i);
			else {
				let e = Uy(Qv("@"));
				e.generated = !0, t.push(e);
			}
		}
		t[0].condition = [">", 0], t[1].condition = ["<", 0], t[2].condition = void 0;
	}
	return {
		pattern: e,
		partitions: t,
		locale: r
	};
}
var qy = new My(Ev);
function Jy(e, t = !1) {
	e ||= "General";
	let n = qy.get(e);
	if (!n) try {
		n = Ky(e), qy.set(e, n);
	} catch (r) {
		if (t) throw r;
		let i = r && typeof r == "object" && "message" in r ? String(r.message) : "Unknown error", a = Ry([{ type: q0 }]);
		a.error = !0, n = {
			pattern: e,
			partitions: [
				a,
				a,
				a,
				a
			],
			error: i,
			locale: void 0
		};
	}
	return n;
}
function Yy(e) {
	if (e === 0) return e;
	let t = Math.ceil(Math.log10(e < 0 ? -e : e)), n = 10 ** (16 - Math.floor(t));
	return isFinite(n) ? Math.round(e * n) / n : 0;
}
function Xy(e, t = 0) {
	let n = Math.floor(Math.log10(e));
	return t > 1 ? Math.floor(n / t) * t : n;
}
function Zy(e, t = 1) {
	return t < -300 ? parseFloat(e.toExponential().split("e")[0]) : e * 10 ** -t;
}
var Qy = {
	total: 1,
	sign: 0,
	digits: 1,
	period: 0,
	int: 1,
	frac: 0
};
function $y(e, t = !0) {
	let n = Math.abs(e);
	if (!n) return Qy;
	let r = t && e < 0 ? 1 : 0, i = Math.floor(n), a = Math.floor(Math.log10(n) + 1), o = 0, s = 0;
	if (i !== n) {
		o = 1;
		let e = String(Sy(n * 10 ** -a, 15)), t = e.length, r = !0, i = 0;
		for (; i <= e.length;) {
			if (e[i] === ".") {
				t--;
				break;
			}
			e[i] === "0" && r ? t-- : r = !1, i++;
		}
		s = t - a, s < 0 && (s = 0, o = 0);
	}
	return {
		total: r + Math.max(a, 1) + o + s,
		digits: Math.max(a, 0) + s,
		sign: r,
		period: o,
		int: Math.max(a, 1),
		frac: s
	};
}
var e2 = (e, t) => e.replace(/\./, t.decimal), t2 = (e, t, n) => {
	let r;
	r = e === 1 ? e : Sy(e, Math.abs(t) >= 99 ? 4 : 5), r >= 10 && (r = 1, t++);
	let i = Math.abs(t);
	return [
		e2(r + "", n),
		n.exponent,
		t < 0 ? n.negative : n.positive,
		i < 10 ? "0" : "",
		i
	];
};
function n2(e, t, n) {
	if (typeof t == "string") e.push(t);
	else {
		let r = t | 0;
		if (t === r || Math.abs(t) < 22250738585072014e-324) e.push(Math.abs(r));
		else {
			let r = Math.abs(t), i = Xy(r), a = Zy(r, i);
			a === 10 && (a = 1, i++);
			let o = $y(r);
			if (i >= -4 && i <= -1) {
				let t = r.toPrecision(10 + i).replace(/\.?0+$/, "");
				e.push(e2(t, n));
			} else if (i === 10) {
				let t = Math.round(r);
				t < 1e11 ? e.push(t) : e.push(...t2(1, 11, n));
			} else if (Math.abs(i) <= 9) {
				if (o.total <= 11) {
					let t = Sy(r, 9).toFixed(o.frac);
					e.push(e2(t, n));
				} else i === 9 ? e.push(Math.round(r)) : i >= 0 && i < 9 ? e.push(e2(String(Sy(r, 9 - i)), n)) : e.push(...t2(a, i, n));
			} else o.total >= 12 ? e.push(...t2(a, i, n)) : e.push(e2(Sy(r, 9).toFixed(o.frac), n));
		}
	}
	return e;
}
function r2(e, t = !1) {
	return e === "0" ? "0" : e === "?" ? t ? "\xA0" : " " : "";
}
var i2 = 86400, a2 = 48, o2 = 57, s2 = (e, t, n) => n ? e < -694324 || t >= 35830291 : e < 0 || t >= 2958466;
function c2(e, t, n, r) {
	let i = "", a = "", o = "", s = "", c = "", l = "", u = 0, d = 0;
	if (typeof e == "bigint") {
		if (e <= 2 ** 53 - 1 && e >= -(2 ** 53 - 1)) e = Number(e);
		else return n.bigintErrorNumber ? String(e) : n.overflow;
		d = e;
	} else typeof e == "number" && (d = Math.trunc(e));
	let f = 0, p = 0, m = 1, h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0, x = r || sy;
	if (!t.text && isFinite(t.scale) && t.scale !== 1 && typeof e == "number" && (e = Yy(e * t.scale)), typeof e == "number" && t.fractions) {
		if (t.integer) {
			let t = Math.floor(Math.abs(e));
			l += t < 1 ? "" : t;
		}
	} else if (typeof e == "number" && isFinite(e) && (t.exponential || t.integer || t.dec_fractions)) {
		let n, r;
		if (t.exponential) {
			let a = Math.abs(e), o = a > 0 && a < 22250738585072014e-324;
			[n, r, u] = yy(o ? .4 : a, t.frac_max, t.int_max, !!t.integer), i += Math.abs(u), o ? n = 0 : e = (e < 0 ? -n : n) * fy(r);
		} else [n, r] = vy(Math.abs(e), t.frac_max);
		let [a, o] = by(n, r);
		t.integer && (l = a), t.dec_fractions && (c = o);
	}
	let S = n.grouping[0] ?? 3, C = n.grouping[1] ?? S, w = !t.error && (t.num_p.includes("0") || t.den_p.includes("0")), T = w;
	if (t.fractions && typeof e == "number") {
		T = w || !!(e % 1);
		let n = Math.abs(t.integer ? e % 1 : e);
		if (n) {
			if (T = !0, t.denominator && isFinite(t.denominator)) s += t.denominator, o += xy(n * (1 + 2 ** -52) * t.denominator), o === "0" && (o = "", s = "", T = w);
			else {
				let e = wy(n, 1e400, t.den_max);
				o += e[0], s += e[1], t.integer && o === "0" && (o = "", s = "", T = w);
			}
		} else !e && !t.integer && (T = !0, o = "0", s = "1");
		t.integer && o && o === s && (l = String(Number(l) + 1), o = "", s = "", T = w), t.integer && !T && !l && (l = "0");
	}
	if (t.date && typeof e == "number") {
		d = Math.trunc(e);
		let r = i2 * (e - d);
		if (f = Math.floor(r), b = r - f, Math.abs(b) < 1e-6 ? b = 0 : b > .9999 && (b = 0, f += 1), f === i2 && (f = 0, d += 1), b) {
			let e = t.date & 512 || t.date & 256 || t.date & 128;
			(e === 512 && b > .9995 || e === 256 && b > .995 || e === 128 && b > .95 || !e && b >= .5) && (f++, b = 0);
		}
		f === i2 && (f = 0, d += 1);
		let i = Math.floor(e) + d - Math.trunc(e);
		if (d || t.date_system) {
			let e = ky(i, t.date_system, n.leap1900);
			p = e[0], m = e[1], h = e[2];
		}
		if (f) {
			let e = f < 0 ? i2 + f : f;
			y = Math.floor(e) % 60, v = Math.floor(e / 60) % 60, _ = Math.floor(e / 60 / 60) % 60;
		}
		if (g = ((6 + i) % 7 + 7) % 7, t.date_eval && s2(e, d + f / i2, n.dateSpanLarge)) {
			if (n.dateErrorThrows) throw Error("Date out of bounds");
			return n.dateErrorNumber ? n2(e < 0 ? [x.negative] : [], e, x).join("") : n.overflow;
		}
	}
	let E = r2("?", n.nbsp);
	u < 0 ? a = "-" : t.exp_plus && (a = "+");
	let D = [], O = (e, t, r, i) => {
		let a = !i && e.length > t.length ? r.length + e.length - t.length : r.length;
		e.length < t.length && (i += e.length - t.length);
		for (let t = 0; t < a; t++) D.push(e[t + i] || r2(r[t], n.nbsp));
		return a;
	}, k = !1, ee = {
		int: 0,
		frac: 0,
		man: 0,
		num: 0,
		den: 0
	};
	for (let r = 0, u = t.tokens.length; r < u; r++) {
		let u = t.tokens[r], w = u.type, A = "num" in u ? u.num.length : 0;
		if (w === "STRING") {
			let e = u.rule;
			e ? e === "num" && T || e === "num+int" && T && l || e === "den" && T ? D.push(u.value.replaceAll(" ", E)) : (e === "num" && t.num_min > 0 || t.den_min > 0 || e === "num+int" && t.den_min > 0 && (l || t.num_min) || e === "den" && t.den_min > 0 || t.den_min > 0) && D.push(E.repeat(u.value.length)) : D.push(u.value.replaceAll(" ", E));
		} else if (w === "SPACE") u.rule === "num+int" ? (T || t.num_min || t.den_min) && (l || t.num_min) && D.push(E) : D.push(E);
		else if (w === "ERROR") D.push(n.invalid);
		else if (w === "POINT") D.push(t.date ? u.value : x.decimal);
		else if (w === "GENERAL") n2(D, e, x);
		else if (w === "EXP") D.push(x.exponent);
		else if (w === "MINUS") u.volatile && t.date || u.volatile && (typeof e != "number" || e >= 0) || (u.volatile && !t.fractions && !t.exponential && (t.integer || t.dec_fractions) ? (typeof e == "number" && e < 0 && l && l !== "0" || c) && D.push(x.negative) : D.push(x.negative));
		else if (w === "PLUS") D.push(x.positive);
		else if (w === "TEXT") D.push(e);
		else if (w === "FILL") n.fillChar && D.push(n.fillChar, u.value);
		else if (w === "SKIP") n.skipChar ? D.push(n.skipChar, u.value) : D.push(n.nbsp ? "\xA0" : " ");
		else if (w === "DIV") T ? D.push("/") : t.num_min > 0 || t.den_min > 0 ? D.push(E) : D.push(r2("#", n.nbsp));
		else if (w === "INT") {
			if (t.int_pattern.length === 1) {
				let e = t.int_p, r = t.exponential && !l, i = r ? Math.max(t.int_min, t.int_max, l.length) : Math.max(t.int_min, l.length), a = "";
				for (let o = i; o > 0; o--) {
					let i = l.charAt(l.length - o);
					r && !i && (i = "0");
					let s = i ? "" : e.charAt(e.length - o) || e[0], c = "";
					if (t.grouping) {
						let e = o - 1 - S;
						e >= 0 && !(e % C) && (c = i || s === "0" ? x.group : r2("?", n.nbsp));
					}
					a += (i || r2(s, n.nbsp)) + c;
				}
				D.push(a);
			} else ee.int += O(l, t.int_p, u.num, ee.int);
		} else if (w === "FRAC") {
			let e = ee.frac;
			for (let t = 0; t < A; t++) D.push(c[t + e] || r2(u.num[t], n.nbsp));
			ee.frac += A;
		} else if (w === "MAN") ee.man || D.push(a), ee.man += O(i, t.man_p, u.num, ee.man);
		else if (w === "NUM") ee.num += O(o, t.num_p, u.num, ee.num);
		else if (w === "DEN") {
			let e = ee.den;
			for (let t = 0; t < A; t++) {
				let r = s[t + e];
				if (!r) {
					let e = u.num.charCodeAt(t);
					e > a2 && e <= o2 || k && e === a2 ? (k = !0, r = n.nbsp ? "\xA0" : " ") : r = !k && t === A - 1 && e === a2 && !s ? "1" : r2(u.num[t], n.nbsp);
				}
				D.push(r);
			}
			ee.den += A;
		} else if (w === "YEAR") p < 0 && D.push(x.negative), D.push(String(Math.abs(p)).padStart(4, "0"));
		else if (w === "YEAR-SHORT") {
			let e = p % 100;
			D.push(e < 10 ? "0" : "", e);
		} else if (w === "MONTH") D.push(u.pad && m < 10 ? "0" : "", m);
		else if (w === "MONTHNAME-SINGLE") t.date_system === 6 ? D.push(x.mmmm6[m - 1].charAt(0)) : D.push(x.mmmm[m - 1].charAt(0));
		else if (w === "MONTHNAME-SHORT") t.date_system === 6 ? D.push(x.mmm6[m - 1]) : D.push(x.mmm[m - 1]);
		else if (w === "MONTHNAME") t.date_system === 6 ? D.push(x.mmmm6[m - 1]) : D.push(x.mmmm[m - 1]);
		else if (u.type === "WEEKDAY-SHORT") D.push(x.ddd[g]);
		else if (u.type === "CURRENCY") D.push(u.value);
		else if (w === "WEEKDAY") D.push(x.dddd[g]);
		else if (w === "DAY") D.push(u.pad && h < 10 ? "0" : "", h);
		else if (w === "HOUR") {
			let e = _ % t.clock || (t.clock < 24 ? t.clock : 0);
			D.push(u.pad && e < 10 ? "0" : "", e);
		} else if (w === "MIN") D.push(u.pad && v < 10 ? "0" : "", v);
		else if (w === "SEC") D.push(u.pad && y < 10 ? "0" : "", y);
		else if (w === "SUBSEC") {
			D.push(x.decimal);
			let e = b.toFixed(t.sec_decimals);
			D.push(e.slice(2, 2 + u.decimals));
		} else if (w === "AMPM") {
			let e = _ < 12 ? 0 : 1;
			u.short ? D.push("AP"[e]) : D.push(x.ampm[e]);
		} else if (w === "HOUR-ELAP" && typeof e == "number") {
			e < 0 && D.push(x.negative);
			let t = d * 24 + Math.floor(Math.abs(f) / 3600);
			D.push(String(Math.abs(t)).padStart(u.pad, "0"));
		} else if (w === "MIN-ELAP" && typeof e == "number") {
			e < 0 && D.push(x.negative);
			let t = d * 1440 + Math.floor(Math.abs(f) / 60);
			D.push(String(Math.abs(t)).padStart(u.pad, "0"));
		} else if (w === "SEC-ELAP" && typeof e == "number") {
			e < 0 && D.push(x.negative);
			let t = d * i2 + Math.abs(f);
			D.push(String(Math.abs(t)).padStart(u.pad, "0"));
		} else if (w === "B-YEAR") D.push(p + 543);
		else if (w === "B-YEAR-SHORT") {
			let e = (p + 543) % 100;
			D.push(e < 10 ? "0" : "", e);
		}
	}
	return D.join("");
}
var l2 = Uy([{
	type: z0,
	value: "@",
	raw: "@"
}]);
function u2(e, t) {
	if (!e.condition) return !0;
	let [n, r] = e.condition;
	return n === "=" ? t === r : n === "<>" ? t !== r : typeof t == "string" ? !1 : n === ">" ? t > r : n === "<" ? t < r : n === ">=" ? t >= r : n === "<=" && t <= r;
}
function d2(e, t) {
	let n = t.slice(0, 3);
	typeof e == "number" && e > 0 && e < 2 ** -1026 && (e = 0);
	let r = n.find((t) => t && u2(t, e));
	return r?.general && typeof e == "number" && e < 0 && e > -22250738585072014e-324 && (e = 0, r = n.find((e) => e && u2(e, 0))), [e, r];
}
function f2(e, t, n) {
	let r = t.partitions, i = iy(t.locale || n.locale) ?? sy, a = r[3] ? r[3] : l2;
	if (typeof e == "boolean" && (e = i.bool[+!e]), e == null) return "";
	let o = typeof e == "bigint";
	if (typeof e != "number" && !o) return c2(String(e), a, n, i);
	if (!o && !Number.isFinite(e)) return Number.isNaN(e) ? i.nan : (e < 0 ? i.negative : "") + i.infinity;
	let s = d2(e, r), c = s[0], l = s[1];
	return l?.sysdate && (l = Jy(i.sysdate ?? "dd mmmm yyyy", !1).partitions[0]), l?.systime && (l = Jy(i.systime ?? "hh:mm:ss", !1).partitions[0]), l ? c2(c, l, n, i) : n.overflow;
}
function p2(e, t, n = {}) {
	let r = Object.assign({}, cy, n), i = Jy(e, r.throws);
	return f2(jy(t, r) ?? t, i, r);
}
function m2(e) {
	try {
		return Jy(e, !0), !0;
	} catch {
		return !1;
	}
}
var h2 = {
	groupUnits: [
		"",
		"万",
		"亿",
		"兆"
	],
	lowercaseDigits: "零一二三四五六七八九",
	lowercaseUnits: [
		"",
		"十",
		"百",
		"千"
	],
	minus: "负",
	radix: "点",
	rmbUnits: {
		fen: "分",
		jiao: "角",
		whole: "整",
		yuan: "元"
	},
	uppercaseDigits: "零壹贰叁肆伍陆柒捌玖",
	uppercaseUnits: [
		"",
		"拾",
		"佰",
		"仟"
	]
}, g2 = O0.ROUND_HALF_UP, _2 = O0.clone({ rounding: g2 }), v2 = 1e4, y2 = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, b2 = /^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d*)?(?:e[+-]?\d+)?$/i;
function x2(e, t = _2) {
	if (typeof e == "string") {
		let t = e.trim(), n = b2.test(t) ? t.replaceAll(",", "") : t;
		if (!y2.test(n)) return;
		e = n;
	}
	if (typeof e == "string" || typeof e == "number" || typeof e == "bigint" || O0.isDecimal(e)) {
		let n = new t(e);
		return n.isFinite() ? n : void 0;
	}
}
function S2(e) {
	let t = [], n = -1e400, r = 1e400;
	for (let i of e) {
		let e = x2(i);
		e && !e.isZero() && (t.push(e), n = Math.max(n, e.e), r = Math.min(r, e.e - e.sd() + 1));
	}
	if (t.length === 0) return new _2(0);
	let i = String(t.length).length, a = Math.min(v2, n - r + 1 + i), o = _2.clone({ precision: a });
	return t.reduce((e, t) => e.plus(t), new o(0));
}
var C2 = O0.clone({ precision: 330 }), { groupUnits: w2, lowercaseDigits: T2, minus: E2, radix: D2, rmbUnits: O2, uppercaseDigits: k2 } = h2, A2 = [
	2,
	4,
	8,
	16,
	10,
	100
], j2 = {
	accounting: {
		symbol: !0,
		useGrouping: !0
	},
	currency: {
		symbol: !0,
		useGrouping: !0
	},
	number: {
		symbol: !1,
		useGrouping: !1
	},
	percentage: {
		symbol: !1,
		useGrouping: !1
	},
	thousand: {
		symbol: !1,
		useGrouping: !0
	}
};
function M2(e) {
	return Object.hasOwn(j2, e);
}
function N2(e, t = {}) {
	let n = t.maxFractionDigits, r = n === null || n === void 0 && e === "thousand" ? null : L2(String(n ?? ""), 2), i = L2(String(t.minFractionDigits ?? ""), r ?? 0);
	return {
		maxFractionDigits: r,
		minFractionDigits: Math.min(i, r ?? 20),
		useGrouping: t.useGrouping ?? j2[e].useGrouping
	};
}
function P2(e, t) {
	let [n, r, i] = t.slice(+!!j2[e].symbol), a;
	return n === "all" ? a = null : n && (a = L2(n, 2)), N2(e, {
		maxFractionDigits: a,
		minFractionDigits: r ? L2(r, 0) : void 0,
		useGrouping: i === "true" || i === "false" ? i === "true" : void 0
	});
}
function F2(e, t, n = "¥") {
	let r = j2[e], { maxFractionDigits: i, minFractionDigits: a, useGrouping: o } = N2(e, t), s = r.symbol ? [n] : [];
	s.push(i === null ? "all" : String(i));
	let c = a === (i ?? 0) ? "" : String(a);
	return (c || o !== r.useGrouping) && s.push(c), o !== r.useGrouping && s.push(String(o)), s;
}
var I2 = [
	"1",
	"2",
	"3",
	...A2.map((e) => `/${e}`)
];
function L2(e, t) {
	let n = e?.trim() ? Number(e) : NaN;
	return Number.isFinite(n) ? Math.max(0, Math.min(20, Math.trunc(n))) : t;
}
function R2(e) {
	if (e.includes("e")) return e;
	let [t, n] = e.split("."), r = t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return n ? `${r}.${n}` : r;
}
function z2(e, t, n, r = "¥", i = g2) {
	let a = x2(e, C2);
	if (!a) return String(e ?? "");
	let o = t === "percentage" ? B2(a) : a;
	if (!o.isFinite()) return String(e ?? "");
	let { maxFractionDigits: s, minFractionDigits: c, useGrouping: l } = n, u = s === null ? o : o.toDecimalPlaces(s, i), d = u.abs(), f = d.e > 308 || d.e < -308 ? d.toString() : d.toFixed(Math.max(c, d.decimalPlaces())), p = l ? R2(f) : f, m = u.isNegative() && !u.isZero() ? `-${p}` : p, h = r || "¥";
	switch (t) {
		case "accounting": return u.isZero() ? `${h} -` : `${h} ${u.isNegative() ? `(${p})` : p}`;
		case "currency": return h + m;
		case "percentage": return `${m}%`;
		default: return m;
	}
}
function B2(e) {
	let t = e.precision();
	return t <= C2.precision ? e.times(100) : new (C2.clone({ precision: t }))(e).times(100);
}
function V2(e, [t], n = g2) {
	let r = x2(e);
	return r ? r.toExponential(L2(t, 2), n).replace(/e([+-])(\d+)$/, (e, t, n) => `E${t}${n.padStart(2, "0")}`) : String(e ?? "");
}
function H2(e, [t]) {
	let n = x2(e)?.toNumber();
	if (n === void 0 || !Number.isFinite(n)) return String(e ?? "");
	let r = I2.includes(t) ? t : "1", i = r.startsWith("/") ? r.slice(1) : "?".repeat(Number(r));
	return p2(`# ${r.startsWith("/") ? "?" : i}/${i}`, n).trim().replace(/ +/g, " ").replace(/^- /, "-");
}
function U2(e, t) {
	let n = t ? k2 : T2, r = t ? h2.uppercaseUnits : h2.lowercaseUnits, i = e.replace(/\B(?=(\d{4})+(?!\d))/g, " ").split(" "), a = "", o = !1;
	for (let [e, s] of i.entries()) {
		let c = o, l = !1;
		for (let [e, i] of [...s].entries()) {
			if (i === "0") {
				c = !!a;
				continue;
			}
			c &&= (a += n[0], !1);
			let o = s.length - e - 1;
			(t || a || i !== "1" || o !== 1) && (a += n[Number(i)]), a += r[o], l = !0;
		}
		l && (a += w2[i.length - e - 1]), o = !l;
	}
	return a || n[0];
}
function W2(e, [t]) {
	let n = x2(e);
	if (!n || n.e >= w2.length * 4 || n.dp() > 20) return String(e ?? "");
	let [r, i] = n.abs().toFixed().split("."), a = t === "upper", o = a ? k2 : T2, s = n.isNegative() && !n.isZero() ? E2 : "", c = U2(r, a);
	return i ? `${s}${c}${D2}${[...i].map((e) => o[Number(e)]).join("")}` : s + c;
}
function G2(e, t, n = g2) {
	let r = x2(e);
	if (!r || r.e >= w2.length * 4) return String(e ?? "");
	let i = r.toDecimalPlaces(2, n);
	if (i.e >= w2.length * 4) return String(e ?? "");
	let [a, o] = i.abs().toFixed(2).split("."), [s, c] = [...o].map(Number), l = `${i.isNegative() && !i.isZero() ? E2 : ""}${U2(a, !0)}${O2.yuan}`;
	if (!s && !c) return `${l}${O2.whole}`;
	let u = s ? `${k2[s]}${O2.jiao}` : "", d = !s && a !== "0" ? k2[0] : "";
	return c ? `${l}${u}${d}${k2[c]}${O2.fen}` : l + u;
}
function K2(e) {
	let t = q2(e);
	return !/[{}]/.test(t) && m2(t);
}
function q2(e) {
	return e?.trim() || "General";
}
function J2(e, [t]) {
	let n = x2(e)?.toNumber();
	return n === void 0 || !Number.isFinite(n) ? String(e ?? "") : p2(q2(t), n, {
		dateErrorNumber: !1,
		dateSpanLarge: !1,
		locale: "en-US"
	});
}
function Y2(e) {
	return {
		loops: [],
		root: e
	};
}
function X2(e, t) {
	return {
		...e,
		loops: [...e.loops, t]
	};
}
function Z2(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype || Object.getPrototypeOf(t) === null && Object.prototype.toString.call(e) === "[object Object]";
}
function Q2(e) {
	let t = [], n = /([^[.\]]+)|\[(\d+)\]/g, r;
	for (; (r = n.exec(e)) !== null;) t.push(r[1] ?? r[2]);
	return t;
}
function $2(e, t) {
	let n = t.trim();
	if (!n) return;
	if (n === "$index") return e.loops[e.loops.length - 1]?.index;
	if (n === "$rowNumber") {
		let t = e.loops[e.loops.length - 1]?.index;
		return t === void 0 ? void 0 : t + 1;
	}
	let r = Q2(n);
	if (r.length === 0) return;
	let i = r[0], a;
	for (let t = e.loops.length - 1; t >= 0; t--) {
		let n = e.loops[t].item;
		if (Z2(n) && i in n) {
			a = n[i];
			break;
		}
	}
	a === void 0 && (a = e.root[i]);
	for (let e = 1; e < r.length; e++) {
		if (a == null) return;
		a = a[r[e]];
	}
	return a;
}
var e4 = /* @__PURE__ */ new Set(["date", "excel"]), t4 = {
	chineseNumber: W2,
	date: (e, t) => o4(e, t[0] ?? "yyyy-MM-dd"),
	excel: J2,
	fraction: H2,
	lower: (e) => String(e ?? "").toLowerCase(),
	rmbUppercase: G2,
	scientific: V2,
	upper: (e) => String(e ?? "").toUpperCase()
};
function n4(e) {
	return M2(e) ? (t, n, r) => z2(t, e, P2(e, n), n[0], r) : Object.hasOwn(t4, e) ? t4[e] : void 0;
}
function r4(e, t, n = [], r) {
	let i = n4(t);
	return !i || !i4(t, n) ? String(e ?? "") : i(e, n, r);
}
function i4(e, t) {
	return e !== "excel" || K2(t[0]);
}
function a4(e) {
	if (e instanceof Date) return Number.isNaN(e.getTime()) ? null : e;
	if (typeof e == "number" && Number.isFinite(e)) return new Date(e);
	let t = String(e ?? "").trim();
	if (t === "") return null;
	let n = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(t);
	if (n) return new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3]));
	let r = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t);
	if (r) return new Date(Number(r[1]), Number(r[2]) - 1, Number(r[3]), Number(r[4]), Number(r[5]), r[6] ? Number(r[6]) : 0);
	let i = new Date(t);
	return Number.isNaN(i.getTime()) ? null : i;
}
function o4(e, t) {
	let n = a4(e);
	if (!n) return String(e ?? "");
	let r = (e) => String(e).padStart(2, "0");
	return t.replaceAll("yyyy", String(n.getFullYear())).replaceAll("MM", r(n.getMonth() + 1)).replaceAll("dd", r(n.getDate())).replaceAll("HH", r(n.getHours())).replaceAll("mm", r(n.getMinutes())).replaceAll("ss", r(n.getSeconds()));
}
var s4 = /\{\{\s*([^{}]+?)\s*\}\}/g;
function c4(e) {
	let [t, ...n] = e.split("|"), r = {
		args: [],
		path: t.trim()
	};
	if (n.length > 0) {
		let [e, ...t] = n.join("|").split(":");
		r.formatter = e?.trim() || void 0, r.args = t.length > 0 && e4.has(r.formatter ?? "") ? [t.join(":").trim()] : t.map((e) => e.trim());
	}
	return r;
}
function l4(e, t, n) {
	if (!t.formatter) return e;
	let r = n4(t.formatter);
	return r ? i4(t.formatter, t.args) ? r(e, t.args) : (n.add(R("core.dataContext.invalidExcelPattern", { bindingPath: t.path })), e) : (n.add(R("core.dataContext.unknownFormatter", {
		bindingPath: t.path,
		formatterName: t.formatter
	})), e);
}
var u4 = class {
	items = /* @__PURE__ */ new Map();
	sourceStack = [];
	add(e) {
		let t = this.sourceStack[this.sourceStack.length - 1], n = t ? R("core.dataContext.scopedWarning", {
			message: e,
			source: t
		}) : e;
		this.items.set(`${t ?? ""}|${e}`, n);
	}
	list() {
		return [...this.items.values()];
	}
	scope(e, t) {
		this.sourceStack.push(e);
		try {
			return t();
		} finally {
			this.sourceStack.pop();
		}
	}
};
function d4(e) {
	let t = e.name?.trim();
	return t ? R("core.dataContext.namedElementDescription", {
		elementName: t,
		elementType: e.type
	}) : R("core.dataContext.unnamedElementDescription", {
		elementId: e.id.slice(0, 8),
		elementType: e.type
	});
}
function f4(e, t, n, r = () => !0) {
	let i = [...e.matchAll(s4)];
	if (i.length === 0) return e;
	if (i.length === 1 && i[0][0] === e.trim() && e.trim() === e) return r(c4(i[0][1]).path) ? p4(i[0][1], t, n) : e;
	let a = "", o = 0;
	for (let s of i) {
		let i = s.index ?? 0;
		a += e.slice(o, i);
		let c = r(c4(s[1]).path) ? p4(s[1], t, n) : s[0];
		a += c == null ? "" : String(c), o = i + s[0].length;
	}
	return a += e.slice(o), a;
}
function p4(e, t, n) {
	let r = c4(e), i = t.deferExpression?.(r.path, e);
	if (i !== void 0) return i;
	let a = $2(t, r.path);
	if (a === void 0) n.add(R("core.dataContext.bindingPathMissing", { bindingPath: r.path }));
	else return l4(a, r, n);
}
function m4(e) {
	return typeof e == "string" && e.includes("{{");
}
function h4(e) {
	return e.replace(s4, "");
}
function g4(e, t, n = /* @__PURE__ */ new Set()) {
	if (typeof e == "string") return t(e);
	if (Array.isArray(e)) return e.map((e) => g4(e, t, n));
	if (Z2(e)) {
		let r = {};
		for (let [i, a] of Object.entries(e)) r[i] = n.has(i) ? a : g4(a, t, n);
		return r;
	}
	return e;
}
function _4(e, t) {
	if (!Z2(t)) return "";
	if (e in t) return e;
	let n = e.toLowerCase();
	for (let e of Object.keys(t)) if (e.toLowerCase() === n) return e;
	return "";
}
function v4(e, t, n, r = "render", i = !1) {
	try {
		return y4(e, t, n, r, i);
	} catch (t) {
		return n.add(qm(e, t)), {
			...e,
			visible: !1
		};
	}
}
function y4(e, t, n, r, i) {
	let a = b4(e, t, n), o = sh(t).get(e.type);
	if (i && o?.paginate && o.paginatePreview && o.deferPreviewMeasure?.(a) && o.canPaginate?.(a) !== !1) return a;
	let s = o?.measureSize?.({
		mode: r,
		node: a,
		props: a.props
	});
	return s ? {
		...a,
		...s
	} : a;
}
function b4(e, t, n) {
	return n.scope(d4(e), () => x4(e, t, n));
}
function x4(e, t, n) {
	let r = sh(t).get(e.type)?.resolveBindings?.({
		context: t,
		node: e,
		warnings: n
	}), i = r?.props ?? e.props, a = g4(i, (e) => f4(e, t, n), r?.skipKeys ?? /* @__PURE__ */ new Set());
	return {
		...e,
		props: Z2(a) ? a : { ...i }
	};
}
function S4(e, t, n) {
	let r = {
		...e.props,
		[t]: n
	}, i = Number(r.version ?? 0), a = C4(r);
	return Number.isInteger(i) && i > 0 && i <= 40 && a !== void 0 && i < a && (r.version = a), { props: r };
}
function C4(e) {
	let t = String(e.value ?? "");
	if (t && !m4(t)) try {
		return n_.create(t, { errorCorrectionLevel: e.level ?? "M" }).version;
	} catch {
		return;
	}
}
function w4(e, t) {
	let n = String(e.props.value ?? ""), r = e.props.level ?? "M", i = Number(e.props.version ?? 0), a = R("elements.qrcodeElement.capacityHelp");
	if (!Number.isInteger(i) || i < 0 || i > 40) return {
		error: R("elements.qrcodeElement.invalidVersion"),
		help: a
	};
	if (m4(n)) return { help: R("elements.qrcodeElement.boundCapacityHelp") };
	if (!n) return {
		error: R("elements.qrcodeElement.emptyContent"),
		help: a
	};
	let o = C4(e.props);
	if (o === void 0) return {
		error: R("elements.qrcodeElement.capacityExceeded"),
		help: a
	};
	let s = R("elements.qrcodeElement.minimumVersionHelp", {
		level: r,
		version: o
	});
	if (i > 0 && i < o) return {
		error: R("elements.qrcodeElement.versionTooSmall", { version: o }),
		help: s
	};
	let c = Number(t?.props.version ?? 0);
	return t && (t.props.value !== e.props.value || t.props.level !== e.props.level) && c > 0 && c < o && i === o ? {
		help: s,
		info: R("elements.qrcodeElement.versionAdjusted", {
			previousVersion: c,
			version: i
		})
	} : { help: s };
}
var T4 = oh({
	aspectRatio: 1,
	createProps: () => ({
		background: "#ffffff",
		borderColor: "transparent",
		borderWidth: 0,
		color: "#111111",
		level: "M",
		logo: "",
		logoSize: 20,
		margin: 4,
		value: "https://example.com",
		version: 0
	}),
	defaultSize: {
		height: 24,
		width: 24
	},
	icon: "qrcode",
	inspectorSections: [{
		fields: [
			{
				binding: { appendable: !0 },
				feedback(e) {
					let { error: t, help: n } = w4(e);
					return {
						error: t,
						help: n
					};
				},
				key: "value",
				get label() {
					return R("elements.qrcodeElement.contentLabel");
				},
				get placeholder() {
					return R("elements.qrcodeElement.contentPlaceholder");
				},
				type: "textarea",
				value: {
					get(e) {
						return e.props.value;
					},
					set(e, t) {
						return S4(e, "value", t);
					}
				}
			},
			{
				advanced: !0,
				key: "level",
				get label() {
					return R("elements.qrcodeElement.correctionLevelLabel");
				},
				options: [
					{
						get label() {
							return R("elements.qrcodeElement.lowCorrectionOption");
						},
						value: "L"
					},
					{
						get label() {
							return R("elements.qrcodeElement.mediumCorrectionOption");
						},
						value: "M"
					},
					{
						get label() {
							return R("elements.qrcodeElement.quartileCorrectionOption");
						},
						value: "Q"
					},
					{
						get label() {
							return R("elements.qrcodeElement.highCorrectionOption");
						},
						value: "H"
					}
				],
				type: "select",
				value: {
					get(e) {
						return e.props.level;
					},
					set(e, t) {
						return S4(e, "level", t);
					}
				}
			},
			{
				advanced: !0,
				feedback: w4,
				get help() {
					return R("elements.qrcodeElement.versionHelp");
				},
				key: "version",
				get label() {
					return R("elements.qrcodeElement.versionLabel");
				},
				max: 40,
				min: 0,
				step: 1,
				type: "number",
				get unit() {
					return R("elements.qrcodeElement.versionUnit");
				}
			},
			{
				advanced: !0,
				key: "margin",
				get label() {
					return R("elements.qrcodeElement.quietZoneLabel");
				},
				max: 6,
				min: 0,
				step: 1,
				type: "number",
				get unit() {
					return R("elements.qrcodeElement.moduleUnit");
				}
			}
		],
		panel: { primary: ["value"] },
		get title() {
			return R("elements.qrcodeElement.qrCodeSection");
		}
	}, {
		fields: [
			{
				advanced: !0,
				bindable: !0,
				get help() {
					return R("elements.qrcodeElement.logoHelp");
				},
				key: "logo",
				get label() {
					return R("elements.qrcodeElement.logoLabel");
				},
				type: "image"
			},
			{
				advanced: !0,
				key: "logoSize",
				get label() {
					return R("elements.qrcodeElement.logoSizeLabel");
				},
				max: 30,
				min: 10,
				step: 1,
				type: "number",
				unit: "%"
			},
			{
				advanced: !0,
				key: "borderColor",
				get label() {
					return R("elements.qrcodeElement.borderColorLabel");
				},
				type: "color"
			},
			{
				advanced: !0,
				key: "borderWidth",
				get label() {
					return R("elements.qrcodeElement.borderWidthLabel");
				},
				max: 10,
				min: 0,
				step: .1,
				type: "number",
				get unit() {
					return R("elements.qrcodeElement.borderUnit");
				}
			},
			{
				batchEditable: !0,
				key: "color",
				get label() {
					return R("elements.qrcodeElement.dotColorLabel");
				},
				type: "color"
			},
			{
				batchEditable: !0,
				key: "background",
				get label() {
					return R("elements.qrcodeElement.backgroundColorLabel");
				},
				type: "color"
			}
		],
		get title() {
			return R("elements.qrcodeElement.colorSection");
		}
	}],
	get label() {
		return R("elements.qrcodeElement.qrCodeSection");
	},
	order: 70,
	shortcut: "q",
	toHtml(e) {
		let t = e.props, n = Math.min(e.node.width, e.node.height) * (96 / 25.4), r = o_(l_(t, t.value ?? ""), n);
		if (!r) return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.2mm dashed #cc3333;color:#cc3333;font-size:8pt">${_g(R("elements.qrcodeElement.invalidContent"))}</div>`;
		let i = t.borderWidth > 0 && t.borderColor !== "transparent" ? `<div style="position:absolute;inset:0;border:${t.borderWidth}mm solid ${t.borderColor};box-sizing:border-box;pointer-events:none"></div>` : "", a = Math.max(10, Math.min(30, t.logoSize ?? 20)), o = (100 - a) / 2, s = t.logo ? `<img src="${_g(t.logo)}" style="position:absolute;left:${o}%;top:${o}%;width:${a}%;height:${a}%;object-fit:contain;background:${t.background ?? "#ffffff"}" />` : "";
		return `<div style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center"><img src="${s_(r)}" style="width:100%;height:100%;object-fit:contain;display:block" />${s}${i}</div>`;
	},
	toolOptions: [
		"level",
		"margin",
		"color",
		"background"
	],
	async toPdf(e) {
		let t = e.props, n = Math.min(e.node.width, e.node.height), r = e.node.x + (e.node.width - n) / 2, i = e.node.y + (e.node.height - n) / 2, a = t.background ?? "#ffffff", o = t.color ?? "#111111", s = a_(l_(t, t.value ?? ""), {
			height: n,
			width: n,
			x: r,
			y: i
		});
		s ? (e.draw.rect(r, i, n, n, { fill: a }), e.draw.fillRects(s, o), await u_(e, t, {
			height: n,
			width: n,
			x: r,
			y: i
		})) : e.draw.rect(e.node.x, e.node.y, e.node.width, e.node.height, {
			fill: "#fff5f5",
			stroke: "#cc3333",
			strokeWidthMm: .2
		});
	},
	type: "qrcode"
}), E4 = oh({
	createProps: () => ({
		dash: "solid",
		fill: "transparent",
		radius: 0,
		stroke: "#333333",
		strokeWidth: .4
	}),
	defaultSize: {
		height: 40,
		width: 60
	},
	icon: "rect",
	inspectorSections: b_([{
		key: "radius",
		get label() {
			return R("elements.rectElement.borderRadiusLabel");
		},
		max: 50,
		min: 0,
		step: .5,
		type: "number",
		get unit() {
			return R("elements.rectElement.distanceUnit");
		}
	}]),
	get label() {
		return R("elements.rectElement.displayName");
	},
	order: 20,
	shortcut: "r",
	toHtml(e) {
		return `<div style="${vg(y_(e.props, 1, "mm"))}"></div>`;
	},
	toolOptions: [
		"fill",
		"stroke",
		"strokeWidth",
		"radius"
	],
	toPdf(e) {
		let t = e.props;
		e.draw.rect(e.node.x, e.node.y, e.node.width, e.node.height, {
			dashMm: p_(t.dash),
			fill: t.fill,
			radiusMm: t.radius ?? 0,
			stroke: t.stroke,
			strokeWidthMm: t.strokeWidth
		});
	},
	type: "rect"
}), D4 = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
function O4(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
function k4(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function A4(e) {
	return D4.Buffer !== void 0 && D4.Buffer.isBuffer(e);
}
function j4(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function M4(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
var N4 = "[object RegExp]", P4 = "[object String]", F4 = "[object Number]", I4 = "[object Boolean]", L4 = "[object Arguments]", R4 = "[object Symbol]", z4 = "[object Date]", B4 = "[object Map]", V4 = "[object Set]", H4 = "[object Array]", U4 = "[object Function]", W4 = "[object ArrayBuffer]", G4 = "[object Object]", K4 = "[object Error]", q4 = "[object DataView]", J4 = "[object Uint8Array]", Y4 = "[object Uint8ClampedArray]", X4 = "[object Uint16Array]", Z4 = "[object Uint32Array]", Q4 = "[object BigUint64Array]", $4 = "[object Int8Array]", e3 = "[object Int16Array]", t3 = "[object Int32Array]", n3 = "[object BigInt64Array]", r3 = "[object Float32Array]", i3 = "[object Float64Array]";
function a3(e, t, n, r = /* @__PURE__ */ new Map(), i) {
	let a = i?.(e, t, n, r);
	if (a !== void 0) return a;
	if (O4(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = a3(e[a], a, n, r, i);
		return Object.hasOwn(e, "index") && (t.index = e.index), Object.hasOwn(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		r.set(e, t);
		for (let [a, o] of e) t.set(a, a3(o, a, n, r, i));
		return t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		r.set(e, t);
		for (let a of e) t.add(a3(a, void 0, n, r, i));
		return t;
	}
	if (A4(e)) return e.subarray();
	if (k4(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = a3(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	if (e instanceof Error) {
		let t = structuredClone(e);
		return r.set(e, t), t.message = e.message, t.name = e.name, t.stack = e.stack, t.cause = e.cause, t.constructor = e.constructor, o3(t, e, n, r, i), t;
	}
	if (e instanceof Boolean) {
		let t = new Boolean(e.valueOf());
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	if (e instanceof Number) {
		let t = new Number(e.valueOf());
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	if (e instanceof String) {
		let t = new String(e.valueOf());
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	if (typeof e == "object" && s3(e)) {
		let t = Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), o3(t, e, n, r, i), t;
	}
	return e;
}
function o3(e, t, n = e, r, i) {
	let a = [...Object.keys(t), ...j4(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = a3(t[s], s, n, r, i));
	}
}
function s3(e) {
	switch (M4(e)) {
		case L4:
		case H4:
		case W4:
		case q4:
		case I4:
		case z4:
		case r3:
		case i3:
		case $4:
		case e3:
		case t3:
		case B4:
		case F4:
		case G4:
		case N4:
		case V4:
		case P4:
		case R4:
		case J4:
		case Y4:
		case X4:
		case Z4: return !0;
		default: return !1;
	}
}
function c3(e) {
	return a3(e, void 0, e, /* @__PURE__ */ new Map(), void 0);
}
var l3 = [];
for (let e = 0; e < 256; ++e) l3.push((e + 256).toString(16).slice(1));
function u3(e, t = 0) {
	return (l3[e[t + 0]] + l3[e[t + 1]] + l3[e[t + 2]] + l3[e[t + 3]] + "-" + l3[e[t + 4]] + l3[e[t + 5]] + "-" + l3[e[t + 6]] + l3[e[t + 7]] + "-" + l3[e[t + 8]] + l3[e[t + 9]] + "-" + l3[e[t + 10]] + l3[e[t + 11]] + l3[e[t + 12]] + l3[e[t + 13]] + l3[e[t + 14]] + l3[e[t + 15]]).toLowerCase();
}
var d3 = /* @__PURE__ */ new Uint8Array(16);
function f3() {
	return crypto.getRandomValues(d3);
}
var p3 = {};
function m3(e, t, n) {
	let r;
	if (e) r = g3(e.random ?? e.rng?.() ?? f3(), e.msecs, e.seq, t, n);
	else {
		let e = Date.now(), i = f3();
		h3(p3, e, i), r = g3(i, p3.msecs, p3.seq, t, n);
	}
	return t ?? u3(r);
}
function h3(e, t, n) {
	return e.msecs ??= -1e400, e.seq ??= 0, t > e.msecs ? (e.seq = _3(n), e.msecs = t) : (e.seq = e.seq + 1 | 0, e.seq === 0 && e.msecs++), e;
}
function g3(e, t, n, r, i = 0) {
	if (e.length < 16) throw Error("Random bytes length must be >= 16");
	if (!r) r = /* @__PURE__ */ new Uint8Array(16), i = 0;
	else if (i < 0 || i + 16 > r.length) throw RangeError(`UUID byte range ${i}:${i + 15} is out of buffer bounds`);
	return t ??= Date.now(), n ??= _3(e), r[i++] = t / 0x10000000000 & 255, r[i++] = t / 4294967296 & 255, r[i++] = t / 16777216 & 255, r[i++] = t / 65536 & 255, r[i++] = t / 256 & 255, r[i++] = t & 255, r[i++] = 112 | n >>> 28 & 15, r[i++] = n >>> 20 & 255, r[i++] = 128 | n >>> 14 & 63, r[i++] = n >>> 6 & 255, r[i++] = n << 2 & 255 | e[10] & 3, r[i++] = e[11], r[i++] = e[12], r[i++] = e[13], r[i++] = e[14], r[i++] = e[15], r;
}
function _3(e) {
	return (e[6] & 127) << 24 | e[7] << 16 | e[8] << 8 | e[9];
}
var v3 = [
	"string",
	"number",
	"boolean",
	"date",
	"object",
	"array"
], y3 = [
	{
		height: 297,
		get label() {
			return R("core.types.a4Portrait");
		},
		width: 210
	},
	{
		height: 210,
		get label() {
			return R("core.types.a4Landscape");
		},
		width: 297
	},
	{
		height: 210,
		get label() {
			return R("core.types.a5Portrait");
		},
		width: 148
	},
	{
		height: 279.4,
		get label() {
			return R("core.types.letter");
		},
		width: 215.9
	},
	{
		height: 200,
		get label() {
			return R("core.types.receipt80mm");
		},
		width: 80
	},
	{
		height: 160,
		get label() {
			return R("core.types.receipt58mm");
		},
		width: 58
	}
];
function b3(e) {
	return e === "object" || e === "array";
}
function x3(e) {
	return {
		children: b3(e.type) ? e.schema : void 0,
		label: e.label,
		name: e.key,
		type: e.type
	};
}
function S3(e) {
	return {
		schema: C3(e),
		type: w3(e)
	};
}
function C3(e) {
	let t = Array.isArray(e) ? e[0] : e;
	return !t || typeof t != "object" || Array.isArray(t) ? Array.isArray(e) ? [] : void 0 : Object.entries(t).map(([e, t]) => ({
		children: C3(t),
		name: e,
		type: w3(t)
	}));
}
function w3(e) {
	return typeof e == "number" ? "number" : typeof e == "boolean" ? "boolean" : typeof e == "string" && T3(e) ? "date" : Array.isArray(e) ? "array" : e && typeof e == "object" ? "object" : "string";
}
function T3(e) {
	return /^\d{4}-\d{2}(-\d{2})?([T ]\d{2}:\d{2}(:\d{2})?)?$/.test(e);
}
function E3(e) {
	return Object.fromEntries((e.dataSources ?? []).map((e) => {
		let t = e.sampleData === void 0 ? D3(e) : e.sampleData;
		return [e.key, t];
	}));
}
function D3(e) {
	return k3(x3(e));
}
function O3(e) {
	return Object.fromEntries(e.map((e) => [e.name, k3(e)]));
}
function k3(e) {
	switch (e.type) {
		case "array": return e.children?.length ? [O3(e.children)] : [];
		case "boolean": return !0;
		case "date": return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		case "number": return 100;
		case "object": return O3(e.children ?? []);
		default: return e.label || R("core.dataSource.sampleValue", { fieldName: e.name });
	}
}
function A3(e) {
	return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e);
}
function j3(e) {
	return v3.some((t) => t === e);
}
function M3(e) {
	if (!Array.isArray(e)) return;
	let t = [];
	for (let n of e) {
		if (!n || typeof n != "object") continue;
		let { children: e, label: r, name: i, type: a } = n;
		if (typeof i != "string" || !j3(a)) continue;
		let o = {
			name: i,
			type: a
		};
		typeof r == "string" && (o.label = r);
		let s = b3(a) ? M3(e) : void 0;
		s && (o.children = s), t.push(o);
	}
	return t;
}
function N3(e) {
	if (!e || typeof e != "object") return;
	let { description: t, key: n, label: r, sampleData: i, schema: a, type: o } = e;
	if (typeof n != "string" || !A3(n) || !j3(o)) return;
	let s = {
		key: n,
		label: typeof r == "string" ? r : n,
		type: o
	};
	typeof t == "string" && (s.description = t), i !== void 0 && (s.sampleData = i);
	let c = b3(o) ? M3(a) : void 0;
	return c && (s.schema = c), s;
}
function P3(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = N3(r);
		e && !t.has(e.key) && (t.add(e.key), n.push(e));
	}
	return n;
}
function F3(e, t) {
	return `${e}:${t}`;
}
function I3(e, t) {
	let [n, ...r] = t.split(":");
	return L3(e, n)?.find((e) => e.id === r.join(":"));
}
function L3(e, t) {
	switch (t) {
		case "elementGroup": return e.elementGroups;
		case "followBlock": return e.followBlocks;
		case "repeatGroup": return e.repeatGroups;
	}
}
function R3(e, t) {
	return [
		"elementGroup",
		"followBlock",
		"repeatGroup"
	].flatMap((n) => (L3(e, n) ?? []).filter((e) => e.pageId === t).map((e) => {
		let t = "parentId" in e && typeof e.parentId == "string" ? F3("elementGroup", e.parentId) : void 0;
		return {
			...e,
			id: F3(n, e.id),
			kind: n,
			parentId: t,
			sourceId: e.id
		};
	}));
}
function z3(e, t) {
	let n = [
		e.elementGroups,
		e.followBlocks,
		e.repeatGroups
	];
	return new Set(n.flatMap((e) => (e ?? []).flatMap((e) => (t === "visible" ? e.visible === !1 : e.locked === !0) ? e.elementIds : [])));
}
function B3(e) {
	let t = z3(e, "visible");
	if (!t.size) return e;
	function n(e) {
		return e.elements.some((e) => e.visible && t.has(e.id)) ? {
			...e,
			elements: e.elements.map((e) => e.visible && t.has(e.id) ? {
				...e,
				visible: !1
			} : e)
		} : e;
	}
	return {
		...e,
		pages: e.pages.map(n),
		templates: e.templates?.map((e) => ({
			...e,
			page: n(e.page)
		}))
	};
}
function V3(e) {
	return typeof e == "string" && /^#[\da-f]{6}$/i.test(e);
}
function H3(e) {
	return {
		...V3(e.color) ? { color: e.color } : {},
		...e.locked === !0 ? { locked: !0 } : {},
		...e.visible === !1 ? { visible: !1 } : {}
	};
}
function U3(e, t, n, r) {
	let i = new Set(e.flatMap((e) => n.get(e) ?? [])), a = new Set(r.filter((e) => i.has(e.id)).flatMap((e) => e.elementIds));
	return [...i, ...t.filter((e) => !a.has(e))];
}
function W3(e, t, n) {
	return (e.elementGroups ?? []).some((e) => e.pageId === t && K3(e.elementIds, n));
}
function G3(e, t) {
	let n = new Set(e), r = new Set(t);
	return n.size === r.size && [...r].every((e) => n.has(e));
}
function K3(e, t) {
	let n = new Set(e), r = new Set(t);
	return e.some((e) => r.has(e)) && e.some((e) => !r.has(e)) && t.some((e) => !n.has(e));
}
function q3(e, t) {
	let n = t.map((t) => e.elements.findIndex((e) => e.id === t));
	return !n.some((e) => e < 0) && Math.max(...n) - Math.min(...n) + 1 === n.length;
}
function J3(e, t) {
	let n = /* @__PURE__ */ new Set([e.id]), r = e.parentId ? t.get(e.parentId) : void 0;
	for (; r;) {
		if (n.has(r.id)) return !0;
		n.add(r.id), r = r.parentId ? t.get(r.parentId) : void 0;
	}
	return !1;
}
function Y3(e) {
	let t = { ...e };
	return delete t.parentId, t;
}
function X3(e, t) {
	let n = new Set(e.elements.map((e) => e.id)), r = /* @__PURE__ */ new Set(), i = [];
	for (let a of t) {
		if (r.has(a.id)) continue;
		r.add(a.id);
		let t = [...new Set(a.elementIds)].filter((e) => n.has(e));
		t.length !== 0 && q3(e, t) && i.push({
			...a,
			elementIds: t
		});
	}
	let a = !0;
	for (; a;) {
		a = !1;
		let e = new Map(i.map((e) => [e.id, e])), t = [], n = /* @__PURE__ */ new Map();
		for (let r of i) {
			let i = r.parentId ? e.get(r.parentId) : void 0, o = !0;
			if (r.parentId && (!i || J3(r, e))) o = !1;
			else if (i) {
				let e = new Set(i.elementIds);
				o = r.elementIds.every((t) => e.has(t));
			}
			let s = r.parentId ?? "", c = n.get(s) ?? /* @__PURE__ */ new Set();
			if (o && r.elementIds.some((e) => c.has(e)) && (o = !1), !o) a = !0;
			else {
				for (let e of r.elementIds) c.add(e);
				n.set(s, c), t.push(r);
			}
		}
		let r = new Set(t.map((e) => e.id));
		i = t.map((e) => !e.parentId || r.has(e.parentId) ? e : Y3(e));
	}
	return i;
}
function Z3(e) {
	if (!e.elementGroups || e.elementGroups.length === 0) return;
	let t = [];
	for (let n of eb(e)) {
		let r = e.elementGroups.filter((e) => e.pageId === n.id);
		t.push(...X3(n, r));
	}
	e.elementGroups = t;
}
function Q3(e, t) {
	let n = 0, r = e.parentId ? t.get(e.parentId) : void 0;
	for (; r;) n += 1, r = r.parentId ? t.get(r.parentId) : void 0;
	return n;
}
function $3(e, t) {
	let n = t.filter((t) => t.pageId === e.id), r = new Map(n.map((e) => [e.id, e])), i = /* @__PURE__ */ new Map();
	for (let e of n) {
		let t = Q3(e, r);
		for (let n of e.elementIds) {
			let a = i.get(n);
			(!a || Q3(a, r) < t) && i.set(n, e);
		}
	}
	let a = [], o = /* @__PURE__ */ new Map();
	for (let t of e.elements) {
		let e = [], n = i.get(t.id);
		for (; n;) e.unshift(n), n = n.parentId ? r.get(n.parentId) : void 0;
		let s = a;
		for (let t of e) {
			let e = o.get(t.id);
			e || (e = {
				children: [],
				group: t,
				kind: "group"
			}, o.set(t.id, e), s.push(e)), s = e.children;
		}
		s.push({
			kind: "element",
			node: t
		});
	}
	return a;
}
function e6(e) {
	let t = [];
	for (let n of e) n.kind === "element" ? t.push(n.node) : t.push(...e6(n.children));
	return t;
}
function t6(e, t, n) {
	for (let r of e) {
		if (r.kind !== "group") continue;
		let e = e6(r.children).map((e) => e.id);
		if (e.length === 0) continue;
		let i = {
			...Y3(r.group),
			elementIds: e
		};
		t && (i.parentId = t), n.push(i), t6(r.children, r.group.id, n);
	}
}
function n6(e, t, n) {
	t.elements = e6(n);
	let r = [];
	t6(n, void 0, r), e.elementGroups = [...(e.elementGroups ?? []).filter((e) => e.pageId !== t.id), ...r];
}
function r6(e) {
	return e.kind === "element" ? {
		id: e.node.id,
		kind: "element"
	} : {
		id: e.group.id,
		kind: "group"
	};
}
function i6(e, t) {
	let n = r6(e);
	return n.kind === t.kind && n.id === t.id;
}
function a6(e, t, n = null) {
	for (let [r, i] of e.entries()) {
		if (i6(i, t)) return {
			index: r,
			parent: n,
			siblings: e
		};
		if (i.kind === "group") {
			let e = a6(i.children, t, i);
			if (e) return e;
		}
	}
	return null;
}
function o6(e) {
	return e.kind === "element" ? [e.node.id] : e6(e.children).map((e) => e.id);
}
function s6(e, t) {
	return i6(e, t) ? !0 : e.kind !== "element" && e.children.some((e) => s6(e, t));
}
function c6(e, t) {
	for (let n of e) {
		if (n.kind === "element") {
			if (n.node.id === t) return [];
			continue;
		}
		let e = c6(n.children, t);
		if (e.length > 0 || o6(n).includes(t)) return [n, ...e];
	}
	return [];
}
function l6(e, t) {
	if (t.length === 0) return;
	let n = t.map((t) => c6(e, t)), r = n[0], i;
	for (let [e, t] of r.entries()) {
		if (!n.every((n) => n[e]?.group.id === t.group.id)) break;
		i = t;
	}
	return i?.group;
}
function u6(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t];
		n.kind === "group" && (u6(n.children), n.children.length === 0 && e.splice(t, 1));
	}
}
function d6(e, t, n) {
	let r = [...new Set(t)];
	if (r.length === 0) return !1;
	let i = r.map((t) => c6(e, t)), a = 0;
	for (; i.every((e) => e[a] !== void 0 && e[a].group.id === i[0][a]?.group.id);) a += 1;
	let o = a > 0 ? i[0][a - 1] : null, s = o ? o.children : e, c = /* @__PURE__ */ new Set();
	for (let [e, t] of r.entries()) {
		let n = i[e][a], r = n ? {
			id: n.group.id,
			kind: "group"
		} : {
			id: t,
			kind: "element"
		}, o = s.findIndex((e) => i6(e, r));
		o >= 0 && c.add(o);
	}
	if (c.size === 0 || o && c.size === s.length) return !1;
	let l = [...c].sort((e, t) => e - t), u = l[l.length - 1], d = l.map((e) => s[e]);
	for (let e of [...l].reverse()) s.splice(e, 1);
	return s.splice(u - l.length + 1, 0, {
		children: d,
		group: n,
		kind: "group"
	}), !0;
}
function f6(e, t) {
	let n = a6(e, {
		id: t,
		kind: "group"
	});
	if (!n) return !1;
	let r = n.siblings[n.index];
	return r.kind === "group" && (n.siblings.splice(n.index, 1, ...r.children), !0);
}
function p6(e, t) {
	let n = [];
	function r(e) {
		for (let t of e) n.push(r6(t)), t.kind === "group" && r(t.children);
	}
	r(e);
	let i = (e) => n.findIndex((t) => t.kind === e.kind && t.id === e.id);
	return [...t].sort((e, t) => i(e) - i(t));
}
function m6(e, t, n, r) {
	let i = p6(e, t), a = [];
	for (let t of i) {
		let n = a6(e, t);
		if (!n) continue;
		let r = n.siblings[n.index];
		a.some((e) => s6(e, t)) || a.push(r);
	}
	if (a.length === 0 || a.some((e) => s6(e, n)) || r === "inside" && n.kind !== "group") return !1;
	for (let t of a) {
		let n = a6(e, r6(t));
		n?.siblings.splice(n.index, 1);
	}
	let o = a6(e, n);
	if (!o) return !1;
	let s = o.siblings[o.index];
	return r === "inside" && s.kind === "group" ? s.children.push(...a) : r === "above" ? o.siblings.splice(o.index + 1, 0, ...a) : o.siblings.splice(o.index, 0, ...a), u6(e), !0;
}
function h6(e, t) {
	let n = [];
	for (let r of e) {
		if (r.kind === "element") {
			t.has(r.node.id) && n.push(r6(r));
			continue;
		}
		let e = o6(r);
		e.length > 0 && e.every((e) => t.has(e)) ? n.push(r6(r)) : n.push(...h6(r.children, t));
	}
	return n;
}
function g6(e, t, n) {
	return "edge" in e ? e.edge === "front" ? n - 1 : 0 : Math.min(Math.max(t + e.offset, 0), n - 1);
}
function _6(e, t, n, r) {
	let i = new Set(t), a = r ? p6(e, r) : h6(e, i);
	if (a.length === 0) return !1;
	let o = ("edge" in n ? n.edge === "back" : n.offset > 0) ? [...a].reverse() : a, s = !1;
	for (let t of o) {
		let r = a6(e, t);
		if (!r) continue;
		let { index: i, siblings: a } = r, o = g6(n, i, a.length);
		if (o === i) continue;
		let [c] = a.splice(i, 1);
		a.splice(o, 0, c), s = !0;
	}
	return s;
}
function v6(e, t) {
	let n = [];
	function r(e, i, a) {
		for (let o of [...e].reverse()) o.kind === "element" ? n.push({
			depth: i,
			kind: "element",
			node: o.node,
			parentId: a
		}) : (n.push({
			depth: i,
			group: o.group,
			kind: "group",
			parentId: a
		}), t(o.group.id) || r(o.children, i + 1, o.group.id));
	}
	return r(e, 0, void 0), n;
}
function y6(e, t, n, r) {
	let i = (e.elementGroups ?? []).filter((e) => e.pageId === t).length;
	return {
		elementIds: [],
		id: n("layer-group"),
		name: r ?? R("core.elementGroup.numberedName", { groupNumber: i + 1 }),
		pageId: t
	};
}
function b6(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		if (!n || typeof n != "object") continue;
		let e = n;
		if (typeof e.id != "string" || typeof e.pageId != "string" || !Array.isArray(e.elementIds)) continue;
		let r = {
			...H3(e),
			elementIds: e.elementIds.filter((e) => typeof e == "string"),
			id: e.id,
			name: typeof e.name == "string" && e.name ? e.name : R("core.elementGroup.defaultName"),
			pageId: e.pageId
		};
		typeof e.parentId == "string" && e.parentId && (r.parentId = e.parentId), t.push(r);
	}
	return t;
}
function x6(e, t = {}) {
	let n = e.createProps();
	for (let [e, r] of Object.entries(t)) r !== void 0 && (n[e] = r);
	return e.normalizeProps?.(n) ?? n;
}
function S6(e, t = ah) {
	let n = t.get(e.type)?.getMinSize?.({
		node: e,
		props: e.props
	});
	return {
		height: Math.max(1, n?.height ?? 1),
		width: Math.max(1, n?.width ?? 1)
	};
}
function C6(e, t, n = ah, r = {}) {
	let i = n.get(e.type), a = i?.aspectRatio, o = t;
	if (a && a > 0 && (typeof t.width == "number" ? o = {
		...t,
		height: B(t.width / a)
	} : typeof t.height == "number" && (o = {
		...t,
		width: B(t.height * a)
	})), r.enforceMinimum !== !1 && i?.getMinSize && ("width" in t || "height" in t || "props" in t || "type" in t)) {
		let t = {
			...e,
			...o
		}, r = S6(t, n);
		t.width < r.width && (o = {
			...o,
			width: r.width
		}, t = {
			...e,
			...o
		}, r = S6(t, n)), t.height < r.height && (o = {
			...o,
			height: r.height
		});
	}
	return o;
}
function w6(e, t) {
	if (zm(e)) {
		if (t === "width") return B(Cm(e.points));
		if (t === "rotation") return B(Sm(e.points));
	}
	return e[t];
}
function T6(e, t, n) {
	if (typeof n != "number" || !Number.isFinite(n)) return {};
	if (t === "x") return Vm(e, n - e.x, 0);
	if (t === "y") return Vm(e, 0, n - e.y);
	if (!zm(e)) return C6(e, { [t]: n });
	let r = e.points, i = r[0], a = r[r.length - 1];
	if (t === "width") return Bm(e, [...r.slice(0, -1), km(i, a, n)]);
	if (t === "rotation") return Bm(e, [...r.slice(0, -1), Am(i, a, n)]);
	if (t === "height") {
		let t = e.height > 0 ? n / e.height : 1;
		return Bm(e, ym(r, {
			x: e.x,
			y: e.y
		}, 1, t));
	}
	return { [t]: n };
}
function E6(e) {
	return `${e.kind}:${e.id}`;
}
function D6(e, t, n) {
	if (n.kind === "element") {
		let r = e.pages.find((e) => e.id === t)?.elements.find((e) => e.id === n.id);
		return r ? {
			elementIds: [r.id],
			name: r.name
		} : void 0;
	}
	let r = (n.kind === "followBlock" ? e.followBlocks : e.repeatGroups)?.find((e) => e.id === n.id && e.pageId === t);
	return r ? {
		elementIds: r.elementIds,
		name: r.name
	} : void 0;
}
function O6(e, t) {
	let n = e.pages.find((e) => e.id === t.pageId), r = (e.followBlocks ?? []).filter((e) => e.id !== t.id), i = e.repeatGroups ?? [];
	if (!n || !t.id || !Number.isFinite(t.gap) || t.elementIds.length === 0 || new Set(t.elementIds).size !== t.elementIds.length || t.elementIds.some((e) => !n.elements.some((t) => t.id === e))) return "invalidMembers";
	if (r.some((e) => e.elementIds.some((e) => t.elementIds.includes(e))) || i.some((e) => e.elementIds.some((e) => t.elementIds.includes(e)))) return "memberConflict";
	let a = [...r, t], o = /* @__PURE__ */ new Set([t.id]), s = t;
	for (;;) {
		let e = s.target;
		if (e.kind === "element") return !n.elements.some((t) => t.id === e.id) || a.some((t) => t.elementIds.includes(e.id)) || i.some((t) => t.elementIds.includes(e.id)) ? "invalidTarget" : void 0;
		if (e.kind === "repeatGroup") return i.some((n) => n.id === e.id && n.pageId === t.pageId) ? void 0 : "invalidTarget";
		let r = a.find((n) => n.id === e.id && n.pageId === t.pageId);
		if (!r) return "invalidTarget";
		if (o.has(r.id)) return "cycle";
		o.add(r.id), s = r;
	}
}
function k6(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.followBlocks ?? []) {
		let r = t.has(n.id) ? "invalidMembers" : O6(e, n);
		if (r) throw new Wm(R(`core.followBlock.${r}`), { code: `follow.${r}` });
		t.add(n.id);
	}
}
function A6(e) {
	if (!e.followBlocks) return;
	e.followBlocks = e.followBlocks.map((t) => {
		let n = e.pages.find((e) => e.id === t.pageId);
		return {
			...t,
			elementIds: t.elementIds.filter((e) => n?.elements.some((t) => t.id === e))
		};
	});
	let t = !0;
	for (; t;) {
		let n = e.followBlocks ?? [], r = /* @__PURE__ */ new Set();
		e.followBlocks = n.filter((t) => r.has(t.id) || O6(e, t) ? !1 : (r.add(t.id), !0)), t = (e.followBlocks?.length ?? 0) !== n.length;
	}
}
function j6(e) {
	return N6(e), {
		height: e.height,
		margins: e.margins === void 0 ? void 0 : M6(e.margins),
		width: e.width
	};
}
function M6(e) {
	if (e === void 0) return {
		bottom: 0,
		left: 0,
		right: 0,
		top: 0
	};
	if (!e || ![
		"bottom",
		"left",
		"right",
		"top"
	].every((t) => {
		let n = e[t];
		return typeof n == "number" && Number.isFinite(n) && n >= 0;
	})) throw new Wm(R("core.pageLayout.invalidMargins"), { code: "page.invalid-margins" });
	return {
		bottom: e.bottom,
		left: e.left,
		right: e.right,
		top: e.top
	};
}
function N6(e) {
	let t = M6(e.margins), n = e.width - t.left - t.right, r = e.height - t.top - t.bottom;
	if (!Number.isFinite(n) || !Number.isFinite(r) || n <= 0 || r <= 0) throw new Wm(R("core.pageLayout.emptyContent"), { code: "page.empty-content" });
	return {
		height: r,
		width: n,
		x: t.left,
		y: t.top
	};
}
var P6 = "1.0.0";
function F6(e) {
	if (e === void 0) return P6;
	if (typeof e != "string" || !e.trim()) throw Error("Invalid parser version");
	return e;
}
function I6(e = "id") {
	return `${e}-${m3()}`;
}
function L6(e = 210, t = 297, n, r = {}) {
	let i = {
		background: "#ffffff",
		elements: [],
		guides: [],
		height: t,
		id: I6("page"),
		name: n ?? R("core.documentModel.defaultPageName"),
		width: e,
		...r
	};
	return N6(i), i.margins !== void 0 && (i.margins = M6(i.margins)), i;
}
var R6 = "template-blank", z6 = "template-none";
function B6() {
	let e = {
		builtin: !0,
		id: R6,
		name: R("core.documentModel.blankTemplateName"),
		page: L6(210, 297)
	};
	return e.page.id = e.id, e.page.name = e.name, e;
}
function V6(e, t, n = 0, r = /* @__PURE__ */ new Set()) {
	let i = [], a = t;
	for (; a;) {
		if (r.has(a.id)) throw new Wm(R("designer.templateStore.circularInheritance"));
		r.add(a.id), i.push(a);
		let t = a.baseTemplateId;
		if (a = e.templates?.find((e) => e.id === t), a?.owner) throw new Wm(R("core.pageExtensions.internalTemplate"), { code: "template.internal-resource" });
	}
	let o = K6(t, n), s = i.findIndex((e, t) => t > 0 && !H6(e, n)), c = s < 0 ? i : i.slice(0, s);
	return c.length === 1 ? {
		...t,
		page: o
	} : {
		...t,
		background: c.find((e) => e.background !== void 0)?.background,
		page: {
			...o,
			elements: c.reverse().flatMap((e) => K6(e, n).elements)
		}
	};
}
function H6(e, t) {
	return t <= 0 || (t % 2 == 0 ? e.evenPages : e.oddPages) !== !1;
}
function U6(e, t, n = 0) {
	let r = e.templates?.find((e) => e.id === t.baseTemplateId);
	if (r && H6(r, n)) return V6(e, r, n);
}
function W6(e) {
	return e.background ?? e.page.background;
}
function G6(e) {
	return e.facingPages && e.evenPage ? [e.evenPage, e.page] : [e.page];
}
function K6(e, t) {
	return t > 0 && t % 2 == 0 && e.facingPages && e.evenPage ? q6(e.evenPage, e.page) : e.page;
}
function q6(e, t) {
	if (e.margins !== void 0 || t.margins === void 0) return e;
	let n = j6({
		...e,
		margins: t.margins
	});
	return {
		...e,
		...n
	};
}
function J6(e, t) {
	let n = {
		id: I6("template"),
		name: e ?? R("core.documentModel.defaultTemplateName"),
		page: L6(t?.width ?? 210, t?.height ?? 297, e, { margins: t?.margins })
	};
	return n.page.id = n.id, n.page.name = n.name, n;
}
function Y6(e, t = {}, n = ah) {
	let r = n.get(e);
	if (!r) throw Error(R("core.documentModel.unregisteredElementType", { elementType: e }));
	let i = {
		height: r.defaultSize.height,
		id: I6("el"),
		locked: !1,
		name: r.label,
		opacity: 1,
		props: r.createProps(),
		rotation: 0,
		type: e,
		visible: !0,
		width: r.defaultSize.width,
		x: 0,
		y: 0,
		...t
	};
	Z6(i, r), i.props = x6(r, i.props), X6(i, r);
	let a = t.height !== void 0 && t.width === void 0 ? { height: i.height } : { width: i.width };
	return Object.assign(i, C6(i, a, n)), i;
}
function X6(e, t = ah.get(e.type)) {
	let n = t?.measureSize?.({
		mode: "design",
		node: e,
		props: e.props
	});
	n && (typeof n.height == "number" && (e.height = n.height), typeof n.width == "number" && (e.width = n.width));
}
function Z6(e, t = ah.get(e.type)) {
	if (t?.pointBased && !Array.isArray(e.points)) {
		let n = {
			x: e.x,
			y: e.y + e.height / 2
		}, r = {
			x: e.x + e.width,
			y: n.y
		}, i = t.pointBased.createPoints(n, r);
		Object.assign(e, Bm(e, i));
	}
	return e;
}
function Q6(e) {
	return {
		...e,
		props: JSON.parse(JSON.stringify(e.props)),
		...e.points ? { points: e.points.map((e) => ({
			x: e.x,
			y: e.y
		})) } : {}
	};
}
function $6(e, t) {
	for (let n of eb(e)) {
		let e = n.elements.findIndex((e) => e.id === t);
		if (e >= 0) return {
			index: e,
			node: n.elements[e],
			page: n
		};
	}
	return null;
}
function eb(e) {
	let t = [...e.pages];
	for (let n of e.templates ?? []) t.push(n.page), n.evenPage && t.push(n.evenPage);
	return t;
}
function tb(e, t) {
	return eb(e).find((e) => e.id === t);
}
function nb(e, t, n = e.pages.findIndex((e) => e.id === t.id) + 1) {
	let r = t.templateId ?? "template-blank", i = e.templates?.find((e) => e.id === r);
	if (r !== "template-none" && i && i.owner === void 0 && H6(i, n)) return V6(e, i, n);
}
function rb(e, t, n) {
	return j6(nb(e, t, n)?.page ?? t);
}
function ib(e, t = (e) => e, n = console.warn) {
	if (!e.templates?.length) return e;
	let r = e.pages.map((r, i) => {
		let a;
		try {
			a = nb(e, r, i + 1), a && Sb(a);
		} catch (e) {
			return n(Km(e)), {
				...r,
				templateId: z6
			};
		}
		if (!a) return r;
		let o = W6(a);
		if (!(r.background !== o || a.page.elements.length > 0 || a.page.margins !== void 0 || r.margins !== void 0 || r.width !== a.page.width || r.height !== a.page.height)) return r;
		let s = a.page.elements.map((e) => {
			let n = Q6(e);
			return n.id = I6("el"), t(n);
		});
		return {
			...j6(a.page),
			background: o,
			elements: [...s, ...r.elements],
			guides: r.guides,
			id: r.id,
			name: r.name
		};
	});
	return {
		...e,
		pages: r,
		templates: void 0
	};
}
function ab() {
	return {
		dataSources: [],
		name: R("core.documentModel.defaultDocumentName"),
		pages: [L6(210, 297, R("core.documentModel.initialPageName"))],
		parserVersion: P6,
		repeatGroups: [],
		templates: [B6()],
		version: "1.0"
	};
}
function ob(e) {
	if (!Array.isArray(e.pages) || e.pages.length === 0) throw new Wm(R("core.documentModel.missingPages"), { code: "document.no-pages" });
}
function sb(e) {
	return JSON.stringify(e, null, 2);
}
function cb(e, t = ah) {
	if (!e || typeof e != "object") throw new Wm(R("core.documentModel.invalidDocument"), { code: "document.invalid" });
	let n = e;
	ob(n);
	let r = [], i = db(n.templates, r, t), a = {
		name: "",
		pages: n.pages,
		templates: i,
		version: "1.0"
	}, o = n.pages.map((e, n) => {
		let o = e?.templateId, s = o && o !== "template-none" && !i.some((e) => e.id === o) ? {
			...e,
			templateId: void 0
		} : e, c = nb(a, s ?? {}, n + 1);
		return ub(c ? {
			...s,
			...j6(c.page)
		} : s, n, r, t);
	}), s = {
		dataSources: P3(n.dataSources),
		elementGroups: b6(n.elementGroups),
		followBlocks: lb(n.followBlocks),
		name: typeof n.name == "string" && n.name ? n.name : R("core.documentModel.defaultDocumentName"),
		pages: o,
		parserVersion: F6(n.parserVersion),
		repeatGroups: gb(n.repeatGroups, o),
		templates: i,
		version: "1.0"
	}, c = [...eb(s)];
	for (let e of c) for (let n of e.elements) bb(s, n, t);
	return A6(s), wb(s, t), Z3(s), {
		document: s,
		skippedTypes: r
	};
}
function lb(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		if (!n || typeof n != "object") continue;
		let e = n, r = e.target;
		typeof e.id == "string" && typeof e.pageId == "string" && Array.isArray(e.elementIds) && r && typeof r.id == "string" && [
			"element",
			"followBlock",
			"repeatGroup"
		].includes(r.kind) && t.push({
			...H3(e),
			elementIds: [...new Set(e.elementIds.filter((e) => typeof e == "string"))],
			gap: _b(e.gap, 2),
			id: e.id,
			name: typeof e.name == "string" ? e.name : "",
			pageId: e.pageId,
			target: {
				id: r.id,
				kind: r.kind
			}
		});
	}
	return t;
}
function ub(e, t, n, r) {
	let i = {
		background: typeof e?.background == "string" ? e.background : "#ffffff",
		elements: [],
		guides: fb(e?.guides),
		height: _b(e?.height, 297),
		id: typeof e?.id == "string" ? e.id : I6("page"),
		margins: e?.margins === void 0 ? void 0 : M6(e.margins),
		name: typeof e?.name == "string" ? e.name : R("core.documentModel.numberedPageName", { pageNumber: t + 1 }),
		templateId: typeof e?.templateId == "string" ? e.templateId : void 0,
		width: _b(e?.width, 210)
	}, a = e?.position;
	if (a && Number.isFinite(a.x) && Number.isFinite(a.y) && (i.position = {
		x: Math.max(0, B(a.x, 2)),
		y: Math.max(0, B(a.y, 2))
	}), N6(i), Array.isArray(e?.elements)) for (let t of e.elements) {
		let e = pb(t, n, r);
		e && i.elements.push(e);
	}
	return i;
}
function db(e, t, n) {
	let r = [];
	if (Array.isArray(e)) for (let i of e) {
		if (!i || typeof i != "object") continue;
		let e = i, a = typeof e.id == "string" && e.id ? e.id : I6("template"), o = typeof e.name == "string" && e.name ? e.name : R("core.documentModel.defaultTemplateName"), s = ub(e.page ?? null, r.length, t, n);
		s.id = a, s.name = o;
		let c;
		(e.evenPage || e.facingPages) && (c = ub(e.evenPage ?? null, r.length, t, n), c.id = `${a}-even`, c.name = o, e.evenPage ? c = q6(c, s) : Object.assign(c, j6(s))), r.push({
			background: typeof e.background == "string" && e.background ? e.background : void 0,
			baseTemplateId: typeof e.baseTemplateId == "string" ? e.baseTemplateId : void 0,
			builtin: e.builtin === !0,
			evenPage: c,
			evenPages: e.evenPages !== !1,
			facingPages: e.facingPages === !0,
			id: a,
			name: o,
			oddPages: e.oddPages !== !1,
			owner: e.owner && typeof e.owner.elementId == "string" && typeof e.owner.purpose == "string" ? { ...e.owner } : void 0,
			page: s,
			requiredElements: Array.isArray(e.requiredElements) ? e.requiredElements.filter((e) => typeof e?.elementId == "string" && typeof e?.type == "string").map((e) => ({ ...e })) : void 0
		});
	}
	return r.some((e) => e.id === "template-blank") || r.unshift(B6()), r;
}
function fb(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) n && typeof n == "object" && typeof n.orientation == "string" && t.push({
		id: typeof n.id == "string" ? n.id : I6("guide"),
		orientation: n.orientation === "vertical" ? "vertical" : "horizontal",
		position: _b(n.position, 0)
	});
	return t;
}
function pb(e, t, n) {
	if (!e || typeof e != "object" || !("type" in e) || typeof e.type != "string") return;
	let r = n.get(e.type);
	if (!r) {
		t.includes(e.type) || t.push(e.type);
		return;
	}
	let i = e, a = Y6(e.type, {}, n), o = {
		bindings: mb(i.bindings),
		height: _b(i.height, r.defaultSize.height),
		id: typeof i.id == "string" ? i.id : a.id,
		locked: i.locked === !0,
		name: typeof i.name == "string" ? i.name : r.label,
		opacity: _b(i.opacity, 1),
		props: x6(r, i.props && typeof i.props == "object" ? i.props : {}),
		rotation: _b(i.rotation, 0),
		type: e.type,
		visible: i.visible !== !1,
		width: _b(i.width, r.defaultSize.width),
		x: _b(i.x, 0),
		y: _b(i.y, 0)
	};
	return r.pointBased && (o.points = a.points?.map((e) => ({ ...e })), hb(o, i.points)), Object.assign(o, C6(o, { width: o.width }, n)), o;
}
function mb(e) {
	if (e && typeof e == "object") return Object.fromEntries(Object.entries(e).filter((e) => typeof e[1] == "string"));
}
function hb(e, t) {
	let n = (Array.isArray(t) ? t : []).filter((e) => e && typeof e == "object").map((e) => ({
		x: _b(e.x, 0),
		y: _b(e.y, 0)
	}));
	n.length === 0 ? Object.assign(e, Bm(e, e.points ?? [])) : Object.assign(e, Bm(e, n));
}
function gb(e, t) {
	if (!Array.isArray(e)) return [];
	let n = [];
	for (let r of e) {
		if (!r || typeof r != "object") continue;
		let e = r, i = t.some((t) => t.id === e.pageId), a = Array.isArray(e.elementIds) ? e.elementIds.filter((n) => typeof n == "string" && t.some((t) => t.id === e.pageId && t.elements.some((e) => e.id === n))) : [];
		i && a.length !== 0 && typeof e.collection == "string" && n.push({
			...H3(e),
			collection: e.collection,
			columns: Math.max(1, Math.trunc(_b(e.columns, 2))),
			direction: e.direction === "grid" || e.direction === "page" ? e.direction : "vertical",
			elementIds: a,
			gapX: _b(e.gapX, 2),
			gapY: _b(e.gapY, 2),
			id: typeof e.id == "string" ? e.id : I6("group"),
			name: typeof e.name == "string" && e.name ? e.name : R("core.documentModel.defaultRepeatGroupName"),
			pageId: e.pageId,
			positionMode: e.positionMode === "flow" ? "flow" : "fixed"
		});
	}
	return n;
}
function _b(e, t) {
	return typeof e == "number" && Number.isFinite(e) ? e : t;
}
function vb(e, t, n) {
	let r = e.templates?.find((e) => e.owner && G6(e).some((e) => e.elements.some((e) => e.id === t.id)));
	if (!r?.owner) return;
	let i = $6(e, r.owner.elementId)?.node, a = i && n.get(i.type)?.pageExtensions, o = i && a?.references(i).find((e) => e.templateId === r.id && e.elementId === t.id && e.purpose === r.owner?.purpose);
	if (i && a && o) return {
		capability: a,
		purpose: o.purpose,
		source: i
	};
}
function yb(e, t, n) {
	let r = vb(e, t, n);
	return r?.capability.resolveTarget?.(r.source, t, r.purpose) ?? t;
}
function bb(e, t, n) {
	let r = yb(e, t, n);
	r === t ? n.get(t.type)?.pageExtensions?.reconcile?.(e, t) : (t.bindings = r.bindings, t.props = r.props);
}
function xb(e, t, n) {
	let r = e.templates?.flatMap((e) => e.requiredElements ?? []).find((e) => e.elementId === t.id);
	if (r && (!n || n.id !== void 0 && n.id !== t.id || n.visible === !1 || n.type !== void 0 && n.type !== r.type)) throw new Wm(R("core.pageExtensions.requiredElement"), { code: "template.required-element" });
}
function Sb(e) {
	let t = [e.page, ...e.evenPage ? [e.evenPage] : []].flatMap((e) => e.elements);
	for (let n of e.requiredElements ?? []) {
		let r = t.find((e) => e.id === n.elementId);
		if (!r || !r.visible || r.type !== n.type) throw new Wm(R("core.pageExtensions.invalidDependency", {
			elementId: n.elementId,
			templateName: e.name
		}), { code: "template.invalid-dependency" });
	}
}
function Cb(e, t, n, r, i = e) {
	let a = r.get(t.type)?.pageExtensions;
	if (a) for (let o of a.references(t)) {
		let s = i.templates?.find((e) => e.id === o.templateId);
		if (!s) continue;
		if (G6(s).some((e) => e.elements.some((e) => e.id === t.id))) {
			a.rebind(n, o.purpose, "", "");
			continue;
		}
		if (t.id === n.id && s.owner?.elementId === n.id) continue;
		let c = c3(s);
		c.id = I6("template"), c.builtin = !1, c.owner = {
			elementId: n.id,
			purpose: o.purpose
		};
		let l = /* @__PURE__ */ new Map();
		c.page.id = c.id, c.evenPage && (c.evenPage.id = c.id + "-even");
		for (let e of [c.page, ...c.evenPage ? [c.evenPage] : []]) e.elements = e.elements.map((e) => {
			let t = Q6(e);
			t.id = I6("el"), l.set(e.id, t.id);
			for (let e of r.get(t.type)?.pageExtensions?.references(t) ?? []) e.templateId === s.id && r.get(t.type)?.pageExtensions?.rebind(t, e.purpose, "", "");
			return t;
		});
		let u = l.get(o.elementId) ?? o.elementId;
		c.requiredElements = (s.requiredElements ?? [{
			elementId: o.elementId,
			type: t.type
		}]).map((e) => ({
			...e,
			elementId: l.get(e.elementId) ?? e.elementId
		})), e.templates ??= [], e.templates.push(c), a.rebind(n, o.purpose, c.id, u);
	}
}
function wb(e, t) {
	let n;
	do {
		let r = e.templates ?? [], i = r.filter((n) => {
			if (!n.owner) return !0;
			let r = $6(e, n.owner.elementId)?.node;
			return r ? t ? t.get(r.type)?.pageExtensions?.references(r).some((e) => e.templateId === n.id) ?? !1 : !0 : !1;
		});
		n = i.length !== r.length, n && (e.templates = i);
	} while (n);
}
function Tb(e, t, n) {
	for (let r of n.get(t.type)?.pageExtensions?.references(t) ?? []) {
		let n = e.templates?.find((e) => e.id === r.templateId);
		if (n?.owner && (n.owner.elementId !== t.id || n.owner.purpose !== r.purpose || !n.requiredElements?.some((e) => e.elementId === r.elementId))) throw new Wm(R("core.pageExtensions.internalTemplate"), { code: "template.owner-mismatch" });
	}
}
function Eb(e, t) {
	if (e.type === "number" || t != null) return !1;
	let n = e.iconChoiceInheritance;
	return !(e.type === "iconChoice" && n && n.value === t);
}
function Db(e, t, n, r) {
	let i = vb(t, n, r), a = i?.capability.targetInspectorFields?.(i.purpose);
	return a ? e.map((e) => ({
		...e,
		fields: e.fields.flatMap((e) => a.filter((t) => t.key === e.key))
	})) : e;
}
function Ob(e, t) {
	return e.advanced ?? t.advanced ?? !1;
}
function kb(e, t) {
	return Ab(e.map((e) => ({
		...e,
		fields: e.fields.filter((e) => e.batchEditable)
	})), t);
}
function Ab(e, t, n = {}) {
	return e.map((e) => ({
		...e,
		fields: e.fields.filter((r) => (n.includeAdvanced !== !1 || !Ob(r, e)) && (r.showIf?.(t.props) ?? !0))
	})).filter((e) => e.fields.length > 0);
}
function jb(e, t) {
	return t.value ? t.value.get(e) : Mb(e.props, t.key);
}
function Mb(e, t) {
	if (!t.includes(".")) return e[t];
	let n = e;
	for (let e of t.split(".")) {
		if (!Z2(n)) return;
		n = n[e];
	}
	return n;
}
function Nb(e, t, n) {
	if (!t.includes(".")) return { [t]: n };
	let r = t.split("."), i = r[0], a = Z2(e[i]) ? { ...e[i] } : {}, o = a;
	for (let e = 1; e < r.length - 1; e++) {
		let t = r[e], n = Z2(o[t]) ? { ...o[t] } : {};
		o[t] = n, o = n;
	}
	return o[r[r.length - 1]] = n, { [i]: a };
}
function Pb(e) {
	return (e.type === "string" || e.type === "textarea") && !!e.binding?.appendable;
}
var Fb = {
	isBound(e, t) {
		return m4(jb(e, t));
	},
	read(e, t) {
		return Fb.readPaths(e, t)[0] ?? "";
	},
	readPaths(e, t) {
		let n = jb(e, t);
		if (typeof n != "string") return [];
		let r = [...n.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)].map((e) => e[1].split("|")[0].trim());
		return [...new Set(r)];
	},
	write(e, t, n, r, i) {
		let a = jb(e, t), o = typeof a == "string" ? a : "", s = `{{ ${n} }}`;
		if (r === "append") {
			let e = Math.max(0, Math.min(i?.start ?? o.length, o.length)), t = Math.max(e, Math.min(i?.end ?? e, o.length));
			s = `${o.slice(0, e)}${s}${o.slice(t)}`;
		}
		return t.value ? t.value.set(e, s) : { props: {
			...e.props,
			...Nb(e.props, t.key, s)
		} };
	}
}, Ib = /* @__PURE__ */ e(((e, t) => {
	function n() {
		this.table = /* @__PURE__ */ new Uint16Array(16), this.trans = /* @__PURE__ */ new Uint16Array(288);
	}
	function r(e, t) {
		this.source = e, this.sourceIndex = 0, this.tag = 0, this.bitcount = 0, this.dest = t, this.destLen = 0, this.ltree = new n(), this.dtree = new n();
	}
	var i = new n(), a = new n(), o = /* @__PURE__ */ new Uint8Array(30), s = /* @__PURE__ */ new Uint16Array(30), c = /* @__PURE__ */ new Uint8Array(30), l = /* @__PURE__ */ new Uint16Array(30), u = new Uint8Array([
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	]), d = new n(), f = /* @__PURE__ */ new Uint8Array(320);
	function p(e, t, n, r) {
		for (var i = 0, a; i < n; ++i) e[i] = 0;
		for (i = 0; i < 30 - n; ++i) e[i + n] = i / n | 0;
		for (a = r, i = 0; i < 30; ++i) t[i] = a, a += 1 << e[i];
	}
	function m(e, t) {
		for (var n = 0; n < 7; ++n) e.table[n] = 0;
		for (e.table[7] = 24, e.table[8] = 152, e.table[9] = 112, n = 0; n < 24; ++n) e.trans[n] = 256 + n;
		for (n = 0; n < 144; ++n) e.trans[24 + n] = n;
		for (n = 0; n < 8; ++n) e.trans[168 + n] = 280 + n;
		for (n = 0; n < 112; ++n) e.trans[176 + n] = 144 + n;
		for (n = 0; n < 5; ++n) t.table[n] = 0;
		for (t.table[5] = 32, n = 0; n < 32; ++n) t.trans[n] = n;
	}
	var h = /* @__PURE__ */ new Uint16Array(16);
	function g(e, t, n, r) {
		for (var i = 0, a; i < 16; ++i) e.table[i] = 0;
		for (i = 0; i < r; ++i) e.table[t[n + i]]++;
		for (e.table[0] = 0, a = 0, i = 0; i < 16; ++i) h[i] = a, a += e.table[i];
		for (i = 0; i < r; ++i) t[n + i] && (e.trans[h[t[n + i]]++] = i);
	}
	function _(e) {
		e.bitcount-- || (e.tag = e.source[e.sourceIndex++], e.bitcount = 7);
		var t = e.tag & 1;
		return e.tag >>>= 1, t;
	}
	function v(e, t, n) {
		if (!t) return n;
		for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount += 8;
		var r = e.tag & 65535 >>> 16 - t;
		return e.tag >>>= t, e.bitcount -= t, r + n;
	}
	function y(e, t) {
		for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount += 8;
		var n = 0, r = 0, i = 0, a = e.tag;
		do
			r = 2 * r + (a & 1), a >>>= 1, ++i, n += t.table[i], r -= t.table[i];
		while (r >= 0);
		return e.tag = a, e.bitcount -= i, t.trans[n + r];
	}
	function b(e, t, n) {
		for (var r = v(e, 5, 257), i = v(e, 5, 1), a = v(e, 4, 4), o = 0, s, c; o < 19; ++o) f[o] = 0;
		for (o = 0; o < a; ++o) {
			var l = v(e, 3, 0);
			f[u[o]] = l;
		}
		for (g(d, f, 0, 19), s = 0; s < r + i;) {
			var p = y(e, d);
			switch (p) {
				case 16:
					var m = f[s - 1];
					for (c = v(e, 2, 3); c; --c) f[s++] = m;
					break;
				case 17:
					for (c = v(e, 3, 3); c; --c) f[s++] = 0;
					break;
				case 18:
					for (c = v(e, 7, 11); c; --c) f[s++] = 0;
					break;
				default: f[s++] = p;
			}
		}
		g(t, f, 0, r), g(n, f, r, i);
	}
	function x(e, t, n) {
		for (;;) {
			var r = y(e, t);
			if (r === 256) return 0;
			if (r < 256) e.dest[e.destLen++] = r;
			else {
				var i, a, u, d;
				for (r -= 257, i = v(e, o[r], s[r]), a = y(e, n), u = e.destLen - v(e, c[a], l[a]), d = u; d < u + i; ++d) e.dest[e.destLen++] = e.dest[d];
			}
		}
	}
	function S(e) {
		for (var t, n, r; e.bitcount > 8;) e.sourceIndex--, e.bitcount -= 8;
		if (t = e.source[e.sourceIndex + 1], t = 256 * t + e.source[e.sourceIndex], n = e.source[e.sourceIndex + 3], n = 256 * n + e.source[e.sourceIndex + 2], t !== (~n & 65535)) return -3;
		for (e.sourceIndex += 4, r = t; r; --r) e.dest[e.destLen++] = e.source[e.sourceIndex++];
		return e.bitcount = 0, 0;
	}
	m(i, a), p(o, s, 4, 3), p(c, l, 2, 1), o[28] = 0, s[28] = 258, t.exports = function(e, t) {
		var n = new r(e, t), o, s, c;
		do {
			switch (o = _(n), s = v(n, 2, 0), s) {
				case 0:
					c = S(n);
					break;
				case 1:
					c = x(n, i, a);
					break;
				case 2:
					b(n, n.ltree, n.dtree), c = x(n, n.ltree, n.dtree);
					break;
				default: c = -3;
			}
			if (c !== 0) throw Error("Data error");
		} while (!o);
		return n.destLen < n.dest.length ? typeof n.dest.slice == "function" ? n.dest.slice(0, n.destLen) : n.dest.subarray(0, n.destLen) : n.dest;
	};
})), Lb = /* @__PURE__ */ e(((e, t) => {
	var n = new Uint8Array(new Uint32Array([305419896]).buffer)[0] === 18, r = (e, t, n) => {
		let r = e[t];
		e[t] = e[n], e[n] = r;
	}, i = (e) => {
		let t = e.length;
		for (let n = 0; n < t; n += 4) r(e, n, n + 3), r(e, n + 1, n + 2);
	};
	t.exports = { swap32LE: (e) => {
		n && i(e);
	} };
})), Rb = /* @__PURE__ */ e(((e, t) => {
	var n = Ib(), { swap32LE: r } = Lb(), i = 11, a = 5, o = 63, s = 2, c = 31, l = 2048, u = 4;
	t.exports = class {
		constructor(e) {
			let t = typeof e.readUInt32BE == "function" && typeof e.slice == "function";
			if (t || e instanceof Uint8Array) {
				let i;
				if (t) this.highStart = e.readUInt32LE(0), this.errorValue = e.readUInt32LE(4), i = e.readUInt32LE(8), e = e.slice(12);
				else {
					let t = new DataView(e.buffer);
					this.highStart = t.getUint32(0, !0), this.errorValue = t.getUint32(4, !0), i = t.getUint32(8, !0), e = e.subarray(12);
				}
				e = n(e, new Uint8Array(i)), e = n(e, new Uint8Array(i)), r(e), this.data = new Uint32Array(e.buffer);
			} else ({data: this.data, highStart: this.highStart, errorValue: this.errorValue} = e);
		}
		get(e) {
			let t;
			return e < 0 || e > 1114111 ? this.errorValue : e < 55296 || e > 56319 && e <= 65535 ? (t = (this.data[e >> a] << s) + (e & c), this.data[t]) : e <= 65535 ? (t = (this.data[l + (e - 55296 >> a)] << s) + (e & c), this.data[t]) : e < this.highStart ? (t = this.data[2080 + (e >> i)], t = this.data[t + (e >> a & o)], t = (t << s) + (e & c), this.data[t]) : this.data[this.data.length - u];
		}
	};
})), zb = /* @__PURE__ */ e(((e, t, n) => {
	(function(e) {
		var t = typeof Uint8Array < "u" ? Uint8Array : Array, n = 43, r = 47, i = 48, a = 97, o = 65, s = 45, c = 95;
		function l(e) {
			var t = e.charCodeAt(0);
			if (t === n || t === s) return 62;
			if (t === r || t === c) return 63;
			if (t < i) return -1;
			if (t < i + 10) return t - i + 26 + 26;
			if (t < o + 26) return t - o;
			if (t < a + 26) return t - a + 26;
		}
		e.toByteArray = function(e) {
			var n, r, i, a, o, s;
			if (e.length % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
			var c = e.length;
			o = e.charAt(c - 2) === "=" ? 2 : +(e.charAt(c - 1) === "="), s = new t(e.length * 3 / 4 - o), i = o > 0 ? e.length - 4 : e.length;
			var u = 0;
			function d(e) {
				s[u++] = e;
			}
			for (n = 0, r = 0; n < i; n += 4, r += 3) a = l(e.charAt(n)) << 18 | l(e.charAt(n + 1)) << 12 | l(e.charAt(n + 2)) << 6 | l(e.charAt(n + 3)), d((a & 0xff0000) >> 16), d((a & 65280) >> 8), d(a & 255);
			return o === 2 ? (a = l(e.charAt(n)) << 2 | l(e.charAt(n + 1)) >> 4, d(a & 255)) : o === 1 && (a = l(e.charAt(n)) << 10 | l(e.charAt(n + 1)) << 4 | l(e.charAt(n + 2)) >> 2, d(a >> 8 & 255), d(a & 255)), s;
		}, e.fromByteArray = function(e) {
			var t, n = e.length % 3, r = "", i, a;
			function o(e) {
				return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(e);
			}
			function s(e) {
				return o(e >> 18 & 63) + o(e >> 12 & 63) + o(e >> 6 & 63) + o(e & 63);
			}
			for (t = 0, a = e.length - n; t < a; t += 3) i = (e[t] << 16) + (e[t + 1] << 8) + e[t + 2], r += s(i);
			switch (n) {
				case 1:
					i = e[e.length - 1], r += o(i >> 2), r += o(i << 4 & 63), r += "==";
					break;
				case 2: i = (e[e.length - 2] << 8) + e[e.length - 1], r += o(i >> 10), r += o(i >> 4 & 63), r += o(i << 2 & 63), r += "=";
			}
			return r;
		};
	})(e === void 0 ? n.base64js = {} : e);
})), Bb = /* @__PURE__ */ n(Rb(), 1), Vb = /* @__PURE__ */ n(zb(), 1), Hb = {}, Ub = 5, Wb = 12, Gb = 13, Kb = 16, qb = 17, Jb = 22, Yb = 28, Xb = 31, Zb = 33, Qb = 34, $b = 35, e8 = 36, t8 = 37, n8 = 38, r8 = 39, i8 = 40, a8 = 41, o8 = 42, X = 0, Z = 1, s8 = 2, c8 = 3, Q = 4, l8 = [
	[
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		c8,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q,
		Q
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Q,
		Q,
		Q,
		Q,
		Z,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Q,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Q,
		s8,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Q,
		s8,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		Z,
		X,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		X,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		Z,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		X,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Q,
		s8,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		Q,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Q,
		s8,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z,
		Z
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		Z,
		Z,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		Z,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		Z,
		Z,
		Z,
		Z,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		Z,
		Z,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		Z,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		Z,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		X,
		Z,
		X,
		X,
		X,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		Z,
		Q,
		Q,
		Z,
		Z,
		Z,
		Q,
		Q,
		Q,
		Z,
		Z,
		Z,
		Z,
		Z,
		X,
		Z,
		Z,
		Z,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	],
	[
		X,
		Q,
		Q,
		Z,
		Z,
		X,
		Q,
		Q,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Q,
		s8,
		Q,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		X,
		Z,
		X
	]
], u8 = Vb.default.toByteArray("AAgOAAAAAAAQ4QAAAQ0P8vDtnQuMXUUZx+eyu7d7797d9m5bHoWltKVUlsjLWE0VJNigQoMVqkStEoNQQUl5GIo1KKmogEgqkKbBRki72lYabZMGKoGAjQRtJJDaCCIRiiigREBQS3z+xzOTnZ3O+3HOhd5NfpkzZx7fN9988zivu2M9hGwB28F94DnwEngd/Asc1EtIs9c/bIPDwCxwLDgezHcodyo4w5C+CCwBS8FnwSXgCnA1uFbI93XwbXAbWAfWgx+CzWAb+An4KfgFeAzsYWWfYuFz4CXwGvgb+Dfo6yNkEEwGh4CZYB44FpwI3g1OY+kfBItZOo2fB84Hy8DF4HJwNbiWpV8PVoO1LH4n2NRXyN+KcAd4kNVP9XsY4aPgcfAbsBfs6SniL4K/sPjfEf6HlanXCRkCw2BGvUh/keWfXS/CY+pFXs7x9XHmM94LTmWIeU2cgbxnS/k/B3kf86jDhU8L9V2E40vAFWAlWFUfb++NOL4F3C7JX4/4GiE+hvgWsF0oS7mXldspnN+F493gyXrh9xTav0cg3EvzgVfBG6wsmVSEkxBOBgdPGpd7JI6PnqRvJ68/xlbHof53gPeA94OzwLngk+ACsAwsByvASrAK3MB0Ws3CtQjvBJvAVrADPMDSHkb4CNijaccTwvnf4fiPEs8Lxy+D18A/QU8/xjgYBjPAbDAKTgYLwOngTHAO+EQ/8wuEF4EvsPiVCFf2+9tsFStzA8LVHuXXBsi6QyqzUYiPMR/7Mc7dAx7oL8bzw/3u/Bw8Bp4Az4AXwCtgHzsmDXP5fiF9iiVvly5d0sHngar16NKlS5cuXbp06fLmYlqHXrcd3ph4P0THUY3iXh49novju4S0tzfs5d+JPKewfAsRntZb3K9ZhOMlrO6lCC8An28U9+OuovcPcPxlVu5rCL/VmHh/iHIrzn3fIPu7SN8Axmg+8AOwEWwCm7tp3bRuWjetm5Y8bSu4B9zbKO6ZVsnORrVU3f4uXTqZ2H3sLoyx3eDXjfDndE9qyj6L838CfwVvgFpzYnof4oNgOhgBc8Fos9DrZIQLmtXPP1MmF6wGj4H+KXoWguvADkXaPil+YpuQy8Am8Ey7ODdtmJDF4HowBp4De6HDTNjhfHAHeBr0DBBy0kDxfPbcgSIusgrcWhtnJ8vL+TPix7UIOQtcBq4C28Cr4KRBnANbwSuDE+s50JgyNNFuXbp06XIgsXjIvPafjvXozKY+fVFz/z0LT1uCtKVSWbrOLWPnztG8e0Xfy7ol8XtZJi7WtG+5od2UFXQ/A12vUeS7jp27yVKHjdsU9lXB869TyNvAzt0lpP2oWbwLdjiO78bx/Sz+EMJHwK9Y/LcIfw+eZ3F67/Hl5vh9xX80J+rwX8SvRDhpgL17iPAQMHNArfPrqHPewLheI+AERV6efwV418B4nOZ/H+IfYHV8GOF5LJ3eAz0fx8sM9S0fUNud39O9CulfGZhY5huI3wzWgNvBelbHZoTbNPVpfYjKQpkHwUNgl0LWblbnk0LbbDxr0OMFpL3iqWdu9nWYPlVAWkXY39LnGdCkDbeqv1YNbfcMQ3t9oe8lzm6NH9N1ZB6Ln4BwfkJZJk7RyFnYKt6b/JDQXx9p5X+eFdqOjzM9P9MB/lUlFzr20aXIdzlY4dmn9F3YqtvoO76/2hp/D/xA5Zue88nNyL8GbFbs075X0tyUig3Qd2MCnf//HjnzpbsR3g9+1kHzzVjdnE71/qVBX9rGPUh/ysNWe1neFzvIDi5zAufV1sT0N0poR22wkFUfTOPfA4N2mbZ5fSrqOHSw+IbkSBbOGSzSRgf91/GTUWYBOB2cIZQ/G8cfBZ8CFwrnL8XxF8FKcA24jqXdiPA7Qr61OF7H4mMItwzuv2/YLth1ISt3Hzu3k4W7EH5JqPdRHD/O4k+z8A8IX5Lq3y7Z4nXE9xn6kX6vQ4bKfy+ok+hH+xf3hq9dnTTHhjKd2GmDuWA242iHMq4cC7A8kJ7i8o1+skSa7Jieo38HCWnoNjKFhdSFBxzpZ7QE6lI8N4S14aASZcryaV/WWHw66f6NHuCoxuQxmvM56GX9QMd8Q4D65ywGP+ZzRJuM+zQvx/MOS2VFeqQ4IXnH26zM9Xe6/E6D+4foAzzuajPZp8Qyw5ayZVDWuH0z0BtYRkeIDqH9KO9VbH1btd/lhNqCzvl8zeLnG0S/hnU6baHfpiuO6yy0rd+DHURo/zYF5H26j03rQsip2ndzz82u1z9N4VjWKWeb68Tedpt95HRVXp7H1R6p+/Wt4FPy/PpWwscOLRJ+PVWF/+W0iVyGzs18TIvXkOJ1Wxm66vSXz+vylenrZcj1ub439W+K8RNCGTJi2p/TJ1K23VaXr35tRpnzmjxequgfcfyk6B/TGBVlyedsNgpdd/h+W1U3P99QyFPNo1X3TwpM/WLTIWYfoBqXrv6iskHZ/RFr79R6hIyHBrH3f1nrUVnjP8SnZZ+rYtzr9Exld5MNbPNErusAPg+77u/eDOPftU9yj39TH7rezxd1LvsZQJlzkWlOirG/79zjMj/mtHUKu7vKy+3/LnXr9okyKedjX5/0He9iP/j63LwOQdarEVlfy8OO/Lqw023j6xcqmwxLiOd6heM2i9cV9LJy8jMJ23yQ+rpbfu7EQ/pXE8KYvUSqvVnb4XzZa6LrHMXHR+zcLvqWbm/Bn0/HzIs6fWPHoat8XfnDKmZGxRxeMbn2UqZ5Q94nmcZRbqqUXbZ8+lcjE+cPX11t814orvvAXNcG8vqj2vvk1MGn3anlj0bIT72v47bvE+Lc98T9b6r7AKn6j+8Duf7D0nnZx/j7Zjn0j9nbpSTndaLr9WNLivP+iN23xF7L+fqv6ZouFyb78jxVXvv5jJ9YUs9/sddO8h7KNg5jrhfaJGztT6G7KF+1d6yCmD5Kdb2fan60rSc552fZr3zeQ9DpnPp+Si5cx5Ktv2QfSzF/mMbWdOm46rFI4XstnU9xeqX4NKb7TKEdcr6pZOK3ID1k/LvFHkVczEuZLEDr499YqvqBym1aEHWgcvoYOtv0M91qQl5TfpO/in6rWx8OVpT1Wedkv3f5xom3T/xeR/6Gx6V86PWAOB4bBpqWdN+yTcVxjIyGRz/FrDGu6w/3d7kPm8StX8RyPu+uuvpNju/vTLJV37GpvoM0oZPnW87VLnL/5pDno1NoW1R6yedU6TyUv3u19a3KFnIbTLYz+ZCLP4T0tU1uivFgso0pnsJ/UtXvarNY28Xq5cvkBDrQP/E5ZaiuQwwfmTlsOiQRU1fMuqrDd/3ISSuwjOwXOfTyGUMpZIXq4GpLn3pUcdfzch2x7XO1u2uZHOPb1G6b3Xg9PH1IIWeEpJlPQtqos2EKW8b0u8rnuP1UeVLoXJb9be0uG9nnbchjU+XTszT5VeNBThPHnc5OKj1U9aj0GTHIVaGy1YhEWT4ixns00DT+XEzWn/7VAsIc63Cov3OdyhwjrnaqQqZvWKXdypRdlq+k8msZ031U+Rm4fA+3TtyeR9hwfW9G9yxDN0fZMN33F+9TE6md4hwoxumfaUzI9fN3PFT3xVV2msrQ3UsnChm6Nulk8TndpS28D3zX9tTIPsF/z7Am5OkTjm1tI1JZW74+4VgsZ0N3L1yXV3WeP5uR7TGHHdvC3JQlxybfpd22tDlk/2eofRK8TzrN/qnar/K/OUTth6I/+jAnEptNbPvFHP2gs40N3+dfMWtwqvVct7/wfd8gtQ7imifial9ZJ9/3IHLYU6eDj3+4PhsNhX+vwvcWLnu6kGfEMe8DuciPfUfGZB8X/7HJy/Gefe5n+VRGFd/wyP2ta7/LO4yh/sbLV/k9lev6kfO9Dt/5U67b1/6u/epqB1U9Me23jfHY9sscAg4tkbLl+e4/U36rJ9ddxfd6sg5vq5ice42Wpk/pb9FOJ36/W9tpv4kbC79nUbZceX8Zu6/qJ+P3WvhvA8v3reh7Jbn2d6rrNC7XNZTLma4Ba0JI9efX2uLzF5scG/w9UNU1ZxW+ymUfzELeTllXlQ1rUuhzjS5fp9c964iFBOqeSz63bU065nZKdU+mDEz3qHIjjifquw0pnb/raRtvrnsYcb46ihT3taoYz6brdNW9l6rWRnE/navdPn1XlR1km7hcz1WlH/elKuSOSvLLuE8U6m8uzwRdfcGl73VyTHuyMvzJ1Sa2cWDTP/Z63Kc94n2B1PYr24dz1JlyHLlcP+S4B6vD1c9EW4q2LWstCvUjeVy63k/LMYdUNd5D1xQfvVTzX1VjkMsUv88N8VH5fReVn/Fjn++/h6X6Q8a6b1/q3g/i/ewi0/Scs8zxXeV6mWIOUPlPzBgdFerW+bZrm2P18dnjuK6HunEp+rHvPMXbr+sHVb/lnL+pTP57jPw9Cvk3PW178JD9qChfzuvTf7Htl38L1QUf/VKu9SFjwWbTWPvFEvu7Uq76y7+31g6QlYPc669pbsm9Xur2LWI9Pu8ypfDXqm3A2z8s1FWGn4ntL9NfQu2oSlftX9uetvTtv7J8Ql4zxfXGZ3zk8PeQ9w59x2uMfqI8/q5eKh/l9cb2rwsu9rSNl06ZP2Pmxtz+rNMx93yno0n2/82rVH7rQ+y9P15H6FyRun9ViH81ATmffI7nJ5r8uXXW6enbP6b/B8/l5OifVHYLnb9S39s2zcc+Ph+rh8+eQgVPS72elzGWY/tUtbbabBpDiI7yN1q6/4th2y+ErAc5+9BVvu/7KamJbWNZeuqI/R4tRf+YyD1HmOZM1bMV3/14Sn10c0Xu+Sj1nOXb5jL73ncdy02uvlXZNde65dOHYl7Vs4KYuS6FzWLn2zJlpZqPXPVPOa5yzKOyn1VhT9lmMfdbfH7D11Wf2PXN5h9y+dD287+qxgSnaYmnIrRtIb8pJe6/Uv9OVer6Whn0zfGO/BEloZI9ojmfAlUflClDd178bTmVHVTpZXOkAlk/lb42UujmI89HH5V+cl7XtowY6vTxLVWok6UrGzoGTHN+bB+6ri05687VNpvfuvRfaP2uMlNQth1D5JjGelm/8yn+9p3p/7qk9gnfeddXZmq/Sm333PJT659Kv1zjNbZ9uv2Oi//67CV8/N1nj1DmviyXDNVeJkaeaX8UsyesYg8cu2+NvdaPfb+lLDu5tvt/"), d8 = new Bb.default(u8), f8 = function(e) {
	switch (e) {
		case Zb:
		case r8:
		case i8:
		case o8: return Wb;
		case $b: return Ub;
		default: return e;
	}
}, p8 = function(e) {
	switch (e) {
		case t8:
		case n8: return Qb;
		case a8: return Jb;
		default: return e;
	}
}, m8 = class {
	constructor(e, t = !1) {
		this.position = e, this.required = t;
	}
};
Hb = class {
	nextCodePoint() {
		let e = this.string.charCodeAt(this.pos++), t = this.string.charCodeAt(this.pos);
		return 55296 <= e && e <= 56319 && 56320 <= t && t <= 57343 ? (this.pos++, (e - 55296) * 1024 + (t - 56320) + 65536) : e;
	}
	nextCharClass() {
		return f8(d8.get(this.nextCodePoint()));
	}
	getSimpleBreak() {
		switch (this.nextClass) {
			case a8: return !1;
			case Qb:
			case t8:
			case n8: return this.curClass = Qb, !1;
			case e8: return this.curClass = e8, !1;
		}
		return null;
	}
	getPairTableBreak(e) {
		let t = !1;
		switch (l8[this.curClass][this.nextClass]) {
			case X:
				t = !0;
				break;
			case Z:
				t = e === a8;
				break;
			case s8:
				if (t = e === a8, !t) return t = !1, t;
				break;
			case c8:
				if (e !== a8) return t;
				break;
			case Q:
		}
		return this.LB8a && (t = !1), this.LB21a && (this.curClass === Kb || this.curClass === qb) ? (t = !1, this.LB21a = !1) : this.LB21a = this.curClass === Gb, this.curClass === Yb ? (this.LB30a++, this.LB30a == 2 && this.nextClass === Yb && (t = !0, this.LB30a = 0)) : this.LB30a = 0, this.curClass = this.nextClass, t;
	}
	nextBreak() {
		if (this.curClass == null) {
			let e = this.nextCharClass();
			this.curClass = p8(e), this.nextClass = e, this.LB8a = e === Xb, this.LB30a = 0;
		}
		for (; this.pos < this.string.length;) {
			this.lastPos = this.pos;
			let e = this.nextClass;
			if (this.nextClass = this.nextCharClass(), this.curClass === Qb || this.curClass === e8 && this.nextClass !== t8) return this.curClass = p8(f8(this.nextClass)), new m8(this.lastPos, !0);
			let t = this.getSimpleBreak();
			if (t === null && (t = this.getPairTableBreak(e)), this.LB8a = this.nextClass === Xb, t) return new m8(this.lastPos);
		}
		return this.lastPos < this.string.length ? (this.lastPos = this.string.length, new m8(this.string.length)) : null;
	}
	constructor(e) {
		this.string = e, this.pos = 0, this.lastPos = 0, this.curClass = null, this.nextClass = null, this.LB8a = !1, this.LB21a = !1, this.LB30a = 0;
	}
};
function h8(e = 1, t = 1) {
	if (typeof document < "u") {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	return new OffscreenCanvas(e, t);
}
function g8(e) {
	let t = e.getContext("2d");
	if (!t) throw Error("Canvas 2D rendering is unavailable");
	return t;
}
function _8(e) {
	return e === "normal" || e === "character" ? e : "overflow";
}
function v8(e, t = !0) {
	if (!t) return { whiteSpace: "nowrap" };
	let n = _8(e);
	return {
		lineBreak: n === "character" ? "anywhere" : "auto",
		overflowWrap: n === "overflow" ? "anywhere" : "normal",
		whiteSpace: "pre-wrap",
		wordBreak: "normal"
	};
}
var y8 = [
	{
		get label() {
			return R("core.textLayout.microsoftYahei");
		},
		value: "Microsoft YaHei"
	},
	{
		get label() {
			return R("core.textLayout.simSun");
		},
		value: "SimSun"
	},
	{
		get label() {
			return R("core.textLayout.simHei");
		},
		value: "SimHei"
	},
	{
		get label() {
			return R("core.textLayout.kaiTi");
		},
		value: "KaiTi"
	},
	{
		get label() {
			return R("core.textLayout.arial");
		},
		value: "Arial"
	},
	{
		get label() {
			return R("core.textLayout.timesNewRoman");
		},
		value: "Times New Roman"
	},
	{
		get label() {
			return R("core.textLayout.courierNew");
		},
		value: "Courier New"
	},
	{
		get label() {
			return R("core.textLayout.sansSerif");
		},
		value: "sans-serif"
	},
	{
		get label() {
			return R("core.textLayout.serif");
		},
		value: "serif"
	},
	{
		get label() {
			return R("core.textLayout.monospace");
		},
		value: "monospace"
	}
], b8 = /^[\t\n\r\x20-\x7E\u00A0-\u00FF]*$/, x8 = /* @__PURE__ */ new Set([
	"FangSong",
	"KaiTi",
	"Microsoft YaHei",
	"SimHei",
	"SimSun"
]), S8 = {
	Arial: "helvetica",
	"Courier New": "courier",
	monospace: "courier",
	"sans-serif": "helvetica",
	serif: "times",
	"Times New Roman": "times"
};
function C8(e) {
	return b8.test(e);
}
function w8(e) {
	return x8.has(e);
}
function T8(e, t) {
	let n = typeof e.fontWeight == "number" ? String(e.fontWeight) : e.fontWeight || "400";
	return `${e.fontStyle === "italic" ? "italic " : ""}${n} ${t}px "${e.fontFamily}"`.trim();
}
var E8 = null;
function D8() {
	return E8 ||= g8(h8(8, 8)), E8;
}
function O8(e, t, n) {
	let r = D8();
	r.font = t;
	let i = r.measureText(e).width;
	return n === 0 || e.length === 0 ? i : i + n * (e.length - 1);
}
function k8(e, t, n) {
	let r = D8();
	r.font = e, r.textBaseline = "alphabetic";
	let i = r.measureText(""), a = i.fontBoundingBoxAscent ?? t * .8, o = i.fontBoundingBoxDescent ?? t * .2;
	return (t * n + a - o) / 2;
}
function A8(e, t, n, r = 0) {
	let i = e.replace(/\s+/g, " ").trim();
	if (O8(i, t, r) <= n) return i;
	let a = Array.from(i), o = a.length;
	for (; o > 0;) {
		let e = a.slice(0, o).join("").trimEnd() + "…";
		if (O8(e, t, r) <= n) return e;
		o--;
	}
	return "…";
}
var j8 = new Intl.Segmenter(void 0, { granularity: "grapheme" });
function* M8(e) {
	for (let { segment: t } of j8.segment(e)) yield t;
}
function* N8(e) {
	let t = new Hb(e), n = j8.segment(e)[Symbol.iterator](), r = n.next(), i = 0;
	for (let a = t.nextBreak(); a; a = t.nextBreak()) {
		for (; !r.done && r.value.index < a.position;) r = n.next();
		(r.done || r.value.index === a.position) && (yield e.slice(i, a.position), i = a.position);
	}
}
function P8(e) {
	return e.replace(/[ \t]+$/, "");
}
function F8(e, t, n, r = 0, i) {
	let a = _8(i), o = (e) => O8(P8(e), t, r) <= n;
	return e.split(/\r\n|[\n\r\v\f\u0085\u2028\u2029]/).flatMap((e) => Array.from(I8(e, a, o)));
}
function* I8(e, t, n) {
	if (n(e)) {
		yield P8(e);
		return;
	}
	let r = t === "character" ? M8(e) : N8(e), i = "";
	for (let e of r) {
		let r = i + e;
		if (n(r)) i = r;
		else if (i !== "" && (yield P8(i)), t !== "overflow" || n(e)) i = e;
		else {
			i = "";
			for (let t of M8(e)) i !== "" && !n(i + t) && (yield P8(i), i = ""), i += t;
		}
	}
	yield P8(i);
}
function L8(e = !1) {
	return [
		{
			icon: "text-align-left",
			label: R("designer.alignGrid.alignLeftLabel"),
			value: "left"
		},
		{
			icon: "text-align-center",
			label: R("designer.alignGrid.alignCenterLabel"),
			value: "center"
		},
		{
			icon: "text-align-right",
			label: R("designer.alignGrid.alignRightLabel"),
			value: "right"
		},
		...e ? [{
			icon: "text-align-justify",
			label: R("elements.textElement.justifyAlignOption"),
			value: "justify"
		}] : []
	];
}
function R8() {
	return [
		{
			icon: "align-top",
			label: R("designer.alignGrid.alignTopLabel"),
			value: "top"
		},
		{
			icon: "align-vcenter",
			label: R("designer.alignGrid.alignMiddleLabel"),
			value: "middle"
		},
		{
			icon: "align-bottom",
			label: R("designer.alignGrid.alignBottomLabel"),
			value: "bottom"
		}
	];
}
var z8 = {
	advanced: !0,
	batchEditable: !0,
	key: "wrapMode",
	get label() {
		return R("elements.textWrap.wrapModeLabel");
	},
	options: [
		{
			get label() {
				return R("elements.textWrap.overflowOption");
			},
			value: "overflow"
		},
		{
			get label() {
				return R("elements.textWrap.normalOption");
			},
			value: "normal"
		},
		{
			get label() {
				return R("elements.textWrap.characterOption");
			},
			value: "character"
		}
	],
	type: "select",
	value: {
		get(e) {
			return _8(e.props.wrapMode);
		},
		set(e, t) {
			return { props: {
				...e.props,
				wrapMode: _8(t)
			} };
		}
	}
};
function B8(e, t) {
	let n = t.headerStyle;
	return {
		align: n?.align ?? (e.headerAlign || t.align || "left"),
		background: n?.background ?? e.headerBackground,
		bold: n?.bold ?? e.headerBold ?? t.bold ?? !0,
		color: n?.color ?? e.headerColor,
		fontFamily: n?.fontFamily ?? e.headerFontFamily ?? e.fontFamily,
		fontSize: n?.fontSize ?? e.headerFontSize ?? e.fontSize,
		paddingMm: n?.paddingMm ?? e.headerPaddingMm ?? e.padding,
		vAlign: n?.vAlign ?? e.headerVAlign ?? "middle",
		wrap: n?.wrap ?? e.headerWrap ?? !0
	};
}
function V8(e, t, n = "") {
	let r = t?.bodyStyle;
	return {
		align: (r?.align ?? e.bodyAlign) || "left",
		background: r?.background ?? n,
		bold: r?.bold ?? e.bodyBold ?? !1,
		color: r?.color ?? e.color,
		fontFamily: r?.fontFamily ?? e.fontFamily,
		fontSize: r?.fontSize ?? e.fontSize,
		paddingMm: r?.paddingMm ?? e.padding,
		vAlign: (r?.vAlign ?? e.bodyVAlign) || "middle",
		wrap: r?.wrap ?? e.bodyWrap ?? !0
	};
}
function H8(e, t) {
	let { column: n, override: r } = t, i = t.kind === "body" && e.stripe && t.sourceRowIndex % 2 == 1 ? e.stripeColor : "", a = t.kind === "body" ? n : void 0, o = t.kind === "header" ? B8(e, n) : V8(e, a, i);
	return {
		align: r?.align ?? o.align,
		background: r?.background ?? o.background,
		bold: r?.bold ?? o.bold,
		color: r?.color ?? o.color,
		fontFamily: r?.fontFamily ?? o.fontFamily,
		fontSize: r?.fontSize ?? o.fontSize,
		paddingMm: r?.paddingMm ?? o.paddingMm,
		vAlign: r?.vAlign ?? o.vAlign,
		wrap: r?.wrap ?? o.wrap
	};
}
function U8(e, t) {
	let { fontSize: n, paddingMm: r, ...i } = H8(e, t);
	return {
		...i,
		fontSizePt: t.blank ? 2 : n,
		paddingMm: t.blank ? 0 : r
	};
}
function W8(e) {
	let t = e.minModuleMm;
	return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : .15;
}
function G8(e) {
	let t = e.heightMm;
	return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : 16;
}
function K8(e, t) {
	return N2(e, {
		maxFractionDigits: t.maxFractionDigits === void 0 ? t.digits : t.maxFractionDigits,
		minFractionDigits: t.minFractionDigits,
		useGrouping: t.useGrouping
	});
}
var q8 = 1.25;
function J8(e = "#999999", t = .2) {
	return {
		color: e,
		style: "solid",
		width: t
	};
}
function Y8(e = "#999999", t = .2) {
	return {
		inner: J8(e, t),
		mode: "all",
		outer: J8(e, t)
	};
}
function X8() {
	return {
		columns: {},
		enabled: !1,
		position: "bottom",
		scope: "lastPage"
	};
}
function Z8() {
	return {
		crossPage: !0,
		fillEmptyRows: !1,
		fixedRows: !1,
		positionMode: "fixed",
		repeatHeader: !0,
		rowsPerPage: 0
	};
}
function Q8(e, t) {
	return Z2(e) ? {
		color: typeof e.color == "string" ? e.color : t.color,
		style: e.style === "dashed" || e.style === "dotted" ? e.style : "solid",
		width: typeof e.width == "number" && e.width > 0 ? e.width : t.width
	} : { ...t };
}
function $8(e) {
	let t = J8();
	if (!Z2(e)) return Y8();
	let n = e, r = Q8(n.outer, t), i = Q8(n.inner, t);
	return {
		bottom: n.bottom ? Q8(n.bottom, r) : void 0,
		headerBottom: n.headerBottom ? Q8(n.headerBottom, r) : void 0,
		inner: i,
		left: n.left ? Q8(n.left, r) : void 0,
		mode: [
			"all",
			"horizontal",
			"none",
			"outer",
			"threeLine",
			"vertical"
		].includes(n.mode) ? n.mode : "all",
		outer: r,
		right: n.right ? Q8(n.right, r) : void 0,
		top: n.top ? Q8(n.top, r) : void 0
	};
}
function ex(e) {
	return e === "center" || e === "right" ? e : "left";
}
function tx(e) {
	if (Z2(e)) return {
		...e,
		borders: Z2(e.borders) ? $8(e.borders) : void 0
	};
}
function nx(e) {
	if (!Z2(e) || typeof e.digits != "number" || !Number.isInteger(e.digits) || e.digits < 0 || e.digits > 8) return;
	let t = e.rounding, n = typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 8;
	return {
		digits: e.digits,
		rounding: n ? t : g2
	};
}
function rx(e) {
	if (!Z2(e)) return X8();
	let t = e, n = {};
	if (Z2(t.columns)) for (let [e, r] of Object.entries(t.columns)) {
		if (!Z2(r)) continue;
		let t = r.type === "sum" ? nx(r.precision) : void 0;
		n[e] = {
			...t ? { precision: t } : {},
			style: Z2(r.style) ? r.style : void 0,
			text: typeof r.text == "string" ? r.text : void 0,
			type: r.type === "sum" || r.type === "text" ? r.type : "none"
		};
	}
	return {
		borders: Z2(t.borders) ? $8(t.borders) : void 0,
		columns: n,
		enabled: t.enabled === !0,
		position: t.position === "top" ? "top" : "bottom",
		scope: t.scope === "eachPage" ? "eachPage" : "lastPage",
		style: Z2(t.style) ? t.style : void 0,
		values: Array.isArray(t.values) ? t.values.map((e) => String(e)) : void 0
	};
}
function ix(e, t) {
	return {
		...e,
		values: t
	};
}
function ax(e) {
	if (!Z2(e)) return Z8();
	let t = e, n = t.fixedRows ? 10 : 0;
	return typeof t.rowsPerPage == "number" && Number.isFinite(t.rowsPerPage) && t.rowsPerPage >= 1 && (n = Math.trunc(t.rowsPerPage)), {
		crossPage: t.crossPage !== !1,
		fillEmptyRows: t.fillEmptyRows === !0,
		fixedRows: t.fixedRows === !0,
		positionMode: t.positionMode === "flow" ? "flow" : "fixed",
		repeatHeader: t.repeatHeader !== !1,
		rowsPerPage: n
	};
}
function ox(e) {
	return Array.isArray(e) ? e.flatMap((e) => !Z2(e) || e.type !== "fields" || !Array.isArray(e.columns) ? [] : [{
		columns: e.columns.filter((e) => typeof e == "number" && Number.isInteger(e) && e >= 0),
		fields: Array.isArray(e.fields) ? e.fields.filter((e) => typeof e == "string") : [],
		type: "fields"
	}]) : [];
}
function sx(e) {
	let t = { ...e };
	(typeof t.boxHeightMm != "number" || !Number.isFinite(t.boxHeightMm) || t.boxHeightMm <= 0) && delete t.boxHeightMm, t.borders = $8(t.borders), Z2(t.headerBorders) && (t.headerBorders = $8(t.headerBorders)), t.background = typeof t.background == "string" ? t.background : "#ffffff", (typeof t.fontFamily != "string" || t.fontFamily === "") && (t.fontFamily = "Microsoft YaHei"), t.color = typeof t.color == "string" && t.color !== "" ? t.color : "#222222", t.bodyAlign !== "left" && t.bodyAlign !== "center" && t.bodyAlign !== "right" && (t.bodyAlign = ""), t.bodyVAlign = t.bodyVAlign === "top" || t.bodyVAlign === "middle" || t.bodyVAlign === "bottom" ? t.bodyVAlign : "", typeof t.bodyBold != "boolean" && delete t.bodyBold, typeof t.bodyWrap != "boolean" && delete t.bodyWrap, t.fontSize = typeof t.fontSize == "number" && t.fontSize > 0 ? t.fontSize : 9, t.padding = typeof t.padding == "number" && t.padding >= 0 ? t.padding : 1.5, t.heightMode = t.heightMode === "fixed" ? "fixed" : "auto";
	let n = t.heightFill;
	(!Z2(n) || !Number.isInteger(n.bodyRow) || Number(n.bodyRow) < 0 || typeof n.minHeightMm != "number" || !Number.isFinite(n.minHeightMm) || n.minHeightMm <= 0) && delete t.heightFill, t.summary = rx(t.summary);
	let r = Z2(t.overflow) ? t.overflow : {};
	return t.overflow = {
		elementId: typeof r.elementId == "string" ? r.elementId : "",
		enabled: r.enabled === !0,
		message: typeof r.message == "string" ? r.message : R("elements.tableElement.overflowMessageDefault"),
		messageAlign: r.messageAlign === "left" || r.messageAlign === "center" || r.messageAlign === "right" ? r.messageAlign : "",
		messageVAlign: r.messageVAlign === "top" || r.messageVAlign === "middle" || r.messageVAlign === "bottom" ? r.messageVAlign : "",
		scope: r.scope === "remaining" ? "remaining" : "all",
		templateId: typeof r.templateId == "string" ? r.templateId : "",
		threshold: typeof r.threshold == "number" && Number.isFinite(r.threshold) ? Math.max(1, Math.trunc(r.threshold)) : 8
	}, t.pagination = ax(t.pagination), t.merges = Array.isArray(t.merges) ? t.merges : [], t.mergeRules = ox(t.mergeRules), t.minRowHeightMm = typeof t.minRowHeightMm == "number" && t.minRowHeightMm >= 0 ? t.minRowHeightMm : 0, typeof t.nullText != "string" && (t.nullText = ""), Array.isArray(t.columns) || (t.columns = []), Array.isArray(t.rows) || (t.rows = []), t.columns = t.columns.map((e) => {
		let t = typeof e.bind == "string" && e.bind.trim() === "$rowNumber";
		return {
			...e,
			align: e.align === void 0 ? void 0 : ex(e.align),
			bind: t ? void 0 : e.bind,
			bodyStyle: tx(e.bodyStyle),
			display: [
				"barcode",
				"image",
				"qrcode"
			].includes(e.display?.type ?? "") ? e.display : void 0,
			headerStyle: tx(e.headerStyle),
			rowNumber: (e.rowNumber ?? t) === !0 || void 0,
			title: e.title ?? "",
			width: typeof e.width == "number" && e.width > 0 ? e.width : 1,
			widthMode: e.widthMode === "fixed" || e.widthMode === "percent" ? e.widthMode : "weight"
		};
	}), t;
}
function $(e) {
	return sx(e);
}
function cx(e) {
	let t = e.borders;
	return [
		t.inner,
		t.outer,
		t.top,
		t.bottom,
		t.headerBottom,
		...Object.values(e.headerBorders ?? {}).filter((e) => typeof e == "object"),
		...(e.columns ?? []).flatMap((e) => [e.headerStyle?.borders, e.bodyStyle?.borders].flatMap((e) => Object.values(e ?? {}).filter((e) => typeof e == "object"))),
		...Object.values(e.summary?.borders ?? {}).filter((e) => typeof e == "object")
	].reduce((e, t) => !t || t.width <= 0 || !hx(t.color) ? e : Math.max(e, t.width, 1 / tm), 0);
}
function lx(e, t) {
	return am(Math.max(2, e)) * q8 + Math.max(0, t) * 2;
}
function ux(e, t = !0) {
	let n = lx(e.fontSize, e.padding);
	return e.columns.length > 0 && (n = e.columns.reduce((n, r) => {
		let { fontSize: i, paddingMm: a } = V8(e, r);
		return !r.rowNumber && r.display ? Math.max(n, (t ? G8(r.display) : .5) + a * 2) : Math.max(n, lx(i, a));
	}, 0)), Math.max(e.minRowHeightMm ?? 0, n + cx(e));
}
function dx(e) {
	if (e.headerVisible === !1) return 0;
	if (e.headerHeightMode === "fixed" && (e.headerHeightMm ?? 0) > 0) return e.headerHeightMm * Math.max(1, e.headerRows?.length ?? 0);
	let t = Math.max(2, e.headerFontSize ?? e.fontSize ?? 9), n = Math.max(0, e.headerPaddingMm ?? e.padding ?? 0), r = e.columns.map((t) => {
		let n = B8(e, t);
		return lx(n.fontSize, n.paddingMm);
	});
	return (Math.max(am(t) * q8 + n * 2, ...r) + cx(e)) * Math.max(1, e.headerRows?.length ?? 0);
}
function fx(e) {
	let t = [e.summary.style, ...Object.values(e.summary.columns).map((e) => e.style)], n = cx(e);
	return Math.max(e.minRowHeightMm ?? 0, lx(e.fontSize, e.padding) + n, ...t.map((t) => lx(t?.fontSize ?? e.summary.style?.fontSize ?? e.fontSize, t?.paddingMm ?? e.summary.style?.paddingMm ?? e.padding) + n));
}
function px(e, t, n = !0) {
	let r = e.summary?.enabled ? fx(e) : 0, i = cx(e);
	return dx(e) + t * ux(e, n) + r + i;
}
function mx(e) {
	return e === "dashed" ? [1.6, 1] : e === "dotted" ? [.4, .9] : [];
}
function hx(e) {
	return typeof e == "string" && !__(e);
}
var gx = /* @__PURE__ */ new Set(/* @__PURE__ */ "background,bodyAlign,bodyBold,bodyVAlign,bodyWrap,borders,borders.headerBottom,color,fontFamily,fontSize,headerAlign,headerBackground,headerBold,headerBorders,headerColor,headerFontFamily,headerFontSize,headerHeightMm,headerHeightMode,headerPaddingMm,headerVAlign,headerVisible,headerWrap,minRowHeightMm,padding,pagination.fillEmptyRows,pagination.fixedRows,pagination.positionMode,pagination.repeatHeader,pagination.rowsPerPage,stripe,stripeColor,summary.borders,summary.enabled,summary.position,summary.scope,summary.style.align,summary.style.background,summary.style.bold,summary.style.color,summary.style.fontFamily,summary.style.fontSize,summary.style.paddingMm,summary.style.vAlign,summary.style.wrap,wrapMode".split(","));
function _x(e, t, n) {
	let r = Z2(e.continuationOverrides) ? { ...e.continuationOverrides } : {}, i = Mb(n, t);
	return r[t] = i === void 0 && [
		"headerBold",
		"headerBorders",
		"headerFontFamily",
		"headerFontSize",
		"headerPaddingMm"
	].includes(t) ? null : i, t === "pagination.fixedRows" && (r["pagination.rowsPerPage"] = Mb(n, "pagination.rowsPerPage")), {
		...n,
		continuationOverrides: r
	};
}
function vx(e, t) {
	let n = sx(e.props), r = sx(t.props), i = Z2(t.props.continuationOverrides) ? t.props.continuationOverrides : {}, a = {
		...n,
		pagination: Z8()
	};
	for (let [e, t] of Object.entries(i)) gx.has(e) && (a = {
		...a,
		...Nb(a, e, t)
	});
	let o = sx(a).pagination;
	return {
		...t,
		bindings: e.bindings ? { ...e.bindings } : void 0,
		props: {
			...a,
			boxHeightMm: t.height,
			columns: n.columns.map((e, t) => ({
				...e,
				width: r.columns[t]?.width ?? e.width,
				widthMode: r.columns[t]?.widthMode ?? e.widthMode
			})),
			continuationOverrides: i,
			heightMode: "auto",
			overflow: {
				...n.overflow,
				elementId: "",
				enabled: !1,
				templateId: ""
			},
			pagination: {
				...Z8(),
				...o,
				crossPage: !0,
				fillEmptyRows: Object.hasOwn(i, "pagination.fillEmptyRows") ? o.fillEmptyRows : r.pagination.fillEmptyRows
			}
		}
	};
}
function yx(e, t) {
	let n = sx(t.props).overflow;
	if (!n.enabled) {
		t.props.overflow = {
			...n,
			elementId: "",
			templateId: ""
		};
		return;
	}
	if (e.templates?.some((e) => e.id === n.templateId)) return;
	let r = J6(R("designer.continuationLayout.defaultName"), {
		height: 297,
		margins: {
			bottom: 20,
			left: 15,
			right: 15,
			top: 25
		},
		width: 210
	}), i = Q6(t);
	Object.assign(i, {
		height: 252,
		id: I6("el"),
		rotation: 0,
		visible: !0,
		width: 180,
		x: 15,
		y: 25
	});
	let a = vx(t, i);
	a.bindings = void 0, r.page.elements = [a], r.owner = {
		elementId: t.id,
		purpose: "overflow"
	}, r.requiredElements = [{
		elementId: i.id,
		type: i.type
	}], e.templates ??= [], e.templates.push(r), t.props.overflow = {
		...n,
		elementId: i.id,
		templateId: r.id
	};
}
function bx(e, t) {
	let n = [e];
	for (let e of t) n.push(n[n.length - 1] + e);
	return n;
}
function xx(e, t) {
	let n = bx(t.x, e.colWidthsMm), r = bx(t.y, e.rows.map((e) => e.heightMm));
	return function(e) {
		return {
			height: r[e.row + e.rowSpan] - r[e.row],
			width: n[e.col + e.colSpan] - n[e.col],
			x: n[e.col],
			y: r[e.row]
		};
	};
}
function Sx(e, t) {
	function n(n) {
		let r = e.edges[n];
		return t + (r && r.width > 0 && hx(r.color) ? Math.max(.1, r.width) / 2 : 0);
	}
	return {
		bottom: n("bottom"),
		left: n("left"),
		right: n("right"),
		top: n("top")
	};
}
function Cx(e, t, n = 1e400) {
	let r = G8(e);
	if (t <= 0 || n <= 0) return {
		height: 0,
		width: 0
	};
	let i;
	if (e.type === "qrcode") i = r;
	else if (e.type === "image" && e.widthMm && Number.isFinite(e.widthMm) && e.widthMm > 0) i = e.widthMm;
	else return {
		height: Math.min(r, n),
		width: t
	};
	let a = Math.min(1, t / i, n / r);
	return {
		height: r * a,
		width: i * a
	};
}
function wx(e, t) {
	let n = W8(e);
	if (t + 1e-6 < n) throw Error(R("elements.tableElement.moduleTooSmall", { min: n }));
}
function Tx(e, t, n) {
	wx(e, 2 * Math.min(t.width / n.width, t.height / n.height));
}
function Ex(e) {
	return e.fit === "cover" || e.fit === "fill" ? e.fit : "contain";
}
var Dx = {
	barcode: {
		html({ display: e, value: t }, n) {
			let r = fg(t, c_(e));
			if (!r) throw Error(R("elements.barcodeElement.invalidBarcode"));
			return Tx(e, n, r), r.svg.replace(/width="[^"]*"/, "width=\"100%\"").replace(/height="[^"]*"/, "height=\"100%\"");
		},
		async pdf(e, { display: t, value: n }, r) {
			let i = c_(t), a = mg(n, i);
			if (!a) throw Error(R("elements.barcodeElement.invalidBarcode"));
			Tx(t, r, a), await gg(e.draw, a, r, i);
		}
	},
	image: {
		html({ display: e, value: t }) {
			return `<img src="${_g(t)}" alt="" style="display:block;width:100%;height:100%;object-fit:${Ex(e)}" />`;
		},
		async pdf(e, { display: t, value: n }, r) {
			let i = await Eg(n, e.signal, e.imageLoadTimeoutMs);
			if (!i) throw Error(R("core.image.loadFailedHint"));
			let a = await wg(i, e.signal, e.imageLoadTimeoutMs);
			await Og(e.draw, i, {
				height: a.naturalHeight,
				width: a.naturalWidth
			}, r, Ex(t));
		}
	},
	qrcode: {
		html({ display: e, value: t }, n) {
			let r = i_(l_(e, t));
			if (!r) throw Error(R("elements.qrcodeElement.invalidContent"));
			wx(e, n.width / r.size);
			let i = r.runs.map((e) => `M${e.x} ${e.y}h${e.width}v${e.height}h-${e.width}z`).join(""), { background: a, color: o } = l_(e, t), s = Math.max(0, Math.min(n.width, Number(e.borderWidth) || 0)) * r.size / n.width, c = s && e.borderColor ? `<rect x="${s / 2}" y="${s / 2}" width="${r.size - s}" height="${r.size - s}" fill="none" stroke="${_g(e.borderColor)}" stroke-width="${s}"/>` : "", l = Math.min(30, Math.max(10, Number(e.logoSize) || 20)), u = e.logo ? `<img src="${_g(e.logo)}" alt="" style="position:absolute;left:${(100 - l) / 2}%;top:${(100 - l) / 2}%;width:${l}%;height:${l}%;object-fit:contain"/>` : "", d = u ? `<rect x="${(100 - l) / 2}%" y="${(100 - l) / 2}%" width="${l}%" height="${l}%" fill="${_g(a)}"/>` : "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${r.size} ${r.size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${_g(a)}"/><path fill="${_g(o)}" d="${i}"/>${c}${d}</svg>${u}`;
		},
		async pdf(e, { display: t, value: n }, r) {
			let i = a_(l_(t, n), r);
			if (!i) throw Error(R("elements.qrcodeElement.invalidContent"));
			wx(t, i[0].height), e.draw.rect(r.x, r.y, r.width, r.height, { fill: t.background ?? "#ffffff" }), e.draw.fillRects(i, t.color ?? "#111111"), await u_(e, t, r);
		}
	}
};
function Ox(e, t, n, r, i) {
	let a = Sx(e, r.paddingMm), o = Math.min(i.right - n.x, n.width) - a.left - a.right, s = Math.min(i.bottom - n.y, n.height) - a.top - a.bottom, { height: c, width: l } = Cx(t, o, s), u = n.x + a.left, d = n.y + a.top;
	return r.align === "center" ? u += (o - l) / 2 : r.align === "right" && (u += o - l), r.vAlign === "middle" ? d += (s - c) / 2 : r.vAlign === "bottom" && (d += s - c), {
		height: c,
		width: l,
		x: u,
		y: d
	};
}
function kx(e, t, n, r, i, a, o) {
	if (a || !t.value) return "";
	let s = Ox(e, t.display, n, r, o);
	if (s.width <= 0 || s.height <= 0) throw Error(R("elements.tableElement.mediaDoesNotFit"));
	let c = Sx(e, 0);
	return `<div style="position:absolute;left:${(s.x - n.x - c.left) * i}px;top:${(s.y - n.y - c.top) * i}px;height:${s.height * i}px;width:${s.width * i}px;line-height:0;overflow:hidden">${Dx[t.display.type].html(t, s)}</div>`;
}
async function Ax(e, t, n, r, i) {
	if (!n.value) return;
	let a = Ox(t, n.display, r, i, {
		bottom: e.node.y + e.node.height,
		right: e.node.x + e.node.width
	});
	if (a.width <= 0 || a.height <= 0) throw Error(R("elements.tableElement.mediaDoesNotFit"));
	await Dx[n.display.type].pdf(e, n, a);
}
function jx(e) {
	let t = e.row;
	return e.kind === "body" ? t = e.sourceRowIndex : e.kind === "summary" && (t = 0), `${e.kind}:${t}:${e.col}`;
}
function Mx(e, t, n) {
	let r = R("elements.tableElement.cellRenderFailed", {
		cell: jx(e),
		message: Km(t)
	});
	n ? n(r) : console.warn(r);
}
function Nx(e, t, n) {
	return !t || t.width <= 0 || !hx(t.color) ? "none" : `${Math.max(.1, t.width) * n}px ${t.style} ${t.color}`;
}
function Px(e, t, n) {
	let r = U8(e, t), i = {
		borderBottom: Nx("bottom", t.edges.bottom, n),
		borderLeft: Nx("left", t.edges.left, n),
		borderRight: Nx("right", t.edges.right, n),
		borderTop: Nx("top", t.edges.top, n),
		boxSizing: "border-box",
		color: r.color,
		fontFamily: `"${r.fontFamily}", sans-serif`,
		fontSize: `${om(Math.max(2, r.fontSizePt)) * (n / tm)}px`,
		fontWeight: r.bold ? "700" : "400",
		lineHeight: String(q8),
		overflow: "hidden",
		padding: `${Math.max(0, r.paddingMm) * n}px`,
		textAlign: r.align,
		verticalAlign: r.vAlign,
		...v8(e.wrapMode, r.wrap)
	};
	return hx(r.background) && (i.background = r.background), r.wrap || (i.textOverflow = "ellipsis"), i;
}
function Fx(e, t) {
	return e === "header" ? "thead" : e === "summary" && !t ? "tfoot" : "tbody";
}
function Ix(e, t, n, r = tm, i, a = !1) {
	let o = n.widthMm > 0 ? n.widthMm : Math.max(.1, t.elementWidthMm), s = `<colgroup>${n.colWidthsMm.map((e) => `<col style="width:${(e / o * 100).toFixed(3)}%" />`).join("")}</colgroup>`, c = [], l = null, u = "", d = xx(n, {
		x: 0,
		y: 0
	});
	for (let o of n.rows) {
		o.kind !== l && (l !== null && c.push(`<${Fx(l, e.summary?.position === "top")}>${u}</${Fx(l, e.summary?.position === "top")}>`), l = o.kind, u = "");
		let n = o.cells.map((n) => {
			let i = (n.colSpan > 1 ? ` colspan="${n.colSpan}"` : "") + (n.rowSpan > 1 ? ` rowspan="${n.rowSpan}"` : ""), s = o.kind === "header" ? "th" : "td";
			return th(() => {
				let c = Px(e, n, r), l = _g(n.text), u = o.kind === "body" && !n.column.rowNumber && ((t.rows ?? e.rows)[n.sourceRowIndex]?.[n.col] ?? "") === "";
				if (t.settingsPreview === "wireframe" && o.kind === "body" && !u) l = n.column.bind ? _g(n.column.bind) : "•";
				else if (n.media && !n.blank && t.settingsPreview !== "wireframe") {
					c.position = "relative";
					let i = n.media;
					l = th(() => kx(n, i, d(n), U8(e, n), r, a, {
						bottom: t.elementHeightMm,
						right: t.elementWidthMm
					}), (e) => Mx(n, e, t.onWarning), () => "");
				}
				let f = n.media && !a ? ` data-print-resource-context="${jx(n)}"` : "", p = t.settingsPreview && u ? " data-settings-empty=\"true\"" : "";
				return `<${s}${i}${f}${p} style="${vg(c)}">${l}</${s}>`;
			}, (e) => Mx(n, e, t.onWarning), () => (n.blank = !0, n.text = "", `<${s}${i} style="padding:0mm;font-size:2pt"></${s}>`));
		}).join(""), s = o.kind === "body" && i !== void 0 && o.sourceRowIndex >= i, f = { height: `${(o.heightMm * r).toFixed(3)}px` };
		s && (f.opacity = "0.35");
		let p = t.settingsPreview ? ` data-settings-row="${o.kind}"` : "";
		u += `<tr${p} style="${vg(f)}">${n}</tr>`;
	}
	return l !== null && c.push(`<${Fx(l, e.summary?.position === "top")}>${u}</${Fx(l, e.summary?.position === "top")}>`), `<div style="width:100%;height:100%;overflow:hidden"><table style="${vg({
		background: hx(e.background) ? e.background : "transparent",
		borderCollapse: "collapse",
		borderSpacing: "0",
		boxSizing: "border-box",
		height: e.heightMode === "fixed" ? `calc(100% - ${(cx(e) * r).toFixed(3)}px)` : "auto",
		tableLayout: "fixed",
		width: "100%"
	})}">${s}${c.join("")}</table></div>`;
}
function Lx(e) {
	let t = e.rows ?? [], n = [], r = /* @__PURE__ */ new Set();
	function i(i) {
		let { col: a, colspan: o, row: s, rowspan: c } = i;
		if (![
			s,
			a,
			c,
			o
		].every(Number.isInteger) || s < 0 || a < 0 || c < 1 || o < 1 || s >= t.length || a >= e.columns.length) return;
		let l = Math.min(t.length, s + c), u = Math.min(e.columns.length, a + o);
		if (l - s !== 1 || u - a !== 1) {
			for (let e = s; e < l; e++) for (let t = a; t < u; t++) if (r.has(`${e}:${t}`)) return;
			n.push({
				col: a,
				colspan: u - a,
				row: s,
				rowspan: l - s
			});
			for (let e = s; e < l; e++) for (let t = a; t < u; t++) r.add(`${e}:${t}`);
		}
	}
	function a(n, r) {
		if (e.sourceRows) return $2(Y2({ item: e.sourceRows[n] }), `item.${r}`);
		let i = e.columns.findIndex((e) => !e.rowNumber && e.bind === r || e.title === r), a = i >= 0 ? i : Number(r);
		return t[n]?.[a];
	}
	for (let t of e.resolvedMerges ?? e.merges ?? []) i(t);
	if (e.resolvedMerges) return n;
	let o = ox(e.mergeRules);
	e.columns.forEach((t, n) => {
		t.mergeSame && o.push({
			columns: [n],
			fields: e.sourceRows && !t.rowNumber && t.bind ? [t.bind] : [],
			type: "fields"
		});
	});
	for (let e of o) for (let n of e.columns) {
		let o = 0;
		function s(r) {
			return e.fields?.length ? e.fields.map((e) => a(r, e)) : [t[r]?.[n]];
		}
		for (let e = 1; e <= t.length; e++) {
			let a = s(e - 1), c = e < t.length ? s(e) : [];
			(r.has(`${e - 1}:${n}`) || r.has(`${e}:${n}`) || a.length !== c.length || !a.every((e, t) => e !== "" && e != null && Object.is(e, c[t]))) && (i({
				col: n,
				colspan: 1,
				row: o,
				rowspan: e - o
			}), o = e);
		}
	}
	return n;
}
function Rx(e, t, n) {
	return e.flatMap((e) => {
		let r = Math.max(t, e.row), i = Math.min(t + n, e.row + e.rowspan);
		return i <= r ? [] : [{
			...e,
			row: r - t,
			rowspan: i - r
		}];
	});
}
var zx = .1;
function Bx(e) {
	return e.width > 0 ? e.width : 1;
}
function Vx(e, t) {
	let n = Array.isArray(e.columns) ? e.columns : [], r = n.map((e) => {
		let n = e.width > 0 ? e.width : 1;
		return e.widthMode === "fixed" ? n : e.widthMode === "percent" ? t * n / 100 : null;
	}), i = r.reduce((e, t) => e + (t ?? 0), 0), a = Math.max(0, t - i), o = n.reduce((e, t, n) => e + (r[n] === null ? Bx(t) : 0), 0) || 1;
	return n.map((e, t) => {
		let n = r[t], i = n === null ? a * (Bx(e) / o) : n;
		return (e.minWidthMm ?? 0) > 0 && (i = Math.max(i, e.minWidthMm)), (e.maxWidthMm ?? 0) > 0 && (i = Math.min(i, e.maxWidthMm)), Math.max(zx, i);
	});
}
function Hx(e, t) {
	return `${e}:${t}`;
}
function Ux(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = Lx({
		columns: e,
		merges: n,
		rows: t
	});
	for (let e of a) {
		r.set(Hx(e.row, e.col), {
			colspan: e.colspan,
			rowspan: e.rowspan
		});
		for (let t = e.row; t < e.row + e.rowspan; t++) for (let n = e.col; n < e.col + e.colspan; n++) (t !== e.row || n !== e.col) && i.add(Hx(t, n));
	}
	return {
		covered: i,
		spans: r
	};
}
function Wx(e, t, n) {
	if (e == null || e === "") return t?.nullText ?? n.nullText ?? "";
	let r = t?.format;
	return !r || r.type === "none" ? String(e) : Gx(e, r);
}
function Gx(e, t, n) {
	return t.type === "date" ? r4(e, t.type, [t.pattern || "yyyy-MM-dd"]) : M2(t.type) ? z2(e, t.type, K8(t.type, t), void 0, n) : r4(e, t.type);
}
function Kx(e, t, n) {
	let r = t?.format, i = r && M2(r.type) ? r : void 0;
	return n ? Gx(e, {
		maxFractionDigits: n.digits,
		minFractionDigits: n.digits,
		type: i?.type ?? "number",
		useGrouping: i?.useGrouping
	}, n.rounding ?? g2) : i ? Gx(e, i) : e.toDecimalPlaces(4, g2).toString();
}
function qx(e, t) {
	let n = Array.isArray(e.columns) ? e.columns : [], r = e.summary?.columns ?? {}, i = Object.values(r).some((e) => e.type !== "none");
	return n.map((e, n) => {
		let a = r[String(n)];
		return a?.type === "sum" ? Kx(S2(t.map((e) => e[n])), e, a.precision) : a?.type === "text" ? a.text ?? "" : n === 0 && !i ? R("elements.tableElement.summaryDefaultLabel") : "";
	});
}
function Jx(e) {
	let t = e.borders?.mode ?? "all";
	return t === "all" || t === "horizontal" ? e.borders.inner : null;
}
function Yx(e) {
	let t = e.borders?.mode ?? "all";
	return t === "all" || t === "vertical" ? e.borders.inner : null;
}
function Xx(e) {
	return e ?? null;
}
function Zx(e, t) {
	let n = Array.isArray(e.columns) ? e.columns : [], r = t.rows ?? (Array.isArray(e.rows) ? e.rows : []), i = (t.showHeader ?? e.headerVisible !== !1) && n.length > 0, a = t.showSummary ?? e.summary?.enabled === !0, o = a && e.summary?.position === "top", s = a && !o, c = Vx(e, t.elementWidthMm), l = c.reduce((e, t) => e + t, 0), u = i ? dx(e) : 0, d = a ? fx(e) : 0, f = ux(e, !1), p = e.headerRows?.length ? e.headerRows : [n.map((e) => e.title)], m = i ? p.length : 0, h = e.heightMode === "auto" ? r.length * f : Math.max(0, t.elementHeightMm - u - d - cx(e)), g = r.length > 0 ? h / r.length : h, _ = [], v = [], y = [];
	for (let e = 0; e < m; e++) _.push("header"), v.push(u / m), y.push(-1);
	o && (_.push("summary"), v.push(d), y.push(-1)), r.forEach((t, n) => {
		_.push("body"), v.push(Math.max(.5, g)), y.push(n + (e.rowOffset ?? 0));
	}), s && (_.push("summary"), v.push(d), y.push(-1));
	let b = Ux(n.map((e) => ({
		...e,
		mergeSame: !1
	})), r, Lx({
		...e,
		rows: r
	})), x = Ux(n.map((e) => ({
		...e,
		mergeSame: !1
	})), p, e.headerMerges), S = a ? e.summary?.values ?? qx(e, r) : [], C = _.length, w = n.length, T = _.map((i, a) => {
		let s = [];
		for (let c = 0; c < w; c++) {
			let l = n[c], u = a - m - +!!o, d;
			i === "body" ? d = b.spans.get(Hx(u, c)) : i === "header" && (d = x.spans.get(Hx(a, c)));
			let f = d?.rowspan ?? 1, h = d?.colspan ?? 1, g = a + f - 1, v = c + h - 1;
			if (i === "body" && b.covered.has(Hx(u, c)) || i === "header" && x.covered.has(Hx(a, c))) continue;
			let T;
			i === "summary" ? T = {
				...e.summary?.style,
				...Object.fromEntries(Object.entries(e.summary?.columns[String(c)]?.style ?? {}).filter(([, e]) => e !== void 0))
			} : i === "body" && (T = e.cellOverrides?.[Hx(y[a], c)]);
			let E = {
				col: c,
				colSpan: h,
				column: l,
				edges: c5(e, _, a, g, c, v, C, w),
				kind: i,
				override: T,
				row: a,
				rowSpan: f,
				sourceRowIndex: y[a],
				text: ""
			};
			E.blank = e.blankCells?.includes(jx(E)), E.blank || (E.text = th(() => {
				if (i === "header") return String(p[a]?.[c] ?? "");
				if (i === "summary") return String(S[c] ?? "");
				let t = r[u]?.[c];
				return e.heightFill?.message && u === e.heightFill.bodyRow ? String(t ?? "") : l.display && !l.rowNumber ? (E.media = {
					display: l.display,
					value: String(t ?? "")
				}, "") : Wx(t, l, e);
			}, (e) => Mx(E, e, t.onWarning), () => (E.blank = !0, ""))), s.push(E);
		}
		return {
			cells: s,
			heightMm: v[a],
			kind: i,
			sourceRowIndex: y[a]
		};
	});
	n.some((e) => e.headerStyle?.borders || e.bodyStyle?.borders) && o5(T);
	let E = {
		colWidthsMm: c.map((e) => B(e, 3)),
		heightMm: B(v.reduce((e, t) => e + t, 0) + cx(e), 3),
		rows: T,
		widthMm: B(l, 3)
	};
	if (e5(e, E), e.heightMode === "auto" && n.some((e) => e.display)) {
		for (let t of E.rows) for (let n of t.cells) {
			if (!n.media || n.blank) continue;
			let t = E.rows.slice(n.row, n.row + n.rowSpan), r = t.reduce((e, t) => e + t.heightMm, 0), i = $x(e, E, n), a = Math.max(0, i - r) / t.length;
			for (let e of t) e.heightMm += a;
		}
		E.heightMm = B(E.rows.reduce((e, t) => e + t.heightMm, 0) + cx(e), 3);
	}
	return E;
}
function Qx(e, t) {
	let n = Zx(e, t);
	r5(e, t, n), t.maxCellHeightMm !== void 0 && (e.mediaRowLimitMm === void 0 || n.heightMm > t.maxCellHeightMm) && t5(e, t, n);
	let r = e.heightFill;
	if (e.heightMode === "auto" && r) {
		let i = n.rows.filter((e) => e.kind === "body")[r.bodyRow], a = r.minHeightMm - n.heightMm;
		i && a > 0 && (i.heightMm += a, n.heightMm = r.minHeightMm, r5(e, t, n));
	}
	return n;
}
function $x(e, t, n) {
	if (!n.media) return 0;
	let r = Sx(n, U8(e, n).paddingMm), i = t.colWidthsMm.slice(n.col, n.col + n.colSpan).reduce((e, t) => e + t, 0), a = e.mediaRowLimitMm ?? 1e400;
	return Cx(n.media.display, i - r.left - r.right, a - r.top - r.bottom).height + r.top + r.bottom;
}
function e5(e, t) {
	for (let n of t.rows) n.cells.some((e) => e.blank) && (n.heightMm = Math.max(.5, ...n.cells.map((n) => {
		if (n.blank) return .5;
		let r = U8(e, n);
		return n.media ? $x(e, t, n) : am(r.fontSizePt) * q8 + r.paddingMm * 2;
	})));
	t.heightMm = B(t.rows.reduce((e, t) => e + t.heightMm, 0) + cx(e), 3);
}
function t5(e, t, n) {
	let r = t.maxCellHeightMm;
	for (let i of [
		"body",
		"header",
		"summary"
	]) {
		let a = n.rows.filter((e) => e.kind !== i).reduce((t, n) => {
			let r = ux(e, !1);
			return n.kind === "header" ? r = dx(e) / Math.max(1, e.headerRows?.length ?? 1) : n.kind === "summary" && (r = fx(e)), t + Math.min(n.heightMm, r);
		}, 0), o = Math.max(0, r - a - cx(e)), s = !1;
		for (let r of n.rows.filter((e) => e.kind === i)) for (let i of r.cells) {
			if (i.blank || !i.text && !i.media) continue;
			let r = n5(e, t, n, i);
			(!Number.isFinite(r) || r > o + .001) && (Mx(i, Error(R("elements.tableElement.cellTooTall")), t.onWarning), i.blank = !0, i.text = "", delete i.media, s = !0);
		}
		s && (e5(e, n), r5(e, t, n));
	}
}
function n5(e, t, n, r) {
	let i = U8(e, r);
	if (r.media) return $x(e, n, r);
	if (typeof document > "u" || !document.body) return am(i.fontSizePt) * q8 + i.paddingMm * 2;
	let a = n.colWidthsMm.slice(r.col, r.col + r.colSpan), o = {
		colWidthsMm: a,
		heightMm: am(i.fontSizePt) * q8 + i.paddingMm * 2,
		rows: [{
			cells: [{
				...r,
				col: 0,
				row: 0,
				rowSpan: 1
			}],
			heightMm: .5,
			kind: r.kind,
			sourceRowIndex: r.sourceRowIndex
		}],
		widthMm: a.reduce((e, t) => e + t, 0)
	};
	return r5(e, {
		...t,
		elementWidthMm: o.widthMm
	}, o), o.heightMm;
}
function r5(e, t, n) {
	if (typeof document > "u" || !document.body) return;
	let r = document.createElement("div");
	r.style.cssText = `position:fixed;left:-100000px;top:0;visibility:hidden;width:${t.elementWidthMm * tm}px;height:${t.elementHeightMm * tm}px`, r.innerHTML = Ix(e, t, n, tm, void 0, !0), document.body.appendChild(r);
	try {
		let e = r.querySelector("table");
		if (!e) throw Error("Table layout did not produce a table");
		let t = e.getBoundingClientRect().height / tm;
		if (t <= 0) return;
		Array.from(e.rows).forEach((e, t) => {
			n.rows[t].heightMm = e.getBoundingClientRect().height / tm;
		}), n.heightMm = Math.ceil(t * 1e3) / 1e3;
	} finally {
		r.remove();
	}
}
function i5(e, t) {
	let { column: n, kind: r, row: i, rowSpan: a } = e, o = r === "header" ? n.headerStyle?.borders : n.bodyStyle?.borders;
	if (r === "summary" || !o) return;
	let s = o.mode === "all" || o.mode === "horizontal" ? o.inner : null;
	return {
		bottom: t[i + a]?.kind === r ? s : o.bottom ?? o.outer,
		left: o.left ?? o.outer,
		right: o.right ?? o.outer,
		top: t[i - 1]?.kind === r ? s : o.top ?? o.outer
	};
}
function a5(e) {
	return e && hx(e.color) ? e.width : 0;
}
function o5(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) for (let r of n.cells) {
		let n = i5(r, e);
		for (let e of [
			"bottom",
			"left",
			"right",
			"top"
		]) {
			let i = e === "top" || e === "bottom", a;
			a = i ? `h:${e === "top" ? r.row : r.row + r.rowSpan}` : `v:${e === "left" ? r.col : r.col + r.colSpan}`;
			let o = i ? r.col : r.row, s = {
				cell: r,
				custom: n !== void 0,
				end: o + (i ? r.colSpan : r.rowSpan),
				side: e,
				start: o,
				style: n ? n[e] : r.edges[e]
			}, c = t.get(a);
			c ? c.push(s) : t.set(a, [s]);
		}
	}
	for (let e of t.values()) {
		if (!e.some((e) => e.custom)) continue;
		e.sort((e, t) => e.start - t.start);
		let t = 0;
		for (; t < e.length;) {
			let n = t, r = e[t].end, i;
			do {
				let n = e[t++];
				r = Math.max(r, n.end), n.custom && (!i || a5(n.style) > a5(i.style)) && (i = n);
			} while (t < e.length && e[t].start < r);
			if (i) for (let r = n; r < t; r++) {
				let { cell: t, side: n } = e[r];
				t.edges[n] = i.style;
			}
		}
	}
}
function s5(e, t, n, r) {
	return e.mode === "threeLine" ? null : n ? Xx(e[t] ?? e.outer) : Yx(r);
}
function c5(e, t, n, r, i, a, o, s) {
	let c = t[n], l = c === "header" ? e.headerBorders : void 0, u = c === "summary" ? e.summary.borders : l;
	if (u) {
		let l = {
			...e,
			borders: u
		}, d = n === 0 || t[n - 1] !== c, f = r === o - 1 || t[r + 1] !== c, p = u.outer;
		return {
			bottom: f ? Xx(u.bottom ?? p) : Jx(l),
			left: s5(u, "left", i === 0, l),
			right: s5(u, "right", a === s - 1, l),
			top: d ? Xx(u.top ?? p) : Jx(l)
		};
	}
	let d = e.borders, f = d?.outer, p = d?.headerBottom ?? (d.mode === "threeLine" ? d.inner : void 0), m = t[r], h;
	h = n === 0 ? Xx(d.top ?? f) : t[n - 1] === "header" && t[n] !== "header" ? Xx(p ?? Jx(e)) : Jx(e);
	let g;
	g = r === o - 1 ? Xx(d.bottom ?? f) : m === "header" && t[r + 1] !== "header" ? Xx(p ?? Jx(e)) : Jx(e);
	let _ = s5(d, "left", i === 0, e), v = s5(d, "right", a === s - 1, e), y = t[n - 1], b;
	y === "header" ? b = e.headerBorders : y === "summary" && (b = e.summary.borders);
	let x = t[r + 1] === "summary" ? e.summary.borders : void 0;
	return b && (h = Xx(b.bottom ?? b.outer)), x && (g = Xx(x.top ?? x.outer)), {
		bottom: g,
		left: _,
		right: v,
		top: h
	};
}
function l5(e, t) {
	return Array.from({ length: Math.max(0, e) }, () => Array.from({ length: t }, () => ""));
}
var u5 = .01;
function* d5(e, t, n = t, r, i = 120, a, o = !1) {
	if (e.heightMode !== "auto" || e.pagination?.crossPage === !1) return null;
	let s = Array.isArray(e.rows) ? e.rows : [], c = Array.isArray(e.columns) ? e.columns : [], l = e.summary?.enabled === !0, u = c.some((e) => e.display && !e.rowNumber), d = u && e.pagination.fillEmptyRows ? Zx({
		...e,
		headerVisible: !1,
		merges: [],
		resolvedMerges: [],
		rows: [c.map(() => "")],
		summary: {
			...e.summary,
			enabled: !1
		}
	}, {
		elementHeightMm: 0,
		elementWidthMm: i
	}).rows[0].heightMm : ux(e), f = Lx(e), p = {
		elementHeightMm: 0,
		elementWidthMm: i,
		onWarning: a
	}, m = [], h = 0, g = 0, _ = o && !l && !e.heightFill && !e.blankCells?.length && f.length === 0 ? 64 : Math.max(s.length, 1), v = 0;
	do {
		let t = Qx(_ >= s.length ? e : {
			...e,
			resolvedMerges: [],
			rowOffset: (e.rowOffset ?? 0) + v,
			rows: s.slice(v, v + _),
			sourceRows: void 0
		}, p), n = 0;
		for (let e of t.rows) e.kind === "body" ? m.push(e.heightMm) : e.kind === "header" ? n += e.heightMm : e.kind === "summary" && (g = e.heightMm);
		h = Math.max(h, n), v += _, yield;
	} while (v < s.length);
	function y(e, t) {
		return m.slice(e, e + t).reduce((e, t) => e + t, 0);
	}
	let b = cx(e), x = Math.max(0, Math.trunc(e.pagination?.fixedRows === !0 ? e.pagination.rowsPerPage ?? 0 : 0));
	function S(e) {
		return (r?.(e) ?? (e === 0 ? t : n)) + u5;
	}
	function C(t, n, r, o, p, m) {
		let _ = e.pagination?.fillEmptyRows === !0 && p > t.length ? p - t.length : 0, v = _ > 0 ? [...t, ...l5(_, c.length)] : t, x = e.headerVisible !== !1 && (n || e.pagination?.repeatHeader !== !1), S = l && (e.summary?.scope === "eachPage" || r), C = x ? h : 0, w = m !== void 0 && u ? Math.max(0, m - C - (S ? g : 0) - b - .1) : void 0, T = {
			...e,
			headerVisible: x,
			mediaRowLimitMm: w,
			resolvedMerges: Rx(f, o, v.length),
			rowOffset: (e.rowOffset ?? 0) + o,
			rows: v,
			summary: {
				...e.summary,
				enabled: S,
				values: e.summary?.values ?? qx(e, e.summary.scope === "eachPage" ? t : s)
			}
		}, E = Qx(T, {
			elementHeightMm: 0,
			elementWidthMm: i,
			maxCellHeightMm: m,
			onWarning: a
		});
		return T.blankCells = [.../* @__PURE__ */ new Set([...e.blankCells ?? [], ...E.rows.flatMap((e) => e.cells.filter((e) => e.blank).map(jx))])], {
			blankCells: T.blankCells,
			heightMm: Math.max(E.heightMm, m !== void 0 || f.length > 0 && u ? E.heightMm : B(C + y(o, t.length) + Math.max(0, v.length - t.length) * d + (S ? g : 0) + b, 3)),
			mediaRowLimitMm: w,
			rows: v,
			showHeader: x,
			showSummary: S,
			startRow: o
		};
	}
	let w = [], T = 0;
	do {
		let t = w.length === 0, n = S(w.length), r = T === 0, i = (e.headerVisible !== !1 && (r || e.pagination?.repeatHeader !== !1) ? h : 0) + b, a = l && (e.summary.scope === "eachPage" || y(T, s.length - T) + i + g <= n), o = n - i - (a ? g : 0), c = 0, f = 0;
		for (; T + c < s.length;) {
			let e = m[T + c];
			if (f + e > o) break;
			f += e, c++;
		}
		if (e.pagination?.fillEmptyRows && (c += Math.max(0, Math.floor((o - f) / d))), t && c < 1 && s.length > T && S(1) > n) {
			w.push({
				heightMm: 0,
				rows: [],
				showHeader: !1,
				showSummary: !1,
				startRow: 0
			});
			continue;
		}
		let p = Math.max(1, c), _ = Math.max(0, x > 0 ? Math.min(x, p) : p);
		l && e.summary.scope === "lastPage" && s.length - T <= _ && !a && _ > 1 && s.length - T > 1 && (_ = Math.min(_ - 1, s.length - T - 1));
		let v = Math.min(s.length, T + _), E = v >= s.length && (!l || e.summary.scope === "eachPage" || y(T, v - T) + i + g <= n), D = C(s.slice(T, v), r, E, T, _);
		for (; D.heightMm > n && v - T > 1;) v--, _ = v - T, E = !1, D = C(s.slice(T, v), r, !1, T, _);
		if (!Number.isFinite(D.heightMm) || D.heightMm > n) {
			if (u && t && S(1) > n) {
				w.push({
					heightMm: 0,
					rows: [],
					showHeader: !1,
					showSummary: !1,
					startRow: 0
				});
				continue;
			}
			if (u && v === s.length && l && i + g < n && (E = !0), D = C(s.slice(T, v), r, E, T, _, n), !Number.isFinite(D.heightMm) || D.heightMm > n) throw new Wm(R("elements.tableElement.paginationFailed"), { code: "render.pagination-failed" });
		}
		if (w.push(D), T = v, yield, T >= s.length && !E) {
			let e = S(w.length), t = C([], !1, !0, T, 0, e);
			if (!Number.isFinite(t.heightMm) || t.heightMm > e) throw new Wm(R("elements.tableElement.paginationFailed"), { code: "render.pagination-failed" });
			w.push(t);
		}
	} while (T < s.length);
	return w.length === 1 && w[0].rows.length === s.length && w[0].mediaRowLimitMm === void 0 && !w[0].blankCells?.length ? null : w;
}
function f5(e) {
	return `${(e.overflow.scope === "remaining" ? e.overflow.threshold : 0) + (e.rowOffset ?? 0)}:0`;
}
function p5(e) {
	let t = V8(e, e.columns[0]), n = e.overflow.scope === "remaining" ? e.cellOverrides?.[f5(e)] : void 0;
	return {
		align: n?.align ?? t.align,
		vAlign: n?.vAlign ?? t.vAlign
	};
}
function m5(e) {
	let t = e.overflow, n = t.scope === "remaining" ? { ...e.cellOverrides } : {}, r = f5(e);
	return (t.messageAlign || t.messageVAlign) && (n[r] = {
		...n[r],
		align: t.messageAlign || n[r]?.align,
		vAlign: t.messageVAlign || n[r]?.vAlign
	}), n;
}
function h5({ node: e, page: t, warnings: n }) {
	let r = sx(e.props), i = r.overflow;
	if (!i.enabled) return null;
	let a = N6(t), o = a.y + a.height - e.y, s = Math.min(r.rows.length, i.threshold);
	if ((r.columns.some((e) => e.display) ? Qx({
		...r,
		heightMode: "auto",
		rows: r.rows.slice(0, s)
	}, {
		elementHeightMm: e.height,
		elementWidthMm: e.width
	}).heightMm : px(r, s)) > o && n.add(R("elements.tableElement.overflowCapacityWarning")), r.rows.length <= i.threshold) return null;
	let c = i.scope === "remaining" ? i.threshold : 0, l = ix(r.summary, qx(r, r.rows)), u = i.scope === "remaining" ? r.rows.slice(0, i.threshold) : [], d = r.boxHeightMm ?? e.height, f = m5(r), p = {
		...r,
		cellOverrides: f,
		heightFill: {
			bodyRow: u.length,
			message: !0,
			minHeightMm: d
		},
		heightMode: "auto",
		mergeRules: [],
		merges: [...Rx(Lx(r), 0, u.length), {
			col: 0,
			colspan: r.columns.length,
			row: u.length,
			rowspan: 1
		}],
		overflow: {
			...i,
			enabled: !1
		},
		pagination: {
			...r.pagination,
			crossPage: !1,
			fillEmptyRows: !1
		},
		resolvedMerges: void 0,
		rows: [...u, r.columns.map((e, t) => t === 0 ? i.message : "")],
		sourceRows: void 0,
		summary: l
	}, m = Qx(p, {
		elementHeightMm: e.height,
		elementWidthMm: e.width
	}).heightMm;
	return m > Math.min(o, d) + .001 && n.add(R("elements.tableElement.overflowCapacityWarning")), {
		continuation: {
			elementId: i.elementId,
			prepare(t) {
				if (t.type !== e.type) throw new Wm(R("core.overflow.invalidTarget"), { code: "overflow.invalid-target" });
				let n = sx(t.props), a = Lx(r), o = r.rows.slice(c).map((e) => [...e]);
				for (let e of a) e.row < c && e.row + e.rowspan > c && o.length > 0 && (o[0][e.col] = r.rows[e.row]?.[e.col] ?? "");
				return {
					...t,
					bindings: void 0,
					props: {
						...n,
						cellOverrides: r.cellOverrides,
						columns: r.columns.map((e, t) => ({
							...e,
							width: n.columns[t]?.width ?? e.width,
							widthMode: n.columns[t]?.widthMode ?? e.widthMode
						})),
						headerMerges: r.headerMerges,
						headerRows: r.headerRows,
						heightFill: void 0,
						heightMode: "auto",
						mergeRules: [],
						merges: Rx(a, c, o.length),
						overflow: {
							...i,
							enabled: !1
						},
						pagination: {
							...n.pagination,
							crossPage: !0
						},
						resolvedMerges: void 0,
						rowOffset: c,
						rows: o,
						sourceRows: void 0,
						summary: {
							...n.summary,
							columns: r.summary.columns
						}
					}
				};
			},
			templateId: i.templateId
		},
		node: {
			...e,
			height: m,
			props: p
		}
	};
}
function g5(e) {
	let t = /* @__PURE__ */ new Set();
	return function(n, r, i, a, o, s) {
		!r || r.width <= 0 || !hx(r.color) || t.has(n) || (t.add(n), e.line(i, a, o, s, {
			color: r.color,
			dashMm: mx(r.style),
			widthMm: r.width
		}));
	};
}
function _5(e, t, n) {
	let r = t.col + t.colSpan, i = t.row + t.rowSpan, a = n.x + n.width, o = n.y + n.height;
	e(`h:${t.row}:${t.col}-${r}`, t.edges.top, n.x, n.y, a, n.y), e(`h:${i}:${t.col}-${r}`, t.edges.bottom, n.x, o, a, o), e(`v:${t.col}:${t.row}-${i}`, t.edges.left, n.x, n.y, n.x, o), e(`v:${r}:${t.row}-${i}`, t.edges.right, a, n.y, a, o);
}
async function v5(e, t) {
	let { draw: n, node: r } = e, i = Qx(t, {
		elementHeightMm: r.height,
		elementWidthMm: r.width,
		onWarning: e.onWarning
	});
	hx(t.background) && n.rect(r.x, r.y, i.widthMm, i.heightMm, { fill: t.background });
	let a = xx(i, r), o = i.rows.flatMap((e) => e.cells), s = g5(n);
	for (let e of o) {
		let { background: r } = U8(t, e);
		if (hx(r)) {
			let t = a(e);
			n.rect(t.x, t.y, t.width, t.height, { fill: r });
		}
	}
	for (let e of o) _5(s, e, a(e));
	for (let r of o) if (e.signal?.throwIfAborted(), !(r.blank || !r.text && !r.media)) try {
		let i = U8(t, r);
		if (r.media) {
			await Ax(e, r, r.media, a(r), i);
			continue;
		}
		await n.text({
			...a(r),
			align: i.align,
			color: i.color,
			fontFamily: i.fontFamily,
			fontSizePt: i.fontSizePt,
			fontWeight: i.bold ? "700" : "400",
			letterSpacingPt: 0,
			lineHeight: q8,
			paddingMm: i.paddingMm,
			singleLine: !i.wrap,
			text: r.text,
			verticalAlign: i.vAlign,
			wrapMode: t.wrapMode
		});
	} catch (t) {
		e.signal?.throwIfAborted(), Mx(r, t, e.onWarning);
	}
}
function y5(e) {
	let t = g4(e, h4);
	return {
		...t,
		blankCells: void 0,
		heightFill: void 0,
		heightMode: "auto",
		resolvedMerges: void 0,
		rowOffset: 0,
		sourceRows: void 0,
		summary: {
			...t.summary,
			values: void 0
		}
	};
}
function b5(e) {
	let t = g4(e, h4), n = [t.columns.map(() => "")], r = Lx({
		...t,
		resolvedMerges: void 0,
		rows: n,
		sourceRows: void 0
	});
	return {
		...t,
		blankCells: t.blankCells?.filter((e) => !e.startsWith("body:") || e.startsWith("body:0:")),
		cellOverrides: t.cellOverrides && Object.fromEntries(Object.entries(t.cellOverrides).filter(([e]) => e.startsWith("0:"))),
		columns: t.columns.map((e) => ({
			...e,
			nullText: ""
		})),
		heightFill: void 0,
		heightMode: "auto",
		nullText: "",
		resolvedMerges: r,
		rowOffset: 0,
		rows: n,
		sourceRows: void 0,
		summary: {
			...t.summary,
			values: qx(t, []).map((e, n) => t.summary.columns[String(n)]?.type === "sum" ? "" : e)
		}
	};
}
function x5(e, t) {
	let n = Qx(e, {
		elementHeightMm: 0,
		elementWidthMm: t
	});
	return {
		baseHeightMm: n.heightMm,
		rowHeightMm: e.columns.some((e) => e.display) ? n.rows.find((e) => e.kind === "body")?.heightMm ?? ux(e) : ux(e)
	};
}
function S5({ baseHeightMm: e, rowHeightMm: t }, n, r) {
	let i = Math.floor((n - e + 1e-6) / t);
	return Math.max(1, Math.min(r, 1 + i));
}
function C5(e, t) {
	let n = N6(e);
	return n.y + n.height - t;
}
function w5(e) {
	return e.heightMode === "auto" && e.pagination.crossPage && e.pagination.fillEmptyRows && e.pagination.fixedRows === !0;
}
function T5(e, t, n = tm) {
	return Ix(e, t, Qx(e, t), n);
}
function E5(e, t) {
	let n = {
		...e.props,
		...t
	}, r = n.summary;
	if (Z2(r)) {
		let { values: e, ...t } = r;
		n.summary = t;
	}
	return { props: n };
}
var D5 = {
	get(e) {
		return e.props;
	},
	set(e, t) {
		if (!Z2(t)) throw Error("Table properties must be an object");
		return E5(e, t);
	}
}, O5 = {
	get(e) {
		return e.props;
	},
	set(e, t) {
		if (!Z2(t)) throw Error("Table properties must be an object");
		return E5(e, t);
	}
}, k5 = {
	get(e) {
		return e.props.headerBold == null ? "inherit" : e.props.headerBold ? "bold" : "normal";
	},
	set(e, t) {
		let n;
		return t !== "inherit" && (n = t === "bold"), { props: {
			...e.props,
			headerBold: n
		} };
	}
}, A5 = {
	id: "table-appearance",
	get title() {
		return R("elements.tableElement.tableStyleTab");
	}
}, j5 = [
	{
		advanced: !0,
		fields: [
			{
				key: "overflow.enabled",
				get label() {
					return R("elements.tableElement.overflowEnabled");
				},
				type: "boolean"
			},
			{
				key: "overflow.threshold",
				get label() {
					return R("elements.tableElement.overflowThreshold");
				},
				min: 1,
				showIf: (e) => $(e).overflow.enabled,
				step: 1,
				type: "number"
			},
			{
				key: "overflow.message",
				get label() {
					return R("elements.tableElement.overflowMessage");
				},
				showIf: (e) => $(e).overflow.enabled,
				type: "string"
			},
			{
				iconChoiceInheritance: {
					getEffectiveValue(e) {
						return p5($(e.props)).align;
					},
					get label() {
						return R("elements.tableElement.followBodyAlignmentOption");
					},
					value: ""
				},
				key: "overflow.messageAlign",
				get label() {
					return R("elements.tableElement.overflowMessageAlign");
				},
				get options() {
					return L8();
				},
				showIf: (e) => $(e).overflow.enabled,
				type: "iconChoice"
			},
			{
				iconChoiceInheritance: {
					getEffectiveValue(e) {
						return p5($(e.props)).vAlign;
					},
					get label() {
						return R("elements.tableElement.followBodyAlignmentOption");
					},
					value: ""
				},
				key: "overflow.messageVAlign",
				get label() {
					return R("elements.tableElement.overflowMessageVAlign");
				},
				get options() {
					return R8();
				},
				showIf: (e) => $(e).overflow.enabled,
				type: "iconChoice"
			},
			{
				key: "overflow.scope",
				get label() {
					return R("elements.tableElement.overflowScope");
				},
				options: [{
					get label() {
						return R("elements.tableElement.overflowAll");
					},
					value: "all"
				}, {
					get label() {
						return R("elements.tableElement.overflowRemaining");
					},
					value: "remaining"
				}],
				showIf: (e) => $(e).overflow.enabled,
				type: "select"
			},
			{
				key: "overflow",
				get label() {
					return R("elements.tableElement.overflowLayout");
				},
				showIf: (e) => $(e).overflow.enabled,
				type: "tableContinuationLayout"
			}
		],
		hint(e) {
			let t = $(e.props);
			if (!t.overflow.enabled) return R("elements.tableElement.overflowIntroHint");
			let n = [
				R("elements.tableElement.overflowHomeHint"),
				R(t.overflow.scope === "remaining" ? "elements.tableElement.overflowRemainingHint" : "elements.tableElement.overflowAllHint", { count: t.overflow.threshold }),
				R("elements.tableElement.overflowLayoutHint")
			];
			return t.heightMode === "auto" ? t.pagination.crossPage && n.push(R("elements.tableElement.overflowPaginationHint")) : n.push(R("elements.tableElement.overflowFixedHeightHint")), n.push(R("elements.tableElement.overflowRecommendedHint")), n.join("\n");
		},
		get tab() {
			return R("elements.tableElement.printTab");
		},
		get title() {
			return R("elements.tableElement.overflowSection");
		},
		workspace: {
			group: "print",
			region: "table"
		}
	},
	{
		advanced: !0,
		fields: [{
			key: "heightMode",
			get label() {
				return R("elements.tableElement.heightModeLabel");
			},
			options: [{
				get label() {
					return R("elements.tableElement.autoOption");
				},
				value: "auto"
			}, {
				get label() {
					return R("elements.tableElement.fixedOption");
				},
				value: "fixed"
			}],
			type: "select"
		}, {
			key: "minRowHeightMm",
			get label() {
				return R("elements.tableElement.minRowHeightLabel");
			},
			max: 60,
			min: 0,
			showIf: (e) => e.heightMode === "auto",
			step: .5,
			type: "number",
			get unit() {
				return R("elements.tableElement.distanceUnit");
			}
		}],
		panel: { primary: ["heightMode", "minRowHeightMm"] },
		get tab() {
			return R("elements.tableElement.tableStyleTab");
		},
		get title() {
			return R("elements.tableElement.basicSection");
		},
		workspace: {
			group: "structure",
			id: "size",
			region: "body"
		}
	},
	{
		advanced: !0,
		fields: [{
			key: "nullText",
			get label() {
				return R("elements.tableElement.nullTextLabel");
			},
			placeholder: R("elements.tableElement.nullTextPlaceholder"),
			type: "string"
		}],
		get tab() {
			return R("elements.tableElement.settingsBasicTab");
		},
		get title() {
			return R("elements.tableElement.emptyValueSection");
		},
		get workspace() {
			let e = R("designer.tableWorkspace.emptyWord");
			return {
				choices: {
					key: "nullText",
					options: [
						{
							label: R("designer.tableWorkspace.keepEmpty"),
							value: ""
						},
						{
							label: R("designer.tableWorkspace.showPlaceholder", { placeholder: "-" }),
							value: "-"
						},
						{
							label: R("designer.tableWorkspace.showPlaceholder", { placeholder: e }),
							value: e
						}
					]
				},
				group: "basic",
				id: "empty",
				region: "empty"
			};
		}
	},
	{
		advanced: !0,
		fields: [{
			controlProps: { tableMode: "structure" },
			key: "columns",
			label: "",
			stacked: !0,
			type: "table",
			value: D5
		}, {
			key: "headerVisible",
			get label() {
				return R("elements.tableElement.showHeaderLabel");
			},
			showIf: () => !1,
			type: "boolean"
		}],
		get tab() {
			return R("elements.tableElement.columnsTab");
		},
		get title() {
			return R("elements.tableElement.columnsLabel");
		},
		workspace: {
			group: "structure",
			id: "columns",
			region: "table"
		}
	},
	{
		advanced: !0,
		fields: [{
			controlProps: { tableMode: "mergeRules" },
			key: "mergeRules",
			label: "",
			stacked: !0,
			type: "table",
			value: D5
		}],
		get tab() {
			return R("elements.tableElement.columnsTab");
		},
		get title() {
			return R("elements.tableElement.mergeRulesLabel");
		},
		workspace: {
			group: "structure",
			region: "body"
		}
	},
	{
		advanced: !0,
		fields: [{
			key: "headerHeightMode",
			get label() {
				return R("elements.tableElement.headerHeightModeLabel");
			},
			options: [{
				label: R("elements.tableElement.autoOption"),
				value: "auto"
			}, {
				label: R("elements.tableElement.fixedOption"),
				value: "fixed"
			}],
			showIf: (e) => e.headerVisible !== !1,
			type: "select",
			value: {
				get(e) {
					return e.props.headerHeightMode ?? "auto";
				},
				set(e, t) {
					return { props: {
						...e.props,
						headerHeightMode: t
					} };
				}
			}
		}, {
			key: "headerHeightMm",
			get label() {
				return R("elements.tableElement.headerHeightLabel");
			},
			max: 60,
			min: 1,
			showIf: (e) => e.headerVisible !== !1 && e.headerHeightMode === "fixed",
			step: .5,
			type: "number",
			get unit() {
				return R("elements.tableElement.distanceUnit");
			}
		}],
		get tab() {
			return R("elements.tableElement.headerTab");
		},
		get title() {
			return R("elements.tableElement.headerHeightSection");
		},
		workspace: {
			group: "structure",
			id: "header-height",
			region: "header"
		}
	},
	{
		advanced: !0,
		fields: [
			{
				key: "headerBackground",
				get label() {
					return R("elements.tableElement.headerBackgroundLabel");
				},
				showIf: (e) => e.headerVisible !== !1,
				type: "color"
			},
			{
				controlProps: {
					fallbackKey: "fontFamily",
					kind: "font"
				},
				key: "headerFontFamily",
				get label() {
					return R("elements.tableElement.fontFamilyLabel");
				},
				options: y8,
				showIf: (e) => e.headerVisible !== !1,
				type: "tableInheritedStyle"
			},
			{
				controlProps: {
					fallbackKey: "fontSize",
					kind: "number"
				},
				key: "headerFontSize",
				get label() {
					return R("elements.tableElement.fontSizeLabel");
				},
				max: 60,
				min: 4,
				numberPresets: xg,
				showIf: (e) => e.headerVisible !== !1,
				step: .5,
				type: "tableInheritedStyle",
				get unit() {
					return R("elements.tableElement.fontSizeUnit");
				}
			},
			{
				key: "headerBold",
				get label() {
					return R("elements.tableElement.headerBoldLabel");
				},
				options: [
					{
						get label() {
							return R("elements.tableElement.headerFollowColumnOption");
						},
						value: "inherit"
					},
					{
						get label() {
							return R("elements.tableElement.headerBoldLabel");
						},
						value: "bold"
					},
					{
						get label() {
							return R("elements.tableElement.headerNormalOption");
						},
						value: "normal"
					}
				],
				showIf: (e) => e.headerVisible !== !1,
				type: "select",
				value: k5
			},
			{
				key: "headerColor",
				get label() {
					return R("elements.tableElement.headerTextColorLabel");
				},
				showIf: (e) => e.headerVisible !== !1,
				type: "color"
			}
		],
		get tab() {
			return R("elements.tableElement.headerTab");
		},
		get title() {
			return R("elements.tableElement.headerTextStyleSection");
		},
		workspace: {
			group: "appearance",
			region: "header"
		}
	},
	{
		advanced: !0,
		fields: [
			{
				iconChoiceInheritance: {
					getEffectiveValue(e) {
						let t = {
							...$(e.props),
							headerAlign: ""
						}, n = new Set(t.columns.map((e) => B8(t, e).align));
						return n.size === 1 ? n.values().next().value : void 0;
					},
					get label() {
						return R("elements.tableElement.headerFollowColumnOption");
					},
					value: ""
				},
				key: "headerAlign",
				get label() {
					return R("elements.tableElement.headerAlignLabel");
				},
				get options() {
					return L8();
				},
				showIf: (e) => e.headerVisible !== !1,
				type: "iconChoice"
			},
			{
				key: "headerVAlign",
				get label() {
					return R("elements.tableElement.headerVAlignLabel");
				},
				get options() {
					return R8();
				},
				showIf: (e) => e.headerVisible !== !1,
				type: "iconChoice",
				value: {
					get(e) {
						return e.props.headerVAlign ?? "middle";
					},
					set(e, t) {
						return { props: {
							...e.props,
							headerVAlign: t
						} };
					}
				}
			},
			{
				controlProps: {
					fallbackKey: "padding",
					kind: "number"
				},
				key: "headerPaddingMm",
				get label() {
					return R("elements.tableElement.headerPaddingLabel");
				},
				max: 10,
				min: 0,
				showIf: (e) => e.headerVisible !== !1,
				step: .5,
				type: "tableInheritedStyle",
				get unit() {
					return R("elements.tableElement.distanceUnit");
				}
			},
			{
				key: "headerWrap",
				get label() {
					return R("elements.tableElement.headerWrapLabel");
				},
				showIf: (e) => e.headerVisible !== !1,
				type: "boolean",
				value: {
					get(e) {
						return e.props.headerWrap ?? !0;
					},
					set(e, t) {
						return { props: {
							...e.props,
							headerWrap: t
						} };
					}
				}
			}
		],
		get tab() {
			return R("elements.tableElement.headerTab");
		},
		get title() {
			return R("elements.tableElement.headerLayoutSection");
		},
		workspace: {
			group: "appearance",
			region: "header"
		}
	},
	{
		advanced: !0,
		fields: [{
			controlProps: { inheritable: !0 },
			key: "headerBorders",
			label: "",
			showIf: (e) => e.headerVisible !== !1,
			stacked: !0,
			type: "tableBorders"
		}],
		get tab() {
			return R("elements.tableElement.headerTab");
		},
		get title() {
			return R("elements.tableElement.headerBordersSection");
		},
		workspace: {
			group: "appearance",
			region: "header"
		}
	},
	{
		advanced: !0,
		fields: [{
			key: "pagination.repeatHeader",
			get label() {
				return R("elements.tableElement.repeatHeaderLabel");
			},
			showIf: (e) => e.headerVisible !== !1 && e.heightMode === "auto" && P5(e).crossPage,
			type: "boolean"
		}],
		get tab() {
			return R("elements.tableElement.printTab");
		},
		get title() {
			return R("elements.tableElement.headerPaginationSection");
		},
		workspace: {
			group: "print",
			region: "header"
		}
	},
	{
		fields: [{
			batchEditable: !0,
			key: "background",
			get label() {
				return R("elements.tableElement.backgroundLabel");
			},
			type: "color"
		}, {
			advanced: !0,
			controlProps: {},
			key: "borders",
			get label() {
				return R("elements.tableElement.bordersLabel");
			},
			presentation: "inset",
			stacked: !0,
			type: "tableBorders"
		}],
		panel: { secondary: A5 },
		get tab() {
			return R("elements.tableElement.tableStyleTab");
		},
		get title() {
			return R("elements.tableElement.appearanceSection");
		},
		get workspace() {
			return {
				group: "appearance",
				keywords: [R("designer.tableWorkspace.borderKeywords"), R("designer.tableWorkspace.borderMode")],
				region: "table"
			};
		}
	},
	{
		fields: [
			{
				batchEditable: !0,
				key: "fontFamily",
				get label() {
					return R("elements.tableElement.fontFamilyLabel");
				},
				options: y8,
				panelCompact: !0,
				type: "select"
			},
			{
				batchEditable: !0,
				key: "fontSize",
				get label() {
					return R("elements.tableElement.fontSizeLabel");
				},
				max: 60,
				min: 4,
				numberPresets: xg,
				step: .5,
				type: "number",
				get unit() {
					return R("elements.tableElement.fontSizeUnit");
				}
			},
			z8
		],
		get tab() {
			return R("elements.tableElement.tableStyleTab");
		},
		get title() {
			return R("elements.tableElement.textStyleSection");
		},
		workspace: {
			group: "appearance",
			region: "table"
		}
	},
	{
		fields: [
			{
				batchEditable: !0,
				key: "color",
				get label() {
					return R("elements.tableElement.textColorLabel");
				},
				type: "color"
			},
			{
				advanced: !0,
				batchEditable: !0,
				key: "bodyAlign",
				get label() {
					return R("elements.tableElement.bodyAlignLabel");
				},
				get options() {
					return L8();
				},
				type: "iconChoice",
				value: {
					get(e) {
						return V8($(e.props)).align;
					},
					set(e, t) {
						return { props: {
							...e.props,
							bodyAlign: t
						} };
					}
				}
			},
			{
				advanced: !0,
				batchEditable: !0,
				key: "bodyVAlign",
				get label() {
					return R("elements.tableElement.bodyVAlignLabel");
				},
				get options() {
					return R8();
				},
				type: "iconChoice",
				value: {
					get(e) {
						return V8($(e.props)).vAlign;
					},
					set(e, t) {
						return { props: {
							...e.props,
							bodyVAlign: t
						} };
					}
				}
			},
			{
				advanced: !0,
				batchEditable: !0,
				key: "bodyBold",
				get label() {
					return R("elements.tableElement.bodyBoldLabel");
				},
				type: "boolean"
			},
			{
				advanced: !0,
				batchEditable: !0,
				key: "bodyWrap",
				get label() {
					return R("elements.tableElement.bodyWrapLabel");
				},
				type: "boolean",
				value: {
					get(e) {
						return e.props.bodyWrap ?? !0;
					},
					set(e, t) {
						return { props: {
							...e.props,
							bodyWrap: t
						} };
					}
				}
			}
		],
		panel: { secondary: A5 },
		get tab() {
			return R("elements.tableElement.basicTab");
		},
		get title() {
			return R("elements.tableElement.bodyStyleSection");
		},
		workspace: {
			group: "appearance",
			region: "body"
		}
	},
	{
		advanced: !0,
		fields: [{
			advanced: !0,
			batchEditable: !0,
			key: "padding",
			get label() {
				return R("elements.tableElement.cellPaddingLabel");
			},
			max: 10,
			min: 0,
			step: .5,
			type: "number",
			get unit() {
				return R("elements.tableElement.distanceUnit");
			}
		}],
		get tab() {
			return R("elements.tableElement.tableStyleTab");
		},
		get title() {
			return R("elements.tableElement.cellStyleSection");
		},
		workspace: {
			group: "structure",
			region: "body"
		}
	},
	{
		advanced: !0,
		fields: [{
			advanced: !0,
			key: "stripe",
			get label() {
				return R("elements.tableElement.stripedLabel");
			},
			type: "boolean"
		}, {
			advanced: !0,
			key: "stripeColor",
			get label() {
				return R("elements.tableElement.stripeColorLabel");
			},
			showIf: (e) => e.stripe === !0,
			type: "color"
		}],
		get tab() {
			return R("elements.tableElement.basicTab");
		},
		get title() {
			return R("elements.tableElement.stripedLabel");
		},
		get workspace() {
			return {
				group: "appearance",
				keywords: [R("designer.tableWorkspace.stripeKeywords")],
				region: "body"
			};
		}
	},
	{
		advanced: !0,
		fields: [
			{
				get help() {
					return R("elements.tableElement.crossPageHelp");
				},
				key: "pagination.crossPage",
				get label() {
					return R("elements.tableElement.crossPageLabel");
				},
				type: "boolean"
			},
			{
				key: "pagination.positionMode",
				get label() {
					return R("elements.tableElement.positionModeLabel");
				},
				options: [{
					get label() {
						return R("elements.tableElement.positionFixedOption");
					},
					value: "fixed"
				}, {
					get label() {
						return R("elements.tableElement.positionFlowOption");
					},
					value: "flow"
				}],
				showIf: (e) => e.heightMode === "auto" && P5(e).crossPage,
				type: "select"
			},
			{
				get help() {
					return R("elements.tableElement.fixedRowsHelp");
				},
				key: "pagination.fixedRows",
				get label() {
					return R("elements.tableElement.fixedRowsLabel");
				},
				showIf: (e) => e.heightMode === "auto" && P5(e).crossPage,
				type: "boolean",
				value: {
					get(e) {
						return P5(e.props).fixedRows;
					},
					set(e, t) {
						let n = P5(e.props);
						return { props: {
							...e.props,
							pagination: {
								...n,
								fixedRows: !!t,
								rowsPerPage: Math.max(1, n.rowsPerPage || 10)
							}
						} };
					}
				}
			},
			{
				disabledIf: (e) => !P5(e).fixedRows,
				get help() {
					return R("elements.tableElement.rowsPerPageHint");
				},
				key: "pagination.rowsPerPage",
				get label() {
					return R("elements.tableElement.rowsPerPageLabel");
				},
				max: 500,
				min: 1,
				showIf: (e) => e.heightMode === "auto" && P5(e).crossPage,
				step: 1,
				type: "number",
				value: {
					get(e) {
						return Math.max(1, P5(e.props).rowsPerPage || 10);
					},
					set(e, t) {
						let n = P5(e.props), r = Math.trunc(Number(t));
						return { props: {
							...e.props,
							pagination: {
								...n,
								rowsPerPage: Number.isFinite(r) ? Math.min(500, Math.max(1, r)) : 10
							}
						} };
					}
				}
			},
			{
				get help() {
					return R("elements.tableElement.fillEmptyRowsHelp");
				},
				key: "pagination.fillEmptyRows",
				get label() {
					return R("elements.tableElement.fillEmptyRowsLabel");
				},
				showIf: (e) => e.heightMode === "auto" && P5(e).crossPage && P5(e).fixedRows === !0,
				type: "boolean"
			}
		],
		get tab() {
			return R("elements.tableElement.printTab");
		},
		get title() {
			return R("elements.tableElement.printTab");
		},
		workspace: {
			group: "print",
			id: "pagination",
			region: "table"
		}
	},
	{
		advanced: !0,
		fields: [{
			key: "summary.enabled",
			get label() {
				return R("elements.tableElement.summaryEnabledLabel");
			},
			type: "boolean"
		}, {
			controlProps: { tableMode: "summary" },
			key: "summary",
			label: "",
			showIf: (e) => F5(e).enabled,
			stacked: !0,
			type: "table",
			value: O5
		}],
		get tab() {
			return R("elements.tableElement.summaryTab");
		},
		get title() {
			return R("elements.tableElement.summaryColumnsLabel");
		},
		workspace: {
			group: "structure",
			id: "summary",
			region: "summary"
		}
	},
	{
		advanced: !0,
		fields: [{
			key: "summary.position",
			get label() {
				return R("elements.tableElement.summaryPositionLabel");
			},
			options: [{
				label: R("elements.tableElement.summaryTopOption"),
				value: "top"
			}, {
				label: R("elements.tableElement.summaryBottomOption"),
				value: "bottom"
			}],
			showIf: (e) => F5(e).enabled,
			type: "select"
		}, {
			key: "summary.scope",
			get label() {
				return R("elements.tableElement.summaryScopeLabel");
			},
			options: [{
				label: R("elements.tableElement.summaryScopeEachPageOption"),
				value: "eachPage"
			}, {
				label: R("elements.tableElement.summaryScopeLastPageOption"),
				value: "lastPage"
			}],
			showIf: (e) => F5(e).enabled,
			type: "select"
		}],
		get tab() {
			return R("elements.tableElement.summaryTab");
		},
		get title() {
			return R("elements.tableElement.summaryLayoutSection");
		},
		workspace: {
			group: "appearance",
			region: "summary"
		}
	},
	{
		advanced: !0,
		fields: [
			{
				key: "summary.style.fontFamily",
				get label() {
					return R("elements.tableElement.fontFamilyLabel");
				},
				options: y8,
				showIf: (e) => F5(e).enabled,
				type: "select"
			},
			{
				key: "summary.style.fontSize",
				get label() {
					return R("elements.tableElement.fontSizeLabel");
				},
				max: 60,
				min: 4,
				numberPresets: xg,
				showIf: (e) => F5(e).enabled,
				step: .5,
				type: "number",
				get unit() {
					return R("elements.tableElement.fontSizeUnit");
				}
			},
			{
				iconChoiceInheritance: {
					getEffectiveValue(e) {
						return V8($(e.props)).align;
					},
					get label() {
						return R("elements.tableElement.followBodyAlignmentOption");
					}
				},
				key: "summary.style.align",
				get label() {
					return R("elements.tableElement.headerAlignLabel");
				},
				get options() {
					return L8();
				},
				showIf: (e) => F5(e).enabled,
				type: "iconChoice"
			},
			{
				iconChoiceInheritance: {
					getEffectiveValue(e) {
						return V8($(e.props)).vAlign;
					},
					get label() {
						return R("elements.tableElement.followBodyAlignmentOption");
					}
				},
				key: "summary.style.vAlign",
				get label() {
					return R("elements.tableElement.headerVAlignLabel");
				},
				get options() {
					return R8();
				},
				showIf: (e) => F5(e).enabled,
				type: "iconChoice"
			},
			{
				key: "summary.style.paddingMm",
				get label() {
					return R("elements.tableElement.headerPaddingLabel");
				},
				max: 10,
				min: 0,
				showIf: (e) => F5(e).enabled,
				step: .5,
				type: "number"
			},
			{
				key: "summary.style.wrap",
				get label() {
					return R("elements.tableElement.headerWrapLabel");
				},
				showIf: (e) => F5(e).enabled,
				type: "boolean"
			},
			{
				key: "summary.style.bold",
				get label() {
					return R("elements.tableElement.summaryBoldLabel");
				},
				showIf: (e) => F5(e).enabled,
				type: "boolean"
			},
			{
				key: "summary.style.color",
				get label() {
					return R("elements.tableElement.summaryColorLabel");
				},
				showIf: (e) => F5(e).enabled,
				type: "color"
			},
			{
				key: "summary.style.background",
				get label() {
					return R("elements.tableElement.summaryBackgroundLabel");
				},
				showIf: (e) => F5(e).enabled,
				type: "color"
			}
		],
		get tab() {
			return R("elements.tableElement.summaryTab");
		},
		get title() {
			return R("elements.tableElement.summaryStyleSection");
		},
		workspace: {
			group: "appearance",
			id: "summary-style",
			region: "summary"
		}
	},
	{
		advanced: !0,
		fields: [{
			controlProps: { inheritable: !0 },
			key: "summary.borders",
			label: "",
			showIf: (e) => F5(e).enabled,
			stacked: !0,
			type: "tableBorders"
		}],
		get tab() {
			return R("elements.tableElement.summaryTab");
		},
		get title() {
			return R("elements.tableElement.summaryBordersSection");
		},
		workspace: {
			group: "appearance",
			region: "summary"
		}
	}
];
function M5(e) {
	return {
		...e,
		binding: void 0,
		value: {
			get(t) {
				return jb(t, e);
			},
			set(t, n) {
				let r = e.value ? e.value.set(t, n) : { props: {
					...t.props,
					...Nb(t.props, e.key, n)
				} }, i = r.props ?? t.props;
				return {
					...r,
					props: _x(t.props, e.key, i)
				};
			}
		}
	};
}
function N5(e, t) {
	let { baseHeightMm: n } = x5(e.bindings?.rows ? b5(t) : y5(t), e.width);
	return Math.max(1, n);
}
function P5(e) {
	return $(e).pagination;
}
function F5(e) {
	return $(e).summary;
}
function I5(e) {
	return e.heightMode === "auto" && e.pagination.crossPage && !e.overflow.enabled && e.rows.length > 64;
}
function L5(e, t) {
	return Qx(t, {
		elementHeightMm: e.height,
		elementWidthMm: e.width
	}).heightMm;
}
function* R5({ getPage: e, node: t, page: n, props: r, warnings: i }, a = !1) {
	let o = $(r), s = (r) => r === 0 || o.pagination.positionMode !== "flow" ? t.y : N6(e?.(r) ?? n).y, c = o.boxHeightMm ?? t.height, l = (t) => {
		let r = N6(e?.(t) ?? n), i = r.y + r.height - s(t);
		return Math.max(0, Math.min(c, i));
	};
	if (o.columns.some((e) => e.display && !e.rowNumber) && (o.heightMode === "fixed" || !o.pagination.crossPage)) {
		let e = l(0);
		if (o.heightMode === "fixed") return [{
			height: Math.min(t.height, e),
			props: r
		}];
		let n = dx(o) + (o.summary.enabled ? fx(o) : 0) + cx(o), i = {
			...o,
			mediaRowLimitMm: Math.max(0, e - n)
		};
		return [{
			height: Math.min(e, L5(t, i)),
			props: {
				...r,
				mediaRowLimitMm: i.mediaRowLimitMm
			}
		}];
	}
	let u = yield* d5(o, l(0), l(1), l, t.width, (e) => i.add(e), a);
	if (!u || u.length === 0) return a && I5(o) ? [{
		height: L5(t, o),
		props: r
	}] : null;
	let d = Array.isArray(o.rows) ? o.rows : [], f = Lx(o);
	return u.map((e, t) => {
		let n = e.rows.map((e) => [...e]);
		for (let t of f) t.row < e.startRow && t.row + t.rowspan > e.startRow && n.length > 0 && (n[0][t.col] = d[t.row]?.[t.col] ?? "");
		let r = e.showSummary ? qx(o, o.summary.scope === "eachPage" ? e.rows : d) : void 0;
		return {
			height: e.heightMm,
			props: {
				...o,
				blankCells: e.blankCells,
				headerVisible: e.showHeader,
				mediaRowLimitMm: e.mediaRowLimitMm,
				resolvedMerges: Rx(f, e.startRow, e.rows.length),
				rowOffset: (o.rowOffset ?? 0) + e.startRow,
				rows: n,
				sourceRows: void 0,
				summary: ix({
					...o.summary,
					enabled: e.showSummary
				}, r ?? [])
			},
			y: s(t)
		};
	});
}
var z5 = oh({
	canResetAutoSize: (e) => e.props.heightMode === "auto",
	createProps: () => sx({
		background: "#ffffff",
		color: "#222222",
		columns: [
			{
				title: R("elements.tableElement.defaultNameColumn"),
				width: 2
			},
			{
				align: "center",
				title: R("elements.tableElement.defaultQuantityColumn"),
				width: 1
			},
			{
				title: R("elements.tableElement.defaultNotesColumn"),
				width: 1.5
			}
		],
		fontFamily: "Microsoft YaHei",
		fontSize: 9,
		headerAlign: "",
		headerBackground: "#f0f0f0",
		headerColor: "#111111",
		headerVisible: !0,
		heightMode: "auto",
		minRowHeightMm: 0,
		nullText: "",
		padding: 1.5,
		rows: [[
			R("elements.tableElement.sampleFirstRow"),
			"2",
			""
		], [
			R("elements.tableElement.sampleSecondRow"),
			"1",
			""
		]],
		stripe: !1,
		stripeColor: "#f7f7f7"
	}),
	defaultSize: {
		height: 40,
		width: 120
	},
	deferPreviewMeasure(e) {
		return I5($(e.props));
	},
	getMinSize({ node: e, props: t }) {
		let n = $(t);
		return {
			height: N5(e, n),
			width: (n.borders?.outer?.width ?? .2) * 2
		};
	},
	getResources({ node: e, props: t }) {
		let n = $(t);
		return { fonts: Zx(n, {
			elementHeightMm: e.height,
			elementWidthMm: e.width
		}).rows.flatMap((e) => e.cells).map((e) => {
			let t = U8(n, e);
			return {
				family: t.fontFamily,
				text: e.text,
				weight: t.bold ? "700" : "400"
			};
		}) };
	},
	icon: "table",
	get inspectorSections() {
		let e = [
			"settingsBasicTab",
			"columnsTab",
			"tableStyleTab",
			"basicTab",
			"headerTab",
			"summaryTab",
			"printTab"
		].map((e) => R(`elements.tableElement.${e}`));
		return [...j5].sort((t, n) => e.indexOf(t.tab ?? "") - e.indexOf(n.tab ?? ""));
	},
	get label() {
		return R("elements.tableElement.tableSection");
	},
	measureSize({ mode: e, node: t, props: n }) {
		let r = $(n);
		return e === "design" || e === "preview" ? { height: Math.max(t.height, N5(t, r)) } : r.heightMode === "auto" ? { height: L5(t, r) } : {};
	},
	normalizeProps: (e) => sx(e),
	order: 80,
	overflow: h5,
	pageExtensions: {
		rebind(e, t, n, r) {
			e.props.overflow = {
				...$(e.props).overflow,
				elementId: r,
				templateId: n
			};
		},
		reconcile: yx,
		references(e) {
			let t = $(e.props).overflow;
			return t.templateId ? [{
				elementId: t.elementId,
				purpose: "overflow",
				templateId: t.templateId
			}] : [];
		},
		resolveTarget: vx,
		targetInspectorFields: () => [
			...j5.flatMap((e) => e.fields).filter((e) => e.key !== "headerVisible" && gx.has(e.key)).map(M5),
			M5({
				key: "headerVisible",
				get label() {
					return R("elements.tableElement.showHeaderLabel");
				},
				type: "boolean"
			}),
			{
				controlProps: { tableMode: "layout" },
				key: "columns",
				get label() {
					return R("elements.tableElement.columnsLabel");
				},
				stacked: !0,
				type: "table",
				value: D5
			}
		]
	},
	paginate(e) {
		return Zm(R5(e));
	},
	paginatePreview(e) {
		return R5(e, !0);
	},
	resolveBindings({ context: e, node: t, warnings: n }) {
		let r = $(t.props), i = {
			...r,
			boxHeightMm: r.boxHeightMm ?? t.height
		};
		delete i.staticBody;
		let a = t.bindings?.rows, o = r.rowOffset ?? 0;
		if (!a) {
			if (!r.columns.some((e) => e.rowNumber)) return { props: i };
			let e = r.rows.map((e, t) => r.columns.map((n, r) => n.rowNumber ? String(o + t + 1) : e[r] ?? ""));
			return { props: {
				...i,
				rows: e
			} };
		}
		let s = /* @__PURE__ */ new Set([
			"mergeRules",
			"rows",
			"sourceRows"
		]), c = $2(e, a);
		if (!Array.isArray(c)) return n.add(R("elements.tableElement.rowsBindingFailed", { bindingPath: a })), {
			props: {
				...i,
				rows: [],
				sourceRows: []
			},
			skipKeys: s
		};
		let l = c.map((t, i) => {
			let s = X2(e, {
				collectionPath: a,
				index: i,
				item: t
			});
			return r.columns.map((e) => {
				if (e.rowNumber) return String(o + i + 1);
				let r = e.bind || _4(String(e.title ?? ""), t);
				if (!r) return "";
				let c = $2(s, r);
				return c === void 0 ? (n.add(R("elements.tableElement.columnBindingFailed", {
					bindingPath: a,
					columnPath: r,
					rowNumber: i + 1
				})), "") : c == null ? "" : String(c);
			});
		});
		return i.heightMode !== "auto" && !$(i).overflow.enabled && l.length > 0 && px(r, l.length, !1) > t.height + .5 && n.add(R("elements.tableElement.fixedHeightWarning")), {
			props: {
				...i,
				rows: l,
				sourceRows: c
			},
			skipKeys: s
		};
	},
	resolvePreviewProps({ node: e, props: t }) {
		let n = $(t);
		return e.bindings?.rows ? {
			...b5(n),
			heightMode: n.heightMode
		} : { ...y5(n) };
	},
	settingsDialog: {
		get basicTab() {
			return R("elements.tableElement.settingsBasicTab");
		},
		get groups() {
			return [
				{
					icon: "grid",
					id: "basic",
					label: R("designer.tableWorkspace.basic")
				},
				{
					icon: "table",
					id: "structure",
					label: R("designer.tableWorkspace.structure")
				},
				{
					icon: "palette",
					id: "appearance",
					label: R("designer.tableWorkspace.appearance")
				},
				{
					icon: "printer",
					id: "print",
					label: R("elements.tableElement.printTab")
				}
			];
		},
		layout: "workspace",
		preview(e, t) {
			return T5($(e.props), {
				elementHeightMm: e.node.height,
				elementWidthMm: e.node.width,
				onWarning: e.onWarning,
				settingsPreview: t
			});
		},
		reset(e, t) {
			let n = $(e.props), r = $(t);
			return {
				opacity: 1,
				props: {
					...t,
					cellOverrides: n.cellOverrides,
					columns: n.columns,
					mergeRules: n.mergeRules,
					merges: n.merges,
					overflow: n.overflow,
					rows: n.rows,
					staticBody: n.staticBody,
					summary: {
						...r.summary,
						columns: n.summary.columns
					}
				},
				rotation: 0
			};
		},
		sections(e) {
			let t = e.map((e) => ({
				...e,
				fields: e.fields.map((e) => e.key === "background" ? {
					...e,
					stacked: !0
				} : e.key === "borders" ? {
					...e,
					controlProps: {
						...e.controlProps,
						presets: !0
					},
					label: "",
					presentation: void 0
				} : e.controlProps?.tableMode === "structure" ? {
					...e,
					controlProps: {
						...e.controlProps,
						quickRatio: !0,
						showHeaderSwitch: !1,
						showSource: !1
					}
				} : e)
			})), n = t.flatMap((e) => e.fields).filter((e) => e.key === "headerVisible" || e.key === "summary.enabled").map((e) => ({
				...e,
				label: R(e.key === "headerVisible" ? "designer.tableWorkspace.header" : "designer.tableWorkspace.summaryRow"),
				showIf: void 0
			}));
			for (let e of t) e.fields = e.fields.filter((e) => !n.some((t) => t.key === e.key));
			let r = t.find((e) => e.workspace?.id === "columns");
			r?.workspace && (r.fields.push(...n), r.workspace = {
				...r.workspace,
				headerFields: n.map((e) => e.key)
			});
			let i = t.find((e) => e.workspace?.id === "pagination");
			i && (i.hint = () => R("designer.tableWorkspace.keepRows"));
			let a = t.find((e) => e.workspace?.id === "size"), o = t.find((e) => e.fields.some((e) => e.key === "padding")), s = t.find((e) => e.workspace?.id === "header-height");
			if (a) {
				a.title = R("designer.tableWorkspace.size");
				for (let e of [o, s]) e && (a.fields.push(...e.fields), e.fields = []);
			}
			return [
				{
					fields: [{
						controlProps: { tableMode: "source" },
						key: "rows",
						label: "",
						stacked: !0,
						type: "table",
						value: D5
					}],
					title: R("designer.elementWorkspace.info"),
					workspace: {
						group: "basic",
						id: "info",
						keywords: [R("designer.elementDialog.nameLabel"), R("designer.fieldTable.dataSourceLabel")],
						region: "table"
					}
				},
				...a ? [a] : [],
				...t.filter((e) => e !== a).sort((e, t) => {
					let n = (e) => +!e.fields.some((e) => e.key === "borders" || e.key === "pagination.crossPage");
					return n(e) - n(t);
				})
			];
		}
	},
	shortcut: "g",
	snapResizeHeight({ height: e, node: t, page: n, threshold: r, width: i }) {
		let a = $(t.props);
		if (!t.bindings?.rows || !w5(a)) return;
		let o = C5(n, t.y), s = x5(b5(a), i), { baseHeightMm: c, rowHeightMm: l } = s, u = S5(s, Math.floor(o * 100) / 100, a.pagination.rowsPerPage), d = Math.min(u, Math.max(1, 1 + Math.round((e - c) / l))), f = Math.ceil((c + (d - 1) * l) * 100) / 100;
		if (!(f > o || Math.abs(f - e) > r)) return f;
	},
	toHtml(e) {
		return T5($(e.props), {
			elementHeightMm: e.node.height,
			elementWidthMm: e.node.width,
			onWarning: e.onWarning
		});
	},
	toolOptions: [
		"fontSize",
		"color",
		"headerVisible",
		"headerBackground",
		"stripe"
	],
	async toPdf(e) {
		await v5(e, $(e.props));
	},
	type: "table"
});
function B5(e, t = 96 / 25.4) {
	let n = t / (96 / 25.4), r = "flex-start";
	e.verticalAlign === "middle" ? r = "center" : e.verticalAlign === "bottom" && (r = "flex-end");
	let i = {
		boxSizing: "border-box",
		color: e.color,
		display: "flex",
		flexDirection: "column",
		fontFamily: `"${e.fontFamily}", sans-serif`,
		fontSize: `${om(e.fontSize) * n}px`,
		fontWeight: String(e.fontWeight || "400"),
		height: "100%",
		justifyContent: r,
		lineHeight: String(e.lineHeight > 0 ? e.lineHeight : 1.2),
		overflow: "hidden",
		textAlign: e.textAlign,
		width: "100%",
		...v8(e.wrapMode)
	};
	return e.fontStyle === "italic" && (i.fontStyle = "italic"), e.letterSpacing && (i.letterSpacing = `${om(e.letterSpacing) * n}px`), e.textDecoration !== "none" && (i.textDecoration = e.textDecoration), e.padding > 0 && (i.padding = `${e.padding * t}px`), __(e.background) || (i.background = e.background), i;
}
function V5(e) {
	if (e.textAlign === "center" && e.letterSpacing) return `calc(${e.letterSpacing} / 2)`;
}
function H5(e, t, n, r = 96 / 25.4) {
	let i = B5(t, r), a = document.createElement("div");
	Object.assign(a.style, i, {
		height: "auto",
		left: "-99999px",
		position: "fixed",
		top: "0",
		visibility: "hidden",
		width: `${n * r}px`
	}), a.textContent = e, document.body.appendChild(a);
	let o = a.offsetHeight;
	return a.remove(), o / r;
}
var U5 = oh({
	createProps: () => ({
		autoHeight: !1,
		background: "transparent",
		color: "#111111",
		fontFamily: "Microsoft YaHei",
		fontSize: 12,
		fontStyle: "normal",
		fontWeight: "400",
		letterSpacing: 0,
		lineHeight: 1.4,
		padding: 0,
		text: R("elements.textElement.defaultContent"),
		textAlign: "left",
		textDecoration: "none",
		verticalAlign: "top"
	}),
	defaultSize: {
		height: 12,
		width: 80
	},
	getResources({ props: e }) {
		return { fonts: [{
			family: String(e.fontFamily),
			style: String(e.fontStyle),
			text: String(e.text ?? ""),
			weight: String(e.fontWeight)
		}] };
	},
	icon: "text",
	inlineEditable: {
		read(e) {
			return typeof e.props.text == "string" ? e.props.text : "";
		},
		style(e, t) {
			let n = B5(e.props, t);
			return {
				...n,
				alignContent: `safe ${n.justifyContent}`
			};
		},
		variableText: !0,
		write(e, t) {
			let n = {
				...e.props,
				text: t
			};
			return n.autoHeight ? {
				height: Math.max(1, H5(t, n, e.width)),
				props: {
					...e.props,
					text: t
				}
			} : { props: {
				...e.props,
				text: t
			} };
		}
	},
	inspectorSections: [
		{
			fields: [{
				binding: { appendable: !0 },
				key: "text",
				get label() {
					return R("elements.textElement.contentLabel");
				},
				get placeholder() {
					return R("elements.textElement.contentPlaceholder");
				},
				type: "textarea"
			}],
			panel: {
				primary: ["text"],
				get title() {
					return R("designer.controlPanel.textContent");
				}
			},
			get title() {
				return R("elements.textElement.textSection");
			}
		},
		{
			fields: [
				{
					batchEditable: !0,
					key: "fontFamily",
					get label() {
						return R("elements.textElement.fontFamilyLabel");
					},
					options: y8,
					toolLabel: "tooltip",
					type: "select"
				},
				{
					batchEditable: !0,
					key: "fontSize",
					get label() {
						return R("elements.textElement.fontSizeLabel");
					},
					max: 300,
					min: 4,
					numberPresets: xg,
					step: .5,
					toolLabel: "hidden",
					type: "number",
					get unit() {
						return R("elements.textElement.fontSizeUnit");
					}
				},
				{
					batchEditable: !0,
					key: "fontWeight",
					get label() {
						return R("elements.textElement.fontWeightLabel");
					},
					options: [
						{
							get label() {
								return R("elements.textElement.lightWeightOption");
							},
							value: "300"
						},
						{
							get label() {
								return R("elements.textElement.normalWeightOption");
							},
							value: "400"
						},
						{
							get label() {
								return R("elements.textElement.mediumWeightOption");
							},
							value: "500"
						},
						{
							get label() {
								return R("elements.textElement.semiboldWeightOption");
							},
							value: "600"
						},
						{
							get label() {
								return R("elements.textElement.boldWeightOption");
							},
							value: "700"
						},
						{
							get label() {
								return R("elements.textElement.blackWeightOption");
							},
							value: "900"
						}
					],
					panelToggle: {
						active: ["700", "900"],
						icon: "bold",
						get label() {
							return R("designer.controlPanel.bold");
						},
						off: "400",
						on: "700"
					},
					toolLabel: "tooltip",
					type: "select"
				},
				{
					batchEditable: !0,
					key: "fontStyle",
					get label() {
						return R("elements.textElement.italicLabel");
					},
					options: [{
						get label() {
							return R("elements.textElement.normalStyleOption");
						},
						value: "normal"
					}, {
						get label() {
							return R("elements.textElement.italicLabel");
						},
						value: "italic"
					}],
					panelToggle: {
						active: ["italic"],
						icon: "italic",
						get label() {
							return R("elements.textElement.italicLabel");
						},
						off: "normal",
						on: "italic"
					},
					type: "select"
				},
				{
					advanced: !0,
					batchEditable: !0,
					controlProps: { "data-control-width": "compact-number" },
					key: "letterSpacing",
					get label() {
						return R("elements.textElement.letterSpacingLabel");
					},
					max: 50,
					min: -10,
					step: .5,
					type: "number",
					get unit() {
						return R("elements.textElement.fontSizeUnit");
					}
				},
				{
					advanced: !0,
					batchEditable: !0,
					key: "lineHeight",
					get label() {
						return R("elements.textElement.lineHeightLabel");
					},
					max: 4,
					min: .8,
					step: .05,
					type: "number"
				}
			],
			panel: {
				columns: 3,
				primary: [
					"fontSize",
					"lineHeight",
					"fontWeight",
					"fontStyle"
				],
				get title() {
					return R("designer.controlPanel.typography");
				}
			},
			get title() {
				return R("elements.textElement.fontFamilyLabel");
			}
		},
		{
			fields: [
				{
					batchEditable: !0,
					key: "textAlign",
					get label() {
						return R("elements.textElement.horizontalAlignLabel");
					},
					get options() {
						return L8(!0);
					},
					type: "iconChoice"
				},
				{
					batchEditable: !0,
					key: "verticalAlign",
					get label() {
						return R("elements.textElement.verticalAlignLabel");
					},
					get options() {
						return R8();
					},
					type: "iconChoice"
				},
				{
					batchEditable: !0,
					key: "color",
					get label() {
						return R("elements.textElement.textColorLabel");
					},
					type: "color"
				},
				{
					batchEditable: !0,
					key: "background",
					get label() {
						return R("elements.textElement.backgroundColorLabel");
					},
					type: "color"
				},
				{
					advanced: !0,
					batchEditable: !0,
					key: "textDecoration",
					get label() {
						return R("elements.textElement.decorationLabel");
					},
					options: [
						{
							get label() {
								return R("elements.textElement.noDecorationOption");
							},
							value: "none"
						},
						{
							get label() {
								return R("elements.textElement.underlineOption");
							},
							value: "underline"
						},
						{
							get label() {
								return R("elements.textElement.strikethroughOption");
							},
							value: "line-through"
						}
					],
					type: "select"
				}
			],
			get title() {
				return R("elements.textElement.alignmentAndColorSection");
			}
		},
		{
			advanced: !0,
			fields: [
				z8,
				{
					batchEditable: !0,
					key: "padding",
					get label() {
						return R("elements.textElement.paddingLabel");
					},
					max: 50,
					min: 0,
					step: .5,
					type: "number",
					get unit() {
						return R("elements.textElement.distanceUnit");
					}
				},
				{
					get help() {
						return R("elements.textElement.autoHeightHint");
					},
					key: "autoHeight",
					get label() {
						return R("elements.textElement.autoHeightLabel");
					},
					type: "boolean"
				}
			],
			get title() {
				return R("elements.textElement.layoutSection");
			}
		}
	],
	get label() {
		return R("elements.textElement.textSection");
	},
	measureSize({ node: e, props: t }) {
		let n = t;
		return n.autoHeight ? { height: Math.max(1, H5(n.text ?? "", n, e.width)) } : {};
	},
	order: 10,
	previewExpressionKeys: ["text"],
	shortcut: "t",
	toHtml(e) {
		let t = e.props, n = B5(t), r = V5(n), i = _g(t.text), a = r ? `<div style="${vg({
			left: r,
			position: "relative"
		})}">${i}</div>` : i;
		return `<div style="${vg(n)}">${a}</div>`;
	},
	toolOptions: [
		"fontFamily",
		"fontSize",
		"fontWeight",
		"fontStyle",
		"color",
		"textAlign"
	],
	async toPdf(e) {
		let t = e.props;
		__(t.background) || e.draw.rect(e.node.x, e.node.y, e.node.width, e.node.height, { fill: t.background }), await e.draw.text({
			align: t.textAlign,
			color: t.color,
			fontFamily: t.fontFamily,
			fontSizePt: t.fontSize,
			fontStyle: t.fontStyle,
			fontWeight: t.fontWeight,
			height: e.node.height,
			letterSpacingPt: t.letterSpacing ?? 0,
			lineHeight: t.lineHeight,
			paddingMm: t.padding ?? 0,
			text: String(t.text ?? ""),
			textDecoration: t.textDecoration,
			verticalAlign: t.verticalAlign,
			width: e.node.width,
			wrapMode: t.wrapMode,
			x: e.node.x,
			y: e.node.y
		});
	},
	type: "text"
}), W5 = [
	U5,
	E4,
	x_,
	O_,
	G_,
	S_,
	d_,
	T4,
	z5
];
function G5() {
	let e = new ih();
	for (let t of W5) e.register(rh(t));
	return e;
}
// ../packages/print-studio/dist/es/dark-theme-DpFaBHZu.js
var K5 = ":root {\n  --dark-bg-deep: #101114;\n  --dark-bg-canvas: #22252b;\n  --dark-bg-base: #141519;\n  --dark-bg-elevated: #1a1c21;\n  --dark-bg-surface: #22252b;\n  --dark-bg-surface-hover: #292d36;\n  --dark-bg-surface-active: #323741;\n  --dark-bg-overlay: #08090dcc;\n  --dark-bg-input: #141519;\n  --dark-bg-disabled: #22252b;\n  --dark-bg-floating: #22252b;\n  --dark-bg-control: #323741;\n  --dark-bg-control-hover: #414955;\n  --dark-bg-control-active: #505b69;\n  --dark-bg-control-strong: #687381;\n  --dark-bg-control-strong-hover: #798595;\n  --dark-bg-control-strong-active: #8997a7;\n\n  --dark-primary: #3978ff;\n  --dark-primary-hover: #5b8cff;\n  --dark-primary-active: #2864e8;\n  --dark-primary-focus: #80a8ff;\n  --dark-primary-disabled: #30466f;\n  --dark-primary-light: #182b50;\n  --dark-primary-subtle: #14233d;\n  --dark-primary-border: #355d9d;\n\n  --dark-success: #35c98a;\n  --dark-success-hover: #58dba4;\n  --dark-success-active: #25a971;\n  --dark-success-focus: #8be8bd;\n  --dark-success-disabled: #234b3a;\n  --dark-success-light: #193e2f;\n  --dark-success-subtle: #142d23;\n  --dark-success-border: #26764f;\n\n  --dark-warning: #f5ad45;\n  --dark-warning-hover: #ffc46a;\n  --dark-warning-active: #d9912f;\n  --dark-warning-focus: #ffda8a;\n  --dark-warning-disabled: #4d3a21;\n  --dark-warning-light: #49351c;\n  --dark-warning-subtle: #30271a;\n  --dark-warning-border: #93622c;\n\n  --dark-danger: #f16c78;\n  --dark-danger-hover: #ff8993;\n  --dark-danger-active: #d95260;\n  --dark-danger-focus: #ffabb2;\n  --dark-danger-disabled: #4e2d32;\n  --dark-danger-light: #4b252c;\n  --dark-danger-subtle: #321c22;\n  --dark-danger-border: #9b414c;\n\n  --dark-primary-solid: #2864e8;\n  --dark-primary-solid-hover: #2c68e9;\n  --dark-primary-solid-active: #2054c9;\n  --dark-danger-solid: #c52535;\n  --dark-danger-solid-hover: #d32939;\n  --dark-danger-solid-active: #a91d2c;\n\n  --dark-border-strong: #505762;\n  --dark-border-base: #30343d;\n  --dark-border-control: #687381;\n  --dark-border-weak: #262930;\n  --dark-border-subtle: #20232a;\n  --dark-border-disabled: #262930;\n  --dark-border-focus: #80a8ff;\n  --dark-border-selected: #3978ff;\n\n  --dark-text-primary: #f0f1f4;\n  --dark-text-secondary: #c0c5d0;\n  --dark-text-muted: #9096a2;\n  --dark-text-placeholder: #8a909c;\n  --dark-text-disabled: #50555f;\n  --dark-text-inverse: #101114;\n  --dark-text-link: #80a8ff;\n  --dark-text-on-primary: #ffffff;\n  --dark-text-success: #35c98a;\n  --dark-text-warning: #f5ad45;\n  --dark-text-danger: #f16c78;\n\n  --dark-navigation-hover-text: #ffffff;\n  --dark-selected-background: #101114;\n  --dark-selected-hover: #1a2029;\n  --dark-selected-active: #0b0c0f;\n  --dark-selected-text: #f0f1f4;\n  --dark-selected-indicator: var(--dark-border-strong);\n  --dark-selected-overlay: #ffffff26;\n  --dark-guide: #62cbe0;\n  --dark-grid: rgb(128 168 255 / 22%);\n  --dark-snap: #ed8fc4;\n  --dark-pen-anchor-selected: #f5ad45;\n  --dark-pen-anchor-selected-border: #78350f;\n  --dark-variable-chip-bg: #e2eeff;\n  --dark-variable-chip-ink: #174a8b;\n  --dark-variable-chip-invalid-ink: #a61b29;\n\n  --dark-focus-ring-color: rgb(57 120 255 / 18%);\n  --dark-focus-ring: 0 0 0 3px var(--dark-focus-ring-color);\n  --dark-focus-ring-success: 0 0 0 3px rgb(53 201 138 / 20%);\n  --dark-focus-ring-warning: 0 0 0 3px rgb(245 173 69 / 20%);\n  --dark-focus-ring-danger: 0 0 0 3px rgb(241 108 120 / 20%);\n\n  --dark-shadow-soft-color: #00000026;\n  --dark-shadow-color: #00000052;\n  --dark-shadow-strong-color: #00000066;\n  --dark-shadow-sm: 0 2px 6px var(--dark-shadow-soft-color);\n  --dark-shadow-md: 0 8px 24px var(--dark-shadow-color);\n  --dark-shadow-lg: 0 16px 48px var(--dark-shadow-strong-color);\n  --dark-shadow-primary: 0 0 16px var(--dark-focus-ring-color);\n\n  --dark-radius-sm: 4px;\n  --dark-radius-md: 6px;\n  --dark-radius-lg: 8px;\n  --dark-radius-xl: 12px;\n}\n", q5 = Symbol.for("portable-error-handling.SilentException"), J5 = class extends Error {
	[q5] = !0;
	constructor(e, t) {
		super(e, t), this.name = "SilentException";
	}
};
function Y5(e) {
	if (e instanceof J5) return !0;
	if (typeof e != "object" || !e) return !1;
	try {
		return Reflect.get(e, q5) === !0;
	} catch {
		return !1;
	}
}
var X5 = {
	handle: function() {
		return {
			code: "silent",
			handled: !0,
			report: !1
		};
	},
	match: function(e) {
		return Y5(e.error);
	}
};
function Z5(e = {}) {
	let t = [...e.rules ?? []];
	e.defaultRules !== !1 && t.push(X5);
	let n = t.map((e) => ({ rule: e })), r = /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new Set();
	async function a(t, n) {
		try {
			e.onFailure ? await e.onFailure(t, n) : console.error(t);
		} catch (e) {
			console.error(e);
		}
	}
	async function o(t) {
		let r = [...i];
		for (let e of r) try {
			e(t);
		} catch (e) {
			await a(e, t);
		}
		let o = { handled: !1 };
		for (let e of n.slice()) try {
			if (e.rule.match(t)) {
				o = await e.rule.handle(t);
				break;
			}
		} catch (e) {
			await a(e, t);
		}
		try {
			if (o.report === !1) return {
				...o,
				duplicate: !1
			};
			e.report ? await e.report(t, o) : o.handled || console.error(t.error);
		} catch (e) {
			await a(e, t);
		}
		return {
			...o,
			duplicate: !1
		};
	}
	function s(e, t = { source: "manual" }) {
		let n = {
			context: t,
			error: e
		};
		if (!(typeof e == "object" && e || typeof e == "function")) return o(n);
		let i = r.get(e);
		if (i) return i.then((e) => ({
			...e,
			duplicate: !0
		}));
		let a = Promise.resolve().then(() => o(n));
		return r.set(e, a), a;
	}
	function c(e, t) {
		let r = { rule: e };
		return t?.prepend ? n.unshift(r) : n.push(r), function() {
			let e = n.indexOf(r);
			e !== -1 && n.splice(e, 1);
		};
	}
	function l(e) {
		return i.add(e), () => {
			i.delete(e);
		};
	}
	return {
		addRule: c,
		capture: s,
		subscribe: l
	};
}
async function Q5(e, t) {
	if (e.startsWith("data:")) return e;
	let n = await fetch(e, { signal: t });
	if (!n.ok) throw Error(`Resource request failed: ${n.status} ${e}`);
	let r = new Uint8Array(await n.arrayBuffer());
	t?.throwIfAborted();
	let i = "";
	for (let e = 0; e < r.length; e += 8192) i += String.fromCharCode(...r.subarray(e, e + 8192));
	return `data:${n.headers.get("content-type")?.split(";")[0] || "application/octet-stream"};base64,${btoa(i)}`;
}
function $5(e) {
	return JSON.stringify(e).replaceAll("<", "\\3c ");
}
function e7(e) {
	return e.trim().replace(/^["']|["']$/g, "").toLowerCase();
}
function t7(e, t) {
	return JSON.stringify([
		e7(e),
		t.style || "normal",
		(t.weight || "400").replace("normal", "400").replace("bold", "700"),
		(t.unicodeRange || "U+0-10FFFF").replaceAll(" ", "").toUpperCase()
	]);
}
async function n7(e, t) {
	let n = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/g, r;
	for (let i of e.source.matchAll(n)) try {
		let n = await Q5(i[1] ?? i[2] ?? i[3].trim(), t);
		if (typeof FontFace < "u") {
			let t = new FontFace(e.family, `url("${n}")`, e.descriptors);
			typeof t.load == "function" && await t.load();
		}
		return t?.throwIfAborted(), e.css.replace(e.source, `url("${n}")`);
	} catch (e) {
		t?.throwIfAborted(), r = e;
	}
	if (r && !e.source.includes("local(")) throw r;
	return e.css;
}
function r7(e, t) {
	return e.replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/g, (e, n, r, i) => `url(${$5(new URL(n ?? r ?? i.trim(), t).href)})`);
}
function i7(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	function r(e) {
		if (n.has(e)) return;
		n.add(e);
		let t;
		try {
			t = e.cssRules;
		} catch (e) {
			if (e instanceof DOMException && e.name === "SecurityError") return;
			throw e;
		}
		i(t, e.href ?? document.baseURI);
	}
	function i(e, n) {
		for (let a of Array.from(e)) if (a.type === 5) {
			let e = a, r = e.style.getPropertyValue("font-family"), i = r7(e.style.getPropertyValue("src"), n), o = {
				stretch: e.style.getPropertyValue("font-stretch") || "normal",
				style: e.style.getPropertyValue("font-style") || "normal",
				unicodeRange: e.style.getPropertyValue("unicode-range") || "U+0-10FFFF",
				weight: e.style.getPropertyValue("font-weight") || "normal"
			};
			t.push({
				css: r7(e.cssText, n),
				descriptors: o,
				family: e7(r),
				source: i
			});
		} else if (a.type === 3) {
			let e = a.styleSheet;
			e && r(e);
		} else "cssRules" in a && i(a.cssRules, n);
	}
	for (let e of [...Array.from(document.styleSheets), ...document.adoptedStyleSheets ?? []]) e.disabled || r(e);
	for (let n of e) {
		let e = `url(${$5(new URL(n.url, document.baseURI).href)})`, r = n.style ?? "normal", i = n.weight ?? "normal";
		t.push({
			configured: !0,
			css: `@font-face { font-family: ${$5(n.family)}; src: ${e}; font-style: ${r}; font-weight: ${i}; font-display: block; }`,
			descriptors: {
				style: r,
				weight: i
			},
			family: e7(n.family),
			source: e
		});
	}
	return t;
}
async function a7(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = `${t.style ?? "normal"} ${t.weight ?? "400"} 16px ${$5(t.family)}`, n = r.get(e) ?? /* @__PURE__ */ new Set();
		for (let e of t.text || " ") n.add(e);
		r.set(e, n);
	}
	return await Promise.all(Array.from(r, async ([e, r]) => {
		t?.throwIfAborted();
		try {
			let t = await document.fonts.load(e, Array.from(r).join(""));
			for (let e of t) n.add(t7(e.family, e));
		} catch (n) {
			throw t?.throwIfAborted(), new Wm(R("core.font.loadFailed", { font: e }), {
				cause: n,
				code: "render.font-load-failed"
			});
		}
		t?.throwIfAborted();
	})), n;
}
async function o7(e, t, n) {
	let r = e.filter((e) => {
		let n = typeof FontFace > "u" ? e.descriptors : new FontFace(e.family, e.source, e.descriptors);
		return t.has(t7(e.family, n));
	}), i = await Promise.all(r.map((e) => n7(e, n)));
	return Array.from(new Set(i)).join("\n");
}
async function s7(e, t = [], n) {
	if (n?.throwIfAborted(), typeof document > "u" || !document.fonts || e.length === 0) return {
		css: "",
		dispose() {}
	};
	let r = new Set(e.map((e) => e7(e.family))), i = i7(t).filter((e) => r.has(e.family)), a = [];
	function o() {
		for (let e of a) document.fonts.delete(e);
	}
	n?.addEventListener("abort", o, { once: !0 });
	try {
		if (typeof FontFace < "u") for (let e of i) {
			if (!e.configured) continue;
			let t = new FontFace(e.family, e.source, e.descriptors);
			document.fonts.add(t), a.push(t);
		}
		let t = await o7(i, await a7(e, n), n);
		return n?.throwIfAborted(), {
			css: t,
			dispose: o
		};
	} catch (e) {
		throw o(), n?.throwIfAborted(), e instanceof Wm ? e : new Wm(R("core.font.loadFailed", { font: Array.from(r).join(", ") }), {
			cause: e,
			code: "render.font-load-failed"
		});
	} finally {
		n?.removeEventListener("abort", o);
	}
}
function c7(e) {
	typeof document < "u" && document.fonts && e.fonts && typeof document.fonts.forEach == "function" && document.fonts.forEach((t) => {
		t.status === "loaded" && e.fonts.add(t);
	});
}
async function l7(e, t = {}) {
	t.signal?.throwIfAborted();
	let n = t.timeoutMs ?? 6e4;
	if (!Number.isFinite(n) || n <= 0) throw Error("Resource timeout must be a positive finite number");
	let r = new AbortController(), i = () => r.abort(t.signal?.reason);
	t.signal?.addEventListener("abort", i, { once: !0 });
	let a = setTimeout(() => {
		r.abort(new Wm(R("core.frame.loadTimeout"), { code: "render.resource-timeout" }));
	}, n), o = () => {}, s = new Promise((e, t) => {
		o = () => t(r.signal.reason), r.signal.addEventListener("abort", o, { once: !0 });
	});
	try {
		return await Promise.race([e(r.signal), s]);
	} finally {
		clearTimeout(a), t.signal?.removeEventListener("abort", i), r.signal.removeEventListener("abort", o), r.abort();
	}
}
function u7(e, t, n = {}) {
	return new Promise((r, i) => {
		let a = e.contentDocument, o = !1, s = !1, c = new AbortController(), l = /* @__PURE__ */ new WeakMap(), u = n.imageLoadTimeoutMs ?? 15e3, d = setTimeout(() => {
			p(new Wm(R("core.frame.loadTimeout")));
		}, n.timeoutMs ?? 6e4), f = setInterval(h, 100);
		function p(t) {
			o || (o = !0, c.abort(), clearTimeout(d), clearInterval(f), e.removeEventListener("load", v), n.signal?.removeEventListener("abort", m), t ? i(t) : r());
		}
		function m() {
			p(new DOMException("Aborted", "AbortError"));
		}
		function h() {
			let t = e.contentDocument;
			if (o || !t || t === a || t.readyState === "loading") return;
			let r = Array.from(t.images);
			for (let e of r) {
				let t = l.get(e) ?? Date.now();
				l.set(e, t), e.complete || Date.now() - t >= u && _(e);
			}
			Array.from(t.images).every((e) => e.complete) && g(), n.onProgress?.({
				loaded: r.filter((e) => e.complete && e.naturalWidth > 0).length,
				total: r.length
			});
		}
		async function g() {
			let t = e.contentDocument;
			if (!(!t || t === a || t.readyState === "loading" || s || o)) {
				s = !0;
				try {
					if (c7(t), await Promise.all(Array.from(t.images).map(async (e) => {
						let t = l.get(e) ?? Date.now();
						if (l.set(e, t), !e.complete) {
							Date.now() - t >= u && _(e);
							return;
						}
						if (e.naturalWidth === 0) {
							_(e);
							return;
						}
						let n = u - (Date.now() - t);
						if (n <= 0) _(e);
						else try {
							await f7(e, n, c.signal);
						} catch {
							_(e);
						}
					})), Array.from(t.images).some((e) => !e.complete)) {
						s = !1;
						return;
					}
					t.fonts && (t.body.getBoundingClientRect(), await t.fonts.ready, t.fonts.forEach?.((e) => {
						if (e.status === "error") throw new Wm(R("core.font.loadFailed", { font: e.family }), { code: "render.font-load-failed" });
					})), p();
				} catch (e) {
					s = !1, p(e);
				}
			}
		}
		function _(e) {
			o || d7(e, n.onWarning);
		}
		function v() {
			g();
		}
		e.addEventListener("load", v), n.signal?.addEventListener("abort", m, { once: !0 }), n.signal?.aborted ? m() : (n.onProgress?.({
			loaded: 0,
			total: 0
		}), e.srcdoc = t);
	});
}
function d7(e, t) {
	if (!e.parentNode) return;
	let n = e.closest("[data-print-resource-context]")?.dataset.printResourceContext, r = n ? `${n}: ${R("core.image.loadFailedHint")}` : R("core.image.loadFailed", { imageUrl: e.currentSrc || e.getAttribute("src") || "" }), i = e.ownerDocument.createElement("div");
	i.dataset.printImageFailure = "", i.style.cssText = e.style.cssText, Object.assign(i.style, {
		alignItems: "center",
		background: "#f3f3f3",
		border: "1px dashed #999999",
		boxSizing: "border-box",
		color: "#666666",
		display: "flex",
		fontSize: "12px",
		justifyContent: "center",
		overflow: "hidden",
		overflowWrap: "anywhere",
		textAlign: "center"
	}), i.textContent = e.alt || R("core.image.loadFailedHint"), i.title = r, e.replaceWith(i), e.removeAttribute("src"), t?.(r);
}
async function f7(e, t, n) {
	await l7(async () => {
		if (typeof e.decode == "function" && await e.decode(), !e.naturalWidth) throw Error("Image unavailable");
	}, {
		signal: n,
		timeoutMs: t
	});
}
async function p7(e, t) {
	await Promise.all(Array.from(e.querySelectorAll("img"), async (e) => {
		try {
			await f7(e, t.imageLoadTimeoutMs ?? 15e3, t.signal);
		} catch {
			t.signal?.aborted || d7(e, t.onWarning);
		}
	}));
}
var m7 = ":root {\n  --light-bg-deep: #dde3ec;\n  --preview-canvas-background: var(--dark-bg-deep);\n}\n\n:root[theme-mode='light'] {\n  --preview-canvas-background: var(--light-bg-deep);\n}\n", h7 = 24, g7 = 32, _7 = 16e6, v7 = 2;
async function y7(e, t, n) {
	let r = await t.renderPage(0, n.signal);
	await u7(e, t.frameHtml(r, "@media screen {\n    html { overflow-anchor: none; }\n    body { padding: 0 !important; }\n    [data-preview-track] { position: relative; }\n    [data-preview-slot] { position: absolute; }\n    [data-preview-slot] > [data-print-page] { margin: 0 !important; }\n  }"), n);
	let i = e.contentDocument, a = e.contentWindow, o = e.ownerDocument.defaultView ?? window, s = i?.scrollingElement, c = i?.querySelector("[data-print-page]");
	if (!i || !a || !s || !c) throw Error("Preview frame is unavailable");
	let l = s, u = i.createElement("div");
	u.dataset.previewTrack = "", u.dataset.previewPageCount = String(t.pages.length), i.body.append(u);
	let d = b7(u, t, o, n), f = /* @__PURE__ */ new Set(), p = t.pages.map(({ height: e, width: t }) => ({
		height: rm(e),
		width: rm(t)
	})), m = p.reduce((e, t) => Math.max(e, t.width), 0), h = [], g = !1, _ = !1, v = 1, y = 0, b = 0, x = 0, S = 0, C;
	function w(e) {
		if (e !== y) {
			y = e;
			for (let t of f) t(e);
		}
	}
	function T(e) {
		let t = 0, n = h.length - 1;
		for (; t < n;) {
			let r = Math.ceil((t + n) / 2);
			h[r] <= e ? t = r : n = r - 1;
		}
		return t;
	}
	function E() {
		return Math.max(1, x - l.clientHeight) / Math.max(1, S - l.clientHeight);
	}
	function D(e) {
		if (g) return;
		let t = l.scrollTop, n = _ ? 0 : t * E(), r = _ ? y : T(n + g7), i = _ ? y : T(n + l.clientHeight);
		!_ && e === void 0 && t !== C && (C = void 0, w(t > 0 && t + l.clientHeight >= S - 1 ? p.length - 1 : r));
		let a = _ ? y : Math.max(0, Math.min(r, y) - v7), o = _ ? y : Math.min(p.length - 1, Math.max(i, y) + v7);
		d.retain(a, o);
		let s = [y, ...Array.from({ length: o - a + 1 }, (e, t) => a + t).filter((e) => e !== y)];
		for (let e of s) {
			let r = d.mount(e), i = p[e];
			r.style.top = `${_ ? g7 : h[e] - n + t}px`, r.style.left = `max(${g7}px, calc((100% - ${i.width * v}px) / 2))`, r.style.width = `${i.width * v}px`, r.style.height = `${i.height * v}px`, r.style.setProperty("--preview-page-scale", String(v));
		}
	}
	function O() {
		let e = g7;
		for (let [t, n] of p.entries()) h[t] = e, e += n.height * v + h7;
		x = (_ ? g7 + p[y].height * v : e - h7) + g7, S = Math.min(x, _7), u.style.height = `${S}px`, u.style.minWidth = `${(_ ? p[y].width : m) * v + 64}px`;
	}
	function k(e) {
		w(Math.max(0, Math.min(e, p.length - 1))), _ && O(), l.scrollTop = _ ? 0 : h[y] / E(), C = l.scrollTop, D(y);
	}
	function ee() {
		b ||= o.requestAnimationFrame(() => {
			b = 0, D();
		});
	}
	let A = i.createElement("style");
	return A.textContent = "[data-preview-slot] > [data-print-page] { zoom: var(--preview-page-scale, 1) !important; }", i.head.append(A), a.addEventListener("scroll", ee, { passive: !0 }), a.addEventListener("resize", ee), d.mount(0, c), O(), D(0), {
		configure(e, t, n) {
			if (v === e && _ === t) return;
			if (!n || _ !== t) {
				v = e, _ = t, O(), k(y);
				return;
			}
			let r = l.scrollTop * E() + n.y, i = _ ? y : T(r), a = _ ? g7 : h[i], o = p[i].width, s = Math.max(g7, (u.clientWidth - o * v) / 2), c = (l.scrollLeft + n.x - s) / v, d = (r - a) / v;
			v = e, O();
			let f = _ ? g7 : h[i], m = Math.max(g7, (u.clientWidth - o * v) / 2);
			l.scrollLeft = m + c * v - n.x, l.scrollTop = (f + d * v - n.y) / E(), C = l.scrollTop, D(y);
		},
		dispose() {
			g || (g = !0, o.cancelAnimationFrame(b), a.removeEventListener("scroll", ee), a.removeEventListener("resize", ee), d.retain(0, -1), f.clear(), u.remove(), A.remove());
		},
		onPageChange(e) {
			return f.add(e), () => {
				f.delete(e);
			};
		},
		select: k
	};
}
function b7(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	async function a(e, i, a) {
		try {
			await new Promise((e) => n.setTimeout(e, 0)), a.throwIfAborted();
			let o = await t.renderPage(e, a);
			a.throwIfAborted(), i.innerHTML = o, await p7(i, {
				...r,
				signal: a
			});
		} catch (e) {
			a.aborted || r.onError(e);
		}
	}
	return {
		mount(t, n) {
			let r = i.get(t);
			if (r) return r.element;
			let o = e.ownerDocument.createElement("div");
			o.dataset.previewSlot = String(t);
			let s = new AbortController();
			return i.set(t, {
				element: o,
				resources: s
			}), e.append(o), n ? o.append(n) : a(t, o, s.signal), o;
		},
		retain(e, t) {
			for (let [n, { element: r, resources: a }] of i) (n < e || n > t) && (a.abort(), r.remove(), i.delete(n));
		}
	};
}
function x7(e, t) {
	let { ownerDocument: n } = e, r = n.createElement("div");
	r.dataset.previewLoading = "", r.style.cssText = "position:absolute;inset:0;z-index:1;display:grid;place-content:center;justify-items:center;gap:12px;background:var(--color-floating-panel,Canvas);color:var(--color-ink,CanvasText);font:inherit";
	let i = n.createElement("span");
	i.setAttribute("role", "status"), i.textContent = R("core.output.loadingPreview");
	let a = n.createElement("button");
	return a.type = "button", a.textContent = R("core.output.closePreview"), a.onclick = t, r.append(i, a), e.append(r), () => r.remove();
}
var S7 = 6e4;
function C7(e) {
	let t = e.contentDocument;
	if (!t) return;
	let n = t.createElement("style");
	n.textContent = `${K5}\n${m7}
@media screen { body { background: var(--preview-canvas-background); } }`, t.head.append(n);
	let r = e.ownerDocument.documentElement, i = t.documentElement;
	function a() {
		let e = r.getAttribute("theme-mode");
		e === null ? i.removeAttribute("theme-mode") : i.setAttribute("theme-mode", e);
	}
	a();
	let o = new MutationObserver(a);
	return o.observe(r, { attributeFilter: ["theme-mode"] }), function() {
		o.disconnect();
	};
}
function w7(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = !1;
	function a() {
		if (!i) {
			i = !0;
			for (let e of n) e.abort();
			for (let e of t) e.close();
			for (let e of r) clearTimeout(e);
			r.clear();
		}
	}
	function o(e) {
		if (i) throw e.close(), Error("Output runtime has been disposed");
		let n = {
			close() {
				e.close(), t.delete(n);
			},
			get element() {
				return e.element;
			},
			get warnings() {
				return e.warnings;
			}
		};
		return t.add(n), n;
	}
	async function s(r, a = {}, o = !1) {
		if (i) throw Error("Output runtime has been disposed");
		a.signal?.throwIfAborted();
		let s = new AbortController(), c = () => s.abort(a.signal?.reason);
		a.signal?.addEventListener("abort", c, { once: !0 }), n.add(s);
		let l = document.createElement("iframe");
		l.title = R("core.output.previewTitle"), l.setAttribute("sandbox", "allow-same-origin allow-modals"), l.style.cssText = o ? "position:fixed;width:0;height:0;border:0;visibility:hidden" : "width:100%;height:100%;border:0;background:white";
		let u, d, f, p, m, h, g = {
			close() {
				s.abort(), m?.(), h?.(), p?.(), l.remove(), u?.remove(), t.delete(g);
			},
			element: l,
			warnings: []
		};
		t.add(g);
		try {
			if (!o && !a.container) {
				u = document.createElement("div"), u.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:white;display:flex;flex-direction:column";
				let e = document.createElement("button");
				d = e, e.hidden = typeof r == "function", e.textContent = "×", e.setAttribute("aria-label", R("core.output.closePreview")), e.onclick = () => g.close(), u.append(e, l), document.body.append(u);
			} else {
				let e = a.container ?? document.body;
				!o && typeof r == "function" ? (u = document.createElement("div"), u.style.cssText = "position:relative;width:100%;height:100%", u.append(l), e.append(u)) : e.append(l);
			}
			let t;
			if (typeof r == "string") t = {
				html: r,
				warnings: []
			};
			else {
				if (!u) throw Error("Preview host is unavailable");
				f = x7(u, g.close), await eh(l.ownerDocument.defaultView ?? window, s.signal), t = await r(s.signal), h = t.paged?.dispose, s.signal.throwIfAborted();
			}
			g.warnings = t.warnings;
			let n = {
				imageLoadTimeoutMs: e?.(),
				onWarning(e) {
					g.warnings.includes(e) || g.warnings.push(e);
				},
				signal: s.signal,
				timeoutMs: a.timeoutMs
			};
			return t.paged ? m = (await y7(l, t.paged, {
				...n,
				onError(e) {
					n.onWarning(String(e));
				}
			})).dispose : await u7(l, t.html, n), s.signal.throwIfAborted(), f?.(), d && (d.hidden = !1), o || (p = C7(l)), g;
		} catch (e) {
			throw g.close(), e;
		} finally {
			n.delete(s), a.signal?.removeEventListener("abort", c);
		}
	}
	async function c(e, t, n) {
		let i = await s(e, t, !0), a = i.element.contentWindow;
		if (!a) throw i.close(), new Wm(R("core.output.windowUnavailable"), { code: "print.frame-unavailable" });
		function o() {
			c && (clearTimeout(c), r.delete(c)), a?.removeEventListener("afterprint", o), i.close();
		}
		a.addEventListener("afterprint", o, { once: !0 });
		let c = setTimeout(o, S7);
		r.add(c);
		try {
			return n ? n(a) : (a.focus(), a.print()), i.warnings;
		} catch (e) {
			throw o(), e;
		}
	}
	return {
		dispose: a,
		preview: s,
		print: c,
		track: o
	};
}
var T7 = class {
	parsers = /* @__PURE__ */ new Map();
	get(e, t = P6) {
		return this.parsers.get(e)?.get(t);
	}
	list() {
		return [...this.parsers.values()].flatMap((e) => [...e.values()]);
	}
	register(e) {
		let t = F6(e.version);
		if (t !== "1.0.0" && !e.render) throw Error(`Parser version ${t} must provide a complete render implementation`);
		let n = this.parsers.get(e.id) ?? /* @__PURE__ */ new Map();
		if (n.has(t)) throw Error(R("parser.types.duplicateParser", { parserId: e.id }));
		n.set(t, e), this.parsers.set(e.id, n);
	}
	unregister(e, t = P6) {
		let n = this.parsers.get(e), r = n?.delete(t) ?? !1;
		return n?.size === 0 && this.parsers.delete(e), r;
	}
}, E7 = class {
	elements;
	id = "html";
	get label() {
		return R("parser.htmlParser.displayName");
	}
	constructor(e = ah) {
		this.elements = e;
	}
	async parse(e, t = {}) {
		if (e.pages.length === 0) throw new Wm(R("parser.htmlParser.emptyDocument"), {
			code: "parse.no-pages",
			detail: R("parser.htmlParser.emptyDocumentDetail")
		});
		let n = [], r = e.pages.length;
		for (let [i, a] of e.pages.entries()) t.signal?.throwIfAborted(), n.push(await this.renderPage(a, e, i, t)), t.onProgress?.({
			completed: i + 1,
			stage: "render",
			total: r
		}), i % 4 == 3 && (await Ym(t.waitIfPaused), await Xm(t.signal));
		return await Ym(t.waitIfPaused), t.signal?.throwIfAborted(), t.onProgress?.({
			completed: 0,
			stage: "serialize",
			total: 1
		}), this.serialize(e, t, n.join("\n"));
	}
	preparePreview(e, t) {
		let { onWarning: n } = t, r = new AbortController(), i = (t, i) => this.renderPage(t, e, i, {
			onWarning(e) {
				s.has(e) || (s.add(e), n?.(e));
			},
			signal: r.signal
		}), a = {
			fontCss: t.fontCss,
			onWarning: n,
			title: t.title
		}, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
		return {
			dispose() {
				r.abort(), o.clear();
			},
			frameHtml: (t, n) => this.serialize(e, a, t, { extraStyle: n }),
			pages: e.pages.map(({ height: e, width: t }) => ({
				height: D7(e),
				width: D7(t)
			})),
			async renderPage(t, n) {
				n?.throwIfAborted(), r.signal.throwIfAborted();
				let a = e.pages[t];
				if (!a) throw RangeError(`Invalid preview page: ${t}`);
				let s = o.get(t);
				if (s) o.delete(t), o.set(t, s);
				else if (s = i(a, t).catch((e) => {
					throw o.get(t) === s && o.delete(t), e;
				}), o.set(t, s), o.size > 20) {
					let e = o.keys().next().value;
					e !== void 0 && o.delete(e);
				}
				let c = await s;
				return n?.throwIfAborted(), r.signal.throwIfAborted(), c;
			},
			toHTML: (t) => this.parse(e, {
				...a,
				signal: t ? AbortSignal.any([t, r.signal]) : r.signal
			})
		};
	}
	renderElement(e, t, n, r, i) {
		let a = this.elements.get(e.type);
		if (!e.visible) return "";
		if (!a) throw Error(R("core.documentModel.unregisteredElementType", { elementType: e.type }));
		let o = a.toHtml({
			document: r,
			node: e,
			onWarning: i,
			page: n,
			props: e.props
		}), s = {
			height: `${Math.ceil(e.height * 1e3) / 1e3}mm`,
			left: `${D7(e.x)}mm`,
			position: "absolute",
			top: `${D7(e.y)}mm`,
			width: `${D7(e.width)}mm`,
			zIndex: String(t + 1)
		};
		return e.rotation && (s.transform = `rotate(${D7(e.rotation)}deg)`), e.opacity < 1 && (s.opacity = String(e.opacity)), `<div style="${vg(s)}">${o}</div>`;
	}
	async renderPage(e, t, n, r) {
		let i = [];
		for (let [n, a] of e.elements.entries()) {
			r.signal?.throwIfAborted();
			try {
				let o = this.renderElement(a, n, e, t, r.onWarning);
				o !== "" && i.push(o);
			} catch (e) {
				r.signal?.throwIfAborted(), Jm(a, e, r.onWarning);
			}
			n % 16 == 15 && (await Xm(r.signal), await Ym(r.waitIfPaused));
		}
		let a = i.join("\n");
		return [
			`<section data-print-page style="page:printPage${n};width:${D7(e.width)}mm;height:${D7(e.height)}mm;background:${v_(e.background)}">`,
			a,
			"</section>"
		].join("\n");
	}
	serialize(e, t, n, r) {
		let i = e.pages[0], a = O7(t.title ?? e.name), o = r ? [] : e.pages.map((e, t) => `@page printPage${t} { size: ${D7(e.width)}mm ${D7(e.height)}mm; margin: 0; }`);
		return [
			"<!doctype html>",
			"<html lang=\"zh-CN\">",
			"<head>",
			"<meta charset=\"UTF-8\" />",
			`<title>${a}</title>`,
			"<style>",
			(t.fontCss ?? "").replaceAll("<", "\\3c "),
			`@page { size: ${D7(i.width)}mm ${D7(i.height)}mm; margin: 0; }`,
			...o,
			"*, *::before, *::after { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }",
			"html, body { margin: 0; padding: 0; background: #ffffff; }",
			"[data-print-page] { position: relative; overflow: hidden; break-after: page; page-break-after: always; }",
			"[data-print-page]:last-child { break-after: auto; page-break-after: auto; }",
			"@media screen {",
			"  body { background: #525659; padding: 24px 0; }",
			"  [data-print-page] { margin: 0 auto 24px; box-shadow: 0 2px 14px rgba(0, 0, 0, 0.45); }",
			"}",
			r?.extraStyle ?? "",
			"</style>",
			"</head>",
			"<body>",
			n,
			"</body>",
			"</html>"
		].join("\n");
	}
};
function D7(e) {
	return Math.round(e * 100) / 100;
}
function O7(e) {
	return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
var k7 = /* @__PURE__ */ new WeakMap(), A7 = 300 / 25.4, j7 = class {
	pdf;
	page;
	pdfLib;
	elementOpacity = 1;
	fonts;
	webFonts = /* @__PURE__ */ new Set();
	constructor(e, t, n) {
		this.pdf = e, this.page = t, this.pdfLib = n;
		let r = k7.get(e);
		r || (r = /* @__PURE__ */ new Map(), k7.set(e, r)), this.fonts = r, typeof document < "u" && document.fonts?.forEach((e) => {
			e.status === "loaded" && this.webFonts.add(e.family.replace(/^["']|["']$/g, "").toLowerCase());
		});
	}
	async codeLabel(e) {
		let t = this.color(e.color);
		if (!t || !e.text) return;
		let n = await this.nativeFont({
			fontFamily: "monospace",
			fontWeight: "bold"
		}), r = n.widthOfTextAtSize(e.text, e.fontSizePt);
		this.page.drawText(e.text, {
			color: t.value,
			font: n,
			opacity: t.opacity,
			size: e.fontSizePt,
			x: P7(e.align, z(e.x), r),
			y: this.page.getHeight() - z(e.y)
		});
	}
	ellipse(e, t, n, r, i) {
		let a = this.shapeStyle(i);
		a && this.page.drawEllipse({
			...a,
			x: z(e + n / 2),
			xScale: z(n / 2),
			y: this.page.getHeight() - z(t + r / 2),
			yScale: z(r / 2)
		});
	}
	fillRects(e, t) {
		let n = this.color(t);
		if (!n || e.length === 0) return;
		let r = this.pdf.context.obj({
			ca: n.opacity,
			Type: "ExtGState"
		}), i = this.page.node.newExtGState("FillOpacity", r), a = this.page.getHeight();
		this.page.pushOperators(this.pdfLib.pushGraphicsState(), this.pdfLib.setGraphicsState(i), this.pdfLib.setFillingColor(n.value));
		try {
			for (let { height: t, width: n, x: r, y: i } of e) this.page.pushOperators(this.pdfLib.rectangle(z(r), a - z(i + t), z(n), z(t)));
			this.page.pushOperators(this.pdfLib.fill());
		} finally {
			this.page.pushOperators(this.pdfLib.endPath(), this.pdfLib.popGraphicsState());
		}
	}
	async image(e, t, n, r, i, a, o) {
		let s = typeof e == "string" ? e : e.toDataURL("image/png"), c = t?.toUpperCase() ?? Tg(s), l = c === "JPEG" || c === "JPG" ? await this.pdf.embedJpg(s) : await this.pdf.embedPng(s);
		await this.withClip(o, () => {
			this.page.drawImage(l, {
				height: z(a),
				opacity: this.elementOpacity,
				width: z(i),
				x: z(n),
				y: this.page.getHeight() - z(r + a)
			});
		});
	}
	line(e, t, n, r, i) {
		let a = this.color(i.color);
		!a || i.widthMm <= 0 || this.page.drawLine({
			color: a.value,
			dashArray: i.dashMm?.map(z),
			end: {
				x: z(n),
				y: this.page.getHeight() - z(r)
			},
			opacity: a.opacity,
			start: {
				x: z(e),
				y: this.page.getHeight() - z(t)
			},
			thickness: z(Math.max(.05, i.widthMm))
		});
	}
	path(e, t) {
		let n = this.shapeStyle(t);
		if (n) {
			this.page.pushOperators(this.pdfLib.pushGraphicsState(), this.pdfLib.setLineJoin(this.pdfLib.LineJoinStyle.Round));
			try {
				this.page.drawSvgPath(e, {
					...n,
					borderDashArray: t.dashMm,
					borderLineCap: this.pdfLib.LineCapStyle.Round,
					borderWidth: am(n.borderWidth),
					scale: z(1),
					y: this.page.getHeight()
				});
			} finally {
				this.page.pushOperators(this.pdfLib.popGraphicsState());
			}
		}
	}
	rect(e, t, n, r, i) {
		let a = Math.min(Math.max(0, i.radiusMm ?? 0), n / 2, r / 2);
		if (a > 0) {
			let o = e + n, s = t + r, c = a * .5522847498;
			this.path([
				[
					"M",
					e + a,
					t
				].join(" "),
				[
					"L",
					o - a,
					t
				].join(" "),
				[
					"C",
					o - a + c,
					t,
					o,
					t + a - c,
					o,
					t + a
				].join(" "),
				[
					"L",
					o,
					s - a
				].join(" "),
				[
					"C",
					o,
					s - a + c,
					o - a + c,
					s,
					o - a,
					s
				].join(" "),
				[
					"L",
					e + a,
					s
				].join(" "),
				[
					"C",
					e + a - c,
					s,
					e,
					s - a + c,
					e,
					s - a
				].join(" "),
				[
					"L",
					e,
					t + a
				].join(" "),
				[
					"C",
					e,
					t + a - c,
					e + a - c,
					t,
					e + a,
					t
				].join(" "),
				"Z"
			].join(" "), i);
			return;
		}
		let o = this.shapeStyle(i);
		o && this.page.drawRectangle({
			...o,
			height: z(r),
			width: z(n),
			x: z(e),
			y: this.page.getHeight() - z(t + r)
		});
	}
	async text(e) {
		if (__(e.color) || !e.text) return;
		let t = e.paddingMm ?? 0, n = e.x + t, r = e.y + t, i = e.width - t * 2, a = e.height - t * 2;
		if (i <= 0 || a <= 0) return;
		let o = Math.max(1, e.fontSizePt), s = om(e.letterSpacingPt), c = e.lineHeight > 0 ? e.lineHeight : 1.2, l = T8({
			fontFamily: e.fontFamily,
			fontSize: o,
			fontStyle: e.fontStyle,
			fontWeight: e.fontWeight
		}, om(o)), u = i * tm, d = e.singleLine ? [A8(e.text, l, u, s)] : F8(e.text, l, u, s, e.wrapMode), f = d.every((e) => C8(e) && !/[\t\r\n]/.test(e)) && !w8(e.fontFamily) && e.fontFamily in S8 && !this.webFonts.has(e.fontFamily.toLowerCase()), p = am(o * c), m = k8(l, om(o), c) / tm, h = M7(e.verticalAlign, r, a, d.length * p);
		f ? await this.withClip(e, () => this.drawTextNative(e, d, n, i, o, h, p, m)) : await this.drawTextRaster(e, d, n, i, l, o, s, h, p, m);
	}
	async withElementTransform(e, t) {
		let n = this.elementOpacity, r = sm(e.opacity, 0, 1);
		this.page.pushOperators(this.pdfLib.pushGraphicsState());
		try {
			this.elementOpacity = r;
			let n = this.pdf.context.obj({
				CA: r,
				ca: r,
				Type: "ExtGState"
			}), i = this.page.node.newExtGState("ElementOpacity", n);
			if (this.page.pushOperators(this.pdfLib.setGraphicsState(i)), e.rotation) {
				let t = -e.rotation * Math.PI / 180, n = Math.sin(t), r = Math.cos(t), i = z(e.x + e.width / 2), a = this.page.getHeight() - z(e.y + e.height / 2);
				this.page.pushOperators(this.pdfLib.concatTransformationMatrix(r, n, -n, r, i * (1 - r) + a * n, a * (1 - r) - i * n));
			}
			await t();
		} finally {
			this.page.pushOperators(this.pdfLib.popGraphicsState()), this.elementOpacity = n;
		}
	}
	color(e) {
		if (__(e)) return null;
		let t = h_(e);
		return t ? {
			opacity: this.elementOpacity * t.alpha,
			value: this.pdfLib.rgb(t.r / 255, t.g / 255, t.b / 255)
		} : null;
	}
	async drawTextNative(e, t, n, r, i, a, o, s) {
		let c = this.color(e.color);
		if (!c) return;
		let l = await this.nativeFont(e);
		for (let [u, d] of t.entries()) {
			if (!d) continue;
			let t = l.widthOfTextAtSize(d, i) + Math.max(0, Array.from(d).length - 1) * e.letterSpacingPt, f = N7(e.align, n, r), p = P7(e.align, z(f), t), m = a + u * o + s;
			this.page.pushOperators(this.pdfLib.pushGraphicsState(), this.pdfLib.setCharacterSpacing(e.letterSpacingPt));
			try {
				this.page.drawText(d, {
					color: c.value,
					font: l,
					opacity: c.opacity,
					size: i,
					x: p,
					y: this.page.getHeight() - z(m)
				});
			} finally {
				this.page.pushOperators(this.pdfLib.popGraphicsState());
			}
			if (e.textDecoration && e.textDecoration !== "none") {
				let n = e.textDecoration === "underline" ? m + am(i * .12) : a + (u + .5) * o;
				this.line(am(p), n, am(p + t), n, {
					color: e.color,
					widthMm: am(Math.max(.5, i / 14))
				});
			}
		}
	}
	async drawTextRaster(e, t, n, r, i, a, o, s, c, l) {
		let u = document.createElement("canvas");
		u.width = Math.max(1, Math.round(e.width * A7)), u.height = Math.max(1, Math.round(e.height * A7));
		let d = u.getContext("2d");
		if (!d) return;
		d.scale(A7 / tm, A7 / tm), d.font = i;
		let f = "letterSpacing" in d;
		f && (d.letterSpacing = `${o}px`), d.fillStyle = e.color, d.textBaseline = "alphabetic", d.textAlign = e.align === "justify" ? "left" : e.align;
		let p = N7(e.align, n - e.x, r), m = f && e.align === "center" ? o / 2 : 0, h = p * tm + m;
		for (let [n, r] of t.entries()) {
			if (!r) continue;
			let t = s - e.y + n * c + l;
			if (d.fillText(r, h, t * 3.7795275590551185), e.textDecoration && e.textDecoration !== "none") {
				let l = O8(r, i, o) / tm, u = P7(e.align, p, l), f = e.textDecoration === "underline" ? t + am(a * .12) : s - e.y + (n + .5) * c;
				d.fillRect(u * tm, (f - am(Math.max(.5, a / 28))) * tm, l * tm, om(Math.max(.5, a / 14)));
			}
		}
		await this.image(u, "PNG", e.x, e.y, e.width, e.height);
	}
	nativeFont(e) {
		let t = S8[e.fontFamily] ?? "helvetica", n = String(e.fontWeight) === "700" || e.fontWeight === "bold", r = e.fontStyle === "italic", i = "normal";
		n && r ? i = "boldItalic" : n ? i = "bold" : r && (i = "italic");
		let a = t + ":" + i, o = this.fonts.get(a);
		if (!o) {
			let e = this.pdfLib.StandardFonts, n = {
				courier: {
					bold: e.CourierBold,
					boldItalic: e.CourierBoldOblique,
					italic: e.CourierOblique,
					normal: e.Courier
				},
				helvetica: {
					bold: e.HelveticaBold,
					boldItalic: e.HelveticaBoldOblique,
					italic: e.HelveticaOblique,
					normal: e.Helvetica
				},
				times: {
					bold: e.TimesRomanBold,
					boldItalic: e.TimesRomanBoldItalic,
					italic: e.TimesRomanItalic,
					normal: e.TimesRoman
				}
			}, r = n[t] ?? n.helvetica;
			o = this.pdf.embedFont(r[i]), this.fonts.set(a, o);
		}
		return o;
	}
	shapeStyle(e) {
		let t = this.color(e.fill), n = (e.strokeWidthMm ?? 0) > 0 ? this.color(e.stroke) : null;
		return !t && !n ? null : {
			borderColor: n?.value,
			borderDashArray: e.dashMm?.map(z),
			borderOpacity: n?.opacity,
			borderWidth: n ? z(Math.max(.05, e.strokeWidthMm ?? 0)) : 0,
			color: t?.value,
			opacity: t?.opacity
		};
	}
	async withClip(e, t) {
		if (!e) await t();
		else {
			this.page.pushOperators(this.pdfLib.pushGraphicsState(), this.pdfLib.rectangle(z(e.x), this.page.getHeight() - z(e.y + e.height), z(e.width), z(e.height)), this.pdfLib.clip(), this.pdfLib.endPath());
			try {
				await t();
			} finally {
				this.page.pushOperators(this.pdfLib.popGraphicsState());
			}
		}
	}
};
function M7(e, t, n, r) {
	return e === "middle" ? t + Math.max(0, (n - r) / 2) : e === "bottom" ? t + Math.max(0, n - r) : t;
}
function N7(e, t, n) {
	return e === "center" ? t + n / 2 : e === "right" ? t + n : t;
}
function P7(e, t, n) {
	return e === "center" ? t - n / 2 : e === "right" ? t - n : t;
}
function F7() {
	return import("./es-CtD7gALS-M4G_zW1H.js");
}
var I7 = class {
	elements;
	id = "pdf";
	get label() {
		return R("parser.pdfParser.displayName");
	}
	constructor(e = ah) {
		this.elements = e;
	}
	async parse(e, t = {}) {
		if (e.pages.length === 0) throw new Wm(R("parser.pdfParser.emptyDocument"), {
			code: "parse.no-pages",
			detail: R("parser.pdfParser.emptyDocumentDetail")
		});
		t.signal?.throwIfAborted();
		let n = await F7();
		t.signal?.throwIfAborted();
		let r = await n.PDFDocument.create();
		for (let [i, a] of e.pages.entries()) {
			t.signal?.throwIfAborted();
			let o = new j7(r, r.addPage([z(a.width), z(a.height)]), n);
			await this.renderPage(o, a, e, t), t.onProgress?.({
				completed: i + 1,
				stage: "render",
				total: e.pages.length
			}), await Ym(t.waitIfPaused), await Xm(t.signal);
		}
		t.onProgress?.({
			completed: 1,
			stage: "serialize",
			total: 1
		});
		let i = await r.save();
		return t.signal?.throwIfAborted(), new Blob([new Uint8Array(i)], { type: "application/pdf" });
	}
	async renderPage(e, t, n, r) {
		let i = v_(t.background);
		i !== "#ffffff" && e.rect(0, 0, t.width, t.height, { fill: i });
		for (let [i, a] of t.elements.entries()) {
			if (r.signal?.throwIfAborted(), !a.visible) continue;
			let o = this.elements.get(a.type);
			if (!o) Jm(a, Error(R("core.documentModel.unregisteredElementType", { elementType: a.type })), r.onWarning);
			else {
				try {
					await e.withElementTransform(a, async () => {
						await o.toPdf({
							document: n,
							draw: e,
							imageLoadTimeoutMs: r.imageLoadTimeoutMs,
							node: a,
							onWarning: r.onWarning,
							page: t,
							pdf: e.pdf,
							pdfPage: e.page,
							props: a.props,
							signal: r.signal
						});
					});
				} catch (e) {
					r.signal?.throwIfAborted(), Jm(a, e, r.onWarning);
				}
				i % 4 == 3 && (await Ym(r.waitIfPaused), await Xm(r.signal));
			}
		}
	}
};
function L7(e = G5()) {
	let t = new E7(e), n = new I7(e), r = new T7();
	return r.register(t), r.register(n), {
		elements: e,
		html: t,
		pdf: n,
		registry: r
	};
}
var R7 = L7();
R7.html, R7.pdf;
var z7 = R7.registry;
R7.elements;
function B7(e = {}) {
	let t = new ih();
	for (let n of [
		...e.builtinElements ?? [],
		...e.resources?.flatMap((e) => e.elements?.() ?? []) ?? [],
		...e.elements ?? []
	]) t.unregister(n.type), t.register(rh(n));
	let { registry: n } = L7(t);
	for (let t of [...e.resources?.flatMap((e) => e.parsers?.() ?? []) ?? [], ...e.parsers ?? []]) n.unregister(t.id, t.version), n.register(t);
	return {
		elements: t,
		parsers: n
	};
}
function V7(e, t, n) {
	async function r(r, i, a) {
		if (!t) throw Error("Browser output is unavailable in this editor context");
		let o = await e.html(r, i, void 0, {
			signal: a?.signal,
			timeoutMs: a?.timeoutMs
		});
		return n(), {
			browser: t,
			result: o
		};
	}
	return {
		async preview(r, i, a) {
			return l7(async (o) => {
				if (!t) throw Error("Browser output is unavailable in this editor context");
				return t.preview(async (t) => {
					let o = {
						...a,
						signal: t
					}, s = e.preview ? await e.preview(r, i, o) : await e.html(r, i, void 0, o);
					try {
						t.throwIfAborted(), n();
					} catch (e) {
						throw s.paged?.dispose(), e;
					}
					return s;
				}, {
					...a,
					signal: o
				});
			}, a);
		},
		async print(e, t, n) {
			return l7(async (i) => {
				let a = {
					...n,
					signal: i
				}, { browser: o, result: s } = await r(e, t, a), c = await o.print(s.html, a);
				return { warnings: [...s.warnings, ...c] };
			}, n);
		},
		toHTML: e.html,
		toPDF: e.pdf
	};
}
var H7 = "designer.print.targets";
function U7(e) {
	return typeof e == "object" && !!e && "id" in e && typeof e.id == "string" && !!e.id.trim() && (!("default" in e) || e.default === void 0 || typeof e.default == "boolean") && "print" in e && typeof e.print == "function";
}
function W7(e) {
	let t = /* @__PURE__ */ new Set(), n = !1;
	for (let r of e) {
		if (!U7(r)) throw Error("Invalid print target");
		if (t.has(r.id)) throw Error(`Duplicate print target: ${r.id}`);
		if (r.default && n) throw Error(`Conflicting default print target: ${r.id}`);
		t.add(r.id), n ||= r.default === !0;
	}
}
async function G7(e, t, n, r, i) {
	r?.signal?.throwIfAborted();
	let a = r?.target, o = a === void 0 ? e.find((e) => e.default) : e.find((e) => e.id === a);
	if (!o) {
		if (r?.target === void 0) return i(r);
		throw Error(`Print target is not registered: ${a}`);
	}
	return o.print({
		document: c3(t),
		input: c3(n),
		options: {
			...r,
			target: o.id
		}
	});
}
function K7(e, t = ah) {
	let n = t.get(e.type);
	if (!n?.useLayoutBoundsForSelection || e.width <= 0 || e.height <= 0) return e;
	let r = n.getLayoutBounds?.({
		...e,
		rotation: 0
	});
	return !r || r.width <= 0 || r.height <= 0 ? e : r;
}
function q7(e, t = ah) {
	let n = K7(e, t);
	if (n === e || e.rotation === 0) return n;
	let r = bm(e), i = bm(n), a = xm({
		x: i.x - r.x,
		y: i.y - r.y
	}, e.rotation);
	return {
		height: n.height,
		width: n.width,
		x: r.x + a.x - n.width / 2,
		y: r.y + a.y - n.height / 2
	};
}
function J7(e, t = ah) {
	return t.get(e.type)?.getLayoutBounds?.(e) ?? pm(e, e.rotation);
}
function Y7(e, t = ah) {
	return mm(e.map((e) => J7(e, t)));
}
var X7 = new class {
	definitions = /* @__PURE__ */ new Map();
	get(e) {
		return this.definitions.get(e)?.at(-1)?.definition;
	}
	list() {
		return [...this.definitions.keys()].flatMap((e) => {
			let t = this.get(e);
			return t ? [t] : [];
		});
	}
	register(e) {
		let t = this.definitions.get(e.name) ?? [], n = { definition: e };
		return t.push(n), this.definitions.set(e.name, t), () => {
			let r = t.indexOf(n);
			r < 0 || (t.splice(r, 1), t.length === 0 && this.definitions.delete(e.name));
		};
	}
}(), Z7 = [
	{
		label: () => R("designer.documentVariables.pageNumber"),
		name: "pageNumber",
		resolve: (e) => e.pageNumber,
		type: "number"
	},
	{
		label: () => R("designer.documentVariables.pageCount"),
		name: "pageCount",
		resolve: (e) => e.pageCount,
		type: "number"
	},
	{
		label: () => R("designer.documentVariables.now"),
		name: "now",
		resolve: (e) => e.now,
		type: "date"
	},
	{
		label: () => R("designer.documentVariables.documentName"),
		name: "documentName",
		resolve: (e) => e.documentName,
		type: "string"
	},
	{
		label: () => R("designer.documentVariables.pageName"),
		name: "pageName",
		resolve: (e) => e.pageName,
		type: "string"
	}
];
for (let e of Z7) X7.register(e);
function Q7(e) {
	let t = {};
	for (let n of X7.list()) Object.defineProperty(t, n.name, {
		enumerable: !0,
		get: () => n.resolve(e)
	});
	return Y2({ $document: t });
}
function $7(e, t) {
	if (t) {
		let n = Q7(t);
		return Y2({
			...e,
			...n.root
		});
	}
	return {
		...Y2(e),
		deferExpression(e, t) {
			return e9(e) ? `{{ ${t.trim()} }}` : void 0;
		}
	};
}
function e9(e) {
	return e.startsWith("$document.");
}
function t9(e, t, n, r) {
	return n.scope(d4(e), () => ({
		...e,
		props: g4(e.props, t, r)
	}));
}
function n9(e, t, n, r) {
	let i = Q7(t);
	return t9(e, (e) => f4(e, i, n, e9), n, r);
}
function r9(e, t, n) {
	return {
		...e,
		pages: e.pages.map((r, i) => {
			let a = {
				documentName: e.name,
				now: n,
				pageCount: e.pages.length,
				pageName: r.name,
				pageNumber: i + 1
			};
			return {
				...r,
				elements: r.elements.map((e) => t(e, a))
			};
		})
	};
}
function i9(e, t = new u4(), n = /* @__PURE__ */ new Date()) {
	return r9(e, (e, n) => n9(e, n, t), n);
}
function a9(e) {
	let t = $7(e), n = `\u0000${I6("binding")}:`, r = [], i = RegExp(`${n}(\\d+)\u0000`, "g");
	t.deferExpression = (e, t) => {
		if (!e9(e)) return;
		let i = r.push(`{{ ${t} }}`) - 1;
		return `${n}${i}\u0000`;
	};
	function a(e, t, n) {
		let a = [...e.matchAll(i)];
		function o(e) {
			return f4(r[Number(e)], t, n);
		}
		return a.length === 1 && a[0][0] === e ? o(a[0][1]) : e.replace(i, (e, t) => {
			let n = o(t);
			return n == null ? "" : String(n);
		});
	}
	function o(e, t) {
		return r9(e, (e, n) => {
			let r = Q7(n);
			return t9(e, (e) => a(e, r, t), t);
		}, /* @__PURE__ */ new Date());
	}
	return {
		context: t,
		resolve: o
	};
}
function o9(e, t, n) {
	function r(e) {
		let r = [];
		for (let i of e.elements) {
			let e = t.get(i.type);
			if (!e) r.push(i);
			else try {
				r.push({
					...i,
					props: x6(e, c3(i.props))
				});
			} catch (e) {
				Jm(i, e, n);
			}
		}
		return {
			...e,
			elements: r
		};
	}
	return {
		...e,
		pages: e.pages.map(r),
		templates: e.templates?.map((e) => ({
			...e,
			evenPage: e.evenPage ? r(e.evenPage) : void 0,
			page: r(e.page)
		}))
	};
}
function s9(e, t) {
	let n = new Set(e.pages);
	for (let r of e.pages) for (let i of [1, 2]) try {
		let t = nb(e, r, i);
		t && n.add(t.page);
	} catch (e) {
		let n = e instanceof Error ? e.message : String(e);
		t && t(n);
	}
	return n;
}
function c9(e, t, n, r, i) {
	if (!i) return [r];
	let a = e.repeatGroups?.find((e) => e.pageId === t.id && e.elementIds.includes(n.id));
	if (!a) return [r];
	let o = $2(r, a.collection);
	return Array.isArray(o) ? o.map((e, t) => X2(r, {
		collectionPath: a.collection,
		index: t,
		item: e
	})) : [];
}
function l9(e, t, n, r = [], i, a) {
	if (i?.throwIfAborted(), globalThis.document === void 0 || !globalThis.document.fonts) return;
	let o = [], s = $7(t ?? {});
	s.elements = n;
	let c = new u4();
	for (let r of s9(e, a)) for (let l of r.elements) {
		i?.throwIfAborted();
		let u = n.get(l.type)?.getResources;
		if (!l.visible || !u) continue;
		let d = c9(e, r, l, s, t !== void 0);
		for (let e of d) try {
			let n = t === void 0 ? l : b4(l, e, c), r = u({
				node: n,
				props: n.props
			});
			for (let e of r.fonts ?? []) o.push(e);
		} catch (e) {
			i?.throwIfAborted(), Jm(l, e, a);
		}
	}
	return o.length > 0 ? s7(o, r, i) : void 0;
}
function u9(e, t, n) {
	if (t.direction !== "grid") return 1;
	let r = Math.max(0, t.gapX), i = N6(n), a = Math.max(1, Math.trunc(t.columns || 1)), o = Math.floor((i.x + i.width - e.x + r) / (e.width + r));
	return Math.max(1, Math.min(a, o));
}
function* d9(e, t, n, r, i, a = () => n) {
	if (r.length === 0) return;
	if (t.direction === "page") {
		let t = i.draftIndex + +(i.bottomY > e.y);
		for (let [n, i] of r.entries()) {
			let r = N6(a(t + n));
			yield {
				bottomY: Math.max(r.y + r.height, e.y + i.height),
				draftIndex: t + n,
				offsetX: e.x - i.x,
				offsetY: e.y - i.y
			};
		}
		return;
	}
	let o = i.draftIndex, s = e.width + Math.max(0, t.gapX), c = Math.max(e.y, i.bottomY), l = 0;
	for (; l < r.length;) {
		let n = a(o), i = N6(n), u = u9(e, t, n), d = r.slice(l, l + u), f = Math.max(1, ...d.map((e) => e.height));
		c + f > i.y + i.height + 1e-6 && (l > 0 || c > i.y + 1e-6) && (o += 1, n = a(o), i = N6(n), u = u9(e, t, n), c = t.positionMode === "flow" ? i.y : e.y, d = r.slice(l, l + u), f = Math.max(1, ...d.map((e) => e.height)));
		let p = c + f;
		for (let [t, n] of d.entries()) yield {
			bottomY: p,
			draftIndex: o,
			offsetX: e.x + t * s - n.x,
			offsetY: c - n.y
		};
		l += d.length, c = p + Math.max(0, t.gapY);
	}
}
function* f9(e) {
	for (let t of p9(e)) t && (yield t);
}
function* p9(e) {
	let { context: t, cursor: n, getPage: r, group: i, prototypes: a, warnings: o } = e, s = $2(t, i.collection);
	if (!Array.isArray(s)) {
		o.add(R("core.documentExpand.repeatCollectionMissing", {
			collection: i.collection,
			groupName: i.name
		}));
		return;
	}
	let c = sh(t), l = [];
	for (let [n, r] of s.entries()) {
		let s = X2(t, {
			collectionPath: i.collection,
			index: n,
			item: r
		}), u = a.map((e) => v4(Q6(e), s, o));
		l.push({
			bounds: Y7(u, c) ?? e.bounds,
			elements: u
		}), n % 64 == 63 && (yield);
	}
	let u = {
		...e.bounds,
		width: l.reduce((e, t) => Math.max(e, t.bounds.width), 1)
	}, d = r(n.draftIndex), f = u9(u, i, d), p = Math.max(1, Math.trunc(i.columns || 1));
	i.direction === "grid" && f < p && o.add(R("core.documentExpand.repeatColumnsAdjusted", {
		columnCount: f,
		groupName: i.name
	}));
	let m = 0;
	for (let e of d9(u, i, d, l.map((e) => e.bounds), n, r)) {
		let t = l[m].elements;
		for (let n of t) Object.assign(n, Vm(n, e.offsetX, e.offsetY));
		yield {
			bottomY: e.bottomY,
			draftIndex: e.draftIndex,
			elements: t
		}, m += 1;
	}
}
function m9(e) {
	let { context: t, document: n, page: r, warnings: i } = e, a = (n.repeatGroups ?? []).filter((e) => e.pageId === r.id), o = (n.followBlocks ?? []).filter((e) => e.pageId === r.id), s = new Set([...a, ...o].flatMap((e) => e.elementIds)), c = new Set(o.filter((e) => e.target.kind === "element").map((e) => e.target.id)), l = r.elements.filter((e) => !s.has(e.id)).map((n) => e.resolveNode?.(n) ?? v4(n, t, i)), u = (e) => {
		let n = sh(t).get(e.type);
		return c.has(e.id) || !!(n?.paginate && n.canPaginate?.(e) !== !1);
	}, d = l.filter((e) => !u(e)), f = h9(e, a, l.filter(u)), p = [[]], m = {
		bottomY: 0,
		draftIndex: 0
	};
	function h(e) {
		for (; p.length <= e.draftIndex;) p.push([]);
		p[e.draftIndex].push(...e.elements);
	}
	function g(t, n) {
		(n.draftIndex > m.draftIndex || n.draftIndex === m.draftIndex && n.bottomY > m.bottomY) && (m = { ...n });
		for (let r of o) {
			if (E6(r.target) !== E6(t)) continue;
			let i = g9(e, r, n);
			i && (h(i), g({
				id: r.id,
				kind: "followBlock"
			}, i));
		}
	}
	for (let e of f) {
		let t = {
			...m,
			bottomY: Math.max(m.bottomY, e.y)
		};
		for (let n of e.expand(m)) h(n), t = n;
		g(e.target, t);
	}
	let _ = new Map(r.elements.map((e, t) => [e.id, t]));
	return p.map((e, t) => [...(t === 0 ? d : []).map((e) => Q6(e)), ...e].sort((e, t) => (_.get(e.id) ?? 0) - (_.get(t.id) ?? 0)));
}
function h9(e, t, n) {
	let r = sh(e.context), i = [];
	for (let n of t) {
		let t = e.page.elements.filter((e) => n.elementIds.includes(e.id)), a = Y7(t, r);
		a && i.push({
			expand: (r) => f9({
				bounds: a,
				context: e.context,
				cursor: r,
				getPage: e.getPage,
				group: n,
				prototypes: t,
				warnings: e.warnings
			}),
			target: {
				id: n.id,
				kind: "repeatGroup"
			},
			y: a.y
		});
	}
	for (let t of n) {
		let n = J7(t, r).y;
		i.push({
			expand: (r) => _9(e, t, n, r),
			target: {
				id: t.id,
				kind: "element"
			},
			y: n
		});
	}
	return i.sort((e, t) => e.y - t.y);
}
function g9(e, t, n) {
	let { context: r, getPage: i, page: a, warnings: o } = e, s = a.elements.filter((e) => t.elementIds.includes(e.id)).map((t) => e.resolveNode?.(t) ?? v4(t, r, o)), c = Y7(s, sh(r));
	if (!c) return;
	let l = n.draftIndex, u = N6(i(l)), d = Math.max(u.y, n.bottomY + t.gap);
	d + c.height > u.y + u.height + 1e-6 && (l += 1, u = N6(i(l)), d = u.y);
	let f = s.map((e) => {
		let t = Q6(e);
		Object.assign(t, Vm(t, 0, d - c.y));
		let n = lh(sh(r), {
			getPage: () => i(l),
			node: t,
			page: i(l),
			props: t.props,
			warnings: o
		});
		return n === nh ? (t.visible = !1, t) : (n?.length === 1 && Object.assign(t, {
			height: n[0].height,
			props: n[0].props
		}), t);
	});
	return {
		bottomY: d + c.height,
		draftIndex: l,
		elements: f
	};
}
function* _9(e, t, n, r) {
	let { getPage: i, warnings: a } = e, o = Q6(t), s = r.draftIndex;
	Object.assign(o, Vm(o, 0, Math.max(0, r.bottomY - n)));
	let c = sh(e.context), l = lh(c, {
		getPage: (e) => i(s + e),
		node: o,
		page: i(s),
		props: o.props,
		warnings: a
	});
	if (l !== nh) {
		if (!l?.length) yield v9(o, s, i, c);
		else for (let [e, t] of l.entries()) {
			if (t.height <= 0) continue;
			let n = Q6(o);
			Object.assign(n, Vm(n, 0, (t.y ?? o.y) - o.y), {
				height: t.height,
				props: t.props
			});
			let r = J7(n, c);
			yield {
				bottomY: r.y + r.height,
				draftIndex: s + e,
				elements: [n]
			};
		}
	}
}
function v9(e, t, n, r) {
	let i = N6(n(t)), a = J7(e, r);
	return a.y + a.height > i.y + i.height + 1e-6 && (t += 1, i = N6(n(t)), Object.assign(e, Vm(e, 0, i.y - a.y)), a = J7(e, r)), {
		bottomY: a.y + a.height,
		draftIndex: t,
		elements: [e]
	};
}
function y9(e, t, n, r, i = !1) {
	let a = sh(n), o = [], s = /* @__PURE__ */ new Map(), c = new Set([...e.repeatGroups ?? [], ...e.followBlocks ?? []].filter((e) => e.pageId === t.id).flatMap((e) => e.elementIds)), l = t.elements.map((l) => {
		let u = a.get(l.type)?.overflow;
		if (!l.visible || !u || c.has(l.id)) return l;
		let d = v4(Q6(l), n, r, "render", i);
		try {
			let i = u({
				node: d,
				page: rb(e, t),
				warnings: r
			});
			return i ? (o.push(...b9(e, i, n, r)), s.set(l.id, i.node), i.node) : (s.set(l.id, d), l);
		} catch (e) {
			return r.add(qm(l, e)), s.set(l.id, d), l;
		}
	});
	return {
		continuations: o,
		page: {
			...t,
			elements: l
		},
		resolveNode(e) {
			return s.get(e.id) ?? v4(e, n, r, "render", i && !c.has(e.id));
		}
	};
}
function b9(e, t, n, r) {
	let i = t.continuation, a = e.templates?.find((e) => e.id === i.templateId);
	if (!a) throw new Wm(R("core.overflow.invalidLayout"), { code: "overflow.invalid-layout" });
	if (a.owner && a.owner.elementId !== t.node.id) throw new Wm(R("core.pageExtensions.internalTemplate"), { code: "template.owner-mismatch" });
	Sb(a);
	let o = V6(e, a), s = o.page, c = s.elements.find((e) => e.id === i.elementId);
	if (!c || !c.visible) throw new Wm(R("core.overflow.invalidTarget"), { code: "overflow.invalid-target" });
	let l = sh(n), u = v4(Q6(yb(e, c, l)), n, r);
	if (!u.visible) throw new Wm(R("core.overflow.invalidTarget"), { code: "overflow.invalid-target" });
	let d = i.prepare(u), f = l.get(d.type)?.measureSize?.({
		node: d,
		props: d.props
	});
	Object.assign(d, f);
	let p = lh(l, {
		getPage: () => s,
		node: d,
		page: s,
		props: d.props,
		warnings: r
	});
	if (p === nh) return [];
	let m = s.elements.filter((e) => e.id !== c.id);
	return (p ?? [{
		height: d.height,
		props: d.props,
		y: d.y
	}]).map((e, t) => ({
		...s,
		background: W6(o),
		elements: [...m.map((e) => {
			let t = v4(Q6(e), n, r);
			return t.id = I6("el"), t;
		}), {
			...d,
			bindings: void 0,
			height: e.height,
			id: I6("el"),
			props: e.props,
			y: e.y ?? d.y
		}],
		guides: [],
		id: I6("page"),
		name: a.name + " · " + (t + 1),
		templateId: z6
	}));
}
function x9(e, t, n = ah) {
	return Zm(C9(e, t, n, !1));
}
function S9(e, t, n, r) {
	return $m(C9(e, t, n, !0), r);
}
function* C9(e, t, n, r) {
	let i = B3(e);
	k6(i);
	let a = new u4(), o = a9(t), s = o.context;
	s.elements = n;
	let c = i.repeatGroups ?? [], l = [];
	for (let e of i.pages) {
		let t = i.followBlocks?.some((t) => t.pageId === e.id), { continuations: n, page: o, resolveNode: u } = y9(i, e, s, a, r && !t), d = l.length + 1, f = (e) => {
			try {
				return rb(i, o, d + e);
			} catch (e) {
				return a.add(Km(e)), j6(o);
			}
		};
		if (t) {
			let e = m9({
				context: s,
				document: i,
				getPage: f,
				page: o,
				resolveNode: u,
				warnings: a
			});
			l.push(...e.map((e, t) => ({
				...f(t),
				background: o.background,
				elements: e,
				guides: t === 0 ? o.guides : [],
				id: t === 0 ? o.id : I6("page"),
				name: t === 0 ? o.name : `${o.name} · ${t + 1}`,
				templateId: o.templateId
			})));
		} else l.push(...yield* w9(o, c, s, a, f, u, r));
		l.push(...n), yield;
	}
	let u = ib({
		...i,
		pages: l
	}, (e) => v4(e, s, a), (e) => a.add(e));
	return {
		document: o.resolve({
			name: i.name,
			pages: u.pages,
			version: i.version
		}, a),
		warnings: a.list()
	};
}
function* w9(e, t, n, r, i, a, o) {
	N6(i(0));
	let s = t.filter((t) => t.pageId === e.id), c = new Set(s.flatMap((e) => e.elementIds)), l = e.elements.filter((e) => !c.has(e.id)).map(a), u = sh(n), d = [{ elements: [...l] }], f = {
		bottomY: 0,
		draftIndex: 0
	};
	for (let t of s) yield* E9(d, t, e, n, r, f, i);
	return yield* T9(d, l, i, r, u, o), d.map((t, n) => ({
		...i(n),
		background: e.background,
		elements: t.elements,
		guides: n === 0 ? e.guides : [],
		id: n === 0 ? e.id : I6("page"),
		name: n === 0 ? e.name : `${e.name} · ${n + 1}`,
		templateId: e.templateId
	}));
}
function* T9(e, t, n, r, i, a) {
	let o = [];
	for (let s of t) {
		if (!i.get(s.type)?.paginate) continue;
		let t = e.length + o.length, c = yield* uh(i, {
			getPage: (e) => n(e === 0 ? 0 : t + e - 1),
			node: s,
			page: n(0),
			props: s.props,
			warnings: r
		}, a);
		if (yield, c === nh) {
			let t = e[0].elements.findIndex((e) => e.id === s.id);
			t >= 0 && e[0].elements.splice(t, 1);
		} else c && c.length !== 0 && c.forEach((t, n) => {
			let r = {
				...s,
				height: t.height,
				props: t.props,
				y: t.y ?? s.y
			};
			if (n === 0) {
				let t = e[0].elements.findIndex((e) => e.id === s.id);
				e[0].elements.splice(t, 1, r);
			} else o.push(r);
		});
	}
	let s = o.map((e) => ({ elements: [e] }));
	e.push(...s);
}
function* E9(e, t, n, r, i, a, o) {
	let s = n.elements.filter((e) => t.elementIds.includes(e.id));
	if (s.length === 0) return;
	let c = Y7(s, sh(r));
	if (!c) return;
	let l = p9({
		bounds: c,
		context: r,
		cursor: {
			...a,
			draftIndex: Math.min(a.draftIndex, e.length - 1)
		},
		getPage: o,
		group: t,
		prototypes: s,
		warnings: i
	});
	for (let t of l) t ? (e[t.draftIndex] || e.push({ elements: [] }), e[t.draftIndex].elements.push(...t.elements), a.bottomY = t.bottomY) : yield;
	a.draftIndex = e.length - 1;
}
function D9(e, t, n = ah) {
	if (t !== void 0) return x9(e, t, n);
	let r = new u4();
	return {
		document: i9(ib(B3(e), void 0, (e) => r.add(e))),
		warnings: r.list()
	};
}
async function O9(e, t, n, r) {
	return t === void 0 ? D9(e, t, n) : S9(e, t, n, r);
}
function k9(e = {}) {
	let t = e.elements ?? G5(), n = e.parsers ?? L7(t).registry, r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
	async function a(r, i, a, o, s, c = !1) {
		s.signal?.throwIfAborted();
		let l = performance.now();
		s.onProgress?.({
			completed: 0,
			stage: "prepare",
			total: 1
		});
		let u = e.config?.() ?? Cg().rendering, d = {
			...o,
			imageLoadTimeoutMs: o?.imageLoadTimeoutMs ?? u.imageLoadTimeoutMs
		}, f = F6(i.parserVersion), p = n.get(r, f);
		if (!p) throw Error(f === "1.0.0" ? R(r === "html" ? "parser.index.htmlParserNotRegistered" : "parser.index.pdfParserNotRegistered") : `Unsupported ${r} parser version: ${f}`);
		if (f !== "1.0.0") {
			if (!p.render) throw Error(`Parser version ${f} has no render implementation`);
			let e = await p.render(i, {
				input: a,
				onProgress: s.onProgress,
				options: d,
				signal: s.signal,
				waitIfPaused: s.waitIfPaused
			});
			return s.signal?.throwIfAborted(), {
				execution: { durationMs: performance.now() - l },
				output: e.output,
				warnings: e.warnings
			};
		}
		let m = c && r === "html" ? p.preparePreview?.bind(p) : void 0, h = m ? await O9(i, a, t, s.signal) : D9(i, a, t);
		s.signal?.throwIfAborted();
		let g = [...h.warnings], _ = {
			...d,
			onProgress: s.onProgress,
			onWarning(e) {
				g.push(e), o?.onWarning?.(e), s.onWarning?.(e);
			},
			signal: s.signal,
			waitIfPaused: s.waitIfPaused
		}, v = m && h.document.pages.length > 8 ? m(h.document, _) : await p.parse(h.document, _);
		return {
			execution: { durationMs: performance.now() - l },
			output: v,
			warnings: g
		};
	}
	async function o(e, t, n, r = {}) {
		let i = await u("html", e, t, n, r);
		if (typeof i.output != "string") throw Error("HTML parser must return a string");
		return {
			execution: i.execution,
			html: i.output,
			warnings: i.warnings
		};
	}
	async function s(e, t, n = {}) {
		let { output: r, warnings: i } = await u("html", e, t, void 0, n, !0);
		if (typeof r == "string") return {
			html: r,
			warnings: i
		};
		if (r instanceof Blob) throw Error("HTML parser must return preview content");
		return {
			paged: r,
			warnings: i
		};
	}
	async function c(e, t, n, r = {}) {
		let i = await u("pdf", e, t, n, r);
		if (!(i.output instanceof Blob)) throw Error("PDF parser must return a Blob");
		return {
			blob: i.output,
			execution: i.execution,
			warnings: i.warnings
		};
	}
	function l() {
		for (let e of i) e();
		for (let e of r) e.abort(new Wm(R("parser.runtime.cancelled"), { code: "render.cancelled" }));
	}
	async function u(n, o, s, c, l, u = !1) {
		let d = new AbortController(), f = () => d.abort(l.signal?.reason);
		l.signal?.throwIfAborted(), l.signal?.addEventListener("abort", f, { once: !0 }), r.add(d);
		try {
			let r = e.config?.() ?? Cg().rendering, f = [], p = o9(o, t, (e) => f.push(e));
			l.onProgress?.({
				completed: 0,
				stage: "resources",
				total: 1
			});
			let m = await l7(async (e) => await l9(p, s, t, r.fonts, e, (e) => f.push(e)), {
				...l,
				signal: d.signal
			}), h, g = !1;
			try {
				await l.waitIfPaused?.(), d.signal.throwIfAborted();
				let e = await a(n, p, s, n === "html" && m ? {
					...c,
					fontCss: m.css
				} : c, {
					...l,
					signal: d.signal
				}, u);
				typeof e.output != "string" && !(e.output instanceof Blob) && (h = e.output), await l.waitIfPaused?.(), d.signal.throwIfAborted();
				let t = [.../* @__PURE__ */ new Set([...f, ...e.warnings])];
				if (e.warnings.splice(0, e.warnings.length, ...t), h) {
					let t = h, n = () => {
						if (i.delete(n)) try {
							t.dispose();
						} finally {
							m?.dispose();
						}
					};
					return i.add(n), g = !0, {
						...e,
						output: {
							dispose: n,
							frameHtml: t.frameHtml.bind(t),
							pages: t.pages,
							renderPage: t.renderPage.bind(t),
							toHTML: t.toHTML.bind(t)
						}
					};
				}
				return e;
			} finally {
				if (!g) try {
					h?.dispose();
				} finally {
					m?.dispose();
				}
			}
		} finally {
			r.delete(d), l.signal?.removeEventListener("abort", f);
		}
	}
	return {
		dispose: l,
		html: o,
		pdf: c,
		preview: s
	};
}
function A9(e) {
	let t = [...e?.printTargets ?? []];
	W7(t);
	let n = Cg(e), r = e?.errors ?? Z5(), { elements: i, parsers: a } = B7({
		builtinElements: e?.elements ? [] : W5,
		...e
	}), o = k9({
		config: () => n.rendering,
		elements: i,
		parsers: a
	}), s = w7(() => n.rendering.imageLoadTimeoutMs), c = !1;
	function l() {
		if (c) throw Error("Print renderer has been disposed");
	}
	let u = V7(o, s, l);
	async function d(e, t) {
		l();
		try {
			return await t();
		} catch (t) {
			throw await r.capture(t, { source: e }), t;
		}
	}
	function f(e, t, n, r) {
		return d("runtime.html", () => u.toHTML(c3(e), c3(t), n, r));
	}
	function p(e, t, n, r) {
		return d("runtime.pdf", () => u.toPDF(c3(e), c3(t), n, r));
	}
	function m(e, t, n) {
		return d("runtime.preview", () => u.preview(c3(e), c3(t), n));
	}
	function h(e, n, r) {
		return d("runtime.print", () => G7(t, e, n, r, (t) => u.print(c3(e), c3(n), t)));
	}
	function g() {
		c || (c = !0, o.dispose(), s.dispose());
	}
	return {
		dispose: g,
		document: {
			getSampleInput(e) {
				return l(), c3(E3(e));
			},
			normalize(e) {
				l();
				try {
					return cb(c3(e), i);
				} catch (e) {
					throw r.capture(e, { source: "runtime.document.normalize" }), e;
				}
			},
			resolveTemplate(e, t, n) {
				return l(), c3(nb(e, t, n));
			}
		},
		elements: i,
		errors: r,
		parsers: a,
		preview: m,
		print: h,
		toHTML: f,
		toPDF: p
	};
}
// ../packages/print-studio/dist/es/bem-X_YPKkcp.js
var j9 = "ps";
function M9(e = "ps") {
	if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(e)) throw Error("classPrefix must use lowercase letters, digits and hyphens");
	return e;
}
function N9(e, t = "ps") {
	let n = `${M9(t)}-${e}`;
	return (e, t) => {
		let r = e ? `${n}__${e}` : n;
		return t ? `${r}--${t}` : r;
	};
}
function P9(e, t = "ps") {
	return `${M9(t)}-${e}`;
}
// ../packages/print-studio/dist/es/editor-view-B25fZVOj.js
var F9 = /* @__PURE__ */ t({
	bindEditorView: () => R9,
	disposeEditorView: () => z9,
	getEditorViewClassPrefix: () => L9
}), I9 = /* @__PURE__ */ new WeakMap();
function L9(e) {
	return I9.get(e.store)?.classPrefix;
}
function R9(e, t) {
	if (I9.has(e.store)) throw Error("A designer is already mounted for this editor context");
	let n = e.root;
	return I9.set(e.store, t), e.root = t.root, () => {
		I9.get(e.store) === t && (I9.delete(e.store), e.root = n);
	};
}
function z9(e) {
	I9.get(e.store)?.dispose();
}
export { L8 as $, pm as $a, um as $i, D6 as $n, _6 as $o, Vl as $r, zx as $t, X7 as A, A6 as Aa, Zp as Ai, Nb as An, rm as Ao, Sf as Ar, Fb as As, P4 as At, $p as B, kd as Ba, y6 as Bi, Ml as Bn, Qx as Bo, V6 as Br, Gd as Bt, B7 as C, r3 as Ca, X4 as Ci, Gm as Cn, qi as Co, Rf as Cr, yl as Cs, T_ as Ct, k9 as D, im as Da, Zl as Di, I2 as Dn, n3 as Do, Rs as Dr, R4 as Ds, Eo as Dt, l7 as E, il as Ea, Zd as Ei, L as En, qr as Eo, Rr as Er, R3 as Es, El as Et, Q2 as F, jo as Fa, rb as Fi, j6 as Fn, oh as Fo, w_ as Fr, zo as Fs, Fs as Ft, Eb as G, ch as Ga, bu as Gi, M6 as Gn, ts as Go, Hm as Gr, V4 as Gt, $u as H, c3 as Ha, bc as Hi, N as Hn, $6 as Ho, H_ as Hr, Wm as Ht, Q4 as I, js as Ia, ai as Ii, j_ as In, si as Io, xb as Ir, zr as Is, W3 as It, Ao as J, lo as Ja, sm as Ji, Nf as Jn, uf as Jo, B4 as Jr, V_ as Jt, Ad as K, li as Ka, s4 as Ki, kb as Kn, l6 as Ko, Uo as Kr, z5 as Kt, $c as L, O0 as La, al as Li, Ob as Ln, om as Lo, To as Lr, zs as Ls, W4 as Lt, U7 as M, Db as Ma, _c as Mi, Lr as Mn, sa as Mo, xm as Mr, zf as Ms, jb as Mt, K5 as N, jf as Na, _l as Ni, Ls as Nn, ab as No, S5 as Nr, zi as Ns, Ff as Nt, w7 as O, A3 as Oa, Xm as Oi, I3 as On, n6 as Oo, x3 as Or, L6 as Os, F as Ot, $ as P, jl as Pa, i3 as Pi, j4 as Pn, sc as Po, w6 as Pr, Rm as Ps, Fr as Pt, R6 as Q, ml as Qa, di as Qi, D3 as Qn, _4 as Qo, Vi as Qr, Vm as Qt, $l as R, O6 as Ra, am as Ri, Mf as Rn, so as Ro, H4 as Rr, Ix as Rs, U6 as Rt, x7 as S, ho as Sa, X2 as Si, Kl as Sn, W8 as So, Rd as Sr, v_ as Ss, T6 as St, J5 as T, nb as Ta, J8 as Ti, Ux as Tn, Km as To, Ro as Tr, B as Ts, Ei as Tt, k6 as U, c4 as Ua, bl as Ui, M2 as Un, eh as Uo, Ui as Ur, Hx as Ut, $r as V, ks as Va, y_ as Vi, jm as Vn, e6 as Vo, B8 as Vr, Gl as Vt, k_ as W, lc as Wa, bo as Wi, M4 as Wn, tm as Wo, Ul as Wr, V3 as Wt, z3 as X, mc as Xa, u4 as Xi, Mm as Xn, us as Xo, R8 as Xr, Hi as Xt, As as Y, ox as Ya, co as Yi, Ni as Yn, lm as Yo, z6 as Yr, Hd as Yt, z4 as Z, mi as Za, sb as Zi, Ns as Zn, sx as Zo, Vf as Zr, Hl as Zt, K7 as _, hm as _a, Xo as _i, U5 as _n, K2 as _o, Ql as _r, bm as _s, Dd as _t, j9 as a, ed as aa, V8 as ai, If as an, nf as ao, N4 as ar, x5 as as, Bs as at, A9 as b, hl as ba, Yc as bi, Kc as bn, W5 as bo, I6 as br, v4 as bs, Ds as bt, M9 as c, eu as ca, Wl as ci, q4 as cn, ah as co, Pf as cr, Cg as cs, yb as ct, q7 as d, fc as da, Vx as di, Jc as dn, f6 as do, Ps as dr, Cm as ds, Sg as dt, $4 as ea, Bm as ei, I as en, mo as eo, wb as er, vc as es, z_ as et, $7 as f, fl as fa, Y2 as fi, Jd as fn, pd as fo, Z2 as fr, wo as fs, Ci as ft, y7 as g, gl as ga, Xd as gi, G4 as gn, po as go, Qd as gr, xl as gs, Cb as gt, J7 as h, hg as ha, Xc as hi, G3 as hn, fm as ho, X6 as hr, xc as hs, E6 as ht, F9 as i, Q6 as ia, V5 as ii, Id as in, nc as io, P as ir, hx as is, zm as it, G7 as j, A_ as ja, g2 as ji, Lf as jn, o_ as jo, xg as jr, zd as js, P6 as jt, H7 as k, A4 as ka, Zo as ki, I4 as kn, tb as ko, y8 as kr, R_ as ks, P2 as kt, Y7 as l, d6 as la, Um as li, G5 as ln, oo as lo, Pl as lr, wi as ls, Cc as lt, Z5 as m, fo as ma, J6 as mi, Jr as mn, pl as mo, Z4 as mr, v8 as ms, w5 as mt, R9 as n, Zx as na, U3 as ni, F3 as nn, t3 as no, Oo as nr, vl as ns, Bf as nt, N9 as o, em as oa, U_ as oi, Ii as on, nl as oo, N6 as or, C6 as os, S3 as ot, Y5 as p, dm as pa, Y4 as pi, Jl as pn, pi as po, Z3 as pr, b3 as ps, E3 as pt, Al as q, cm as qa, ci as qi, Nd as qn, ob as qo, Ur as qr, B6 as qt, L9 as r, $3 as ra, U4 as ri, F4 as rn, eb as ro, Os as rr, _m as rs, Bl as rt, P9 as s, es as sa, Wi as si, Is as sn, oa as so, Ab as sr, bb as ss, S6 as st, z9 as t, $2 as ta, Vs as ti, F2 as tn, ms as to, Od as tr, vi as ts, Bd as tt, n9 as u, cb as ua, Wo as ui, G8 as un, f4 as uo, Po as ur, wl as us, Cf as ut, u7 as v, go as va, J4 as vi, W6 as vn, K3 as vo, Qp as vr, xo as vs, Di as vt, z7 as w, r4 as wa, Y6 as wi, Kr as wn, ql as wo, Lm as wr, yo as ws, Sb as wt, W7 as x, mm as xa, Yd as xi, Kd as xn, G6 as xo, Pb as xr, v6 as xs, C5 as xt, V7 as y, m6 as ya, K8 as yi, G_ as yn, K4 as yo, R as yr, v3 as ys, Dl as yt, $o as z, Tb as za, y3 as zi, Mi as zn, e3 as zo, B5 as zr, H8 as zt };
