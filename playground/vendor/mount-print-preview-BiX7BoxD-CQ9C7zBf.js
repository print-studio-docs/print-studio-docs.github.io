import { E as e, S as t, Uo as n, pt as r, r as i, s as a } from "./editor-view-B25fZVOj-CugWohfN.js";
// ../packages/print-studio/dist/es/mount-print-preview-BiX7BoxD.js
function o(o, s, c) {
	return e(async (e) => {
		let l = o.store(), u = i(o) ?? o.classPrefix, d = c.container ?? document.body, f = d.ownerDocument.createElement("div");
		f.className = a("print-studio-preview", u), f.dataset.printStudioPreview = "", f.style.cssText = c.container ? "width:100%;height:100%;position:relative" : "position:fixed;inset:0;z-index:2147483647";
		let p = !1, m, h, g = [], _ = () => {}, v;
		function y() {
			p || (p = !0, e.removeEventListener("abort", b), _(e.reason ?? new DOMException("Preview closed before ready", "AbortError")), m?.(), f.remove());
		}
		function b() {
			p || (v ?? x).close();
		}
		let x = {
			close: y,
			get element() {
				if (!h) throw Error("Preview is not ready");
				return h;
			},
			get warnings() {
				return g;
			}
		}, S = {
			capture(e) {
				return o.errors.capture(e, { source: "preview.render" });
			},
			close: b,
			getSampleInput() {
				return r(s.document);
			},
			get imageLoadTimeoutMs() {
				return l.config.data.rendering.imageLoadTimeoutMs;
			},
			name: s.document.name,
			print(e) {
				o.commands.dispatch("preview.print", e);
			},
			render(e, t) {
				return l.rendering.preview(s.document, e, t);
			},
			request: { previewInput: s.input },
			revision: 0,
			showPrintData: c.designer?.showPrintData ?? !1
		};
		try {
			v = o.output?.track(x) ?? x, e.addEventListener("abort", b, { once: !0 }), e.throwIfAborted(), d.append(f);
			let r = t(f, b), i = f.ownerDocument.defaultView;
			if (i && await n(i, e), p) throw new DOMException("Preview closed before ready", "AbortError");
			let { createDesignerFrame: a } = await import("./host-DV0a2EYk-8POSrd8N.js");
			if (e.throwIfAborted(), p) throw new DOMException("Preview closed before ready", "AbortError");
			return await new Promise((e, t) => {
				_ = t, m = a(f, {
					classPrefix: u,
					onDispose: b,
					onError(e) {
						t(e), o.errors.capture(e, { source: "preview.mount" });
					},
					onReady() {},
					preview: {
						dialog: c.designer?.dialog,
						onError: t,
						onReady(t, n) {
							h = t, g = n, e();
						},
						source: S,
						themeMode: c.designer?.themeMode ?? l.ui.themeMode,
						timeoutMs: c.timeoutMs
					}
				}), r();
			}), e.throwIfAborted(), v;
		} catch (e) {
			throw b(), e;
		} finally {
			e.removeEventListener("abort", b);
		}
	}, c);
}
export { o as mountPrintPreview };
