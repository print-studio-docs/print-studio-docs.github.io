import { ti as e } from "./editor-view-B25fZVOj-CugWohfN.js";
// ../packages/print-studio/dist/es/document-unload-guard-DpQ0XVmt.js
function t(t, n) {
	function r(e) {
		e.preventDefault(), e.returnValue = !0;
	}
	return e(n, (e, n, i) => {
		e && (t.addEventListener("beforeunload", r), i(() => t.removeEventListener("beforeunload", r)));
	}, {
		flush: "sync",
		immediate: !0
	});
}
export { t };
