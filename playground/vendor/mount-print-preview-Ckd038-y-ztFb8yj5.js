import { $r as e, Gt as t, Nt as n, Q as r, lr as i } from "./types-BllerVV0-BepxsXZK.js";
// ../packages/print-studio/dist/es/mount-print-preview-Ckd038-y.js
function a(a, o, s) {
	return n(async (n) => {
		let c = a.store(), l = r(a) ?? a.classPrefix, u = s.container ?? document.body, d = u.ownerDocument.createElement("div");
		d.className = t("print-studio-preview", l), d.dataset.printStudioPreview = "", d.style.cssText = s.container ? "width:100%;height:100%;position:relative" : "position:fixed;inset:0;z-index:2147483647";
		let f = !1, p, m, h = [], g = () => {}, _;
		function v() {
			f || (f = !0, n.removeEventListener("abort", v), g(n.reason ?? new DOMException("Preview closed before ready", "AbortError")), p?.(), d.remove());
		}
		let y = {
			close: v,
			get element() {
				if (!m) throw Error("Preview is not ready");
				return m;
			},
			get warnings() {
				return h;
			}
		}, b = {
			capture(e) {
				return a.errors.capture(e, { source: "preview.render" });
			},
			close: v,
			getSampleInput() {
				return i(o.document);
			},
			get imageLoadTimeoutMs() {
				return c.config.data.rendering.imageLoadTimeoutMs;
			},
			name: o.document.name,
			print(e) {
				a.commands.dispatch("preview.print", e);
			},
			render(t, n) {
				return c.rendering.html(e(o.document), e(t), void 0, n);
			},
			request: { previewInput: o.input },
			revision: 0,
			showPrintData: s.designer?.showPrintData ?? !1
		};
		try {
			_ = a.output?.track(y) ?? y, n.addEventListener("abort", v, { once: !0 }), n.throwIfAborted();
			let { createDesignerFrame: e } = await import("./host-BQGngxCo-B5G49YOF.js").then((e) => e.n);
			return n.throwIfAborted(), u.append(d), await new Promise((t, n) => {
				g = n, p = e(d, {
					classPrefix: l,
					onDispose: v,
					onError(e) {
						n(e), a.errors.capture(e, { source: "preview.mount" });
					},
					onReady() {},
					preview: {
						dialog: s.designer?.dialog,
						onError: n,
						onReady(e, n) {
							m = e, h = n, t();
						},
						source: b,
						themeMode: s.designer?.themeMode ?? c.ui.themeMode,
						timeoutMs: s.timeoutMs
					}
				});
			}), n.throwIfAborted(), _;
		} catch (e) {
			throw v(), e;
		} finally {
			n.removeEventListener("abort", v);
		}
	}, s);
}
export { a as mountPrintPreview };
