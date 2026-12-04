import { Fragment as e, Teleport as t, Transition as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createVNode as s, mergeProps as c, nextTick as l, normalizeProps as u, onBeforeUnmount as d, openBlock as f, ref as p, resolveDynamicComponent as m, toDisplayString as h, unref as g, watch as _, withCtx as v, withModifiers as y } from "vue";
import b from "./ui/popup/Confirm.js";
import x from "./ui/notice/Error.js";
import S from "./ui/notice/Success.js";
import C from "./ui/notice/Warning.js";
import w from "./ui/btn/Btn.js";
import { t as T } from "./_plugin-vue_export-helper-Djzt4Yr7.js";
import './Popup.css';// src/ui/popup/usePopup.js
var E = p(!1), D = p("popup"), O = p(""), k = p(""), A = p(null), j = p({}), M = p("Подтвердить"), N = p("Отменить"), P = p(""), F = p("gray"), I = p(!0), L = null, R = (e = {}) => (O.value = e.title ?? "", k.value = e.content ?? "", A.value = e.component ?? null, j.value = e.componentProps ?? {}, D.value = e.type ?? "popup", I.value = e.showClose ?? !0, E.value = !0, new Promise((e) => {
	L = e;
})), z = (e = null) => {
	E.value = !1, A.value = null, j.value = {}, L &&= (L(e), null);
}, B = (e, t = {}) => (O.value = t.title ?? "Подтверждение", k.value = e, M.value = t.confirmText ?? "Подтвердить", N.value = t.cancelText ?? "Отменить", P.value = t.confirmVariant ?? "", F.value = t.cancelVariant ?? "gray", D.value = "confirm", E.value = !0, I.value = !1, new Promise((e) => {
	L = e;
})), V = (e, t = {}) => (O.value = e, k.value = t.content ?? "", N.value = t.cancelText ?? "Понятно", F.value = t.cancelVariant ?? "gray", D.value = "error", E.value = !0, I.value = !1, new Promise((e) => {
	L = e;
})), H = (e, t = {}) => (O.value = t.title ?? "", k.value = e, N.value = t.cancelText ?? "Понятно", F.value = t.cancelVariant ?? "gray", D.value = "success", E.value = !0, I.value = !1, new Promise((e) => {
	L = e;
})), U = (e, t = {}) => (O.value = t.title ?? "", k.value = e, N.value = t.cancelText ?? "Понятно", F.value = t.cancelVariant ?? "gray", D.value = "warning", E.value = !0, I.value = !1, new Promise((e) => {
	L = e;
})), W = () => ({
	visible: E,
	type: D,
	title: O,
	content: k,
	component: A,
	componentProps: j,
	confirmText: M,
	cancelText: N,
	showClose: I,
	confirmVariant: P,
	cancelVariant: F,
	popupOpen: R,
	popupClose: z,
	popupConfirm: B,
	popupError: V,
	popupSuccess: H,
	popupWarning: U
}), G = {
	class: "popup",
	role: "dialog",
	"aria-modal": "true"
}, K = {
	key: 0,
	class: "popup-title"
}, q = ["innerHTML"], J = {
	key: 6,
	class: "popup-content"
}, Y = /*#__PURE__*/ T({
	__name: "Popup",
	setup(p) {
		let { visible: T, type: E, title: D, content: O, component: k, componentProps: A, confirmText: j, cancelText: M, showClose: N, confirmVariant: P, cancelVariant: F, popupClose: I } = W(), L = (e) => {
			T.value && e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), I(!1));
		};
		_(T, async (e) => {
			e ? (document.addEventListener("keydown", L), document.body.classList.add("popupIsOpen"), await l()) : (document.removeEventListener("keydown", L), document.body.classList.remove("popupIsOpen"));
		}, { immediate: !0 }), d(() => {
			document.removeEventListener("keydown", L), document.body.classList.remove("popupIsOpen");
		});
		let R = () => {
			I(!1);
		};
		return (l, d) => (f(), r(t, { to: "body" }, [s(n, { name: "popup" }, {
			default: v(() => [g(T) ? (f(), a("div", {
				key: 0,
				class: "popup-wrap",
				onClick: y(R, ["self"])
			}, [o("div", G, [
				g(D) && g(E) !== "error" ? (f(), a("div", K, h(g(D)), 1)) : i("", !0),
				g(O) && g(E) !== "error" && g(E) !== "success" ? (f(), a("div", {
					key: 1,
					class: "popup-content",
					innerHTML: g(O)
				}, null, 8, q)) : i("", !0),
				g(E) === "confirm" ? (f(), r(b, {
					key: 2,
					"confirm-text": g(j),
					"cancel-text": g(M),
					"confirm-variant": g(P),
					"cancel-variant": g(F),
					onConfirm: d[0] ||= (e) => g(I)(!0),
					onCancel: d[1] ||= (e) => g(I)(!1)
				}, null, 8, [
					"confirm-text",
					"cancel-text",
					"confirm-variant",
					"cancel-variant"
				])) : g(E) === "error" ? (f(), r(x, {
					key: 3,
					title: g(D),
					content: g(O),
					"cancel-action": !0,
					"cancel-text": g(M),
					"cancel-variant": g(F),
					onCancel: d[2] ||= (e) => g(I)(!1)
				}, null, 8, [
					"title",
					"content",
					"cancel-text",
					"cancel-variant"
				])) : g(E) === "success" ? (f(), r(S, {
					key: 4,
					content: g(O),
					"cancel-action": !0,
					"cancel-text": g(M),
					"cancel-variant": g(F),
					onCancel: d[3] ||= (e) => g(I)(!1)
				}, null, 8, [
					"content",
					"cancel-text",
					"cancel-variant"
				])) : g(E) === "warning" ? (f(), r(C, {
					key: 5,
					content: g(O),
					"cancel-action": !0,
					"cancel-text": g(M),
					"cancel-variant": g(F),
					onCancel: d[4] ||= (e) => g(I)(!1)
				}, null, 8, [
					"content",
					"cancel-text",
					"cancel-variant"
				])) : (f(), a("div", J, [g(k) ? (f(), r(m(g(k)), u(c({ key: 0 }, g(A))), null, 16)) : (f(), a(e, { key: 1 }, [], 64))])),
				g(N) ? (f(), r(w, {
					key: 7,
					class: "popup-close",
					variant: "gray",
					size: "small",
					hover: "red",
					onClick: d[5] ||= (e) => g(I)(!1)
				}, {
					default: v(() => [...d[6] ||= [o("svg", {
						xmlns: "http://www.w3.org/2000/svg",
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						class: "icon icon-close icon-stroke"
					}, [o("path", { d: "M18 6l-12 12" }), o("path", { d: "M6 6l12 12" })], -1)]]),
					_: 1
				})) : i("", !0)
			])])) : i("", !0)]),
			_: 1
		})]));
	}
}, [["__scopeId", "data-v-0206ab3c"]]);
export { W as n, Y as t };
