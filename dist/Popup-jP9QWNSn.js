import e from "./ui/popup/Confirm.js";
import t from "./ui/notice/Error.js";
import n from "./ui/notice/Success.js";
import r from "./ui/notice/Warning.js";
import i from "./ui/btn/Btn.js";
import { t as a } from "./_plugin-vue_export-helper-Djzt4Yr7.js";
import { Fragment as o, Teleport as s, Transition as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createVNode as p, mergeProps as m, nextTick as h, normalizeProps as g, onBeforeUnmount as _, openBlock as v, ref as y, resolveDynamicComponent as b, toDisplayString as x, unref as S, watch as C, withCtx as w, withModifiers as T } from "vue";
import './Popup.css';// src/ui/popup/usePopup.js
var E = y(!1), D = y("popup"), O = y(""), k = y(""), A = y(null), j = y({}), M = y("Подтвердить"), N = y("Отменить"), P = y(""), F = y("gray"), I = y(!0), L = null, R = (e = {}) => (O.value = e.title ?? "", k.value = e.content ?? "", A.value = e.component ?? null, j.value = e.componentProps ?? {}, D.value = e.type ?? "popup", I.value = e.showClose ?? !0, E.value = !0, new Promise((e) => {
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
}, Y = /*#__PURE__*/ a({
	__name: "Popup",
	setup(a) {
		let { visible: y, type: E, title: D, content: O, component: k, componentProps: A, confirmText: j, cancelText: M, showClose: N, confirmVariant: P, cancelVariant: F, popupClose: I } = W(), L = (e) => {
			y.value && e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), I(!1));
		};
		C(y, async (e) => {
			e ? (document.addEventListener("keydown", L), document.body.classList.add("popupIsOpen"), await h()) : (document.removeEventListener("keydown", L), document.body.classList.remove("popupIsOpen"));
		}, { immediate: !0 }), _(() => {
			document.removeEventListener("keydown", L), document.body.classList.remove("popupIsOpen");
		});
		let R = () => {
			I(!1);
		};
		return (a, h) => (v(), l(s, { to: "body" }, [p(c, { name: "popup" }, {
			default: w(() => [S(y) ? (v(), d("div", {
				key: 0,
				class: "popup-wrap",
				onClick: T(R, ["self"])
			}, [f("div", G, [
				S(D) && S(E) !== "error" ? (v(), d("div", K, x(S(D)), 1)) : u("", !0),
				S(O) && S(E) !== "error" && S(E) !== "success" ? (v(), d("div", {
					key: 1,
					class: "popup-content",
					innerHTML: S(O)
				}, null, 8, q)) : u("", !0),
				S(E) === "confirm" ? (v(), l(e, {
					key: 2,
					"confirm-text": S(j),
					"cancel-text": S(M),
					"confirm-variant": S(P),
					"cancel-variant": S(F),
					onConfirm: h[0] ||= (e) => S(I)(!0),
					onCancel: h[1] ||= (e) => S(I)(!1)
				}, null, 8, [
					"confirm-text",
					"cancel-text",
					"confirm-variant",
					"cancel-variant"
				])) : S(E) === "error" ? (v(), l(t, {
					key: 3,
					title: S(D),
					content: S(O),
					"cancel-action": !0,
					"cancel-text": S(M),
					"cancel-variant": S(F),
					onCancel: h[2] ||= (e) => S(I)(!1)
				}, null, 8, [
					"title",
					"content",
					"cancel-text",
					"cancel-variant"
				])) : S(E) === "success" ? (v(), l(n, {
					key: 4,
					content: S(O),
					"cancel-action": !0,
					"cancel-text": S(M),
					"cancel-variant": S(F),
					onCancel: h[3] ||= (e) => S(I)(!1)
				}, null, 8, [
					"content",
					"cancel-text",
					"cancel-variant"
				])) : S(E) === "warning" ? (v(), l(r, {
					key: 5,
					content: S(O),
					"cancel-action": !0,
					"cancel-text": S(M),
					"cancel-variant": S(F),
					onCancel: h[4] ||= (e) => S(I)(!1)
				}, null, 8, [
					"content",
					"cancel-text",
					"cancel-variant"
				])) : (v(), d("div", J, [S(k) ? (v(), l(b(S(k)), g(m({ key: 0 }, S(A))), null, 16)) : (v(), d(o, { key: 1 }, [], 64))])),
				S(N) ? (v(), l(i, {
					key: 7,
					class: "popup-close",
					variant: "gray",
					size: "small",
					hover: "red",
					onClick: h[5] ||= (e) => S(I)(!1)
				}, {
					default: w(() => [...h[6] ||= [f("svg", {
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
					}, [f("path", { d: "M18 6l-12 12" }), f("path", { d: "M6 6l12 12" })], -1)]]),
					_: 1
				})) : u("", !0)
			])])) : u("", !0)]),
			_: 1
		})]));
	}
}, [["__scopeId", "data-v-0206ab3c"]]);
export { W as n, Y as t };
